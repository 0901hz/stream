/* al-fx.js : 앨범 페이지 효과 — ① 누르면 LP가 빠져나오는 팝업 ② 팝업 커버에 빛이 한 번 스쳐요 */
(function () {
  var box = document.getElementById("albums");
  if (!box || typeof ALBUMS === "undefined") return;
  var css = document.createElement("style");
  css.textContent = [
    /* 홀로그램 */
    ".hl{position:absolute;inset:0;pointer-events:none;border-radius:inherit;mix-blend-mode:soft-light;opacity:0;",
    " background:linear-gradient(115deg,transparent calc(var(--p,50%) - 32%),rgba(255,120,200,.75) calc(var(--p,50%) - 12%),rgba(120,220,255,.85) var(--p,50%),rgba(255,240,140,.75) calc(var(--p,50%) + 12%),transparent calc(var(--p,50%) + 32%));background-size:100% 100%}",
    ".lpov.on .hl{animation:hlm 1.6s ease-out .9s both}",
    "@keyframes hlm{0%{--p:-30%;opacity:0}25%{opacity:.55}100%{--p:130%;opacity:0}}",
    "@property --p{syntax:'<percentage>';inherits:true;initial-value:50%}",
    /* LP 팝업 */
    ".lpov{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;background:rgba(0,0,0,.55);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);opacity:0;transition:opacity .25s}",
    ".lpov.on{opacity:1}",
    ".lpbox{position:relative;width:100%;max-width:360px;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px);overflow:auto;overscroll-behavior:contain;background:#141417;border:1px solid rgba(255,255,255,.08);border-radius:22px;padding:18px 18px 18px;box-sizing:border-box;box-shadow:0 30px 80px rgba(0,0,0,.6);transform:translateY(24px) scale(.96);transition:transform .45s cubic-bezier(.34,1.56,.64,1)}",
    ".lpov.on .lpbox{transform:none}",
    ".lpx{position:absolute;right:12px;top:12px;width:32px;height:32px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#cfd3dd;font-size:16px;cursor:pointer;z-index:3}",
    ".lpst{position:relative;height:150px;margin:2px 0 14px}",
    ".lpst .cv{position:absolute;left:0;top:0;width:150px;height:150px;border-radius:6px;overflow:hidden;box-shadow:8px 0 26px rgba(0,0,0,.7);z-index:2}",
    ".lpst .cv img{width:100%;height:100%;object-fit:cover;display:block}",
    ".lpv{position:absolute;left:8px;top:6px;width:138px;height:138px;z-index:1;transition:transform .9s cubic-bezier(.22,1,.36,1) .15s}",
    ".lpov.on .lpv{transform:translateX(min(36vw,124px))}",
    ".lpv i{position:absolute;inset:0;border-radius:50%;box-shadow:0 10px 30px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.16),0 0 28px rgba(255,255,255,.07),inset 0 0 0 2px rgba(255,255,255,.06);",
    " background:radial-gradient(circle,#0b0b0d 0 5%,transparent 5.5%),radial-gradient(circle,transparent 0 31%,#0c0c0e 31.5%),repeating-radial-gradient(circle,#202024 0 1px,#0e0e11 1.5px 3px);animation:lps 6s linear infinite}",
    ".lpv i::before{content:'';position:absolute;inset:34%;border-radius:50%;background:var(--img) center/cover}",
    ".lpv i::after{content:'';position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 30deg,transparent 0 12%,rgba(255,255,255,.22) 16%,transparent 22% 62%,rgba(255,255,255,.14) 66%,transparent 72%)}",
    "@keyframes lps{to{transform:rotate(360deg)}}",
    "@media (prefers-reduced-motion:reduce){.lpv i,.lpov.on .hl{animation:none}}",
    ".lpt{margin:0 0 2px;font-size:19px;font-weight:800;letter-spacing:-.02em}.lps{margin:0 0 8px;color:#9aa0ad;font-size:13px}",
    ".lpn{margin:6px 0 4px;color:#cfd3dd;font-size:12px}",
    ".lpl{list-style:none;margin:0;padding:0;counter-reset:n}",
    ".lpl li{display:flex;gap:10px;align-items:center;padding:9px 2px;border-bottom:1px solid rgba(255,255,255,.06);font-size:14px;counter-increment:n}",
    ".lpl li::before{content:counter(n);width:18px;flex:none;color:#777;font-size:12px;text-align:right}",
    ".lpl li.ti{color:#f5c84a}.lpl li.ti::before{content:'♪';color:#f5c84a}",
    ".lpl li span{flex:1;min-width:0}",
    ".lpl em{flex:none;font-style:normal;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;background:rgba(245,200,74,.15);color:#f5c84a}",
    ".lpl a{flex:none;color:#9aa0ad;font-size:12px;text-decoration:none}",
    ".lpgo{display:block;margin-top:14px;padding:12px;border-radius:14px;background:rgba(255,255,255,.07);color:#fff;text-align:center;font-weight:700;font-size:14px;text-decoration:none}"
  ].join("\n");
  document.head.appendChild(css);

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function songKey(t) { if (typeof SONGS === "undefined") return ""; return Object.keys(SONGS).filter(function (k) { return SONGS[k].title === t; })[0] || ""; }
  function albumSong(a) { if (typeof SONGS === "undefined") return ""; return Object.keys(SONGS).filter(function (k) { return SONGS[k].album === a.title; })[0] || ""; }

  // ① LP 팝업
  var ov = null, lastFocus = null;
  function close() { if (!ov) return; var o = ov; ov = null; o.classList.remove("on"); setTimeout(function () { o.remove(); }, 260); document.documentElement.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  function open(a) {
    lastFocus = document.activeElement;
    var list = a.tracks || [], sub = a.kind === "feature" ? (a.artist || "참여") + (a.album ? " · " + a.album : "") : (a.type || "");
    var tr = list.map(function (t) {
      var o = typeof t === "string" ? { t: t } : t, sk = songKey(o.t);
      return '<li' + (o.tag === "TITLE" ? ' class="ti"' : "") + '><span>' + esc(o.t) + "</span>" + (o.tag ? "<em>" + esc(o.tag) + "</em>" : "") + (sk ? '<a href="song.html#' + sk + '">기록 ›</a>' : "") + "</li>";
    }).join("");
    var go = albumSong(a);
    ov = document.createElement("div");
    ov.className = "lpov";
    ov.innerHTML = '<div class="lpbox" role="dialog" aria-modal="true" aria-label="' + esc(a.title) + ' 수록곡">' +
      '<button type="button" class="lpx" aria-label="닫기">✕</button>' +
      '<div class="lpst"><div class="lpv"><i style="--img:url(\'' + esc(a.image) + '\')"></i></div><div class="cv"><img src="' + esc(a.image) + '" alt=""><span class="hl"></span></div></div>' +
      '<p class="lpt">' + esc(a.title) + '</p><p class="lps">' + esc(sub) + " · " + esc(a.date) + (list.length > 1 ? " · " + list.length + "곡" : "") + (a.first ? " · 처음 공개 " + esc(a.first) : "") + "</p>" +
      (a.note ? '<p class="lpn">' + esc(a.note) + "</p>" : "") +
      (tr ? '<ul class="lpl">' + tr + "</ul>" : '<p class="lps">수록곡 정보는 준비 중이에요.</p>') +
      (go ? '<a class="lpgo" href="song.html#' + go + '">곡 기록 보기 ›</a>' : "") + "</div>";
    document.body.appendChild(ov);
    document.documentElement.style.overflow = "hidden";
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest(".lpx")) close(); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (ov) ov.classList.add("on"); }); });
    ov.querySelector(".lpx").focus({ preventScroll: true });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  function pick(e) {
    var c = e.target.closest && e.target.closest("#albums .card:not(.up)"); if (!c) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    var a = ALBUMS[Number(c.dataset.i)]; if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation(); open(a);
  }
  box.addEventListener("click", pick, true);
  box.addEventListener("keydown", pick, true);

})();
