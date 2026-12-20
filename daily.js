(function () {
  var box = document.getElementById("dlBox");
  if (!box) return;
  var css = document.createElement("style");
  css.textContent = [
    ".dl-h{margin:22px 0 4px;font-size:var(--fs-6, 18px);font-weight:800}.dl-h:first-child{margin-top:4px}",
    ".dl-sub{margin: 0 0 12px;color: var(--L-fg-9aa0ad, #9aa0ad);font-size: var(--fs-3, 13px)}",
    ".dl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(300px,calc((100% - 12px) / 2)),1fr));gap:12px;align-items:start}",   // 실시간 탭처럼 PC에서는 두 장이 폭을 꽉 채워요
    ".dl-sh{margin-left: auto;flex: none;display: inline-flex;align-items: center;gap: 3px;padding: 3px 9px;font: inherit;font-size: var(--fs-2, 12px);font-weight: 600;color: var(--L-fg-c8c8ce, #c8c8ce);background: rgba(var(--fg-rgb, 255, 255, 255), calc(.06 * var(--wk, 1)));border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.12 * var(--wk, 1)));border-radius: 99px;cursor: pointer}.dl-sh:hover{color: var(--L-fg-ffffff, #fff);background: rgba(var(--fg-rgb, 255, 255, 255), calc(.1 * var(--wk, 1)))}.dl-sh svg{width: 13px;height: 13px}",
    ".dl-sh.wide{display:flex;width:max-content;margin:10px 12px 14px auto}",
    ".dl-card{background: var(--L-bg-17171b, #17171b);border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.08 * var(--wk, 1)));border-radius: 16px;overflow: hidden}",
    ".dl-hd{display:flex;gap:12px;align-items:center;width:100%;padding:14px 16px;background:none;border:0;color:inherit;font:inherit;text-align:left}",
    "button.dl-hd{cursor:pointer}",
    ".dl-cv{width: 48px;height: 48px;border-radius: 10px;background: var(--L-bg-2a2a30, #2a2a30) center/cover;flex: none}",
    ".dl-tt{flex: 1;min-width: 0}.dl-tt b{display: block;font-size: var(--fs-5, 16px);line-height: 1.3}.dl-tt small{color: var(--L-fg-9aa0ad, #9aa0ad);font-size: var(--fs-2, 12px)}",
    ".dl-n{text-align: right;flex: none}.dl-n b{display: block;font-size: var(--fs-7, 22px);line-height: 1}.dl-n small{display: block;color: var(--L-fg-9aa0ad, #9aa0ad);font-size: var(--fs-1, 11px);margin-top: 3px}",
    ".dl-n em{display: block;font-style: normal;color: var(--L-fg-cfd3dd, #cfd3dd);font-size: var(--fs-1, 11px);margin-top: 4px}",
    ".dl-ar{flex: none;color: var(--L-fg-9aa0ad, #9aa0ad);font-size: var(--fs-1, 11px);transition: transform .2s}.dl-card.open .dl-ar{transform: rotate(180deg)}",
    ".dl-list{display: none;max-height: 300px;overflow: auto;border-top: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.06 * var(--wk, 1)))}.dl-card.open .dl-list{display: block}",
    ".dl-row{display: grid;grid-template-columns: 34px 1fr 44px 44px;align-items: center;gap: 6px;padding: 10px 16px;border-bottom: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.05 * var(--wk, 1)));font-size: var(--fs-3, 13px)}",
    ".dl-row .cc{color: var(--L-fg-9aa0ad, #9aa0ad);font-size: var(--fs-1, 11px);font-weight: 700}.dl-row .rk{text-align: right;font-weight: 800}.dl-row .ch{text-align: right;font-size: var(--fs-1, 11px);font-weight: 700}",
    ".dl-row.top .nm{color: var(--L-fg-f5e84a, #f5e84a)}",
    ".dl-up{color: var(--L-fg-ff5a6e, #ff5a6e)}.dl-dn{color: var(--L-fg-5b8cff, #5b8cff)}.dl-nw{color: var(--L-fg-f5c84a, #f5c84a)}.dl-sm{color: var(--L-fg-777777, #777)}",
    ".dl-src{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 12px}",
    ".dl-tb,.dl-list{scrollbar-width:none;-ms-overflow-style:none}.dl-tb::-webkit-scrollbar,.dl-list::-webkit-scrollbar{display:none}",
    ".dl-src button{flex:none;white-space:nowrap;padding:6px 10px!important;font-size:var(--fs-2, 12px)!important;gap:5px!important}",
    ".dl-src button{display: flex;align-items: center;gap: 6px;padding: 7px 14px;border-radius: 999px;border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.16 * var(--wk, 1)));background: none;color: var(--L-fg-cfd3dd, #cfd3dd);font: inherit;font-size: var(--fs-3, 13px);font-weight: 700;cursor: pointer}",
    ".dl-src button i{width:9px;height:9px;border-radius:50%;background:var(--c)}",
    ".dl-src button[aria-pressed=true]{border-color: var(--c);color: var(--L-fg-ffffff, #fff);background: rgba(var(--fg-rgb, 255, 255, 255), calc(.06 * var(--wk, 1)))}",
    ".dl-tb{padding:0 16px 14px;overflow-x:auto;clip-path:inset(0 18px 0 0);scroll-snap-type:x mandatory}.dl-tb tr:first-child th:not(:first-child){scroll-snap-align:start}",
    ".dl-mv{display:inline-flex;box-sizing:border-box;width:58px;height:26px;margin-left:auto;flex:none;border:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.12 * var(--wk, 1)));border-radius:99px;background:rgba(var(--fg-rgb, 255, 255, 255), calc(.06 * var(--wk, 1)))}.dl-mv[hidden]{display:none}.dl-mv+.dl-sh{box-sizing:border-box;height:26px;margin-left:6px}.dl-mv[hidden]+.dl-sh{margin-left:auto}",
    ".dl-mv button{flex:1;display:grid;place-items:center;padding:0;border:0;background:none;color:var(--L-fg-c8c8ce, #c8c8ce);cursor:pointer;-webkit-tap-highlight-color:transparent}.dl-mv button:hover{color:var(--L-fg-ffffff, #fff)}.dl-mv button:disabled{opacity:.3;cursor:default}",
    ".dl-tb table{border-collapse:separate;border-spacing:4px;font-size:var(--fs-3, 13px)}",
    ".dl-tb th{color: var(--L-fg-9aa0ad, #9aa0ad);font-weight: 600;font-size: var(--fs-2, 12px);padding: 0 2px;white-space: nowrap}",
    ".dl-tb th.nm{text-align:left;padding-right:10px}",
    ".dl-tb tr>th:first-child{position: sticky;left: 4px;z-index: 2;background: var(--L-bg-17171b, var(--L-bg-17171b, #17171b));box-shadow: -20px 0 0 var(--L-bg-17171b, var(--L-bd-17171b, #17171b))}",
    ".dl-tb.sc tr>th:first-child{box-shadow: -20px 0 0 var(--L-bg-17171b, var(--L-bd-17171b, #17171b))}",
    ".dl-tb td{min-width: 0;padding: 0;height: 32px;text-align: center;border-radius: 7px;font-weight: 800;background: var(--L-bg-202026, #202026);color: var(--L-fg-555555, #555)}",
    ".dl-empty{color: var(--L-fg-9aa0ad, #9aa0ad);font-size: var(--fs-3, 13px)}"
  ].join("");
  document.head.appendChild(css);

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function key(t) { return String(t || "").toLowerCase().replace(/\s*[\(\[].*$/, "").replace(/\s*-\s*clean ver\.?$/, "").replace(/\s+/g, " ").trim(); }
  function short(t) { return String(t || "").replace(/\s*[\(\[].*$/, "").trim() || t; }
  function bc(r) { return r <= 1 ? "#f5e84a" : r <= 3 ? "#f2b840" : r <= 10 ? "#e9cfa0" : r <= 20 ? "#e99a9a" : r <= 30 ? "#e3b07f" : r <= 40 ? "#a6c97a" : r <= 50 ? "#a9bde6" : "#5f86c9"; }
  function cell(r) { return r == null ? "<td>–</td>" : '<td style="background:' + bc(r) + ";color:" + (r > 50 ? "#fff" : "#16161a") + '">' + r + "</td>"; }
  var dn = null; try { dn = new Intl.DisplayNames(["ko"], { type: "region" }); } catch (e) {}
  function nm(cc) { if (src === "city") { var L = ((J.apple || {}).city || {}).list || {}; return (L[cc] && L[cc].name) || "도시"; } if (cc === "global") return "글로벌"; try { return dn ? dn.of(cc.toUpperCase()) : cc.toUpperCase(); } catch (e) { return cc.toUpperCase(); } }
  function md(d) { var p = String(d).split("-"); return +p[1] + "/" + +p[2]; }

  var COV = {};
  (typeof ALBUMS === "undefined" ? [] : ALBUMS).forEach(function (a) { if (a.image) (a.tracks || []).forEach(function (t) { COV[key(typeof t === "string" ? t : t.t)] = a.image; }); });
  function cov(t) { return COV[key(t)] || ""; }

  var FROM = "2026-12-03";
  var J = {}, src = "apple";
  function get(n) { return fetch("data/" + n + ".json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  Promise.all(["melon", "genie", "bugs", "apple", "streams", "shazam"].map(get)).then(function (a) {
    J = { melon: a[0] || {}, genie: a[1] || {}, bugs: a[2] || {}, apple: a[3] || {}, streams: a[4] || {}, shazam: a[5] || {} };
    Object.keys(J.melon.songs || {}).forEach(function (id) { var s = J.melon.songs[id]; if (s.img && !COV[key(s.title)]) COV[key(s.title)] = s.img; });
    ["genie", "bugs"].forEach(function (k) { (J[k].songs || []).forEach(function (s) { if (s.img && !COV[key(s.title)]) COV[key(s.title)] = s.img; }); });
    draw();
  });

  function domestic() {
    var S = {}, dates = {};
    function put(t, src2, d, r) { var k = key(t); var s = S[k] || (S[k] = { title: short(t), r: { melon: {}, genie: {}, bugs: {}, apple: {} } }); s.r[src2][d] = r; dates[d] = 1; }
    Object.keys(J.melon.songs || {}).forEach(function (id) { var s = J.melon.songs[id]; Object.keys(s.daily || {}).forEach(function (d) { put(s.title, "melon", d, s.daily[d]); }); });
    ["genie", "bugs"].forEach(function (k) { var dd = J[k].daily || {}; Object.keys(dd).forEach(function (d) { Object.keys(dd[d]).forEach(function (t) { put(t, k, d, dd[d][t]); }); }); });
    var ap = (J.apple || {}).songs || {};
    var APPLE_KR = { "2026-12-04": { "Love is Blind": 39 } };   // 봇이 모으기 전 날짜는 여기에 직접 적어요 (날짜: { 곡 제목: 순위 })
    Object.keys(APPLE_KR).forEach(function (d) { Object.keys(APPLE_KR[d]).forEach(function (t) { put(t, "apple", d, APPLE_KR[d][t]); }); });
    Object.keys(ap).forEach(function (k) { var h = ap[k].hist || {}; Object.keys(h).forEach(function (d) { if (h[d] && h[d].kr) put(ap[k].title, "apple", d, h[d].kr); }); });
    var ds = Object.keys(dates).filter(function (d) { return d >= FROM; }).sort();
    var list = Object.keys(S).map(function (k) { return S[k]; }).filter(function (s) { return ds.some(function (d) { return s.r.melon[d] || s.r.genie[d] || s.r.bugs[d] || s.r.apple[d]; }); });
    list.forEach(function (s) { var d = ds.filter(function (x) { return s.r.melon[x] || s.r.genie[x] || s.r.bugs[x] || s.r.apple[x]; }).pop(); s.last = d; s.best = Math.min(s.r.melon[d] || 999, s.r.genie[d] || 999, s.r.bugs[d] || 999, s.r.apple[d] || 999); });
    list.sort(function (a, b) { return b.last.localeCompare(a.last) || a.best - b.best; });
    var h = '<h3 class="dl-h">국내 일간</h3><p class="dl-sub">멜론 · 지니 · 벅스 · 애플 뮤직 · 다음 날 오후에 갱신</p>';
    if (!list.length) return h + '<p class="dl-empty">아직 기록이 없어요.</p>';
    DOM = list; DOMDS = ds;
    return h + '<div class="dl-grid">' + list.map(function (s, si) {
      var img = cov(s.title);
      return '<div class="dl-card"><div class="dl-hd"><span class="dl-cv"' + (img ? ' style="background-image:url(\'' + esc(img) + '\')"' : "") + '></span><span class="dl-tt"><b>' + esc(s.title) + '</b><small>' + md(s.last) + ' 기준</small></span><span class="dl-mv" hidden><button type="button" data-mv="-1" aria-label="이전 날짜 보기"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button type="button" data-mv="1" aria-label="다음 날짜 보기"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></span><button type="button" class="dl-sh" data-sh="d' + si + '" aria-label="' + esc(s.title) + ' 국내 일간 이미지로 공유"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>공유</button></div>' +
        '<div class="dl-tb"><table><tr><th></th>' + ds.map(function (d) { return "<th>" + md(d) + "</th>"; }).join("") + "</tr>" +
        [["melon", "멜론"], ["genie", "지니"], ["bugs", "벅스"], ["apple", "애플"]].map(function (x) { return '<tr><th class="nm">' + x[1] + "</th>" + ds.map(function (d) { return cell(s.r[x[0]][d]); }).join("") + "</tr>"; }).join("") +
        "</table></div></div>";
    }).join("") + "</div>";
  }

  function songsFrom(arr) {
    return arr.map(function (s) {
      var ds = Object.keys(s.hist || {}).sort(), d = ds[ds.length - 1], p = ds[ds.length - 2];
      if (!d) return null;
      var now = s.hist[d] || {}, prev = p ? s.hist[p] : null;
      var rows = Object.keys(now).map(function (cc) { var r = now[cc], q = prev ? prev[cc] : undefined; return { cc: cc, r: r, ch: !prev ? "" : q == null ? "new" : q - r }; }).sort(function (a, b) { return a.r - b.r; });
      var best = rows[0];
      rows.sort(function (a, b) { return (b.cc === "global") - (a.cc === "global") || a.r - b.r; });
      return { title: short(s.title), date: d, rows: rows, best: best };
    }).filter(function (s) { return s && s.rows.length; });
  }
  function overseas() {
    var list;
    if (src === "apple" || src === "city") {
      var ap = src === "city" ? ((J.apple || {}).city || {}).songs || {} : (J.apple || {}).songs || {};
      list = songsFrom(Object.keys(ap).map(function (k) { return { title: ap[k].title, hist: ap[k].hist }; }));
    } else if (src === "shazam") {
      var sz = (J.shazam || {}).songs || {};
      list = songsFrom(Object.keys(sz).map(function (k) { return { title: sz[k].title, hist: sz[k].hist }; }));
    } else {
      var sp = [];
      Object.keys(J.streams || {}).forEach(function (id) { var c = J.streams[id].chart || {}; Object.keys(c).forEach(function (t) {
        var h = {}; Object.keys(c[t].hist || {}).forEach(function (d) { h[d] = {}; Object.keys(c[t].hist[d]).forEach(function (cc) { h[d][cc.toLowerCase()] = c[t].hist[d][cc]; }); });
        sp.push({ title: c[t].title, hist: h });
      }); });
      list = songsFrom(sp);
    }
    var last = list.reduce(function (m, s) { return s.date > m ? s.date : m; }, "");
    list = list.filter(function (s) { return s.date === last; }).sort(function (a, b) { return b.rows.length - a.rows.length || a.best.r - b.best.r; });
    var CT = src === "city";
    var h = '<h3 class="dl-h">해외 일간</h3><p class="dl-sub">' + (last ? last.replace(/-/g, ".") + (CT ? " 도시별 Top 25 기준 · 진입한 도시가 많은 곡부터" : src === "shazam" ? " 샤잠 Top 200 기준 · 진입한 나라가 많은 곡부터" : " 일간 차트 기준 · 진입한 나라가 많은 곡부터") : "나라별 일간 차트") + "</p>" +
      '<div class="dl-src" id="dlSrc"><button type="button" data-s="apple" aria-pressed="' + (src === "apple") + '" style="--c:#fa2d55"><i></i>애플 뮤직</button><button type="button" data-s="spotify" aria-pressed="' + (src === "spotify") + '" style="--c:#1db954"><i></i>스포티파이</button><button type="button" data-s="city" aria-pressed="' + CT + '" style="--c:#fa2d55"><i></i>애플 도시</button><button type="button" data-s="shazam" aria-pressed="' + (src === "shazam") + '" style="--c:#1a8cff"><i></i>샤잠</button></div>';
    if (!list.length) return h + '<p class="dl-empty">아직 기록이 없어요.</p>';
    OVS = list; OVLAST = last;
    return h + '<div class="dl-grid">' + list.map(function (s, i) {
      var b = s.best, img = cov(s.title);
      return '<div class="dl-card' + (i === 0 ? " open" : "") + '"><button type="button" class="dl-hd"><span class="dl-cv"' + (img ? ' style="background-image:url(\'' + esc(img) + '\')"' : "") + '></span>' +
        '<span class="dl-tt"><b>' + esc(s.title) + '</b></span><span class="dl-n"><b>' + s.rows.length + '</b><small>' + (CT ? "개 도시" : "개국") + '</small><em>최고 ' + b.r + "위 · " + esc(nm(b.cc)) + '</em></span><span class="dl-ar">▼</span></button>' +
        '<div class="dl-list">' + s.rows.map(function (r) {
          var ch = r.ch === "" ? "" : r.ch === "new" ? '<span class="dl-nw">NEW</span>' : r.ch > 0 ? '<span class="dl-up">▲' + r.ch + "</span>" : r.ch < 0 ? '<span class="dl-dn">▼' + -r.ch + "</span>" : '<span class="dl-sm">유지</span>';
          return '<div class="dl-row' + (r.r === 1 ? " top" : "") + '"><span class="cc">' + (CT ? "" : r.cc === "global" ? "GL" : r.cc.toUpperCase()) + '</span><span class="nm">' + esc(nm(r.cc)) + '</span><span class="rk">' + r.r + '위</span><span class="ch">' + ch + "</span></div>";
        }).join("") + '<button type="button" class="dl-sh wide" data-sh="o' + i + '" aria-label="이 순위 이미지로 공유"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>공유</button></div></div>';
    }).join("") + "</div>";
  }

  var DOM = [], DOMDS = [], OVS = [], OVLAST = "";
  function ARTIST(t) { var ms = (J.melon || {}).songs || {}, k = key(t), hit = Object.keys(ms).filter(function (id) { return key(ms[id].title) === k; })[0];
    return hit ? String(ms[hit].artist || "").replace(/&nbsp;/g, " ").replace(/\s*\(.*?\)/g, "").trim() : ""; }
  var BUN = new Image(); BUN.src = "ptr-bunny.png";
  var SRCNAME = { apple: "APPLE MUSIC", spotify: "SPOTIFY", city: "APPLE MUSIC CITY", shazam: "SHAZAM" };
  function loadImg(u, f) { if (!u) return f(null); var im = new Image(), done = false; function go(ok) { if (!done) { done = true; f(ok ? im : null); } } im.onload = function () { go(true); }; im.onerror = function () { go(false); }; im.src = u; setTimeout(function () { go(false); }, 2500); }
  function base(art, F, H) {
    H = Math.max(1350, H || 1350);
    var W = 1080, c = document.createElement("canvas"); c.width = W; c.height = H; var x = c.getContext("2d");
    if (art) { x.filter = "blur(60px) saturate(140%)"; x.drawImage(art, -200 - (H - W) / 2, -200, H + 400, H + 400); x.filter = "none"; x.fillStyle = "rgba(8,8,12,0.64)"; x.fillRect(0, 0, W, H); }
    else { var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2a2236"); g.addColorStop(0.5, "#141419"); g.addColorStop(1, "#1d2230"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    function t(str, X, Y, size, w, col, al, sp) { x.font = w + " " + size + "px " + F; x.fillStyle = col; x.textAlign = al || "left"; if ("letterSpacing" in x) x.letterSpacing = (sp || 0) + "px"; x.fillText(str, X, Y); if ("letterSpacing" in x) x.letterSpacing = "0px"; }
    function rr(X, Y, w, h, r) { x.beginPath(); if (x.roundRect) x.roundRect(X, Y, w, h, r); else x.rect(X, Y, w, h); }
    x.save(); x.shadowColor = "rgba(0,0,0,0.5)"; x.shadowBlur = 80; x.shadowOffsetY = 30; rr(70, 90, W - 140, H - 240, 52); x.fillStyle = "rgba(22,22,28,0.86)"; x.fill(); x.restore();
    x.strokeStyle = "rgba(255,255,255,0.12)"; x.lineWidth = 2; rr(70, 90, W - 140, H - 240, 52); x.stroke();
    x.font = "700 28px " + F; var tw = x.measureText("정국 음원정보팀").width, bs = 45, ok = BUN.complete && BUN.naturalWidth, sx = W / 2 - ((ok ? bs + 10 : 0) + tw) / 2;
    if (ok) { x.drawImage(BUN, sx, H - 88 - bs * 0.78, bs, bs); sx += bs + 10; }
    t("정국 음원정보팀", sx, H - 88, 28, "700", "rgba(255,255,255,0.85)"); t("0901hz.github.io/stream", W / 2, H - 46, 24, "500", "rgba(255,255,255,0.45)", "center");
    return { c: c, x: x, t: t, rr: rr, W: W };
  }
  function head(o, art, label, date, title) {
    var px = 126, A = 120, ay = 210;
    o.t(label, px, 176, 26, "700", "rgba(255,255,255,0.55)", "left", 4); o.t(date, o.W - 126, 176, 28, "700", "rgba(255,255,255,0.6)", "right");
    o.x.save(); o.rr(px, ay, A, A, 18); o.x.clip(); if (art) o.x.drawImage(art, px, ay, A, A); else { o.x.fillStyle = "#33303d"; o.x.fillRect(px, ay, A, A); } o.x.restore();
    var ar = ARTIST(title);
    o.t(title, px + A + 32, ay + (ar ? 62 : 76), 52, "800", "#fff");
    if (ar) o.t(ar, px + A + 32, ay + 104, 28, "500", "rgba(255,255,255,0.55)");
    return ay + A + 60;
  }
  function drawDom(s, art, F) {
    var ds = DOMDS.filter(function (d) { return s.r.melon[d] || s.r.genie[d] || s.r.bugs[d] || s.r.apple[d]; }).slice(-14).reverse();
    var o = base(art, F, 640 + ds.length * 100);
    var y0 = head(o, art, "DAILY CHART · KOREA", s.last.slice(5).replace("-", "."), s.title);
    var K = [["melon", "멜론", "#3fd17a"], ["genie", "지니", "#4aa3ff"], ["bugs", "벅스", "#ff6b5e"], ["apple", "애플뮤직", "#fa5a7a"]];
    var tx = 126, tw = o.W - 252, c0 = 170, cw = (tw - c0) / K.length, rh = 100;
    K.forEach(function (k, j) { o.t(k[1], tx + c0 + cw * j + cw / 2, y0 + 20, 24, "700", k[2], "center"); });
    ds.forEach(function (d, i) {
      var y = y0 + 46 + i * rh;
      if (i === 0) { o.x.fillStyle = "rgba(255,255,255,0.08)"; o.rr(tx - 16, y, tw + 32, rh, 16); o.x.fill(); } else { o.x.fillStyle = "rgba(255,255,255,0.06)"; o.x.fillRect(tx, y, tw, 2); }
      var wd = "일월화수목금토"[new Date(d + "T00:00:00Z").getUTCDay()];
      o.t(md(d), tx, y + 50, 32, i === 0 ? "800" : "600", i === 0 ? "#fff" : "rgba(255,255,255,0.7)"); o.t("(" + wd + ")", tx, y + 80, 20, "500", "rgba(255,255,255,0.4)");
      K.forEach(function (k, j) {
        var v = s.r[k[0]][d], pv = ds[i + 1] ? s.r[k[0]][ds[i + 1]] : null, mx = tx + c0 + cw * j + cw / 2;
        if (!v) { o.t("–", mx, y + 60, 30, "500", "rgba(255,255,255,0.25)", "center"); return; }
        o.t(v + "위", mx, y + 58, i === 0 ? 40 : 32, "800", i === 0 ? "#fff" : "rgba(255,255,255,0.82)", "center");
        if (pv && pv !== v) o.t(pv > v ? "▲" + (pv - v) : "▼" + (v - pv), mx, y + 86, 20, "800", pv > v ? "#ff5a7a" : "#4aa3ff", "center");
      });
    });
    return o.c;
  }
  function drawOv(s, art, F) {
    var o = base(art, F), CT = src === "city";
    var y0 = head(o, art, (SRCNAME[src] || "") + " DAILY", s.date.slice(5).replace("-", "."), s.title);
    o.t(String(s.rows.length), 126, y0 + 96, 120, "900", "#e8c170"); o.x.font = "900 120px " + F; var w = o.x.measureText(String(s.rows.length)).width;
    o.t(CT ? "개 도시 진입" : "개국 진입", 126 + w + 18, y0 + 96, 40, "800", "#fff");
    o.t("최고 " + s.best.r + "위 · " + nm(s.best.cc), o.W - 126, y0 + 96, 30, "700", "rgba(255,255,255,0.7)", "right");
    var rows = s.rows.slice(0, 20), cw = (o.W - 252 - 40) / 2, rh = 62, ty = y0 + 150;
    rows.forEach(function (r, i) {
      var cx = 126 + (i >= 10 ? cw + 40 : 0), y = ty + (i % 10) * rh;
      o.x.fillStyle = "rgba(255,255,255,0.06)"; o.x.fillRect(cx, y + rh - 2, cw, 2);
      o.t(nm(r.cc), cx, y + 42, 28, "600", "rgba(255,255,255,0.85)");
      o.t(r.r + "위", cx + cw, y + 42, 30, "800", r.r === 1 ? "#e8c170" : "#fff", "right");
      var tx = r.ch === "" ? "" : r.ch === "new" ? "NEW" : r.ch > 0 ? "▲" + r.ch : r.ch < 0 ? "▼" + -r.ch : "";
      if (tx) { o.x.font = "800 30px " + F; var rw = o.x.measureText(r.r + "위").width; o.t(tx, cx + cw - rw - 14, y + 40, 18, "800", r.ch === "new" ? "#e8c170" : r.ch > 0 ? "#ff5a7a" : "#4aa3ff", "right"); }
    });
    if (s.rows.length > 20) o.t("외 " + (s.rows.length - 20) + (CT ? "개 도시" : "개국"), o.W / 2, ty + 10 * rh + 44, 24, "600", "rgba(255,255,255,0.5)", "center");
    return o.c;
  }
  function share(id, btn) {
    var F = getComputedStyle(document.body).fontFamily, isD = id[0] === "d", s = (isD ? DOM : OVS)[+id.slice(1)]; if (!s) return;
    var old = btn.textContent; btn.textContent = "만드는 중…"; btn.disabled = true;
    loadImg(cov(s.title), function (art) {
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
        var c = isD ? drawDom(s, art, F) : drawOv(s, art, F);
        c.toBlob(function (b) {
          btn.textContent = old; btn.disabled = false;
          var name = "jk-daily-" + (isD ? "kr" : src) + "-" + (isD ? s.last : s.date).replace(/-/g, "") + ".png", f = new File([b], name, { type: "image/png" });
          if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () {}); return; }
          var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        }, "image/png");
      });
    });
  }

  function draw() {
    box.innerHTML = domestic() + overseas();
    [].forEach.call(box.querySelectorAll(".dl-tb"), function (t) {
      var mv = t.parentNode.querySelector(".dl-mv"), bs = mv ? mv.children : [], seen = false;
      function sh() {
        var max = t.scrollWidth - t.clientWidth;
        t.classList.toggle("sc", t.scrollLeft > 2);
        if (!mv || !t.clientWidth) return;
        mv.hidden = max < 4; bs[0].disabled = t.scrollLeft < 3; bs[1].disabled = t.scrollLeft > max - 3;
      }
      var ths = t.querySelectorAll("tr:first-child th"), lab = t.querySelector("th.nm"), lw = 0, step = 42;
      function cols() {   // 보이는 날짜 칸이 반만 잘리지 않게 칸 너비를 맞춰요
        if (!lab) return;
        if (!lw) { lab.style.minWidth = ""; lw = Math.ceil(lab.getBoundingClientRect().width); }
        var room = t.clientWidth - 40 - lw, n = Math.min(ths.length - 1, Math.max(7, Math.floor(room / 38)));   // 칸 너비는 그전(약 35px)처럼 두고, 넓으면 날짜를 더 보여 줘요
        step = Math.floor(room / n);
        if (ths.length - 1 <= n) step = Math.min(step, 60);
        var w = lw + (ths.length - 1 > n ? room - step * n : 0);
        ths[0].style.width = ths[0].style.minWidth = lab.style.minWidth = w + "px"; ths[0].style.boxSizing = lab.style.boxSizing = "border-box"; ths[0].style.padding = "0";
        [].forEach.call(ths, function (h, i) { if (i) { h.style.boxSizing = "border-box"; h.style.width = h.style.minWidth = h.style.maxWidth = step - 4 + "px"; h.style.padding = "0"; h.style.letterSpacing = step < 35 ? "-.03em" : ""; } });
        t.style.scrollPaddingLeft = 16 + 4 + w + 4 + "px";
      }
      function fit() { if (!t.clientWidth) return; cols(); if (!seen) { seen = true; t.scrollLeft = t.scrollWidth; } sh(); }
      fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(t);   // 탭을 열 때 최신 날짜부터 보이게
      if (mv) mv.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        t.scrollBy({ left: b.getAttribute("data-mv") * Math.max(1, Math.floor((t.clientWidth - 40 - lw) / step)) * step, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      });
      sh(); t.addEventListener("scroll", sh, { passive: true });
    });
  }
  box.addEventListener("click", function (e) {
    var sh = e.target.closest("[data-sh]"); if (sh) { e.stopPropagation(); share(sh.dataset.sh, sh); return; }
    var s = e.target.closest("#dlSrc button"); if (s) { src = s.dataset.s; draw(); return; }
    var h = e.target.closest("button.dl-hd"); if (h) h.parentNode.classList.toggle("open");
  });
})();
