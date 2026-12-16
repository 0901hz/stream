(function () {
  var nav = document.querySelector("header nav");
  if (!nav || document.querySelector(".tabbar")) return;

  
  if (!nav.querySelector('a[href="radio.html"]')) {
    var ra = document.createElement("a");
    ra.href = "radio.html";
    ra.innerHTML = '라디오<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M7 3l9 4"/><path d="M15 13.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"/><path d="M6 12h5"/><path d="M6 15h5"/></svg>';
    var ch = nav.querySelector('a[href="streams.html"]');
    if (ch && ch.nextSibling) nav.insertBefore(ra, ch.nextSibling); else nav.appendChild(ra);
  }

  if (!nav.querySelector('a[href="votes.html"]')) {
    var vo = document.createElement("a");
    vo.href = "votes.html";
    vo.innerHTML = '투표<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3l8 -8"/><path d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9"/></svg>';
    var ch2 = nav.querySelector('a[href="streams.html"]');
    if (ch2 && ch2.nextSibling) nav.insertBefore(vo, ch2.nextSibling); else nav.appendChild(vo);
  }
  if (/votes\.html$/.test(location.pathname)) [].forEach.call(nav.querySelectorAll("a"), function (a) { a.classList.toggle("on", a.getAttribute("href") === "votes.html"); });

  [["link", { rel: "manifest", href: "manifest.webmanifest" }],
   ["meta", { name: "apple-mobile-web-app-capable", content: "yes" }],
   ["meta", { name: "mobile-web-app-capable", content: "yes" }],
   ["meta", { name: "apple-mobile-web-app-status-bar-style", content: "black" }],
   ["meta", { name: "apple-mobile-web-app-title", content: "정국음원정보팀" }],
   ["meta", { name: "theme-color", content: "#0b0b0d" }]].forEach(function (x) {
    var k = x[1].rel ? 'link[rel="' + x[1].rel + '"]' : 'meta[name="' + x[1].name + '"]';
    if (document.head.querySelector(k)) return;
    var el = document.createElement(x[0]);
    Object.keys(x[1]).forEach(function (a) { el.setAttribute(a, x[1][a]); });
    document.head.appendChild(el);
  });

  var IC = ["basic", "golden", "seven", "3d", "neverletgo", "prankstar"];
  function setIcon(k) {
    if (IC.indexOf(k) < 0) k = "basic";
    var touch = document.head.querySelector('link[rel="apple-touch-icon"]') || document.head.appendChild(Object.assign(document.createElement("link"), { rel: "apple-touch-icon" }));
    touch.href = k === "basic" ? "apple-touch-icon.png" : "icon-" + k + ".png";
    var mf = document.head.querySelector('link[rel="manifest"]');
    if (mf) mf.href = k === "basic" ? "manifest.webmanifest" : "manifest-" + k + ".webmanifest";
    var src = k === "basic" ? "icon-512.png" : "icon-" + k + ".png";
    var pv = document.getElementById("ipPrev"); if (pv) pv.src = src;
    [].forEach.call(document.querySelectorAll("#iconPick .ip-o"), function (b) { b.classList.toggle("on", b.dataset.ic === k); b.setAttribute("aria-pressed", b.dataset.ic === k ? "true" : "false"); });
  }
  var myIc = "basic"; try { myIc = localStorage.getItem("jkIcon") || "basic"; } catch (e) {}
  setTimeout(function () { setIcon(myIc); }, 0);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#iconPick .ip-o"); if (!b) return;
    try { localStorage.setItem("jkIcon", b.dataset.ic); } catch (er) {}
    setIcon(b.dataset.ic);
  });

  var logo = document.querySelector("header .logo");
  if (logo && !logo.querySelector("img")) { logo.classList.add("has-bun"); logo.insertAdjacentHTML("afterbegin", '<img src="ptr-bunny.png" alt="" width="20" height="20">'); }

  var top = document.querySelector("header");
  if (top && !top.querySelector(".thm")) {
    var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
    top.insertAdjacentHTML("beforeend", '<div class="thm" role="group" aria-label="화면 모드"><button type="button" data-t="light" aria-label="낮 모드">' + SUN + '</button><button type="button" data-t="dark" aria-label="밤 모드">' + MOON + "</button></div>");
    var thm = top.querySelector(".thm"), meta = document.querySelector('meta[name="theme-color"]');
    function setT(t) {
      if (t === "light") document.documentElement.setAttribute("data-theme", "light"); else document.documentElement.removeAttribute("data-theme");
      [].forEach.call(thm.children, function (b) { b.setAttribute("aria-pressed", b.dataset.t === t ? "true" : "false"); });
      if (meta) meta.content = t === "light" ? "#f2f2f5" : "#0b0b0d";
    }
    setT(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
    thm.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      try { localStorage.setItem("jkTheme", b.dataset.t); } catch (er) {}
      document.documentElement.classList.add("thm-anim"); setT(b.dataset.t);
      setTimeout(function () { document.documentElement.classList.remove("thm-anim"); }, 400);
    });
  }

  var vp = document.querySelector('meta[name="viewport"]');
  if (vp && !/viewport-fit/.test(vp.content)) vp.content += ", viewport-fit=cover";

  function label(a) { return (a.firstChild && a.firstChild.nodeType === 3 ? a.firstChild.textContent : a.textContent).trim(); }
  function icon(a) { var s = a.querySelector("svg"); return s ? s.outerHTML : ""; }

  var links = [].slice.call(nav.querySelectorAll("a"));

  var bar = document.createElement("div");
  bar.className = "tabbar scroll";
  bar.setAttribute("role", "navigation");
  bar.setAttribute("aria-label", "하단 메뉴");
  bar.innerHTML = '<i class="tb-pill" aria-hidden="true"></i>' + links.map(function (a) {
    var on = a.classList.contains("on");
    return '<a class="tb-i' + (on ? " on" : "") + '" href="' + a.getAttribute("href") + '"' + (on ? ' aria-current="page"' : "") + ">" + icon(a) + "<span>" + label(a) + "</span></a>";
  }).join("");
  document.body.appendChild(bar);

  var items = [].slice.call(bar.querySelectorAll(".tb-i")), pill = bar.querySelector(".tb-pill");
  pill.style.transition = "none";
  var run = 0, sliding = false;
  function slide(it, to, done) {
    var id = ++run, had = bar.classList.contains("has-pill");
    var now = had ? pill.getBoundingClientRect().left - bar.getBoundingClientRect().left - bar.clientLeft + bar.scrollLeft : it.offsetLeft;
    var s0 = bar.scrollLeft, t0 = null, MS = 260;
    place(it); sliding = true;
    var dx = now - it.offsetLeft;
    pill.style.transform = "translateX(" + dx + "px)";
    requestAnimationFrame(function step(t) {
      if (id !== run) return;
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / MS), e = 1 - Math.pow(1 - k, 3);
      pill.style.transform = "translateX(" + dx * (1 - e) + "px)";
      bar.scrollLeft = s0 + (to - s0) * e;
      if (k < 1) return requestAnimationFrame(step);
      sliding = false; done();
    });
  }
  function place(it) {
    bar.classList.toggle("has-pill", !!it);
    pill.style.transform = "none";
    if (it) { pill.style.left = it.offsetLeft + "px"; pill.style.width = it.offsetWidth + "px"; }
  }
  var cur = items.filter(function (b) { return b.classList.contains("on"); })[0];
  try { bar.scrollLeft = +sessionStorage.getItem("tbX") || 0; } catch (e) {}
  if (cur) {
    place(cur);
    var want = Math.max(0, Math.min(bar.scrollWidth - bar.clientWidth, cur.offsetLeft - (bar.clientWidth - cur.offsetWidth) / 2));
    if (Math.abs(want - bar.scrollLeft) > 2) requestAnimationFrame(function () { bar.scrollTo({ left: want, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
  }
  function edge() { bar.classList.toggle("end", bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 4); }
  edge();
  bar.addEventListener("scroll", function () { edge(); if (sliding) return; try { sessionStorage.setItem("tbX", bar.scrollLeft); } catch (e) {} }, { passive: true });
  addEventListener("resize", function () { place(bar.querySelector(".tb-i.on")); });
  addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    run++; sliding = false;
    items.forEach(function (b) { b.classList.toggle("on", b === cur); });
    place(cur);
    if (cur) bar.scrollLeft = cur.offsetLeft - (bar.clientWidth - cur.offsetWidth) / 2;
  });
  items.forEach(function (it) {
    it.addEventListener("pointerdown", function () { it.classList.remove("pop"); void it.offsetWidth; it.classList.add("pop"); });
    it.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || it.classList.contains("on")) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      items.forEach(function (b) { b.classList.toggle("on", b === it); });
      var w2 = Math.max(0, Math.min(bar.scrollWidth - bar.clientWidth, it.offsetLeft - (bar.clientWidth - it.offsetWidth) / 2));
      try { sessionStorage.setItem("tbX", w2); } catch (er) {}
      slide(it, w2, function () { location.href = it.href; });
    });
  });
})();

(function () {
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var seen = {};
  function prevOf(cell, now) {
    var t = (cell.querySelector("span") || {}).textContent || "";
    var m = t.match(/([▲▼])\s*(\d+)/);
    return m ? now + (m[1] === "▲" ? +m[2] : -m[2]) : now;
  }
  function col(d) { return d === "" ? 0 : +d + 1; }
  function roll(b) {
    var cell = b.parentNode, tn = b.firstChild;
    if (!tn || tn.nodeType !== 3 || !/^\d+$/.test(tn.textContent.trim())) return;
    var now = +tn.textContent.trim();
    var card = cell.closest(".ma-card, .nc-song");
    var key = (card ? (card.querySelector("h3, .nc-t, b") || card).textContent : "") + "|" + ((cell.querySelector("small") || {}).textContent || "");
    var from = key in seen ? seen[key] : prevOf(cell, now);
    seen[key] = now;
    if (from === now || from < 1) return;
    var a = String(now), p = String(from);
    if (p.length > a.length) p = "1".repeat(a.length);
    while (p.length < a.length) p = " " + p;
    var od = document.createElement("span");
    od.className = "od";
    od.setAttribute("aria-label", a);
    od.innerHTML = a.split("").map(function (d, i) {
      return '<span class="od-c" data-a="' + col(p[i].trim()) + '" data-b="' + col(d) + '"><span></span>' + "0123456789".split("").map(function (n) { return "<span>" + n + "</span>"; }).join("") + "</span>";
    }).join("");
    tn.replaceWith(od);
    var cs = od.querySelectorAll(".od-c");
    cs.forEach(function (c) { c.style.transform = "translateY(" + -c.dataset.a * 1.15 + "em)"; });
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      cs.forEach(function (c, i) { c.style.transitionDelay = i * 60 + "ms"; c.style.transform = "translateY(" + -c.dataset.b * 1.15 + "em)"; });
    }); });
  }

  function skel() {
    document.querySelectorAll(".now-wait, .lv-empty").forEach(function (el) {
      el.classList.toggle("sk", /^불러오는/.test(el.textContent.trim()));
    });
  }

  var busy = false;
  function scan() {
    busy = false;
    skel();
    if (!calm) document.querySelectorAll(".ma-c.on > b:not([data-od]), .nc.on > b:not([data-od])").forEach(function (b) { b.setAttribute("data-od", ""); roll(b); });
    pillGo();
  }
  new MutationObserver(function () { if (!busy) { busy = true; requestAnimationFrame(scan); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-current", "hidden"] });

  var gts = [].slice.call(document.querySelectorAll(".gt:not(.gt-svc)"));
  gts.forEach(function (g) { g.classList.add("glass"); });
  if (gts.length) addEventListener("resize", pillGo);
  function pillGo() {
    gts.forEach(function (g) {
      var p = g.querySelector(":scope > .gt-pill");
      if (!p) { p = document.createElement("div"); p.className = "gt-pill"; p.setAttribute("aria-hidden", "true"); g.insertBefore(p, g.firstChild); }
      var a = g.querySelector('a[aria-current="page"]');
      p.style.opacity = a ? 1 : 0;
      if (!a || !a.offsetWidth) return;
      var moved = p.dataset.at !== a.getAttribute("href");
      p.dataset.at = a.getAttribute("href");
      p.style.left = a.offsetLeft + "px"; p.style.top = a.offsetTop + "px";
      p.style.width = a.offsetWidth + "px"; p.style.height = a.offsetHeight + "px";
      if (moved && g.scrollWidth > g.clientWidth) g.scrollTo({ left: a.offsetLeft - 24, behavior: calm ? "auto" : "smooth" });
    });
  }
  scan();
})();

(function () {
  var app = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (!app) return;
  document.documentElement.style.overscrollBehaviorY = "none";
  document.body.style.overscrollBehaviorY = "none";
  var ind = document.createElement("div");
  ind.className = "ptr"; ind.setAttribute("aria-hidden", "true");
  ind.innerHTML = '<img src="ptr-bunny.png" alt="" width="34" height="34">';
  document.body.appendChild(ind);
  var y0 = null, d = 0, MAX = 90, GO = 64;
  addEventListener("touchstart", function (e) { y0 = scrollY <= 0 && e.touches.length === 1 ? e.touches[0].clientY : null; d = 0; }, { passive: true });
  addEventListener("touchmove", function (e) {
    if (y0 === null) return;
    d = Math.max(0, Math.min(MAX, (e.touches[0].clientY - y0) * 0.5));
    if (d <= 0) return;
    ind.style.transition = "none";
    ind.style.transform = "translate(-50%," + (d - 50) + "px) rotate(" + Math.sin(d / 9) * 10 + "deg)";
    ind.style.opacity = Math.min(1, d / GO);
    ind.classList.toggle("ready", d >= GO);
  }, { passive: true });
  addEventListener("touchend", function () {
    if (y0 === null) return;
    y0 = null; ind.style.transition = "";
    if (d >= GO) { ind.classList.add("spin"); ind.style.transform = "translate(-50%,24px)"; setTimeout(function () { location.reload(); }, 250); }
    else { ind.style.transform = "translate(-50%,-50px)"; ind.style.opacity = 0; }
  }, { passive: true });
})();
