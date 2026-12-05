var P=[
{t:'An Interior and Fit out project',c:'Completed',l:'Bengaluru',s:'Client: Presidency University. Complete transformation including audio visual and acoustical works',v:'Contract value: 71 Lakhs, Duration: 3 months',a:'Ar. Farhad H. Malagi',i:'images/auditorium.webp',k:'interiors'},
{t:'A seminar hall of 243 seater',c:'Completed',l:'Bengaluru',s:'Complete Acoustical, HVAC, Fire fighting, Electrical works',v:'Value: 2.7 Cr, Duration: 6 months',a:'Ar. Rahul Manohar, Mumbai',i:'images/seminar-hall.webp',k:'commercial'},
{t:'A private villa for a client',c:'Completed',l:'Mandya',s:'Area: 4400 Sft. Turn Key construction with interiors',v:'Value: 1.1 Cr, Duration: 2 years',a:'Ar. Farhad H. Malagi',i:'images/villa-mandya.webp',k:'residential'},
{t:'An Interior and Fit out project',c:'Completed',l:'Bengaluru',s:'Client: Presidency University. Normal hall to Moot court transformation',v:'Value: 32 Lakhs, Duration: 2.5 months',a:'Ar. Farhad H. Malagi',i:'images/moot-court.webp',k:'interiors'},
{t:'A Convention center',c:'Ongoing',l:'Chikkamagaluru',s:'Complete Civil and Architectural works',v:'Value: 5.5 Cr, Duration: 24 months',a:'Ar. Farhad H. Malagi',i:'images/convention-centre.webp',k:'commercial'},
{t:'A private villa for a client',c:'Completed',l:'Mysuru',s:'Area: 8500 Sq. ft. Turn Key construction with interiors',v:'Value: 3.1 Cr, Duration: 2.5 years',a:'Ar. Farhad H. Malagi',k:'residential'},
{t:'A private twin villas for a client',c:'Completed',l:'Channagiri, Davanagere',s:'Complete Civil and Architectural and interior works',v:'Value: 3.9 Cr, Duration: 2.5 years',a:'Ar. Pavan Samuel & Ar. Tony and Ar. Farhad',k:'residential'},
{t:'A private villa for a client',c:'Completed',l:'Davanagere',s:'Area: 5500 Sft. Turn Key construction with interiors',v:'Value: 1.8 Cr, Duration: 2 years',a:'Ar. Farhad H. Malagi',k:'residential'},
{t:'A private villa for a client',c:'Completed',l:'Mysuru',s:'Area: 3000 Sq. ft. Turn Key construction',v:'Value: 62 Lakhs, Duration: 1.5 Years',a:'Ar. Sushant D S',k:'residential'},
{t:'A Private villa For a client',c:'Completed',l:'Mysuru',s:'Turn Key Civil and Architectural Construction with interiors',v:'Value: 1.15 Cr, Duration: 2.5 years',a:'Ar. Bharath',k:'residential'},
{t:'A private Farm house for a client',c:'Completed',l:'Gonikoppa, Coorg',s:'Area: 6400 Sq. ft. Construction of Shell and Core',v:'Value: 76 Lakhs, Duration: 6 months',a:'Ar. Malini Shekar',k:'residential'},
{t:'A Farm House for a private client',c:'Completed',l:'Nanjanagudu, Mysuru',s:'Shell and Core with architectural elements',v:'Value: 42 Lakhs, Duration: 6 months',a:'Ar. Vivek Venkateshappa',k:'residential'},
{t:'Transformation project of an existing restaurant',c:'Completed',l:'Mysuru',s:'Turn Key Civil and Architectural Construction',v:'Value: 27 Lakhs, Duration: 4 months',a:'Ar. Sushant D S',k:'commercial'},
{t:'National institute of technology (North)',c:'Completed',l:'Mysuru',s:'Client: National institute of engineering, Mysuru. Construction of foundation and retaining wall',v:'Value: 2.14 Cr, Duration: 4 months',k:'commercial'},
{t:'An Interior and Fit out project',c:'Completed',l:'Bengaluru',s:'Client: Presidency University. Transformation of class rooms including audio visual and acoustical works',v:'Contract value: 13.5 Lakhs/Class rooms, Duration: 30 days/per class room',a:'Ar. Farhad H. Malagi',k:'interiors'},
{t:'Transformation project of an existing Bunglow',c:'Completed',l:'Mysuru',s:'Turn Key Civil and Architectural Construction',v:'Value: 12 Lakhs, Duration: 4 months',i:'images/bungalow.webp',k:'residential'},
{t:'An Interior and Fit out project',c:'Ongoing',l:'Bengaluru',s:'Client: Presidency University. Complete transformation including audio visual and acoustical works',v:'Value: 82 Lakhs, Duration: 6 months',a:'Ar. Farhad H. Malagi',i:'images/ongoing-82.webp',k:'interiors'},
{t:'An Interior and Fit out project',c:'Ongoing',l:'Bengaluru',s:'Client: Presidency University. Complete transformation including audio visual and acoustical works',v:'Value: 3 Cr, Duration: 8 months',a:'Ar. Farhad H. Malagi',i:'images/ongoing-3cr.webp',k:'interiors'},
{t:'An Interior and Fit out project',c:'Ongoing',l:'Bengaluru',s:'Client: Presidency University. Placement office transformation',v:'Value: 89 Lakhs, Duration: 4 months',a:'Ar. Farhad H. Malagi',i:'images/ongoing-placement.webp',k:'interiors'}
];

function card(p,big){
  var m=p.i?'<img src="'+p.i+'" alt="'+p.t+', '+p.l+'" loading="lazy">':'<div class="tile" aria-hidden="true">'+p.l.split(",")[0]+'</div>';
  return '<article class="card'+(big?' a':'')+'">'+m+'<div class="b">'+(p.c=="Ongoing"?'<span class="tag">Ongoing</span>':'')+'<h3>'+p.t+'</h3><small>'+p.l+'. '+p.s+'.</small><small>'+p.v+(p.a?'. Designer: '+p.a:'')+'</small></div></article>';
}

var pk=document.getElementById("peek");
if(pk) pk.innerHTML=card(P[0],1)+card(P[1])+card(P[2]);

function applyFilter(cat){
  var f = cat || 'all';
  var doneEl = document.getElementById("done");
  var goingEl = document.getElementById("going");
  var secDone = document.getElementById("sec-done");
  var secGoing = document.getElementById("sec-going");
  var secAbroad = document.getElementById("sec-abroad");

  if(!doneEl && !goingEl && !secAbroad) return;

  if(doneEl){
    var dList = P.filter(function(p){
      return p.i && p.c === "Completed" && (f === 'all' || p.k === f);
    });
    doneEl.innerHTML = dList.map(function(p){ return card(p); }).join("");
    if(secDone) secDone.style.display = (f === 'abroad' || dList.length === 0) ? "none" : "";
  }

  if(goingEl){
    var gList = P.filter(function(p){
      return p.i && p.c === "Ongoing" && (f === 'all' || p.k === f);
    });
    goingEl.innerHTML = gList.map(function(p){ return card(p); }).join("");
    if(secGoing) secGoing.style.display = (f === 'abroad' || gList.length === 0) ? "none" : "";
  }

  if(secAbroad){
    var showAbroad = (f === 'all' || f === 'abroad' || f === 'residential');
    secAbroad.style.display = showAbroad ? "" : "none";
    if(f === 'abroad'){
      secAbroad.scrollIntoView({behavior:'smooth', block:'start'});
    }
  }

  var btns = document.querySelectorAll(".filters button[data-f]");
  [].forEach.call(btns, function(b){
    b.setAttribute("aria-pressed", b.dataset.f === f ? "true" : "false");
  });
}

var filterBtns = document.querySelectorAll(".filters button[data-f]");
[].forEach.call(filterBtns, function(b){
  b.addEventListener("click", function(){
    applyFilter(b.dataset.f);
  });
});

// URL search param filter (e.g. ?cat=commercial)
try{
  var searchParams = new URLSearchParams(window.location.search);
  var initCat = searchParams.get("cat") || searchParams.get("filter") || "all";
  applyFilter(initCat);
}catch(e){
  applyFilter("all");
}

// Gallery page filter
var galBtns = document.querySelectorAll(".gal-filter button[data-gf]");
if(galBtns.length){
  [].forEach.call(galBtns, function(b){
    b.addEventListener("click", function(){
      var gf = b.dataset.gf;
      var items = document.querySelectorAll(".gal-item");
      [].forEach.call(items, function(item){
        item.style.display = (gf === "all" || item.dataset.gk === gf) ? "" : "none";
      });
      [].forEach.call(galBtns, function(btn){
        btn.setAttribute("aria-pressed", btn === b ? "true" : "false");
      });
    });
  });
}

// Blogs & Vlogs toggle + video cards renderer
// Drop .mp4/.webm files in /videos/ and add entries below:
// { t: 'Title', c: 'CATEGORY', d: 'Short summary', src: 'videos/filename.webm', poster: 'images/thumb.webp', duration: '0:59', date: 'Bengaluru' }
var VLOGS = [
  {
    t: 'Completed Project Walkthrough',
    c: 'RESIDENTIAL',
    d: 'A guided video tour of one of our completed residences, from the entrance through the fitted kitchen and finished interiors.',
    src: 'videos/showreel.webm',
    poster: 'images/showreel.webp',
    duration: '3:00',
    date: 'Karnataka'
  },
  {
    t: 'Seminar Hall Transformation — Bengaluru',
    c: 'INSTITUTIONAL FIT-OUT',
    d: 'Video walkthrough of our 243-seater seminar hall transformation featuring acoustical wall treatments, HVAC, fire fighting, and electrical works.',
    src: 'videos/seminar hall.webm',
    poster: 'images/gallery/hall-2.webp',
    duration: '0:59',
    date: 'Bengaluru'
  },
  {
    t: 'Seminar Hall Transformation — Walkthrough II',
    c: 'INSTITUTIONAL FIT-OUT',
    d: 'Extended interior tour showcasing finished ceiling acoustics, tiered seating geometry, lighting, and integrated audiovisual execution.',
    src: 'videos/seminar hall 2.webm',
    poster: 'images/seminar-hall.webp',
    duration: '1:10',
    date: 'Bengaluru'
  },
  {
    t: 'Moot Court Hall Transformation — Presidency University',
    c: 'INTERIORS & FIT-OUT',
    d: 'Complete transformation of a conventional hall into a custom-built moot court with acoustic panelling and bespoke interior fit-out.',
    src: 'videos/court hall.webm',
    poster: 'images/moot-court.webp',
    duration: '1:08',
    date: 'Bengaluru'
  },
  {
    t: 'Classroom Acoustic & AV Fit-Out — Presidency University',
    c: 'INTERIORS & FIT-OUT',
    d: 'Fast-track classroom transformation at Presidency University integrating acoustical finishes, audiovisual systems, and modern interiors.',
    src: 'videos/class room.webm',
    duration: '0:52',
    date: 'Bengaluru'
  },
  {
    t: 'Presidency University (MG11) Fit-Out Walkthrough',
    c: 'INSTITUTIONAL FIT-OUT',
    d: 'Inside look at our institutional interior and fit-out delivery at Presidency University, highlighting lighting, acoustics, and finish quality.',
    src: 'videos/presidency MG11.webm',
    duration: '0:51',
    date: 'Bengaluru'
  }
];

(function(){
  var bvBtns = document.querySelectorAll(".bv-btn[data-bv]");
  var panelVlogs = document.getElementById("panel-vlogs");
  var panelBlogs = document.getElementById("panel-blogs");
  if(!bvBtns.length || !panelVlogs || !panelBlogs) return;

  function videoMime(src){
    if(/\.webm(\?|#|$)/i.test(src)) return "video/webm";
    if(/\.ogg(\?|#|$)/i.test(src)) return "video/ogg";
    return "video/mp4";
  }

  var showcase = document.getElementById("vlog-showcase");
  var vlogEmpty = document.getElementById("vlog-empty");
  var player = null;

  if(showcase && VLOGS.length){
    var listHtml = VLOGS.map(function(v, idx){
      var num = (idx < 9 ? "0" : "") + (idx + 1);
      var thumbUrl = encodeURI(v.src) + "#t=1.0";
      var thumbMedia = v.poster
        ? '<img src="'+v.poster+'" alt="'+v.t+'" loading="lazy">'
        : '<video muted preload="metadata" playsinline><source src="'+thumbUrl+'" type="'+videoMime(v.src)+'"></video>';
      return '<button type="button" class="vlog-item" data-vi="'+idx+'" aria-current="'+(idx === 0 ? 'true' : 'false')+'">'
        + '<span class="vlog-thumb">'+thumbMedia+'<span class="vlog-thumb-dur">'+(v.duration||'')+'</span></span>'
        + '<span class="vlog-item-text">'
        + '<span class="vlog-item-kicker"><span>'+num+'</span><span>'+(v.c||'SITE VLOG')+'</span></span>'
        + '<span class="vlog-item-title">'+v.t+'</span>'
        + '<span class="vlog-item-sub">'+(v.date||'Karnataka')+'</span>'
        + '</span></button>';
    }).join("");

    showcase.innerHTML =
      '<div class="vlog-stage">'
        + '<div class="vlog-player-wrap">'
          + '<video id="vlog-player" preload="metadata" playsinline></video>'
          + '<button type="button" class="vlog-play-btn" id="vlog-play-btn" aria-label="Play video">'
            + '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>'
          + '</button>'
        + '</div>'
        + '<div class="vlog-stage-info">'
          + '<div class="vlog-stage-top">'
            + '<span class="blog-badge" id="vlog-cat"></span>'
            + '<span class="vlog-meta-pills"><span id="vlog-loc"></span><span class="vlog-dot" aria-hidden="true">&bull;</span><span id="vlog-dur"></span></span>'
          + '</div>'
          + '<h2 id="vlog-title"></h2>'
          + '<p class="vlog-stage-desc" id="vlog-desc"></p>'
          + '<div class="vlog-mob-nav">'
            + '<button type="button" class="vlog-mob-btn" id="vlog-prev" aria-label="Previous walkthrough">&larr; Prev</button>'
            + '<span class="vlog-mob-pos" id="vlog-pos"></span>'
            + '<button type="button" class="vlog-mob-btn" id="vlog-next" aria-label="Next walkthrough">Next &rarr;</button>'
          + '</div>'
        + '</div>'
      + '</div>'
      + '<aside class="vlog-playlist" aria-label="Site walkthrough videos">'
        + '<div class="vlog-playlist-head"><span class="blog-badge">ALL WALKTHROUGHS</span><span class="vlog-count">'+VLOGS.length+' videos</span></div>'
        + '<div class="vlog-list" id="vlog-list">'+listHtml+'</div>'
      + '</aside>';

    if(vlogEmpty) vlogEmpty.hidden = true;

    player = document.getElementById("vlog-player");
    var playBtn = document.getElementById("vlog-play-btn");
    var elCat = document.getElementById("vlog-cat");
    var elLoc = document.getElementById("vlog-loc");
    var elDur = document.getElementById("vlog-dur");
    var elTitle = document.getElementById("vlog-title");
    var elDesc = document.getElementById("vlog-desc");
    var elPos = document.getElementById("vlog-pos");
    var prevBtn = document.getElementById("vlog-prev");
    var nextBtn = document.getElementById("vlog-next");
    var items = showcase.querySelectorAll(".vlog-item[data-vi]");
    var currentIdx = 0;

    function pad2(n){ return (n < 10 ? "0" : "") + n; }

    function startPlayback(){
      if(!player) return;
      player.controls = true;
      if(playBtn) playBtn.hidden = true;
      var p = player.play();
      if(p && typeof p.catch === "function") p.catch(function(){});
    }

    function selectVlog(index, autoplay){
      var v = VLOGS[index];
      if(!v || !player) return;
      currentIdx = index;
      player.pause();
      if(v.poster){
        player.setAttribute("poster", v.poster);
      } else {
        player.removeAttribute("poster");
      }
      var mediaSrc = encodeURI(v.src) + (autoplay || v.poster ? "" : "#t=1.0");
      player.innerHTML = '<source src="'+mediaSrc+'" type="'+videoMime(v.src)+'">Your browser does not support HTML5 video.';
      player.load();

      if(elCat) elCat.textContent = v.c || "SITE VLOG";
      if(elLoc) elLoc.textContent = v.date || "Karnataka";
      if(elDur) elDur.textContent = v.duration || "";
      if(elTitle) elTitle.textContent = v.t;
      if(elDesc) elDesc.textContent = v.d || "";
      if(elPos) elPos.textContent = pad2(index + 1) + " / " + pad2(VLOGS.length);

      [].forEach.call(items, function(it, i){
        var active = (i === index);
        it.setAttribute("aria-current", active ? "true" : "false");
        if(active && autoplay && window.innerWidth <= 860 && typeof it.scrollIntoView === "function"){
          it.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });

      if(autoplay){
        startPlayback();
      } else {
        player.controls = false;
        if(playBtn) playBtn.hidden = false;
      }
    }

    if(playBtn){
      playBtn.addEventListener("click", startPlayback);
    }
    player.addEventListener("click", function(){
      if(!player.controls) startPlayback();
    });
    if(prevBtn){
      prevBtn.addEventListener("click", function(){
        selectVlog((currentIdx - 1 + VLOGS.length) % VLOGS.length, true);
      });
    }
    if(nextBtn){
      nextBtn.addEventListener("click", function(){
        selectVlog((currentIdx + 1) % VLOGS.length, true);
      });
    }

    [].forEach.call(items, function(it){
      it.addEventListener("click", function(){
        selectVlog(parseInt(it.dataset.vi, 10) || 0, true);
      });
    });

    selectVlog(0, false);
  } else if(showcase){
    showcase.hidden = true;
  }

  function setBVTab(tab){
    var target = (tab === "vlogs") ? "vlogs" : "blogs";
    panelVlogs.hidden = (target !== "vlogs");
    panelBlogs.hidden = (target !== "blogs");
    if(target !== "vlogs"){
      [].forEach.call(panelVlogs.querySelectorAll("video"), function(vid){ vid.pause(); });
    }
    [].forEach.call(bvBtns, function(btn){
      btn.setAttribute("aria-selected", btn.dataset.bv === target ? "true" : "false");
    });
  }

  [].forEach.call(bvBtns, function(btn){
    btn.addEventListener("click", function(){
      var t = btn.dataset.bv;
      setBVTab(t);
      if(window.history && window.history.replaceState){
        window.history.replaceState(null, "", t === "vlogs" ? "#vlogs" : window.location.pathname + window.location.search);
      }
    });
  });

  var switchBlogsBtn = document.querySelector(".bv-switch-blogs");
  if(switchBlogsBtn){
    switchBlogsBtn.addEventListener("click", function(){
      setBVTab("blogs");
    });
  }

  try{
    var sp = new URLSearchParams(window.location.search);
    var initTab = sp.get("tab") || (window.location.hash === "#vlogs" ? "vlogs" : "blogs");
    setBVTab(initTab);
  }catch(e){
    setBVTab("blogs");
  }
})();

/* Contact form: sends the enquiry to hello@infinitebs.in through Web3Forms */
var fm=document.getElementById("f");
if(fm) fm.addEventListener("submit",function(e){
  e.preventDefault();
  var note=document.getElementById("note"),btn=fm.querySelector("button[type=submit]");
  note.textContent="Sending…";
  btn.disabled=true;
  fetch(fm.action,{method:"POST",headers:{Accept:"application/json"},body:new FormData(fm)})
    .then(function(r){return r.json();})
    .then(function(d){
      if(!d.success) throw new Error(d.message);
      fm.reset();
      note.textContent="Thank you! We have received your enquiry and will call you back soon.";
    })
    .catch(function(){
      note.textContent="Sorry, we could not send that. Please call +91 974 11 365 65 or email hello@infinitebs.in.";
    })
    .then(function(){btn.disabled=false;});
});

(function(){
  var R=matchMedia("(prefers-reduced-motion:reduce)").matches;

  function count(el){
    var text = el.textContent.trim();
    var m = /^(\d+)(.*)$/.exec(text);
    if(!m || R) return;
    var target = +m[1];
    var suffix = m[2];
    var duration = 2000;
    var startTime = null;

    el.textContent = '0' + suffix;

    function step(now){
      if(!startTime) startTime = now;
      var elapsed = now - startTime;
      var progress = Math.min(1, elapsed / duration);
      var ease = 1 - (1 - progress) * (1 - progress);
      var current = Math.round(target * ease);
      el.textContent = current + suffix;
      if(progress < 1){
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  if(!("IntersectionObserver" in window) || R) return;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add("in");
        var b = e.target.querySelector("b");
        if(b && !b.dataset.d){
          b.dataset.d = 1;
          count(b);
        }
        io.unobserve(e.target);
      }
    });
  },{threshold:.15});

  [].forEach.call(document.querySelectorAll(".sec h2,.card,.sp-card,.facts div,.stats div,.bn .w"),function(e){
    e.classList.add("rv");
    io.observe(e);
  });
})();

(function(){
  var b=document.querySelector(".mb"), n=document.querySelector("header nav");
  if(!b) return;
  function c(){n.classList.remove("open");b.setAttribute("aria-expanded","false")}
  b.onclick=function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)};
  n.addEventListener("click",function(e){if(e.target.tagName=="A")c()});
  addEventListener("hashchange",c);
})();
(function(){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  [].forEach.call(document.querySelectorAll(".marquee"),function(m){
    var t=m.querySelector(".mq-track");
    [].slice.call(t.children).forEach(function(it){
      var c=it.cloneNode(true);
      c.setAttribute("aria-hidden","true");
      [].forEach.call(c.querySelectorAll("img"),function(i){i.alt="";i.removeAttribute("loading")});
      t.appendChild(c);
    });
    m.classList.add("run");
  });
})();