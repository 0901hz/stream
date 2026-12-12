(function () {
  var nav = document.querySelector("header nav");
  if (!nav || document.querySelector(".tabbar")) return;

  
  // 라디오 신청 페이지: 모든 페이지 메뉴(PC 위쪽 메뉴 · 모바일 더보기)에 넣어요
  if (!nav.querySelector('a[href="radio.html"]')) {
    var ra = document.createElement("a");
    ra.href = "radio.html";
    ra.innerHTML = '라디오<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M7 3l9 4"/><path d="M15 13.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"/><path d="M6 12h5"/><path d="M6 15h5"/></svg>';
    var ch = nav.querySelector('a[href="streams.html"]');   // 차트 바로 다음 자리
    if (ch && ch.nextSibling) nav.insertBefore(ra, ch.nextSibling); else nav.appendChild(ra);
  }

  // 라이트 / 다크 모드 전환 버튼 (머리글 오른쪽). 고른 값은 기억해요
  var topBar = document.querySelector("header .top");
  if (topBar && !topBar.querySelector(".md-tg")) {
    var tg = document.createElement("button");
    tg.type = "button"; tg.className = "md-tg"; tg.setAttribute("aria-label", "화면 모드 바꾸기");
    tg.innerHTML = '<i class="l" aria-hidden="true">☀</i><i class="d" aria-hidden="true">☾</i>';
    tg.addEventListener("click", function () {
      var light = document.documentElement.dataset.theme !== "light";
      if (light) document.documentElement.dataset.theme = "light"; else delete document.documentElement.dataset.theme;
      try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
      var mc = document.querySelector('meta[name="theme-color"]'); if (mc) mc.content = light ? "#f4f4f6" : "#0b0b0d";
    });
    topBar.appendChild(tg);
  }

  // 음악방송 투표 페이지: 차트와 라디오 사이
  if (!nav.querySelector('a[href="votes.html"]')) {
    var vo = document.createElement("a");
    vo.href = "votes.html";
    vo.innerHTML = '투표<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3l8 -8"/><path d="M20 12v6a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h9"/></svg>';
    var ch2 = nav.querySelector('a[href="streams.html"]');
    if (ch2 && ch2.nextSibling) nav.insertBefore(vo, ch2.nextSibling); else nav.appendChild(vo);
  }
  if (/votes\.html$/.test(location.pathname)) [].forEach.call(nav.querySelectorAll("a"), function (a) { a.classList.toggle("on", a.getAttribute("href") === "votes.html"); });   // 투표 페이지에서는 투표만 켜요

  // 홈 화면에 추가하면 주소창 없이 앱처럼 열려요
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

  // 홈 화면 아이콘: 스밍준비 8단계에서 고른 아이콘으로 (이 폰에만 기억)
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
  setTimeout(function () { setIcon(myIc); }, 0);   // manifest 줄이 만들어진 다음에
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#iconPick .ip-o"); if (!b) return;
    try { localStorage.setItem("jkIcon", b.dataset.ic); } catch (er) {}
    setIcon(b.dataset.ic);
  });

  // 사이트 이름 앞에 금색 토끼
  var logo = document.querySelector("header .logo");
  if (logo && !logo.querySelector("img")) { logo.classList.add("has-bun"); logo.insertAdjacentHTML("afterbegin", '<img src="ptr-bunny.png" alt="" width="20" height="20">'); }

  var vp = document.querySelector('meta[name="viewport"]');
  if (vp && !/viewport-fit/.test(vp.content)) vp.content += ", viewport-fit=cover";

  function file(a) { return (a.getAttribute("href") || "").split("#")[0].split("?")[0]; }
  function label(a) { return (a.firstChild && a.firstChild.nodeType === 3 ? a.firstChild.textContent : a.textContent).trim(); }
  function icon(a) { var s = a.querySelector("svg"); return s ? s.outerHTML : ""; }

  // 하단 탭: 메뉴 전부를 한 줄에 두고 옆으로 밀어서 봐요 (더보기 없음)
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

  // 유리 알약: 지금 탭 자리에 두고, 다른 탭을 누르면 그 칸으로 튕기며 이동한 뒤 페이지를 열어요
  var items = [].slice.call(bar.querySelectorAll(".tb-i")), pill = bar.querySelector(".tb-pill");
  function place(it) {
    bar.classList.toggle("has-pill", !!it);
    if (it) { pill.style.left = it.offsetLeft + "px"; pill.style.width = it.offsetWidth + "px"; }
  }
  var cur = items.filter(function (b) { return b.classList.contains("on"); })[0];
  try { bar.scrollLeft = +sessionStorage.getItem("tbX") || 0; } catch (e) {}
  if (cur) {
    pill.style.transition = "none"; place(cur); void pill.offsetWidth; pill.style.transition = "";
    // 지금 탭이 가운데 오도록 한 칸씩 부드럽게 밀어 줘요 (가이드 위쪽 탭처럼)
    var want = Math.max(0, Math.min(bar.scrollWidth - bar.clientWidth, cur.offsetLeft - (bar.clientWidth - cur.offsetWidth) / 2));
    if (Math.abs(want - bar.scrollLeft) > 2) requestAnimationFrame(function () { bar.scrollTo({ left: want, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
  }
  function edge() { bar.classList.toggle("end", bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 4); }
  edge();
  bar.addEventListener("scroll", function () { edge(); try { sessionStorage.setItem("tbX", bar.scrollLeft); } catch (e) {} }, { passive: true });
  addEventListener("resize", function () { place(bar.querySelector(".tb-i.on")); });
  items.forEach(function (it) {
    it.addEventListener("pointerdown", function () { it.classList.remove("pop"); void it.offsetWidth; it.classList.add("pop"); });
    it.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || it.classList.contains("on")) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      items.forEach(function (b) { b.classList.toggle("on", b === it); });
      place(it);
      var w2 = Math.max(0, Math.min(bar.scrollWidth - bar.clientWidth, it.offsetLeft - (bar.clientWidth - it.offsetWidth) / 2));
      bar.scrollTo({ left: w2, behavior: "smooth" });
      try { sessionStorage.setItem("tbX", w2); } catch (er) {}
      setTimeout(function () { location.href = it.href; }, 280);
    });
  });
})();


// ── 사이트 다듬기: 숫자 굴러가기 · 로딩 막대 · 차트 종류 탭 알약 ──
(function () {
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1) 순위 숫자 굴러가기: 처음 보일 때(이전 순위 → 지금)와 순위가 바뀐 칸만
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

  // 2) "불러오는 중..." 글자 → 반짝이는 막대 (글자가 바뀌면 막대도 사라져요)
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

  // 3) 위쪽 분류 탭(차트 종류 · 가이드 · 앨범 · 기록 · 무대): 유리 알약이 미끄러져 이동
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


// ── 홈 화면 앱으로 열었을 때: 맨 위에서 아래로 당기면 새로고침 ──
(function () {
  var app = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (!app) return;   // 브라우저에서는 브라우저 새로고침을 써요
  var ind = document.createElement("div");
  ind.className = "ptr"; ind.setAttribute("aria-hidden", "true");
  ind.innerHTML = '<img src="ptr-bunny.png" alt="" width="34" height="34">';   // 금색 토끼
  document.body.appendChild(ind);
  var y0 = null, d = 0, MAX = 90, GO = 64;
  addEventListener("touchstart", function (e) { y0 = scrollY <= 0 && e.touches.length === 1 ? e.touches[0].clientY : null; d = 0; }, { passive: true });
  addEventListener("touchmove", function (e) {
    if (y0 === null) return;
    d = Math.max(0, Math.min(MAX, (e.touches[0].clientY - y0) * 0.5));
    if (d <= 0) return;
    ind.style.transition = "none";
    ind.style.transform = "translate(-50%," + (d - 50) + "px) rotate(" + Math.sin(d / 9) * 10 + "deg)";   // 당기는 동안 살랑살랑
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
