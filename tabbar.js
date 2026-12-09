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
