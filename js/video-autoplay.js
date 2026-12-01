/**
 * Video autoplay for the home page showreel and the Vlogs page player.
 *
 * - A video starts (muted, as browsers require) when it reaches the middle of
 *   the screen and pauses when it leaves it.
 * - If the visitor pauses it themselves it stays paused.
 * - When a video ends, the next walkthrough in the VLOGS list (js/script.js)
 *   starts automatically.
 * - Nothing autoplays for visitors who ask their device to reduce motion.
 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  var CENTRE_BAND = "-30% 0px -30% 0px";   // only the middle 40% of the screen counts


  /**
   * Play `video` while `area` is in the middle of the screen.
   * Returns { pauseQuietly } so callers can pause without it counting as a
   * visitor pause (for example when swapping to the next source).
   */
  function playWhileInView(video, area) {
    var inView = false;
    var userPaused = false;
    var quietPause = false;

    function play() {
      var attempt = video.play();
      if (attempt && attempt.catch) {
        attempt.catch(function () {
          // Browsers block sound until the visitor interacts; retry muted.
          video.muted = true;
          video.play().catch(function () {});
        });
      }
    }

    function pauseQuietly() {
      if (video.paused) return;
      quietPause = true;
      video.pause();
    }

    video.addEventListener("play", function () { userPaused = false; });
    video.addEventListener("pause", function () {
      if (quietPause) quietPause = false;
      else if (!video.ended) userPaused = true;
    });

    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView && !userPaused && !video.ended) play();
      else if (!inView) pauseQuietly();
    }, { rootMargin: CENTRE_BAND }).observe(area);

    return { play: play, pauseQuietly: pauseQuietly };
  }


  /* ---------- Home page showreel ---------- */

  var reel = document.getElementById("home-reel");
  var reelVideo = document.getElementById("reel-video");

  if (reel && reelVideo && Array.isArray(window.VLOGS) && window.VLOGS.length) {
    var reelTitle = document.getElementById("reel-title");
    var reelPos = document.getElementById("reel-pos");
    var videos = window.VLOGS;
    var current = 0;
    var reelControl = playWhileInView(reelVideo, reel);

    reelVideo.muted = true;
    reelPos.textContent = "Walkthrough 1 of " + videos.length;

    function loadReel(index) {
      var item = videos[index];
      current = index;
      reelControl.pauseQuietly();
      if (item.poster) reelVideo.poster = item.poster;
      reelVideo.src = encodeURI(item.src);
      reelVideo.load();
      reelTitle.textContent = item.t;
      reelPos.textContent = "Walkthrough " + (index + 1) + " of " + videos.length;
    }

    reelVideo.addEventListener("ended", function () {
      if (current < videos.length - 1) {
        loadReel(current + 1);
        reelControl.play();
      }
    });
  }


  /* ---------- Vlogs page player (built by js/script.js) ---------- */

  var player = document.getElementById("vlog-player");

  if (player) {
    var playButton = document.getElementById("vlog-play-btn");

    playWhileInView(player, player.parentNode);

    // Started automatically: show the normal controls like a manual start does.
    player.addEventListener("play", function () {
      player.controls = true;
      if (playButton) playButton.hidden = true;
    });

    // Continue with the next walkthrough in the playlist.
    player.addEventListener("ended", function () {
      var active = document.querySelector('.vlog-item[aria-current="true"]');
      var next = active && active.nextElementSibling;
      if (next) next.click();
    });
  }
})();
