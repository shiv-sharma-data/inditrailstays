/* IndiTrail Stays - page builder + animations.
   Content comes from data.js (text) and photos.js (photo list). */
(function () {
  "use strict";
  var S = window.SITE, STAYS = window.STAYS, PHOTOS = window.PHOTOS || {};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* ---------- Icons (inline SVG, stroke = currentColor) ---------- */
  var P = {
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c2.8.3 5 2.6 5 5.8"/>',
    bed: '<path d="M3 18V6M3 13h18v5M21 13v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="10.5" r="1.8"/>',
    bath: '<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3zM6 12V5.5A2.5 2.5 0 0 1 10.5 4M7 20l-1 2M17 20l1 2"/>',
    door: '<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18M15 12h.01"/>',
    tub: '<path d="M3 11h18v2a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7v-2z"/><path d="M8 7c0-1 1-1.5 1-2.5S8 3 8 3M12 7c0-1 1-1.5 1-2.5S12 3 12 3M16 7c0-1 1-1.5 1-2.5S16 3 16 3"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19 13 11"/>',
    wifi: '<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
    snow: '<path d="M12 2v20M4 6l16 12M20 6 4 18"/>',
    tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>',
    kitchen: '<path d="M6 3v8M4 3v4a2 2 0 0 0 4 0V3M6 11v10M17 21V3c-2 0-4 2-4 6v5h4"/>',
    fridge: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 10h12M9 6v1M9 13v3"/>',
    micro: '<rect x="2" y="5" width="20" height="14" rx="2"/><rect x="5" y="8" width="10" height="8" rx="1"/><path d="M18 9h.01M18 13h.01"/>',
    sofa: '<path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2v-5zM5 18v2M19 18v2"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    heart: '<path d="M12 20s-8-4.7-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.3-8 11-8 11z"/>',
    cake: '<path d="M4 21h16v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8zM4 16c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5M12 11V7M12 4.5c.8-.8.8-1.6 0-2.5-.8.9-.8 1.7 0 2.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    airbnb: '<path d="M12 17.5c-1.7-2.2-4.5-6-4.5-8a4.5 4.5 0 0 1 9 0c0 2-2.8 5.8-4.5 8z"/><path d="M12 17.5c1.6 2.3 4.4 3.6 6.2 2.2 1.8-1.4 1.3-3.6.3-5.8L14.3 5.4a2.6 2.6 0 0 0-4.6 0L5.5 13.9c-1 2.2-1.5 4.4.3 5.8 1.8 1.4 4.6.1 6.2-2.2z"/>',
    paw: '<ellipse cx="12" cy="16.5" rx="4.2" ry="3.6"/><ellipse cx="6" cy="10.8" rx="1.8" ry="2.3"/><ellipse cx="10" cy="6.8" rx="1.8" ry="2.4"/><ellipse cx="14" cy="6.8" rx="1.8" ry="2.4"/><ellipse cx="18" cy="10.8" rx="1.8" ry="2.3"/>',
  };
  var PAW = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + P.paw + "</svg>";
  function petsLabel(n) { return n > 1 ? "Up to " + n + " pets" : "1 pet welcome"; }
  var WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';
  function ico(name) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.check) + "</svg>"; }
  function amenityIcon(a) {
    a = a.toLowerCase();
    if (/pet/.test(a)) return "paw"; if (/jacuzzi|tub/.test(a)) return "tub"; if (/garden|patio|roof|green/.test(a)) return "leaf";
    if (/wi-?fi/.test(a)) return "wifi"; if (/air/.test(a)) return "snow"; if (/projector|theatre|screen/.test(a)) return "film";
    if (/tv/.test(a)) return "tv"; if (/fridge/.test(a)) return "fridge"; if (/micro/.test(a)) return "micro";
    if (/kitchen/.test(a)) return "kitchen"; if (/sofa|lounge/.test(a)) return "sofa"; return "check";
  }

  /* ---------- Helpers ---------- */
  function img(slug, n, small) { return "assets/img/stays/" + slug + "/" + (n < 10 ? "0" : "") + n + (small ? "-sm" : "") + ".webp"; }
  function count(slug) { return (PHOTOS[slug] || []).length; }
  function stayBy(slug) { for (var i = 0; i < STAYS.length; i++) if (STAYS[i].slug === slug) return STAYS[i]; }
  function waLink(text) { return S.whatsapp ? "https://wa.me/" + S.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(text) : ""; }
  function factsHTML(s) {
    return '<div class="facts"><span>' + ico("users") + s.guests + " guests</span><span>" + ico("door") + s.bedrooms + " bedroom</span><span>" +
      ico("bed") + s.beds + " bed</span><span>" + ico("bath") + s.baths + " bath</span></div>";
  }
  function bookMsg(s) { return "Hi IndiTrail Stays! I'd like to book " + s.name + " directly. Check-in: __ Check-out: __ Guests: __. Is it available?"; }
  function bookButtons(s) {
    var w = waLink(bookMsg(s)), h = "";
    if (w) h += '<a class="btn btn-wa" href="' + w + '" target="_blank" rel="noopener">' + WA + "Book direct on WhatsApp</a>";
    h += '<a class="btn btn-ghost btn-airbnb" href="' + s.airbnb + '" target="_blank" rel="noopener">' + ico("airbnb") + "Book on Airbnb</a>";
    return h;
  }

  /* ---------- Shared header / footer ---------- */
  function header(active) {
    var el = $("#header"); if (!el) return;
    var links = [["index.html#stays", "Stays"], ["index.html#experience", "Experience"], ["index.html#reviews", "Reviews"], ["index.html#location", "Location"], ["index.html#faq", "FAQ"], ["about.html", "About"]];
    el.className = "header" + (el.dataset.solid ? " solid" : "");
    el.innerHTML = '<div class="wrap"><a class="brand" href="index.html" aria-label="IndiTrail Stays home"><img src="assets/img/brand/logo-160.png" alt="" width="46" height="46"><span>IndiTrail Stays<small>Gurugram</small></span></a>' +
      '<nav class="nav" id="nav">' + links.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + "</a>"; }).join("") +
      (S.whatsapp ? '<a class="btn btn-sm btn-wa" href="' + waLink("Hi IndiTrail Stays! I'd like to book a stay directly. Check-in: __ Check-out: __ Guests: __") + '" target="_blank" rel="noopener">' + WA + "Book direct</a>" : '<a class="btn btn-sm" href="index.html#stays">Book a stay</a>') + "</nav>" +
      '<button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></div>';
    var btn = $(".menu-btn", el);
    btn.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      btn.setAttribute("aria-expanded", open);
    });
    $$(".nav a", el).forEach(function (a) { a.addEventListener("click", function () { document.body.classList.remove("menu-open"); }); });
    var solidAlways = !!el.dataset.solid;
    function onScroll() { if (!solidAlways) el.classList.toggle("solid", window.scrollY > 40); }
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }

  function footer() {
    var el = $("#footer"); if (!el) return;
    var contact = [];
    var row = function (icon, inner) { return '<li class="ci">' + ico(icon) + inner + "</li>"; };
    if (S.phone) contact.push(row("phone", '<a href="tel:' + S.phone.replace(/[^\d+]/g, "") + '">' + esc(S.phone) + "</a>"));
    if (S.whatsapp) contact.push('<li class="ci">' + WA + '<a href="' + waLink("Hi IndiTrail Stays!") + '" target="_blank" rel="noopener">WhatsApp us</a></li>');
    if (S.email) contact.push(row("mail", '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>"));
    if (S.instagram) contact.push(row("insta", '<a href="' + S.instagram + '" target="_blank" rel="noopener">@' + esc(S.instagram.replace(/\/+$/, "").split("/").pop()) + "</a>"));
    contact.push('<li><a href="' + S.airbnbHost + '" target="_blank" rel="noopener">Our Airbnb profile</a></li>');
    el.className = "footer";
    el.innerHTML = '<div class="wrap"><div class="foot-grid"><div><a class="brand" href="index.html"><img src="assets/img/brand/logo-160.png" alt="" width="46" height="46"><span>IndiTrail Stays<small>Gurugram</small></span></a>' +
      "<p>" + esc(S.tagline) + ". Three private retreats in " + esc(S.area) + ".</p></div>" +
      "<div><h4>Our stays</h4><ul>" + STAYS.map(function (s) { return '<li><a href="' + s.slug + '.html">' + esc(s.short) + "</a></li>"; }).join("") + '<li><a href="about.html">About us</a></li></ul></div>' +
      "<div><h4>Get in touch</h4><ul>" + contact.join("") + "</ul></div></div>" +
      '<div class="foot-bottom"><span>© ' + new Date().getFullYear() + " IndiTrail Stays</span><span>" + esc(S.area) + "</span></div></div>";
    if (S.whatsapp) {
      var fab = document.createElement("a");
      fab.className = "fab"; fab.href = waLink("Hi IndiTrail Stays! I'd like to know more about your stays."); fab.target = "_blank"; fab.rel = "noopener";
      fab.setAttribute("aria-label", "Chat on WhatsApp"); fab.innerHTML = WA;
      document.body.appendChild(fab);
      setTimeout(function () { fab.classList.add("in"); }, 1600);
    }
  }

  /* ---------- Home page ---------- */
  function home() {
    // Hero slideshow
    var slidesEl = $("#hero-slides");
    if (slidesEl) {
      var shots = [["skyluxe", 1], ["sunluxe", 1], ["cinema-suite", 1], ["skyluxe", 3]];
      slidesEl.innerHTML = shots.map(function (s, i) {
        return '<figure class="' + (i === 0 ? "on" : "") + '"><img src="' + img(s[0], s[1]) + '" alt="" ' + (i ? 'loading="lazy"' : 'fetchpriority="high"') + "></figure>";
      }).join("");
      var dots = $("#hero-dots");
      dots.innerHTML = shots.map(function (_, i) { return '<button class="' + (i === 0 ? "on" : "") + '" aria-label="Show photo ' + (i + 1) + '"></button>'; }).join("");
      var figs = $$("figure", slidesEl), btns = $$("button", dots), cur = 0, timer;
      function go(n) {
        figs[cur].classList.remove("on"); btns[cur].classList.remove("on");
        cur = (n + figs.length) % figs.length;
        figs[cur].classList.add("on"); void btns[cur].offsetWidth; btns[cur].classList.add("on");
        clearTimeout(timer); if (!reduce) timer = setTimeout(function () { go(cur + 1); }, 6000);
      }
      btns.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
      if (!reduce) timer = setTimeout(function () { go(1); }, 6000);
    }

    var total = STAYS.reduce(function (a, s) { return a + (s.reviews || 0); }, 0);
    $$("[data-total-reviews]").forEach(function (e) { e.dataset.count = total; e.textContent = total + "+"; });

    // Stay cards
    var grid = $("#stay-grid");
    if (grid) grid.innerHTML = STAYS.map(function (s, i) {
      var n = Math.min(count(s.slug), 5), imgs = "";
      for (var k = 1; k <= n; k++) imgs += '<img src="' + img(s.slug, k, true) + '" alt="' + (k === 1 ? esc(s.name) : "") + '" loading="lazy" decoding="async">';
      return '<article class="stay-card reveal" style="--d:' + i * 0.12 + 's"><a class="stay-media" href="' + s.slug + '.html" aria-label="' + esc(s.name) + '">' + imgs +
        '<span class="stay-tag">' + ico("tub") + esc(s.signature) + '</span>' + (s.pets ? '<span class="pet-tag" title="' + petsLabel(s.pets) + '">' + PAW + "Pet-friendly</span>" : "") +
        '<span class="stay-count">' + ico("camera") + count(s.slug) + " photos</span></a>" +
        '<div class="stay-body"><span class="loc">' + ico("pin") + esc(s.locality) + "</span><h3>" + esc(s.short) + "</h3><p>" + esc(s.intro) + "</p>" + factsHTML(s) +
        '<div class="stay-actions"><a class="btn btn-ghost btn-sm" href="' + s.slug + '.html">View stay</a>' + (S.whatsapp ? '<a class="btn btn-sm btn-wa" href="' + waLink(bookMsg(s)) + '" target="_blank" rel="noopener">' + WA + "Book direct</a>" : "") + "</div>" +
        '<a class="alt-book" href="' + s.airbnb + '" target="_blank" rel="noopener">or book on Airbnb ' + ico("arrow") + "</a></div></article>";
    }).join("");
    // Card hover slideshow
    $$(".stay-card").forEach(function (card) {
      var imgs = $$(".stay-media img", card), i = 0, t;
      if (imgs.length < 2 || reduce) return;
      card.addEventListener("mouseenter", function () {
        t = setInterval(function () { imgs[i].classList.remove("show"); i = (i + 1) % imgs.length; imgs[i].classList.add("show"); }, 1100);
      });
      card.addEventListener("mouseleave", function () { clearInterval(t); imgs[i].classList.remove("show"); i = 0; });
    });

    // Pet-friendly section: one chip per stay with its pet limit
    var pets = $("#pet-stays");
    if (pets) pets.innerHTML = STAYS.filter(function (s) { return s.pets; }).map(function (s, i) {
      return '<a class="pet-chip reveal" style="--d:' + (0.15 + i * 0.1) + 's" href="' + s.slug + '.html"><img src="' + img(s.slug, 1, true) + '" alt="" loading="lazy">' +
        "<span><b>" + esc(s.short) + "</b><small>" + PAW + petsLabel(s.pets) + "</small></span></a>";
    }).join("");

    // Guest reviews
    var rc = $("#review-cards");
    if (rc && S.reviews && S.reviews.length) {
      var tones = ["#6e4619", "#a86f2e", "#2f4a3a", "#8a5a2b", "#5c4a36"];
      rc.innerHTML = S.reviews.map(function (r, i) {
        var stars = ""; for (var k = 0; k < 5; k++) stars += '<span class="' + (k < r.stars ? "on" : "") + '" style="--s:' + (k * 0.08 + 0.3) + 's">★</span>';
        return '<figure class="review-card reveal' + (i === 0 ? " featured" : "") + '" style="--d:' + i * 0.12 + 's">' +
          '<div class="rv-stars" aria-label="' + r.stars + ' out of 5 stars">' + stars + "</div>" +
          "<blockquote>" + esc(r.text) + "</blockquote>" +
          '<figcaption><span class="rv-avatar" style="background:' + tones[i % tones.length] + '">' + esc(r.name.charAt(0)) + "</span>" +
          "<span><b>" + esc(r.name) + "</b><small>" + (r.source === "google" ? "Google review" : "Airbnb review") + "</small></span>" +
          (r.source === "google" ? '<svg class="rv-g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>' : "") +
          "</figcaption></figure>";
      }).join("");
      ["#g-read", "#g-write"].forEach(function (id) { var a = $(id); if (a) a.href = S.googleProfile; });
    } else if ($("#reviews")) { $("#reviews").hidden = true; }

    var occ = $("#occasions");
    if (occ) occ.innerHTML = S.occasions.map(function (o, i) {
      return '<div class="occ reveal" style="--d:' + i * 0.1 + 's"><div class="ico">' + ico(o.icon) + "</div><h3>" + esc(o.title) + "</h3><p>" + esc(o.text) + "</p></div>";
    }).join("");

    // Photo strip (two rows scrolling opposite ways)
    var strip = $("#strip");
    if (strip) {
      // Take photos round-robin from each stay so every row mixes all three.
      var all = [];
      for (var k = 1; k <= 10; k++) STAYS.forEach(function (s) { if (k <= count(s.slug)) all.push(img(s.slug, k, true)); });
      var rows = [all.filter(function (_, i) { return i % 2 === 0; }), all.filter(function (_, i) { return i % 2 === 1; })];
      strip.innerHTML = rows.map(function (r, ri) {
        var h = r.map(function (src) { return '<img src="' + src + '" alt="" loading="lazy" decoding="async">'; }).join("");
        return '<div class="strip-row' + (ri ? " rev" : "") + '">' + h + h + "</div>";
      }).join("");
    }

    var near = $("#nearby");
    if (near) near.innerHTML = "<ul>" + S.nearby.map(function (n, i) {
      return '<li class="reveal" style="--d:' + i * 0.08 + 's"><span class="pin">' + ico("pin") + "</span><span><b>" + esc(n.name) + "</b><small>" + esc(n.note) + "</small></span>" + (n.dist ? '<span class="dist"><b>' + esc(n.dist) + "</b><small>" + esc(n.time) + "</small></span>" : "") + "</li>";
    }).join("") + "</ul>";

    var faq = $("#faq-list");
    if (faq) faq.innerHTML = S.faqs.map(function (f, i) {
      return '<details class="reveal" style="--d:' + i * 0.06 + 's"' + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");

    var wa = waLink("Hi IndiTrail Stays! I'd like to book a stay directly. Check-in: __ Check-out: __ Guests: __");
    $$("[data-wa]").forEach(function (a) { if (wa) { a.href = wa; } else { a.hidden = true; } });
  }

  /* ---------- Stay page ---------- */
  function stayPage(slug) {
    var s = stayBy(slug), root = $("#stay-root"); if (!s || !root) return;
    var n = count(slug), sizes = PHOTOS[slug] || [];
    var gallery = "";
    for (var k = 1; k <= n; k++) {
      var wh = sizes[k - 1] || [4, 3];
      gallery += '<button data-i="' + (k - 1) + '" aria-label="Open photo ' + k + ' of ' + n + '"><img src="' + img(slug, k, true) + '" width="' + wh[0] + '" height="' + wh[1] + '" alt="' + esc(s.short) + " photo " + k + '" loading="lazy" decoding="async"></button>';
    }
    var others = STAYS.filter(function (o) { return o.slug !== slug; });
    root.innerHTML =
      '<section class="stay-hero"><img src="' + img(slug, 1) + '" alt="' + esc(s.name) + '" fetchpriority="high"><div class="wrap">' +
      '<div class="crumbs"><a href="index.html">Home</a><span>/</span><a href="index.html#stays">Stays</a><span>/</span><span>' + esc(s.short) + "</span></div>" +
      '<span class="eyebrow">' + esc(s.signature) + "</span><h1>" + esc(s.name) + "</h1>" + factsHTML(s) + "</div></section>" +
      '<section class="section"><div class="wrap stay-layout"><div class="stay-main">' +
      '<div class="reveal"><p class="big">' + esc(s.intro) + "</p></div>" +
      '<div class="reveal"><h2>The space</h2>' + s.description.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      '<div class="reveal"><h2>Highlights</h2><div class="hl-grid">' + s.highlights.map(function (h) { return '<div class="hl">' + ico("check") + "<span>" + esc(h) + "</span></div>"; }).join("") + "</div></div>" +
      '<div class="reveal"><h2>What this place offers</h2><ul class="am-list">' + s.amenities.concat(s.pets ? ["Pets allowed"] : []).map(function (a) { var k = amenityIcon(a); return "<li>" + (k === "paw" ? PAW : ico(k)) + esc(a) + "</li>"; }).join("") + "</ul></div>" +
      (s.pets ? '<div class="pet-banner reveal"><span class="pet-emoji" aria-hidden="true">🐶</span><div><h3>Fur babies welcome 🐾</h3><p>' + esc(s.short) + " is pet-friendly: " + petsLabel(s.pets).toLowerCase() +
        ". Just mention your pet when you book and bring the whole family along.</p></div></div>" : "") +
      (function () { var rs = (S.reviews || []).filter(function (r) { return r.stay === slug; }); if (!rs.length) return "";
        return '<div class="reveal"><h2>What guests say</h2><div class="stay-reviews">' + rs.map(function (r) { return '<figure class="review-card"><div class="rv-stars">' + new Array(r.stars + 1).join('<span class="on">★</span>') + '</div><blockquote>' + esc(r.text) + '</blockquote><figcaption><b>' + esc(r.name) + '</b></figcaption></figure>'; }).join('') + '</div></div>'; })() +
      '<div><h2 class="reveal">Photo gallery <small style="font:500 16px var(--body);color:var(--muted)">' + n + ' photos</small></h2><div class="gallery" id="gallery">' + gallery + "</div></div>" +
      '<div class="reveal"><h2>Where you\'ll be</h2><p>' + esc(s.locality) + ", Gurugram, close to Cyber Hub, Golf Course Road and Galleria Market. The exact address is shared after booking.</p></div>" +
      '</div><aside class="book-card"><h3>' + esc(s.short) + '</h3><p class="sub">' + esc(s.type) + " · " + esc(s.locality) + "</p>" +
      (s.reviews ? '<a class="reviews-pill" href="' + s.airbnb + '#reviews" target="_blank" rel="noopener">' + ico("star") + s.reviews + " guest reviews on Airbnb</a>" : "") +
      (s.pets ? '<span class="reviews-pill pet-pill">' + PAW + "Pet-friendly · " + petsLabel(s.pets).toLowerCase() + "</span>" : "") +
      factsHTML(s) + '<p class="direct-tag">' + ico("check") + "Book direct with the host · quick replies</p>" + bookButtons(s) + '<p class="note">Prefer Airbnb? Live prices & availability are there too.</p></aside></div></section>' +
      '<section class="section stays-bg"><div class="wrap"><div class="section-head"><span class="eyebrow">More from IndiTrail</span><h2>You might also love</h2></div><div class="more-grid">' +
      others.map(function (o, i) {
        return '<article class="stay-card reveal" style="--d:' + i * 0.1 + 's"><a class="stay-media" href="' + o.slug + '.html" style="aspect-ratio:16/10"><img src="' + img(o.slug, 1, true) + '" alt="' + esc(o.name) + '" loading="lazy"><span class="stay-tag">' + ico("tub") + esc(o.signature) + "</span>" + (o.pets ? '<span class="pet-tag">' + PAW + "Pet-friendly</span>" : "") + "</a>" +
          '<div class="stay-body"><h3>' + esc(o.short) + "</h3>" + factsHTML(o) + '<div class="stay-actions"><a class="btn btn-ghost btn-sm" href="' + o.slug + '.html">View stay ' + ico("arrow") + "</a></div></div></article>";
      }).join("") + "</div></div></section>" +
      '<div class="mobile-book"><div><b>' + esc(s.short) + "</b><small>" + s.guests + " guests · private jacuzzi" + (s.pets ? " · 🐾 pets ok" : "") + "</small></div>" +
      '<div class="mb-actions">' + (S.whatsapp ? '<a class="btn btn-sm btn-wa" href="' + waLink(bookMsg(s)) + '" target="_blank" rel="noopener">' + WA + "Book direct</a>" : "") +
      '<a class="mb-airbnb" href="' + s.airbnb + '" target="_blank" rel="noopener">or Airbnb</a></div></div>';

    // Hero parallax
    var heroImg = $(".stay-hero > img");
    if (heroImg && !reduce) window.addEventListener("scroll", function () {
      var y = window.scrollY; if (y < window.innerHeight) heroImg.style.transform = "translate3d(0," + y * 0.25 + "px,0)";
    }, { passive: true });

    lightbox(slug, n);
  }

  /* ---------- Lightbox ---------- */
  function lightbox(slug, n) {
    var lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
    var thumbs = ""; for (var k = 1; k <= n; k++) thumbs += '<button data-i="' + (k - 1) + '" aria-label="Photo ' + k + '"><img src="' + img(slug, k, true) + '" alt="" loading="lazy"></button>';
    lb.innerHTML = '<div class="lb-top"><span class="lb-count"></span><button class="lb-btn lb-close" aria-label="Close">' + ico("close") + "</button></div>" +
      '<div class="lb-stage"><img alt=""><button class="lb-btn lb-prev" aria-label="Previous photo">' + ico("left") + '</button><button class="lb-btn lb-next" aria-label="Next photo">' + ico("right") + "</button></div>" +
      '<div class="lb-thumbs">' + thumbs + "</div>";
    document.body.appendChild(lb);
    var stage = $(".lb-stage img", lb), countEl = $(".lb-count", lb), tbs = $$(".lb-thumbs button", lb), cur = 0, last;
    function show(i) {
      cur = (i + n) % n;
      stage.classList.add("swap");
      setTimeout(function () { stage.src = img(slug, cur + 1); stage.alt = "Photo " + (cur + 1); stage.onload = function () { stage.classList.remove("swap"); }; }, 140);
      countEl.textContent = cur + 1 + " / " + n;
      tbs.forEach(function (t, j) { t.classList.toggle("on", j === cur); });
      tbs[cur].scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
      // preload neighbours
      [cur + 1, cur - 1].forEach(function (j) { var p = new Image(); p.src = img(slug, ((j + n) % n) + 1); });
    }
    function open(i) { last = document.activeElement; lb.classList.add("open"); document.body.style.overflow = "hidden"; show(i); $(".lb-close", lb).focus(); }
    function close() { lb.classList.remove("open"); document.body.style.overflow = ""; if (last) last.focus(); }
    $$("#gallery button").forEach(function (b) { b.addEventListener("click", function () { open(+b.dataset.i); }); });
    tbs.forEach(function (b) { b.addEventListener("click", function () { show(+b.dataset.i); }); });
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", function () { show(cur - 1); });
    $(".lb-next", lb).addEventListener("click", function () { show(cur + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(cur + 1); if (e.key === "ArrowLeft") show(cur - 1);
    });
    var sx = null;
    $(".lb-stage", lb).addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    $(".lb-stage", lb).addEventListener("touchend", function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) show(cur + (dx < 0 ? 1 : -1)); sx = null;
    });
  }

  /* ---------- Scroll reveal + counters ---------- */
  function reveals() {
    var els = $$(".reveal, .reveal-img");
    if (!("IntersectionObserver" in window) || reduce) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in"); io.unobserve(en.target);
        $$("[data-count]", en.target).concat(en.target.dataset.count ? [en.target] : []).forEach(countUp);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }
  function countUp(el) {
    var to = +el.dataset.count, suffix = el.dataset.suffix || "", t0 = null;
    if (reduce || !to) return;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix; if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    header();
    var slug = document.body.dataset.stay;
    if (slug) stayPage(slug); else if (document.body.dataset.page !== "about") home();
    var wa = waLink("Hi IndiTrail Stays! I'd like to book a stay directly. Check-in: __ Check-out: __ Guests: __");
    $$("[data-wa]").forEach(function (a) { if (wa) { a.href = wa; } else { a.hidden = true; } });
    footer();
    reveals();
    // Lift the logo curtain once the first hero photo is ready (max 1.2s wait).
    var done = function () { document.documentElement.classList.add("loaded"); };
    var first = $(".hero-slides img, .stay-hero > img");
    if (first && !first.complete) first.addEventListener("load", function () { setTimeout(done, 250); });
    else setTimeout(done, 450);
    setTimeout(done, 1200);
  });
})();
