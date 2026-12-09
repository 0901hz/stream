(function () {
  var nav = document.querySelector("header nav");
  if (!nav || document.querySelector(".tabbar")) return;

  var MAIN = ["index.html", "guide.html", "streams.html", "radio.html"];   // 하단 4칸 (유튜브는 더보기로)

  // 라디오 신청 페이지: 모든 페이지 메뉴(PC 위쪽 메뉴 · 모바일 더보기)에 넣어요
  if (!nav.querySelector('a[href="radio.html"]')) {
    var ra = document.createElement("a");
    ra.href = "radio.html";
    ra.innerHTML = '라디오<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z"/><path d="M7 3l9 4"/><path d="M15 13.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0"/><path d="M6 12h5"/><path d="M6 15h5"/></svg>';
    var ch = nav.querySelector('a[href="streams.html"]');   // 차트 바로 다음 자리
    if (ch && ch.nextSibling) nav.insertBefore(ra, ch.nextSibling); else nav.appendChild(ra);
  }

  var vp = document.querySelector('meta[name="viewport"]');
  if (vp && !/viewport-fit/.test(vp.content)) vp.content += ", viewport-fit=cover";

  function file(a) { return (a.getAttribute("href") || "").split("#")[0].split("?")[0]; }
  function label(a) { return (a.firstChild && a.firstChild.nodeType === 3 ? a.firstChild.textContent : a.textContent).trim(); }
  function icon(a) { var s = a.querySelector("svg"); return s ? s.outerHTML : ""; }

  var links = [].slice.call(nav.querySelectorAll("a"));
  var main = MAIN.map(function (f) { return links.filter(function (a) { return file(a) === f; })[0]; }).filter(Boolean);
  var more = links.filter(function (a) { return main.indexOf(a) < 0; });
  var moreOn = more.some(function (a) { return a.classList.contains("on"); });

  var bar = document.createElement("div");
  bar.className = "tabbar";
  bar.setAttribute("role", "navigation");
  bar.setAttribute("aria-label", "하단 메뉴");
  bar.innerHTML = main.map(function (a) {
    var on = a.classList.contains("on");
    return '<a class="tb-i' + (on ? " on" : "") + '" href="' + a.getAttribute("href") + '"' + (on ? ' aria-current="page"' : "") + ">" + icon(a) + "<span>" + label(a) + "</span></a>";
  }).join("") +
    '<button type="button" class="tb-i' + (moreOn ? " on" : "") + '" aria-haspopup="true" aria-expanded="false" aria-controls="tbSheet">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg><span>더보기</span></button>';

  var sheet = document.createElement("div");
  sheet.className = "tb-sheet";
  sheet.id = "tbSheet";
  sheet.innerHTML = more.map(function (a) {
    return '<a href="' + a.getAttribute("href") + '"' + (a.classList.contains("on") ? ' class="on" aria-current="page"' : "") + ">" + icon(a) + label(a) + "</a>";
  }).join("");

  document.body.appendChild(sheet);
  document.body.appendChild(bar);

  // 유리 알약: 지금 탭 자리에 두고, 다른 탭을 누르면 그 칸으로 튕기며 이동한 뒤 페이지를 열어요
  var items = [].slice.call(bar.querySelectorAll(".tb-i"));
  var pill = document.createElement("i");
  pill.className = "tb-pill";
  pill.setAttribute("aria-hidden", "true");
  bar.style.setProperty("--n", items.length);
  function place(i) { bar.style.setProperty("--i", i); bar.classList.toggle("has-pill", i >= 0); }
  place(items.findIndex(function (b) { return b.classList.contains("on"); }));
  bar.insertBefore(pill, bar.firstChild);
  items.forEach(function (it, i) {
    it.addEventListener("pointerdown", function () { it.classList.remove("pop"); void it.offsetWidth; it.classList.add("pop"); });
    if (it.tagName !== "A") return;
    it.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || it.classList.contains("on")) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      items.forEach(function (b) { b.classList.toggle("on", b === it); });
      place(i);
      setTimeout(function () { location.href = it.href; }, 280);
    });
  });

  var btn = bar.querySelector("button");
  function set(open) {
    sheet.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function (e) { e.stopPropagation(); set(!sheet.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (!sheet.contains(e.target)) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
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
