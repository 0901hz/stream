/* daily.js : 차트 페이지 "일간" 탭 (국내: 멜론·지니·벅스 날짜별 / 해외: 애플 뮤직·스포티파이 나라별) */
(function () {
  var box = document.getElementById("dlBox");
  if (!box) return;
  var css = document.createElement("style");
  css.textContent = [
    ".dl-h{margin:22px 0 4px;font-size:19px;font-weight:800}.dl-h:first-child{margin-top:4px}",
    ".dl-sub{margin:0 0 12px;color:#9aa0ad;font-size:13px}",
    ".dl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;align-items:start}",
    ".dl-card{background:#17171b;border:1px solid rgba(255,255,255,.08);border-radius:16px;overflow:hidden}",
    ".dl-hd{display:flex;gap:12px;align-items:center;width:100%;padding:14px 16px;background:none;border:0;color:inherit;font:inherit;text-align:left}",
    "button.dl-hd{cursor:pointer}",
    ".dl-cv{width:48px;height:48px;border-radius:10px;background:#2a2a30 center/cover;flex:none}",
    ".dl-tt{flex:1;min-width:0}.dl-tt b{display:block;font-size:15px;line-height:1.3}.dl-tt small{color:#9aa0ad;font-size:12px}",
    ".dl-n{text-align:right;flex:none}.dl-n b{display:block;font-size:22px;line-height:1}.dl-n small{display:block;color:#9aa0ad;font-size:11px;margin-top:3px}",
    ".dl-n em{display:block;font-style:normal;color:#cfd3dd;font-size:11px;margin-top:4px}",
    ".dl-ar{flex:none;color:#9aa0ad;font-size:11px;transition:transform .2s}.dl-card.open .dl-ar{transform:rotate(180deg)}",
    ".dl-list{display:none;max-height:300px;overflow:auto;border-top:1px solid rgba(255,255,255,.06)}.dl-card.open .dl-list{display:block}",
    ".dl-row{display:grid;grid-template-columns:34px 1fr 44px 44px;align-items:center;gap:6px;padding:10px 16px;border-bottom:1px solid rgba(255,255,255,.05);font-size:13px}",
    ".dl-row .cc{color:#9aa0ad;font-size:11px;font-weight:700}.dl-row .rk{text-align:right;font-weight:800}.dl-row .ch{text-align:right;font-size:11px;font-weight:700}",
    ".dl-row.top .nm{color:#f5e84a}",
    ".dl-up{color:#ff5a6e}.dl-dn{color:#5b8cff}.dl-nw{color:#f5c84a}.dl-sm{color:#777}",
    ".dl-src{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 12px}",
    ".dl-tb,.dl-list{scrollbar-width:none;-ms-overflow-style:none}.dl-tb::-webkit-scrollbar,.dl-list::-webkit-scrollbar{display:none}",
    ".dl-src button{flex:none;white-space:nowrap;padding:6px 10px!important;font-size:12.5px!important;gap:5px!important}",
    ".dl-src button{display:flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.16);background:none;color:#cfd3dd;font:inherit;font-size:13px;font-weight:700;cursor:pointer}",
    ".dl-src button i{width:9px;height:9px;border-radius:50%;background:var(--c)}",
    ".dl-src button[aria-pressed=true]{border-color:var(--c);color:#fff;background:rgba(255,255,255,.06)}",
    ".dl-tb{padding:0 16px 14px;overflow-x:auto}",
    ".dl-tb table{border-collapse:separate;border-spacing:4px;font-size:13px}",
    ".dl-tb th{color:#9aa0ad;font-weight:600;font-size:12px;padding:0 2px;white-space:nowrap}",
    ".dl-tb th.nm{text-align:left;padding-right:10px}",
    ".dl-tb td{min-width:38px;height:32px;text-align:center;border-radius:7px;font-weight:800;background:#202026;color:#555}",
    ".dl-empty{color:#9aa0ad;font-size:13px}"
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

  // 표지: 앨범 페이지 데이터 → 멜론·지니·벅스 표지 순으로 찾아요
  var COV = {};
  (typeof ALBUMS === "undefined" ? [] : ALBUMS).forEach(function (a) { if (a.image) (a.tracks || []).forEach(function (t) { COV[key(typeof t === "string" ? t : t.t)] = a.image; }); });
  function cov(t) { return COV[key(t)] || ""; }

  var FROM = "2026-12-03";   // 국내 일간 표를 보여 줄 첫 날 (발매일)
  var J = {}, src = "apple";
  function get(n) { return fetch("data/" + n + ".json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  Promise.all(["melon", "genie", "bugs", "apple", "streams", "shazam"].map(get)).then(function (a) {
    J = { melon: a[0] || {}, genie: a[1] || {}, bugs: a[2] || {}, apple: a[3] || {}, streams: a[4] || {}, shazam: a[5] || {} };
    Object.keys(J.melon.songs || {}).forEach(function (id) { var s = J.melon.songs[id]; if (s.img && !COV[key(s.title)]) COV[key(s.title)] = s.img; });
    ["genie", "bugs"].forEach(function (k) { (J[k].songs || []).forEach(function (s) { if (s.img && !COV[key(s.title)]) COV[key(s.title)] = s.img; }); });
    draw();
  });

  // ---------- 국내 ----------
  function domestic() {
    var S = {}, dates = {};
    function put(t, src2, d, r) { var k = key(t); var s = S[k] || (S[k] = { title: short(t), r: { melon: {}, genie: {}, bugs: {}, apple: {} } }); s.r[src2][d] = r; dates[d] = 1; }
    Object.keys(J.melon.songs || {}).forEach(function (id) { var s = J.melon.songs[id]; Object.keys(s.daily || {}).forEach(function (d) { put(s.title, "melon", d, s.daily[d]); }); });
    ["genie", "bugs"].forEach(function (k) { var dd = J[k].daily || {}; Object.keys(dd).forEach(function (d) { Object.keys(dd[d]).forEach(function (t) { put(t, k, d, dd[d][t]); }); }); });
    var ap = (J.apple || {}).songs || {};   // 애플 뮤직 한국 "오늘의 TOP 100"
    var APPLE_KR = { "2026-12-04": { "Love is Blind": 39 } };   // 봇이 모으기 전 날짜는 여기에 직접 적어요 (날짜: { 곡 제목: 순위 })
    Object.keys(APPLE_KR).forEach(function (d) { Object.keys(APPLE_KR[d]).forEach(function (t) { put(t, "apple", d, APPLE_KR[d][t]); }); });
    Object.keys(ap).forEach(function (k) { var h = ap[k].hist || {}; Object.keys(h).forEach(function (d) { if (h[d] && h[d].kr) put(ap[k].title, "apple", d, h[d].kr); }); });
    var ds = Object.keys(dates).filter(function (d) { return d >= FROM; }).sort();   // 발매일부터 날짜 순서대로 (최신 날짜가 오른쪽 끝)
    var list = Object.keys(S).map(function (k) { return S[k]; }).filter(function (s) { return ds.some(function (d) { return s.r.melon[d] || s.r.genie[d] || s.r.bugs[d] || s.r.apple[d]; }); });
    list.forEach(function (s) { var d = ds.filter(function (x) { return s.r.melon[x] || s.r.genie[x] || s.r.bugs[x] || s.r.apple[x]; }).pop(); s.last = d; s.best = Math.min(s.r.melon[d] || 999, s.r.genie[d] || 999, s.r.bugs[d] || 999, s.r.apple[d] || 999); });
    list.sort(function (a, b) { return b.last.localeCompare(a.last) || a.best - b.best; });
    var h = '<h3 class="dl-h">국내 일간</h3><p class="dl-sub">멜론 · 지니 · 벅스 · 애플 뮤직 · 다음 날 오후에 갱신</p>';
    if (!list.length) return h + '<p class="dl-empty">아직 기록이 없어요.</p>';
    return h + '<div class="dl-grid">' + list.map(function (s) {
      var img = cov(s.title);
      return '<div class="dl-card"><div class="dl-hd"><span class="dl-cv"' + (img ? ' style="background-image:url(\'' + esc(img) + '\')"' : "") + '></span><span class="dl-tt"><b>' + esc(s.title) + '</b><small>' + md(s.last) + ' 기준</small></span></div>' +
        '<div class="dl-tb"><table><tr><th></th>' + ds.map(function (d) { return "<th>" + md(d) + "</th>"; }).join("") + "</tr>" +
        [["melon", "멜론"], ["genie", "지니"], ["bugs", "벅스"], ["apple", "애플"]].map(function (x) { return '<tr><th class="nm">' + x[1] + "</th>" + ds.map(function (d) { return cell(s.r[x[0]][d]); }).join("") + "</tr>"; }).join("") +
        "</table></div></div>";
    }).join("") + "</div>";
  }

  // ---------- 해외 ----------
  function songsFrom(arr) {
    return arr.map(function (s) {
      var ds = Object.keys(s.hist || {}).sort(), d = ds[ds.length - 1], p = ds[ds.length - 2];
      if (!d) return null;
      var now = s.hist[d] || {}, prev = p ? s.hist[p] : null;
      var rows = Object.keys(now).map(function (cc) { var r = now[cc], q = prev ? prev[cc] : undefined; return { cc: cc, r: r, ch: !prev ? "" : q == null ? "new" : q - r }; }).sort(function (a, b) { return a.r - b.r; });
      return { title: short(s.title), date: d, rows: rows };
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
    list = list.filter(function (s) { return s.date === last; }).sort(function (a, b) { return b.rows.length - a.rows.length || a.rows[0].r - b.rows[0].r; });
    var CT = src === "city";
    var h = '<h3 class="dl-h">해외 일간</h3><p class="dl-sub">' + (last ? last.replace(/-/g, ".") + (CT ? " 도시별 Top 25 기준 · 진입한 도시가 많은 곡부터" : src === "shazam" ? " 샤잠 Top 200 기준 · 진입한 나라가 많은 곡부터" : " 일간 차트 기준 · 진입한 나라가 많은 곡부터") : "나라별 일간 차트") + "</p>" +
      '<div class="dl-src" id="dlSrc"><button type="button" data-s="apple" aria-pressed="' + (src === "apple") + '" style="--c:#fa2d55"><i></i>애플 뮤직</button><button type="button" data-s="spotify" aria-pressed="' + (src === "spotify") + '" style="--c:#1db954"><i></i>스포티파이</button><button type="button" data-s="city" aria-pressed="' + CT + '" style="--c:#fa2d55"><i></i>애플 도시</button><button type="button" data-s="shazam" aria-pressed="' + (src === "shazam") + '" style="--c:#1a8cff"><i></i>샤잠</button></div>';
    if (!list.length) return h + '<p class="dl-empty">아직 기록이 없어요.</p>';
    return h + '<div class="dl-grid">' + list.map(function (s, i) {
      var b = s.rows[0], img = cov(s.title);
      return '<div class="dl-card' + (i === 0 ? " open" : "") + '"><button type="button" class="dl-hd"><span class="dl-cv"' + (img ? ' style="background-image:url(\'' + esc(img) + '\')"' : "") + '></span>' +
        '<span class="dl-tt"><b>' + esc(s.title) + '</b></span><span class="dl-n"><b>' + s.rows.length + '</b><small>' + (CT ? "개 도시" : "개국") + '</small><em>최고 ' + b.r + "위 · " + esc(nm(b.cc)) + '</em></span><span class="dl-ar">▼</span></button>' +
        '<div class="dl-list">' + s.rows.map(function (r) {
          var ch = r.ch === "" ? "" : r.ch === "new" ? '<span class="dl-nw">NEW</span>' : r.ch > 0 ? '<span class="dl-up">▲' + r.ch + "</span>" : r.ch < 0 ? '<span class="dl-dn">▼' + -r.ch + "</span>" : '<span class="dl-sm">유지</span>';
          return '<div class="dl-row' + (r.r === 1 ? " top" : "") + '"><span class="cc">' + (CT ? "" : r.cc === "global" ? "GL" : r.cc.toUpperCase()) + '</span><span class="nm">' + esc(nm(r.cc)) + '</span><span class="rk">' + r.r + '위</span><span class="ch">' + ch + "</span></div>";
        }).join("") + "</div></div>";
    }).join("") + "</div>";
  }

  function draw() { box.innerHTML = domestic() + overseas(); [].forEach.call(box.querySelectorAll(".dl-tb"), function (t) { t.scrollLeft = t.scrollWidth; }); }   // 표는 최신 날짜(오른쪽 끝)가 보이게
  box.addEventListener("click", function (e) {
    var s = e.target.closest("#dlSrc button"); if (s) { src = s.dataset.s; draw(); return; }
    var h = e.target.closest("button.dl-hd"); if (h) h.parentNode.classList.toggle("open");
  });
})();
