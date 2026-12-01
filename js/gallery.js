/**
 * Gallery page: category filter, project slideshows and photo lightbox.
 *
 * Markup contract (see gallery.html):
 *   <article class="proj" data-k="<category>" data-title="..."> 
 *     <div class="proj-media">
 *       <a class="pm" href="full.webp" data-lb data-cap="Caption"><img src="..."></a>
 *       ...more <a class="pm">; every photo after the first uses data-src
 *          instead of src so it only downloads when it is about to be shown.
 *     </div>
 *   </article>
 */
(function () {
  "use strict";

  var list = document.getElementById("proj-list");
  if (!list) return;

  var SLIDE_DELAY_MS = 4000;     // time each photo stays on screen
  var RESUME_DELAY_MS = 8000;    // autoplay pause after a visitor picks a dot
  var MAX_DOTS = 12;             // above this only the "n / total" counter is shown

  var cards = Array.prototype.slice.call(list.querySelectorAll(".proj"));
  var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* ---------- helpers ---------- */

  /** Give a lazily loaded photo its real source. */
  function loadImage(link) {
    var img = link.querySelector("img");
    if (img && img.dataset.src) {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    }
  }

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    Object.keys(attrs || {}).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    return node;
  }


  /* ---------- project slideshow ---------- */

  function initSlideshow(card) {
    var media = card.querySelector(".proj-media");
    var slides = media ? Array.prototype.slice.call(media.querySelectorAll(".pm")) : [];
    if (slides.length < 2) return;   // a single photo stays a static hero image

    var current = 0;
    var resumeAt = 0;
    var counter = el("span", "pm-count", { "aria-hidden": "true" });
    var dots = [];

    media.classList.add("is-slideshow");

    if (slides.length <= MAX_DOTS) {
      var dotBar = el("div", "pm-dots", { role: "group", "aria-label": "Choose photo" });
      slides.forEach(function (slide, i) {
        var dot = el("button", "pm-dot", { type: "button", "aria-label": "Photo " + (i + 1) + " of " + slides.length });
        dot.addEventListener("click", function () {
          show(i);
          resumeAt = Date.now() + RESUME_DELAY_MS;
        });
        dots.push(dot);
        dotBar.appendChild(dot);
      });
      media.appendChild(dotBar);
    }
    media.appendChild(counter);

    function show(i) {
      slides[current].classList.remove("is-active");
      slides[current].tabIndex = -1;
      if (dots[current]) dots[current].removeAttribute("aria-current");

      current = (i + slides.length) % slides.length;

      loadImage(slides[current]);
      loadImage(slides[(current + 1) % slides.length]);   // warm the next one
      slides[current].classList.add("is-active");
      slides[current].tabIndex = 0;
      if (dots[current]) dots[current].setAttribute("aria-current", "true");
      counter.textContent = (current + 1) + " / " + slides.length;
    }

    slides.forEach(function (slide) {
      slide.setAttribute("aria-roledescription", "slide");
      slide.tabIndex = -1;
    });
    show(0);

    if (reduceMotion) return;   // no autoplay; photos stay reachable by dots and lightbox

    // Only one card plays at a time: the one under the mouse, or on touch
    // screens the one in the middle of the screen. All other cards stay still.
    var timer = null;

    function play() {
      if (timer) return;
      timer = window.setInterval(function () {
        if (Date.now() >= resumeAt && !document.hidden) show(current + 1);
      }, SLIDE_DELAY_MS);
    }

    function stop() {
      window.clearInterval(timer);
      timer = null;
    }

    if (canHover) {
      media.addEventListener("mouseenter", play);
      media.addEventListener("mouseleave", stop);
    } else if ("IntersectionObserver" in window) {
      // a thin band across the middle of the screen
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) play(); else stop();
      }, { rootMargin: "-45% 0px -45% 0px" }).observe(media);
    }
    media.addEventListener("focusin", play);
    media.addEventListener("focusout", stop);
  }

  cards.forEach(initSlideshow);


  /* ---------- category filter ---------- */

  var filterButtons = Array.prototype.slice.call(
    document.querySelectorAll(".pj-filter button[data-pf]")
  );
  var countLabel = document.getElementById("pj-count");
  var FILTER_NAMES = {
    residential: "residential",
    commercial: "commercial and institutional",
    interiors: "interiors and fit-out",
    overseas: "overseas"
  };

  function applyFilter(filter) {
    var shown = 0;

    cards.forEach(function (card) {
      var match = filter === "all" || card.dataset.k === filter;
      card.hidden = !match;
      if (match) shown++;
    });

    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.pf === filter));
    });

    if (countLabel) {
      countLabel.textContent = shown + (shown === 1 ? " project" : " projects") +
        (FILTER_NAMES[filter] ? " (" + FILTER_NAMES[filter] + ")" : "");
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () { applyFilter(button.dataset.pf); });
  });
  applyFilter("all");


  /* ---------- lightbox ---------- */

  var lightbox = el("div", "lb", {
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Photo viewer"
  });
  lightbox.hidden = true;
  lightbox.innerHTML =
    '<button type="button" class="lb-x" aria-label="Close">&times;</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
    "<figure><img alt=\"\"><figcaption><b></b><span></span><em></em></figcaption></figure>" +
    '<button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(lightbox);

  var lbImage = lightbox.querySelector("img");
  var lbTitle = lightbox.querySelector("b");
  var lbCaption = lightbox.querySelector("span");
  var lbPosition = lightbox.querySelector("em");
  var lbPrev = lightbox.querySelector(".lb-prev");
  var lbNext = lightbox.querySelector(".lb-next");

  var photos = [];
  var photoIndex = 0;
  var opener = null;

  function preload(link) {
    if (link) new Image().src = link.href;
  }

  function showPhoto(i) {
    photoIndex = (i + photos.length) % photos.length;
    var link = photos[photoIndex];

    lbImage.src = link.href;
    lbImage.alt = link.dataset.cap || "";
    lbCaption.textContent = link.dataset.cap || "";
    lbPosition.textContent = (photoIndex + 1) + " / " + photos.length;

    preload(photos[(photoIndex + 1) % photos.length]);
    preload(photos[(photoIndex - 1 + photos.length) % photos.length]);
  }

  function openLightbox(card, link) {
    photos = Array.prototype.slice.call(card.querySelectorAll("a[data-lb]"));
    if (!photos.length) return;

    var several = photos.length > 1;
    lbPrev.hidden = !several;
    lbNext.hidden = !several;
    lbTitle.textContent = card.dataset.title || "";
    opener = link;

    lightbox.hidden = false;
    document.body.classList.add("lb-open");
    showPhoto(photos.indexOf(link));
    lightbox.querySelector(".lb-x").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("lb-open");
    lbImage.removeAttribute("src");
    if (opener) opener.focus();
  }

  // One listener for every card (event delegation).
  list.addEventListener("click", function (event) {
    var link = event.target.closest("a[data-lb]");
    var card = event.target.closest(".proj");
    if (!link || !card) return;
    event.preventDefault();
    openLightbox(card, link);
  });

  lightbox.addEventListener("click", function (event) {
    var target = event.target;
    if (target === lightbox || target.tagName === "FIGURE") closeLightbox();
    else if (target.closest(".lb-x")) closeLightbox();
    else if (target.closest(".lb-prev")) showPhoto(photoIndex - 1);
    else if (target.closest(".lb-next")) showPhoto(photoIndex + 1);
  });

  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) return;

    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showPhoto(photoIndex - 1);
    } else if (event.key === "ArrowRight") {
      showPhoto(photoIndex + 1);
    } else if (event.key === "Tab") {
      // keep keyboard focus inside the open dialog
      var focusable = Array.prototype.slice.call(lightbox.querySelectorAll("button"))
        .filter(function (button) { return !button.hidden; });
      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // swipe left / right on touch screens
  var touchStartX = null;
  lightbox.addEventListener("touchstart", function (event) {
    touchStartX = event.touches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", function (event) {
    if (touchStartX === null) return;
    var dx = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 50) showPhoto(photoIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
