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

  // 안드로이드 크롬에서 홈 화면에 앱으로 설치되게 (sw.js)
  if ("serviceWorker" in navigator && /Android/i.test(navigator.userAgent)) navigator.serviceWorker.register("sw.js").catch(function () {});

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
    top.insertAdjacentHTML("beforeend", '<div class="thm" role="group" aria-label="화면 모드"><button type="button" data-t="light" aria-label="지금 낮 모드, 누르면 밤 모드">' + SUN + '</button><button type="button" data-t="dark" aria-label="지금 밤 모드, 누르면 낮 모드">' + MOON + "</button></div>");
    var thm = top.querySelector(".thm"), meta = document.querySelector('meta[name="theme-color"]');
    function setT(t) {
      if (t === "light") document.documentElement.setAttribute("data-theme", "light"); else document.documentElement.removeAttribute("data-theme");
      [].forEach.call(thm.querySelectorAll("[data-t]"), function (b) { b.setAttribute("aria-pressed", b.dataset.t === t ? "true" : "false"); });
      if (meta) meta.content = t === "light" ? "#f2f2f5" : "#0b0b0d";
    }
    setT(document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");
    thm.addEventListener("click", function (e) {
      var b = e.target.closest("[data-t]"); if (!b) return;
      var t = b.dataset.t === "light" ? "dark" : "light";   // 지금 모드 버튼 하나만 보이고, 누르면 반대로 바뀌어요
      try { localStorage.setItem("jkTheme", t); } catch (er) {}
      document.documentElement.classList.add("thm-anim"); setT(t);
      setTimeout(function () { document.documentElement.classList.remove("thm-anim"); }, 400);
    });
  }

  var vp = document.querySelector('meta[name="viewport"]');
  if (vp && !/viewport-fit/.test(vp.content)) vp.content += ", viewport-fit=cover";

  function label(a) { return (a.firstChild && a.firstChild.nodeType === 3 ? a.firstChild.textContent : a.textContent).trim(); }
  function icon(a) { var s = a.querySelector("svg"); return s ? s.outerHTML : ""; }

  var links = [].slice.call(nav.querySelectorAll("a"));

  // 아래 메뉴 편집: 방문자가 고른 순서와 뺀 메뉴 (그 폰에만 저장돼요. 새로 생긴 메뉴는 맨 뒤에 나와요)
  var ALL = links.slice(), MY = null;
  function key(a) { return a.getAttribute("href"); }
  try { MY = JSON.parse(localStorage.getItem("jkTabs")); } catch (e) {}
  function split(m) {   // [보이는 메뉴, 뺀 메뉴]
    var on = m && m.on instanceof Array ? m.on : [], off = m && m.off instanceof Array ? m.off : [], rest = ALL.slice(1);
    var show = on.map(function (h) { return rest.filter(function (a) { return key(a) === h; })[0]; }).filter(function (a, i, l) { return a && l.indexOf(a) === i; });
    var hide = rest.filter(function (a) { return show.indexOf(a) < 0 && off.indexOf(key(a)) >= 0; });
    return [[ALL[0]].concat(show, rest.filter(function (a) { return show.indexOf(a) < 0 && hide.indexOf(a) < 0; })), hide];
  }
  links = split(MY)[0];

  var bar = document.createElement("div");
  bar.className = "tabbar scroll";
  bar.setAttribute("role", "navigation");
  bar.setAttribute("aria-label", "하단 메뉴");
  bar.innerHTML = '<i class="tb-pill" aria-hidden="true"></i>' + links.map(function (a) {
    var on = a.classList.contains("on");
    return '<a class="tb-i' + (on ? " on" : "") + '" href="' + a.getAttribute("href") + '"' + (on ? ' aria-current="page"' : "") + ">" + icon(a) + "<span>" + label(a) + "</span></a>";
  }).join("");
  document.head.appendChild(document.createElement("style")).textContent =
    ".thm.thm{padding:0;background:none!important;box-shadow:none}.thm.thm button{width:32px;height:32px}.thm.thm button[aria-pressed=false]{display:none}.thm.thm button[aria-pressed=true]{color:var(--text);background:var(--surface)!important;box-shadow:none!important}.thm.thm button svg{width:17px;height:17px}.thm.thm{gap:8px}.thm.thm .nbell{position:relative;color:var(--text);background:var(--surface);-webkit-tap-highlight-color:transparent}.nbell.on{color:#ffa726!important}.nbell.on::after{content:'';position:absolute;right:6px;top:5px;width:7px;height:7px;border-radius:50%;background:#30c463;box-shadow:0 0 0 2px var(--surface)}@media (min-width:761px){.has-bell body>header{padding-right:calc(max(24px,calc((100vw - 1072px)/2)) + 92px)!important}}" +
    ".tba-n{display:flex;align-items:center;gap:11px;width:100%;margin:10px 0 0;border:0;padding:13px 16px;border-radius:18px;background:var(--surface);color:inherit;font:inherit;font-size:var(--fs-card,14.5px);font-weight:600;text-align:left;cursor:pointer;appearance:none;-webkit-appearance:none}.tba-n svg{width:21px;height:21px;color:#ffa726}.tba-n em{margin-left:auto;font-style:normal;font-size:var(--fs-sub,12px);font-weight:500;color:var(--muted)}" +
    ".ntf-a,.ntf-t{--k:#25252a;--kt:#f4f4f6;--km:#a5a5ae;--kb:#3a3a41;position:fixed;box-sizing:border-box;color:var(--kt);background:var(--k);box-shadow:0 10px 34px rgba(0,0,0,.24);animation:ntfUp .25s}:root[data-theme=light] .ntf-a,:root[data-theme=light] .ntf-t{--k:#fff;--kt:#1c1c1e;--km:#66666e;--kb:#eeeef2}@keyframes ntfUp{from{opacity:0;transform:translateY(12px)}}@media (prefers-reduced-motion:reduce){.ntf-a,.ntf-t{animation:none}}" +
    ".ntf-a.ntf-a{inset:0;z-index:9990;display:grid;place-items:center;padding:24px;background:rgba(0,0,0,.5);box-shadow:none;animation:tbeIn .2s}.ntf-a>div{--kb:#eeeef2;box-sizing:border-box;width:100%;max-width:330px;padding:26px 20px 18px;border-radius:22px;background:#fff;color:#1c1c1e;text-align:center;box-shadow:0 14px 44px rgba(0,0,0,.3)}.ntf-a u{display:grid;place-items:center;width:56px;height:56px;margin:0 auto 13px;border-radius:17px;background:var(--kb);text-decoration:none}.ntf-a svg{width:26px;height:26px}.ntf-a b{display:block;font-size:18px;font-weight:700;word-break:keep-all}.ntf-a small{display:block;margin-top:4px;font-size:14px;color:#66666e}.ntf-a p{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:18px 0 0}.ntf-m p{grid-template-columns:1fr}.ntf-a .ntf-d{margin-top:6px;font-size:16px;font-weight:700;color:#1c1c1e}.ntf-a .ntf-g{margin-top:10px;line-height:1.55;word-break:keep-all;text-wrap:balance}.ntf-a button{height:46px;padding:0;border:0;border-radius:13px;background:var(--kb);color:inherit;font:inherit;font-size:15px;font-weight:600;cursor:pointer}.ntf-a .y{background:#30c463;color:#fff;font-weight:700}" +
    ".ntf-t{z-index:9998;left:16px;right:16px;bottom:calc(100px + env(safe-area-inset-bottom));width:fit-content;max-width:calc(100vw - 32px);margin:0 auto;padding:12px 18px;border-radius:16px;font-size:14.5px;font-weight:600;text-align:center;word-break:keep-all}@media (min-width:601px){.ntf-t{bottom:28px}}" +
    ".ntf-r{display:flex;align-items:center;gap:12px;width:100%;padding:14px 0!important;text-align:left;border-top:1px solid var(--l)!important}.tbe-h + .ntf-r{margin-top:8px!important;border-top:0!important}.ntf-r b{display:block;font-size:14.5px;font-weight:700}.ntf-r small{display:block;margin-top:2px;font-size:12px;color:var(--m)}.ntf-r i{position:relative;flex:none;margin-left:auto;width:44px;height:26px;border-radius:99px;background:rgba(128,130,140,.45);transition:background .2s}.ntf-r i::after{content:'';position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s}.ntf-r[aria-checked=true] i{background:#30c463}.ntf-r[aria-checked=true] i::after{transform:translateX(18px)}.ntf-r:disabled{opacity:.5}.ntf-w{display:flex;gap:8px;margin:0 0 14px}.ntf-w input{flex:1;min-width:0;padding:11px 13px;border:1px solid var(--l);border-radius:12px;background:var(--c);color:var(--t);font:inherit;font-size:16px}.ntf-w button{flex:none;padding:0 14px!important;border-radius:12px!important;background:var(--c)!important;color:var(--t);font-size:13px;font-weight:700}.ntf-w button[type=submit]{background:#30c463!important;color:#fff}.ntf-m{margin:12px 0 0;padding:12px 14px;border-radius:14px;background:var(--c);font-size:13px;line-height:1.6;color:var(--m);word-break:keep-all}.ntf-m b{color:var(--t)}.ntf-s{display:flex;gap:11px;align-items:center;margin-top:12px;font-size:14px;font-weight:600}.ntf-s u{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--c);font-size:12.5px;text-decoration:none}" +
    // 전체 버튼과 전체 메뉴 화면 (글씨 크기는 style.css 의 --fs-sec, --fs-card, --fs-sub 를 따라가요)
    ".tb-all,.tba{display:none}@media (max-width:600px){.tabbar.scroll{--tw:calc((100vw - 33px)/5);right:calc(16px + var(--tw));padding-right:0;scroll-snap-type:x mandatory;scroll-padding-left:5px;-webkit-mask-image:none;mask-image:none}.tabbar.scroll .tb-i{flex:0 0 var(--tw);scroll-snap-align:start}.tabbar.scroll.few .tb-i{flex:1 0 var(--tw)}.tabbar.scroll.go{scroll-snap-type:none}" +
    ".tb-all{position:fixed;z-index:91;right:16px;bottom:calc(8px + var(--safe-b,0px));width:calc((100vw - 33px)/5);height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;margin:0;border:0;padding:0;background:none;appearance:none;-webkit-appearance:none;cursor:pointer;font-family:inherit;color:#b4b4bc;-webkit-tap-highlight-color:transparent;view-transition-name:taball}:root[data-theme=light] .tb-all{color:#34343a}.tb-all.on{color:#fff}:root[data-theme=light] .tb-all.on{color:#000}" +
    ".tb-all>svg{position:relative;z-index:1;width:20px;height:20px}.tb-all>span{position:relative;z-index:1}.tb-all::before{content:'';position:absolute;left:-1px;top:17px;bottom:17px;width:1px;background:rgba(140,140,150,.45)}.tb-all.on::before{display:none}.tb-all.on .tb-pill{display:block;left:0;top:5px;bottom:5px;width:100%;transform:none}.tb-all:focus-visible{outline:2px solid var(--accent);outline-offset:-4px;border-radius:26px}" +
    ".tba.on{display:block;position:fixed;z-index:88;left:0;right:0;bottom:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:22px 20px calc(96px + var(--safe-b,0px));background:var(--bg);color:var(--text);animation:tbeIn .18s}}" +
    ".tba *{box-sizing:border-box}.tba a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}.tba-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}.tba-h b{font-size:28px;font-weight:800;letter-spacing:-.02em;line-height:1.2}.tba-h button{appearance:none;-webkit-appearance:none;margin:0;border:0;padding:8px 14px;border-radius:99px;background:var(--surface);color:inherit;font:inherit;font-size:13px;font-weight:700;cursor:pointer}" +
    ".tba-q{display:grid;grid-template-columns:repeat(4,1fr);padding:4px;border-radius:18px;background:var(--surface)}.tba-q a{padding:12px 0 11px;text-align:center;font-size:var(--fs-sub,12px);font-weight:600;white-space:nowrap}.tba-q svg{display:block;width:24px;height:24px;margin:0 auto 8px}.tba-l{margin:20px 0 9px;font-size:var(--fs-sub,12px);font-weight:600;color:var(--muted)}.tba-r{display:flex;gap:7px}.tba-c{display:flex;align-items:center;height:34px;border-radius:99px;box-shadow:inset 0 0 0 1px var(--line)}.tba-c a{padding:8px 2px 8px 14px;font-size:13px;font-weight:600}.tba-c button{position:relative;appearance:none;-webkit-appearance:none;width:28px;height:34px;margin:0;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.tba-c button::before{content:'';position:absolute;left:5px;top:10px;width:14px;height:14px;border-radius:50%;background:var(--text);opacity:.13}.tba-c button::after{content:'';position:absolute;left:9px;top:14px;width:6px;height:6px;background:linear-gradient(45deg,transparent 42%,var(--muted) 42% 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,var(--muted) 42% 58%,transparent 58%)}" +
    ".tba-t{margin:22px 0 3px;font-size:var(--fs-sec,18px);font-weight:800;letter-spacing:-.01em}.tba-g{display:grid;grid-template-columns:1fr 1fr}.tba-g a{display:flex;align-items:center;gap:12px;height:48px;font-size:var(--fs-card,14.5px);font-weight:600}.tba-g svg{width:22px;height:22px;flex:none}.tba-g .on span::after{content:'';display:inline-block;width:5px;height:5px;margin:0 0 3px 6px;border-radius:50%;background:var(--accent)}" +
    ".tbe{--b:#1a1b1f;--t:#f3f3f5;--m:#9a9ea8;--c:#26282e;--l:rgba(255,255,255,.13);--k:#fff;--kt:#0b0b0d;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);animation:tbeIn .2s}:root[data-theme=light] .tbe{--b:#fff;--t:#16181d;--m:#6d717b;--c:#eef0f3;--l:rgba(0,0,0,.13);--k:#16181d;--kt:#fff;background:rgba(0,0,0,.35)}" +
    ".tbe *{box-sizing:border-box}.tbe-s{position:absolute;left:0;right:0;bottom:0;max-width:560px;max-height:88%;margin:auto;overflow:auto;overscroll-behavior:contain;padding:10px 18px calc(18px + env(safe-area-inset-bottom));border-radius:24px 24px 0 0;background:var(--b);color:var(--t);box-shadow:0 0 0 1px var(--l);animation:tbeUp .28s cubic-bezier(.2,.8,.2,1)}.tbe-s::before{content:'';display:block;width:36px;height:4px;margin:0 auto 14px;border-radius:9px;background:var(--l)}" +
    ".tbe button{appearance:none;-webkit-appearance:none;margin:0;border:0;padding:0;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.tbe-h{display:flex;align-items:center;justify-content:space-between}.tbe-h b{font-size:18px;font-weight:800}.tbe .tbe-ok{padding:9px 17px;border-radius:99px;background:var(--k);color:var(--kt);font-size:14px;font-weight:700}.tbe-p{margin:3px 0 0;font-size:13px;color:var(--m)}.tbe-l{margin:16px 0 9px;font-size:13px;font-weight:700}" +
    ".tbe-g{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px 8px;min-height:68px}.tbe .tbe-i{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;height:68px;border-radius:16px;background:var(--c);font-size:12px;font-weight:600;white-space:nowrap;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.tbe-i svg{width:21px;height:21px}.tbe-on{min-height:146px;align-content:start}.tbe-on .tbe-i:not([disabled]){touch-action:none}.tbe-i[disabled]{cursor:default}.tbe-off .tbe-i{background:none;box-shadow:inset 0 0 0 1px var(--l);color:var(--m)}" +
    ".tbe-i s{position:absolute;right:-3px;top:-4px;width:19px;height:19px;border-radius:50%;background:#ff5b5b;text-decoration:none}.tbe-i s::before,.tbe-off .tbe-i s::after{content:'';position:absolute;left:5px;right:5px;top:8.5px;height:2px;border-radius:2px;background:#fff}.tbe-off .tbe-i s{background:#30c463}.tbe-off .tbe-i s::after{transform:rotate(90deg)}.tbe .tbe-i.mv{z-index:2;pointer-events:none;box-shadow:0 10px 24px rgba(0,0,0,.45);scale:1.06}.tbe-n{grid-column:1/-1;align-self:center;text-align:center;font-size:13px;color:var(--m)}.tbe .tbe-r{display:block;margin:16px auto 0;padding:6px 14px;font-size:13.5px;font-weight:600;color:var(--m)}" +
    "@keyframes tbeIn{from{opacity:0}}@keyframes tbeUp{from{transform:translateY(100%)}}@media (prefers-reduced-motion:reduce){.tbe,.tbe-s{animation:none}}";
  document.body.appendChild(bar);

  function editMenu() {
    var st = split(MY), on = st[0], off = st[1], keep = document.documentElement.style.overflow, m = document.createElement("div");
    m.className = "tbe";
    m.innerHTML = '<div class="tbe-s" role="dialog" aria-modal="true" aria-label="아래 메뉴 편집"><div class="tbe-h"><b>아래 메뉴 편집</b><button type="button" class="tbe-ok">완료</button></div><p class="tbe-p">눌러서 넣고 빼세요. 끌면 순서가 바뀌어요.</p><p class="tbe-l">내 메뉴</p><div class="tbe-g tbe-on"></div><p class="tbe-l">뺀 메뉴</p><div class="tbe-g tbe-off"></div><button type="button" class="tbe-r">처음으로 되돌리기</button></div>';
    var gOn = m.querySelector(".tbe-on"), gOff = m.querySelector(".tbe-off");
    function tile(a, home) { return '<button type="button" class="tbe-i" data-h="' + key(a) + '"' + (home ? " disabled" : "") + ">" + (home ? "" : "<s></s>") + icon(a) + "<span>" + label(a) + "</span></button>"; }
    function draw() {
      gOn.innerHTML = on.map(function (a, i) { return tile(a, !i); }).join("");
      gOff.innerHTML = off.map(function (a) { return tile(a); }).join("") || '<p class="tbe-n">뺀 메뉴가 없어요</p>';
    }
    function find(h) { return ALL.filter(function (a) { return key(a) === h; })[0]; }
    function close() { document.documentElement.style.overflow = keep; removeEventListener("keydown", esc); m.remove(); }
    function esc(e) { if (e.key === "Escape") close(); }
    var d = null, skip = false;   // 끌어서 순서 바꾸기
    gOn.addEventListener("pointerdown", function (e) {
      var t = e.target.closest(".tbe-i"); skip = false;
      if (!t || t.disabled || e.button) return;
      d = { t: t, id: e.pointerId, x: e.clientX, y: e.clientY, l: t.offsetLeft, p: t.offsetTop, go: false };
    });
    m.addEventListener("pointermove", function (e) {
      if (!d || e.pointerId !== d.id) return;
      var dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.go) { if (Math.abs(dx) + Math.abs(dy) < 8) return; d.go = true; d.t.classList.add("mv"); try { m.setPointerCapture(d.id); } catch (er) {} }
      e.preventDefault();
      var o = [].filter.call(gOn.children, function (b) { if (b === d.t || b.disabled) return false; var r = b.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; })[0];
      if (o) { var k = [].slice.call(gOn.children); gOn.insertBefore(d.t, k.indexOf(o) > k.indexOf(d.t) ? o.nextSibling : o); }
      d.t.style.transform = "translate(" + (d.l + dx - d.t.offsetLeft) + "px," + (d.p + dy - d.t.offsetTop) + "px)";
    });
    function drop() {
      if (!d) return;
      if (d.go) { skip = true; setTimeout(function () { skip = false; }, 60); on = [].map.call(gOn.children, function (b) { return find(b.dataset.h); }); draw(); }
      d = null;
    }
    m.addEventListener("pointerup", drop); m.addEventListener("pointercancel", drop);
    m.addEventListener("click", function (e) {
      if (skip) { skip = false; return; }
      if (e.target === m) return close();
      if (e.target.closest(".tbe-r")) { on = ALL.slice(); off = []; return draw(); }
      if (e.target.closest(".tbe-ok")) {
        try {
          if (!off.length && on.every(function (a, i) { return a === ALL[i]; })) localStorage.removeItem("jkTabs");
          else localStorage.setItem("jkTabs", JSON.stringify({ on: on.slice(1).map(key), off: off.map(key) }));
          sessionStorage.removeItem("tbX");
        } catch (er) {}
        close(); location.reload(); return;
      }
      var t = e.target.closest(".tbe-i"), a = t && !t.disabled && find(t.dataset.h); if (!a) return;
      if (on.indexOf(a) >= 0) { on = on.filter(function (x) { return x !== a; }); off.push(a); } else { off = off.filter(function (x) { return x !== a; }); on.push(a); }
      draw();
    });
    draw(); document.body.appendChild(m); document.documentElement.style.overflow = "hidden"; addEventListener("keydown", esc);
  }

  /* 푸시 알림
     OPEN 을 true 로 바꾸면 모두에게 종이 보여요. false 일 때는 "전체 메뉴" 제목을 이어서 5번 누른 폰에만 보여요 (운영자 시험용)
     5번 누른 폰에는 "시험용 폰" 줄이 생기고, 다시 5번 누르면 없어져요 */
  var NT = (function () {
    var OPEN = true, URL_P = "https://push.0901hz.workers.dev", pubKey = null, taps = 0, tapT = 0, btn = null, busy = false, pass;
    var BELL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>';
    function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
    function kinds() { return (get("jkPush") || "").split(",").filter(Boolean); }
    function test() { return get("jkPushTest") === "1"; }
    function can() { return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window; }
    var IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    function on() { return can() && Notification.permission === "granted" && kinds().length > 0; }
    function show() { return OPEN || test(); }
    function paint() {
      var box = document.querySelector("header .thm"); if (!box) return;
      if (show() && !btn) {
        btn = document.createElement("button"); btn.type = "button"; btn.className = "nbell"; btn.innerHTML = BELL; btn.addEventListener("click", tap);
        box.insertBefore(btn, box.firstChild); document.documentElement.classList.add("has-bell");
      }
      if (btn) { btn.classList.toggle("on", on()); btn.setAttribute("aria-label", on() ? "알림 켜짐" : "알림 꺼짐"); }
      var em = document.querySelector(".tba-n em"); if (em) em.textContent = (on() ? "켜짐" : "꺼짐") + " ›";
    }
    function toast(t) {   // 화면 아래에 잠깐 뜨는 한 줄
      var o = document.querySelector(".ntf-t") || document.createElement("div"); o.className = "ntf-t"; o.setAttribute("role", "status"); o.textContent = t;
      document.body.appendChild(o); clearTimeout(toast.t); toast.t = setTimeout(function () { o.remove(); }, 3600);
    }
    function turnOn() {   // 바로 켜기. 폰의 허용 창은 누른 순간에만 뜰 수 있어서 save 를 곧바로 불러요
      if (busy) return; busy = true;
      var l = kinds(); if (l.indexOf("note") < 0) l = ["note"].concat(l);
      var p = save(l); toast("알림을 켜는 중이에요");
      p.then(function () { toast("알림이 켜졌어요. 끄려면 위의 종을 누르세요."); }, function (er) {
        if (er.message === "denied") return open();
        toast(er.message === "wait" ? "허용을 눌러야 알림을 받을 수 있어요." : "지금은 켜지 못했어요. 잠시 뒤에 다시 해 주세요.");
      }).then(function () { busy = false; paint(); });
    }
    function tap() {   // 종: 꺼져 있으면 바로 켜고, 켜져 있으면 끌 수 있는 창을 열어요
      hideAsk();
      if (can() && !on() && !test() && Notification.permission !== "denied") return turnOn();
      open();
    }
    function hideAsk() { var a = document.querySelector(".ntf-q"); if (a) { a.remove(); set("jkPushAsk", "1"); if (fresh()) set("jkPushAskA", "1"); } }
    // 새 주소(0901hz.com)에서 추가한 아이콘으로 열었나: 아이콘 주소에 붙은 ?app=1 로 알아보고, 주소창에서는 지워요
    function alone() { return navigator.standalone === true || !!(window.matchMedia && matchMedia("(display-mode: standalone)").matches); }
    try { if (/[?&]app=1\b/.test(location.search)) { if (alone()) sessionStorage.setItem("jkFresh", "1"); history.replaceState(history.state, "", location.pathname + location.hash); } } catch (e) {}
    function fresh() { try { return sessionStorage.getItem("jkFresh") === "1"; } catch (e) { return false; } }
    // 주소가 바뀌었다는 안내: 2027년 1월 6일까지 홈에서 한 번. 새 아이콘에서는 안 나오고, 나온 날에는 알림 창을 쉬어요
    function moved() {
      if (Date.now() >= Date.parse("2027-01-07T00:00:00+09:00") || fresh() || !document.querySelector(".home-hero")) return false;
      try { if (sessionStorage.getItem("jkMovedNow") === "1") return true; } catch (e) {}
      if (get("jkMoved") || document.querySelector(".ntf-a")) return !!document.querySelector(".ntf-a");
      if (document.querySelector(".tbe,.tba.on")) return true;
      var a = document.createElement("div"); a.className = "ntf-a ntf-m"; a.setAttribute("role", "dialog"); a.setAttribute("aria-modal", "true"); a.setAttribute("aria-label", "주소 변경 안내");
      a.innerHTML = '<div><u><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13.5a4 4 0 0 0 5.7.3l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10.5a4 4 0 0 0-5.7-.3l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/></svg></u><b>사이트 주소가 바뀌었어요</b><small class="ntf-d">0901hz.com</small><small class="ntf-g">홈 화면에 추가해 두셨다면 예전 아이콘은 지우고 다시 추가해 주세요.<br>알림은 위의 종을 한 번 더 누르면 켜져요.</small><p><button type="button" class="y">알겠어요</button></p></div>';
      a.addEventListener("click", function (e) { if (!e.target.closest("button")) return; a.remove(); set("jkMoved", "1"); try { sessionStorage.setItem("jkMovedNow", "1"); } catch (er) {} });
      document.body.appendChild(a);
      return true;
    }
    function ask() {   // 홈 화면 아이콘으로 연 사람과 갤럭시(안드로이드) 브라우저로 온 사람에게 홈에서 한 번 물어봐요 (답하면 다시 안 나오고, 안 눌러도 3번까지만 나와요)
      if (moved()) return;
      var app = alone(), K = fresh() ? "jkPushAskA" : "jkPushAsk", ua = navigator.userAgent;
      if (/Android/.test(ua) && !/; wv\)|KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\//i.test(ua)) app = true;   // 앱 안에서 열린 창은 빼요
      if (!OPEN || !app || !document.querySelector(".home-hero") || !can() || test() || kinds().length || Notification.permission !== "default" || get(K) || document.querySelector(".ntf-a")) return;
      if (document.querySelector(".tbe,.tba.on")) return;
      var n = +get(K + "N") || 0, seen = false; try { seen = sessionStorage.getItem("jkPushSeen") === "1"; } catch (e) {}
      if (!seen) {   // 새로고침은 세지 않고, 앱을 새로 연 횟수만 세요
        if (n >= 3) return;
        set(K + "N", String(n + 1)); try { sessionStorage.setItem("jkPushSeen", "1"); } catch (e) {}
      }
      var a = document.createElement("div"); a.className = "ntf-a ntf-q"; a.setAttribute("role", "dialog"); a.setAttribute("aria-modal", "true"); a.setAttribute("aria-label", "알림 안내");
      a.innerHTML = "<div><u>" + BELL + '</u><span><b>투표·스밍 소식을 알려 드릴까요?</b><small>언제든 위의 종에서 끌 수 있어요</small></span><p><button type="button">나중에</button><button type="button" class="y">알림 받기</button></p></div>';
      a.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var y = b.className === "y"; hideAsk(); if (y) turnOn(); });
      document.body.appendChild(a); key().catch(function () {});
    }
    function knock() {
      var t = Date.now(); taps = t - tapT < 900 ? taps + 1 : 1; tapT = t;
      if (taps < 5) return; taps = 0;
      if (!test()) { set("jkPushTest", "1"); paint(); return open(); }
      // 다시 5번 누르면 시험용을 풀어요. 서버에서 먼저 빼고, 못 뺐으면 그대로 둬요
      if (busy) return; busy = true;
      var k = kinds(), rest = k.filter(function (x) { return x !== "test"; });
      (can() && k.length > rest.length ? save(rest) : Promise.resolve()).then(function () { set("jkPushTest", null); pass = undefined; paint(); open("시험용 폰을 풀었어요. 이제 이 폰에는 시험 알림이 안 와요."); }, function () { open("지금은 시험용을 풀지 못했어요. 잠시 뒤에 다시 해 주세요."); }).then(function () { busy = false; });
    }
    function post(p, o) { return fetch(URL_P + p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }).then(function (j) { if (j.error) throw new Error(j.error); return j; }); }
    function key() { return pubKey ? Promise.resolve(pubKey) : fetch(URL_P + "/key").then(function (r) { return r.json(); }).then(function (j) { if (!j.key) throw new Error("서버 응답이 이상해요"); return (pubKey = j.key); }); }
    function bytes(s) { return Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), function (c) { return c.charCodeAt(0); }); }
    function reg() { return navigator.serviceWorker.register("sw.js").then(function () { return navigator.serviceWorker.ready; }); }
    function save(list) {   // list: 켤 알림 종류. 비어 있으면 끄고 서버에서도 지워요
      if (!list.length) return reg().then(function (r) { return r.pushManager.getSubscription(); }).then(function (s) {
        if (!s) return; var j = s.toJSON();
        return post("/unsub", { sub: j }).then(function () { return s.unsubscribe(); });
      }).then(function () { set("jkPush", null); });
      return Promise.resolve(Notification.requestPermission()).then(function (p) {
        if (p !== "granted") throw new Error(p === "denied" ? "denied" : "wait");
        return Promise.all([reg(), key()]);
      }).then(function (a) {
        var o = { userVisibleOnly: true, applicationServerKey: bytes(a[1]) }, pm = a[0].pushManager;
        return pm.subscribe(o).catch(function (e) {
          if (e.name !== "InvalidStateError") throw e;
          return pm.getSubscription().then(function (s) { return s && s.unsubscribe(); }).then(function () { return pm.subscribe(o); });
        });
      }).then(function (s) { return post("/sub", { sub: s.toJSON(), t: list, pw: list.indexOf("test") >= 0 ? pass : undefined }); }).then(function (j) {
        list = j.t || list;   // 서버가 받아 준 것만 켜진 걸로 해요
        set("jkPush", list.length ? list.join(",") : null); set("jkPushAt", String(Date.now())); return list;
      });
    }
    function open(msg) {
      var o = document.querySelector(".ntf-t"); if (o) o.remove();
      var m = document.createElement("div"), keep = document.documentElement.style.overflow;
      m.className = "tbe";
      function row(k, t, d) { return '<button type="button" class="ntf-r" role="switch" data-k="' + k + '" aria-checked="' + (on() && kinds().indexOf(k) >= 0) + '"><span><b>' + t + "</b>" + (d ? "<small>" + d + "</small>" : "") + "</span><i></i></button>"; }
      var body;
      if (IOS && !can()) body = '<p class="ntf-m">아이폰은 사이트를 <b>홈 화면에 추가</b>해야 알림을 받을 수 있어요. (iOS 16.4부터)</p>' + ["사파리 공유 버튼 누르기", "홈 화면에 추가 누르기", "홈 화면의 아이콘으로 다시 열기", "전체 메뉴 › 알림 받기에서 켜기"].map(function (t, i) { return '<div class="ntf-s"><u>' + (i + 1) + "</u>" + t + "</div>"; }).join("");
      else if (!can()) body = '<p class="ntf-m">이 화면에서는 알림을 켤 수 없어요. <b>크롬이나 사파리에서 사이트를 직접</b> 열어 주세요. 카톡이나 X 안에서 열린 창은 안 돼요.</p>';
      else body = row("note", "알림 받기", "") + (test() ? row("test", "시험용 폰", "운영자만 보여요. 시험 알림을 이 폰으로 받아요") : "") + '<p class="ntf-m" role="status"></p>';
      m.innerHTML = '<div class="tbe-s" role="dialog" aria-modal="true" aria-label="알림"><div class="tbe-h"><b>알림</b><button type="button" class="tbe-ok">닫기</button></div>' + body + "</div>";
      var st = m.querySelector("[role=status]"), INTRO = "처음에는 꺼져 있어요. 켜면 폰이 허용할지 물어봐요. 언제든 여기서 끌 수 있어요.";
      function say(t) { if (st) st.textContent = t; }
      say(can() && Notification.permission === "denied" ? "이 폰에서 알림이 차단돼 있어요. 폰이나 브라우저 설정의 알림에서 이 사이트를 허용으로 바꿔 주세요." : on() ? "알림이 켜져 있어요. 스위치를 누르면 꺼져요." : INTRO);
      if (typeof msg === "string") say(msg);
      if (can()) key().catch(function () {});
      function close() { document.documentElement.style.overflow = keep; removeEventListener("keydown", esc, true); m.remove(); paint(); }
      function esc(e) { if (e.key === "Escape") { e.stopPropagation(); close(); } }
      m.addEventListener("click", function (e) {
        if (e.target === m || e.target.closest(".tbe-ok")) return close();
        var b = e.target.closest(".ntf-r"); if (!b) return;
        var pf = m.querySelector(".ntf-w");
        if (b.dataset.k === "test" && b.getAttribute("aria-checked") !== "true" && pass === undefined) {   // 시험용은 비밀번호를 먼저 물어요
          if (pf) return pf.querySelector("input").focus();
          pf = document.createElement("form"); pf.className = "ntf-w";
          pf.innerHTML = '<input type="password" aria-label="비밀번호" placeholder="알림 보내기 비밀번호" autocomplete="current-password" autocapitalize="off" spellcheck="false"><button type="button">보기</button><button type="submit">켜기</button>';
          pf.addEventListener("submit", function (ev) { ev.preventDefault(); var v = pf.firstChild.value; if (!v) return pf.firstChild.focus(); pass = v; pf.remove(); b.click(); });
          pf.children[1].addEventListener("click", function () { var s = pf.firstChild.type === "password"; pf.firstChild.type = s ? "text" : "password"; this.textContent = s ? "숨기기" : "보기"; });
          b.after(pf); say("시험용 폰은 비밀번호를 아는 사람만 켤 수 있어요."); return pf.firstChild.focus();
        }
        if (pf) pf.remove();
        var all = [].slice.call(m.querySelectorAll(".ntf-r")), was = b.getAttribute("aria-checked");
        b.setAttribute("aria-checked", was === "true" ? "false" : "true");
        var list = all.filter(function (x) { return x.getAttribute("aria-checked") === "true"; }).map(function (x) { return x.dataset.k; });
        all.forEach(function (x) { x.disabled = true; }); say(was === "true" ? "끄는 중" : "켜는 중");
        save(list).then(function (got) {
          got = got || []; all.forEach(function (x) { x.setAttribute("aria-checked", String(got.indexOf(x.dataset.k) >= 0)); });
          say(got.length < list.length ? "시험용은 꺼졌어요. 다시 켜려면 비밀번호를 넣어 주세요." : list.length ? "켜졌어요." : "껐어요. 저장된 알림 주소도 지웠어요.");
        }).catch(function (er) {
          if (/비밀번호/.test(er.message)) { pass = undefined; b.setAttribute("aria-checked", was); return say("비밀번호가 달라요. 스위치를 눌러 다시 넣어 주세요."); }
          b.setAttribute("aria-checked", was);
          say(er.message === "denied" ? "알림이 차단돼 있어요. 폰이나 브라우저 설정의 알림에서 이 사이트를 허용으로 바꿔 주세요." : er.message === "wait" ? "허용을 눌러야 알림을 받을 수 있어요." : "지금은 바꾸지 못했어요. 잠시 뒤에 다시 해 주세요.");
        }).then(function () { all.forEach(function (x) { x.disabled = false; }); paint(); });
      });
      document.body.appendChild(m); document.documentElement.style.overflow = "hidden"; addEventListener("keydown", esc, true);
    }
    if (can() && kinds().length) setTimeout(function () {   // 폰이 알림 주소를 바꿨을 수 있어서 일주일에 한 번 맞춰요
      if (Notification.permission !== "granted") { set("jkPush", null); return paint(); }
      if (Date.now() - (+get("jkPushAt") || 0) > 6048e5) save(kinds()).then(paint).catch(function () {});
    }, 3000);
    paint(); setTimeout(ask, 600);
    return { show: show, on: on, open: open, knock: knock, BELL: BELL };
  })();

  // 전체 버튼 (오른쪽에 고정) → 전체 메뉴 화면
  var DOTS = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="19" cy="12" r="2.1"/></svg>', X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var allB = document.createElement("button"), am = document.createElement("div");
  allB.type = "button"; allB.className = "tb-all tb-i"; allB.innerHTML = '<i class="tb-pill" aria-hidden="true"></i>' + DOTS + "<span>전체</span>"; allB.setAttribute("aria-expanded", "false");
  am.className = "tba"; am.setAttribute("role", "dialog"); am.setAttribute("aria-label", "전체 메뉴");
  document.body.appendChild(am); document.body.appendChild(allB);
  var HERE = location.pathname.split("/").pop() || "index.html", REC = [];
  try { REC = JSON.parse(localStorage.getItem("jkRecent")) || []; if (!(REC instanceof Array)) REC = []; } catch (e) {}
  var recent = REC.filter(function (h) { return h !== HERE; }).slice(0, 3);
  if (HERE !== "index.html" && ALL.some(function (a) { return key(a) === HERE; })) try { localStorage.setItem("jkRecent", JSON.stringify([HERE].concat(REC.filter(function (h) { return h !== HERE; })).slice(0, 4))); } catch (e) {}
  function allHtml() {
    var G = "#30c463", R = "#ff6b6b", O = "#ffa726", B = "#4a9eff", P = "#b48cff", by = {}, used = {};
    ALL.forEach(function (a) { by[key(a)] = a; });
    function sv(p, c) { return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>"; }
    function one(h, c) { var a = by[h]; if (!a) return ""; used[h] = 1; return '<a href="' + h + '"' + (h === HERE ? ' class="on"' : "") + ">" + icon(a).replace("currentColor", c) + "<span>" + label(a) + "</span></a>"; }
    function grp(t, l) { return '<p class="tba-t">' + t + '</p><div class="tba-g">' + l + "</div>"; }
    var q = [["guide.html#oneclick", "원클릭 담기", '<path d="M13 3L5 14h6l-1 7l8-11h-6z"/>', O], ["melon-cash.html", "캐시 충전", '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10.5h18M7 15h4"/>', G], ["melon-down.html", "곡 다운로드", '<path d="M12 4v11M7 11l5 5l5-5M5 20h14"/>', B], ["guide.html", "홈 화면 추가", '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M12 8.5v7M8.5 12h7"/>', P]];
    var body = grp("응원하기", one("guide.html", G) + one("votes.html", R) + one("radio.html", O)) + grp("차트 · 기록", one("streams.html", G) + one("videos.html", R) + one("records.html", O)), jk = one("albums.html", B) + one("stages.html", P);
    jk += ALL.slice(1).map(function (a) { return used[key(a)] ? "" : one(key(a), B); }).join("");   // 새로 생긴 메뉴
    return '<div class="tba-h"><b>전체 메뉴</b><button type="button">아래 메뉴 편집</button></div><div class="tba-q">' + q.map(function (x, i) { return '<a href="' + x[0] + '"' + (i === 3 ? " data-icon" : "") + ">" + sv(x[2], x[3]) + x[1] + "</a>"; }).join("") + "</div>" +
      (NT.show() ? '<button type="button" class="tba-n">' + NT.BELL + "알림 받기<em>" + (NT.on() ? "켜짐" : "꺼짐") + " ›</em></button>" : "") +
      (recent.some(function (h) { return by[h]; }) ? '<p class="tba-l">최근 본 메뉴</p><div class="tba-r">' + recent.map(function (h) { return by[h] ? '<span class="tba-c"><a href="' + h + '">' + label(by[h]) + '</a><button type="button" data-x="' + h + '" aria-label="' + label(by[h]) + ' 지우기"></button></span>' : ""; }).join("") + "</div>" : "") + body + grp("정국", jk);
  }
  var amKeep = "";
  function allOpen(on) {
    if (on === am.classList.contains("on")) return;
    if (on) { am.innerHTML = allHtml(); am.style.top = Math.max(0, document.querySelector("header").getBoundingClientRect().bottom) + "px"; am.scrollTop = 0; amKeep = document.documentElement.style.overflow; }
    document.documentElement.style.overflow = on ? "hidden" : amKeep;
    am.classList.toggle("on", on); allB.classList.toggle("on", on); allB.setAttribute("aria-expanded", on ? "true" : "false");
    allB.children[1].outerHTML = on ? X : DOTS; allB.lastChild.textContent = on ? "닫기" : "전체";
    if (cur) { cur.classList.toggle("on", !on); if (on) bar.classList.remove("has-pill"); else place(cur); }
  }
  function shut() { if (history.state && history.state.jkAll) history.back(); else allOpen(false); }
  allB.addEventListener("click", function () {
    if (am.classList.contains("on")) return shut();
    try { history.pushState({ jkAll: 1 }, ""); } catch (e) {}   // 폰의 뒤로 가기로도 닫혀요
    allOpen(true);
  });
  addEventListener("popstate", function () { allOpen(false); });
  addEventListener("pageshow", function (e) { if (e.persisted) allOpen(false); });
  addEventListener("resize", function () { if (innerWidth > 600) allOpen(false); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && am.classList.contains("on") && !document.querySelector(".tbe")) shut(); });
  if (history.state && history.state.jkAll) try { history.replaceState(null, ""); } catch (e) {}
  am.addEventListener("click", function (e) {
    if (e.target.closest(".tba-h button")) return editMenu();
    if (e.target.closest(".tba-n")) return NT.open();
    if (e.target.closest(".tba-h b")) return NT.knock();
    var x = e.target.closest("[data-x]");
    if (x) {   // 최근 본 메뉴 지우기
      recent = recent.filter(function (h) { return h !== x.dataset.x; });
      try { localStorage.setItem("jkRecent", JSON.stringify((JSON.parse(localStorage.getItem("jkRecent")) || []).filter(function (h) { return h !== x.dataset.x; }))); } catch (er) {}
      var box = x.closest(".tba-r"); x.parentNode.remove();
      if (!box.children.length) { box.previousElementSibling.remove(); box.remove(); }
      return;
    }
    var a = e.target.closest("a"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (a.hasAttribute("data-icon")) try { sessionStorage.setItem("jkGoIcon", "1"); } catch (er) {}
    var same = a.href.split("#")[0] === location.href.split("#")[0];
    allOpen(false); location.replace(a.href);
    if (same) { if (a.hasAttribute("data-icon")) { if (location.hash) location.hash = ""; setTimeout(goIcon, 60); } else if (a.href === location.href) scrollTo(0, 0); }
  });
  function goIcon() {   // 스밍준비 › "사이트 홈 화면에 추가" 칸을 열어서 보여 줘요
    try { if (!sessionStorage.getItem("jkGoIcon")) return; sessionStorage.removeItem("jkGoIcon"); } catch (e) { return; }
    var p = document.getElementById("iconPick"), c = p && p.closest(".rm-card"); if (!c) return;
    if (!p.offsetHeight) c.querySelector(".rm-hd").click();
    setTimeout(function () { scrollTo({ top: c.getBoundingClientRect().top + scrollY - 70, behavior: "smooth" }); }, 80);
  }
  setTimeout(goIcon, 350);

  var items = [].slice.call(bar.querySelectorAll("a.tb-i")), pill = bar.querySelector(".tb-pill");
  bar.classList.toggle("few", items.length < 4);
  // 한 번에 네 칸이 딱 맞게 보여요. 앞의 세 칸(홈부터)을 누르면 그대로, 그 뒤를 누르면 누른 메뉴가 둘째 칸으로 와요
  function spot(it) { var k = items.indexOf(it), m = Math.max(0, items.length - 4); return Math.min(bar.scrollWidth - bar.clientWidth, (k < 3 ? 0 : Math.min(k - 1, m)) * it.offsetWidth); }
  // 유리판: 크롬 계열(안드로이드)은 가장자리 굴절까지, 나머지(아이폰)는 흐림과 빛 테두리만
  var glass = document.createElement("i"); glass.className = "tb-glass"; glass.setAttribute("aria-hidden", "true"); bar.parentNode.insertBefore(glass, bar);
  function bead(w, h, r, gap, top, low) {   // 둥근 유리 가장자리를 따라 끝이 가늘어지는 빛줄기 두 개
    var L = w - 2 * r, H = h - 2 * r, A = Math.PI * r / 2, all = 2 * (L + H) + 4 * A;
    function at(s, off) {   // 왼쪽 아래 모서리가 끝나는 곳에서 시계 방향으로 s 만큼
      s = (s % all + all) % all; var q = r - off, e = [H, A, L, A, H, A, L, A], i = 0;
      while (s > e[i]) s -= e[i++];
      var t = i % 2 ? s / r : 0, c = Math.cos(t), n = Math.sin(t);
      return i === 0 ? [off, h - r - s] : i === 1 ? [r - q * c, r - q * n] : i === 2 ? [r + s, off] : i === 3 ? [w - r + q * n, r - q * c] : i === 4 ? [w - off, r + s] : i === 5 ? [w - r + q * c, h - r + q * n] : i === 6 ? [w - r - s, h - off] : [r - q * n, h - r + q * c];
    }
    function streak(a, b, th, op) {
      var o = [], n = [], N = 48;
      for (var k = 0; k <= N; k++) { var s = a + (b - a) * k / N, t = th * Math.pow(Math.sin(Math.PI * k / N), .6) / 2; o.push(at(s, gap - t)); n.unshift(at(s, gap + t)); }
      return '<path d="M' + o.concat(n).map(function (p) { return p[0].toFixed(2) + " " + p[1].toFixed(2); }).join("L") + 'Z" fill="#fff" opacity="' + op + '"/>';
    }
    return '<svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true">' + streak(H + A * .05, H + A + L * top[0], top[1], 1) + streak(H + 2 * A + L + H + A * .05, H + 3 * A + L + H + L * low[0], low[1], low[2]) + "</svg>";
  }
  function lens() {
    glass.style.height = bar.offsetHeight + "px";
    var gw = glass.offsetWidth, gh = glass.offsetHeight, ph = bar.clientHeight - 10;
    if (gw && gh) { glass.innerHTML = bead(gw, gh, gh / 2, 3.2, [.62, 2], [.4, 1.4, .75]); pill.innerHTML = bead(68, ph, Math.min(26, ph / 2), 4, [.95, 3], [.7, 1.8, .9]); allB.style.height = gh + "px"; allB.firstChild.innerHTML = bead(62, ph, Math.min(26, ph / 2), 4, [.95, 3], [.7, 1.8, .9]); }
    if (!/Chrome\//.test(navigator.userAgent) || /CriOS|FxiOS/.test(navigator.userAgent)) return;
    var w = glass.offsetWidth, h = glass.offsetHeight; if (!w || !h || glass.dataset.s === w + "x" + h) return;
    glass.dataset.s = w + "x" + h;
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    var x = c.getContext("2d"), im = x.createImageData(w, h), R = Math.min(31, h / 2), B = 17;
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) {
      var px = i + .5 - w / 2, py = j + .5 - h / 2, qx = Math.abs(px) - (w / 2 - R), qy = Math.abs(py) - (h / 2 - R), nx = 0, ny = 0, d;
      if (qx > 0 && qy > 0) { var l = Math.sqrt(qx * qx + qy * qy); d = R - l; nx = qx / l; ny = qy / l; } else if (qx > qy) { d = R - qx; nx = 1; } else { d = R - qy; ny = 1; }
      var t = d < 0 || d > B ? 0 : 1 - d / B, m = 1 - Math.sqrt(1 - t * t), k = (j * w + i) * 4;
      im.data[k] = 128 - (px < 0 ? -nx : nx) * m * 127; im.data[k + 1] = 128 - (py < 0 ? -ny : ny) * m * 127; im.data[k + 2] = 128; im.data[k + 3] = 255;
    }
    x.putImageData(im, 0, 0);
    var old = document.getElementById("tbLens"); if (old) old.remove();
    document.body.insertAdjacentHTML("beforeend", '<svg id="tbLens" width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lgTab" x="0" y="0" width="' + w + '" height="' + h + '" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="2.8" result="b"/><feImage href="' + c.toDataURL() + '" x="0" y="0" width="' + w + '" height="' + h + '" result="m"/><feDisplacementMap in="b" in2="m" scale="56" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
    glass.style.backdropFilter = "url(#lgTab) saturate(170%)";
  }
  lens(); addEventListener("resize", lens);
  new MutationObserver(lens).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });   // 낮·밤을 바꿀 때도
  pill.style.transition = "none";
  var run = 0, sliding = false;
  function slide(it, to, done) {
    var id = ++run, had = bar.classList.contains("has-pill");
    var now = had ? pill.getBoundingClientRect().left - bar.getBoundingClientRect().left - bar.clientLeft + bar.scrollLeft : it.offsetLeft;
    var s0 = bar.scrollLeft, t0 = null, MS = 260;
    place(it); sliding = true; bar.classList.add("go");
    var dx = now - it.offsetLeft;
    pill.style.transform = "translateX(" + dx + "px)";
    requestAnimationFrame(function step(t) {
      if (id !== run) return;
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / MS), e = 1 - Math.pow(1 - k, 3);
      pill.style.transform = "translateX(" + dx * (1 - e) + "px)";
      bar.scrollLeft = s0 + (to - s0) * e;
      if (k < 1) return requestAnimationFrame(step);
      sliding = false; bar.classList.remove("go"); done();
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
    var want = spot(cur);
    if (Math.abs(want - bar.scrollLeft) > 2) requestAnimationFrame(function () { bar.scrollTo({ left: want, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });
  }
  function edge() { bar.classList.toggle("end", bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 4); }
  edge();
  bar.addEventListener("scroll", function () { edge(); if (sliding) return; try { sessionStorage.setItem("tbX", bar.scrollLeft); } catch (e) {} }, { passive: true });
  addEventListener("resize", function () { place(bar.querySelector(".tb-i.on")); });
  addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    run++; sliding = false; bar.classList.remove("go");
    items.forEach(function (b) { b.classList.toggle("on", b === cur); });
    place(cur);
    if (cur) bar.scrollLeft = spot(cur);
  });
  items.forEach(function (it) {
    it.addEventListener("pointerdown", function () { it.classList.remove("pop"); void it.offsetWidth; it.classList.add("pop"); });
    it.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || it.classList.contains("on")) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      items.forEach(function (b) { b.classList.toggle("on", b === it); });
      var w2 = spot(it);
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
    // 순위 숫자가 굴러가는 효과는 뺐어요 (정각에 새 순위가 올 때 헷갈려서)
    pillGo();
  }
  new MutationObserver(function () { if (!busy) { busy = true; requestAnimationFrame(scan); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-current", "hidden"] });

  var gts = [].slice.call(document.querySelectorAll(".gt:not(.gt-svc)"));
  gts.forEach(function (g) { g.classList.add("glass"); });
  if (gts.length) {
    addEventListener("resize", pillGo);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pillGo);
    if (window.ResizeObserver) { var pro = new ResizeObserver(pillGo); gts.forEach(function (g) { [].forEach.call(g.querySelectorAll("a"), function (a) { pro.observe(a); }); }); }   // 글꼴이 늦게 와서 탭 폭이 바뀌어도 알약이 따라가요
  }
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
