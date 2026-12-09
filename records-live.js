(function () {
  var box = document.getElementById("recLive");
  if (!box) return;
  window.stDates = window.stDates || {};
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function done() { if (window.stRender) window.stRender(); }

  var css = [
    ".lv-row[data-id]{cursor:pointer}",
    ".dt-tabs{display:flex;gap:5px;margin:4px 0 2px;flex-wrap:wrap}",
    ".dt-lb{display:flex;align-items:center;gap:5px;margin:14px 0 4px;font-size:12px;color:#8a8a92}.dt-lb2{margin-top:18px}",
    ".dt-lb i{display:inline-grid;place-items:center;width:15px;height:15px;font-size:10px;font-style:normal;border:1px solid #6a6a72;border-radius:50%}",
    ".dt-tabs button{padding:4px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.18);background:transparent;color:#cfd3dd;font:inherit;font-size:12px;font-weight:700;cursor:pointer}",
    ".dt-tabs button.on{background:#6fb1ff;border-color:#6fb1ff;color:#0b0b0d}",
    "@media(max-width:600px){.dt-tabs{flex-wrap:nowrap;gap:4px}.dt-tabs button{flex:1 1 auto;padding:4px 0;font-size:11.5px;white-space:nowrap}}",
    ".dt-pane[hidden]{display:none}",
    ".lv-row[data-id]:hover,.lv-row[data-id]:focus-visible{border-color:#6f9be8;outline:none}",
    ".dt-ov{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px}",
    ".dt-box{position:relative;width:100%;max-width:600px;max-height:90vh;overflow:auto;background:#141416;color:#e8ecf5;border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:22px 20px}",
    ".dt-hero{display:flex;gap:14px;align-items:center;margin:0 28px 16px 0}.dt-hero img{width:76px;height:76px;flex:none;border-radius:8px;object-fit:cover}",
    ".dt-k{margin:0 0 3px;font-size:10.5px;font-weight:800;letter-spacing:.08em;color:#6fb1ff}.dt-hero h3{margin:0 0 3px;font-size:19px;line-height:1.25}.dt-a{margin:0;font-size:13px;color:#b8b8c0}.dt-f{margin:3px 0 0;font-size:11.5px;color:#7a7a82}",
    ".dt-stats{display:flex;gap:6px;margin:0 0 18px}.dt-st{flex:1;min-width:0;padding:7px 10px 6px;background:#1c1c20;border:1px solid rgba(255,255,255,.07);border-radius:10px}",
    ".dt-st small{display:block;font-size:11px;color:#8a8a92}.dt-st b{display:inline-block;margin-top:1px;font-size:17px;font-weight:800;line-height:1.2;color:#f2f2f5;white-space:nowrap}.dt-st b i{font-style:normal;font-size:12px;font-weight:600;margin-left:1px;color:#9a9aa2}",
    ".dt-st.main b{color:#6fb1ff}.dt-st em{display:inline-block;font-style:normal;font-size:11px;margin-left:4px;vertical-align:2px}.dt-st em .lv-chg{margin:0;font-size:11px}",
    ".dt-ordrow{display:flex;justify-content:flex-end;align-items:center;gap:10px;margin:-30px 0 8px}.dt-ordrow small{font-size:11.5px;color:#7a7a82}.dt-ord{padding:3px 10px;font:inherit;font-size:11.5px;color:#a8a8b0;background:none;border:1px solid #3a3a42;border-radius:99px;cursor:pointer}.dt-ord:hover{color:#fff;border-color:#5a5a62}",
    "@media (max-width:600px){.dt-ordrow{display:none}}",
    ".dt-days{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0 8px}.dt-dp{padding:4px 11px;font:inherit;font-size:12px;color:#a8a8b0;background:none;border:1px solid #3a3a42;border-radius:99px;cursor:pointer}.dt-dp.on{color:#141416;font-weight:700;background:#6fb1ff;border-color:#6fb1ff}@media (min-width:601px){.dt-days{display:none}}",
    ".dt-sec2{margin-top:30px}.dt-sec{margin:0 0 8px;font-size:14px;font-weight:800;color:#e8ecf5}",
    "@media (max-width:600px){.dt-hero img{width:64px;height:64px}.dt-hero h3{font-size:17px}.dt-stats{flex-wrap:wrap}.dt-st{flex:1 1 30%;padding:6px 8px}.dt-st b{font-size:16px}}",
    ".dt-x{position:absolute;top:10px;right:12px;background:none;border:0;color:#9a9aa2;font-size:28px;line-height:1;cursor:pointer}",
    ".dt-box h3{margin:0 32px 4px 0;font-size:20px}",
    ".dt-sub{margin:0 0 16px;color:#9a9aa2;font-size:14px}",
    ".dt-box h4{margin:20px 0 8px;font-size:15px;color:#cfcfd4}",
    ".dt-svg{width:100%;height:auto;display:block}",
    ".dt-wrap{position:relative}.dt-hit{cursor:pointer}",
    ".dt-tb.dt-day{min-width:0;width:auto;table-layout:auto}.dt-tb.dt-day th,.dt-tb.dt-day td{min-width:44px}",
    ".dt-tip{position:absolute;margin:0;padding:4px 10px;font-size:12px;font-weight:700;color:#0b0b0d;background:#6fb1ff;border-radius:99px;white-space:nowrap;pointer-events:none;transform:translate(-50%,-130%)}",
    ".dt-lg{display:flex;gap:14px;margin:0 0 6px;font-size:12px;color:#9a9aa2}.dt-lg span{display:flex;align-items:center;gap:5px}.dt-lg i{display:block;width:14px;height:3px;border-radius:2px;background:#6fb1ff}.dt-lg i.y{height:2px;background:rgba(255,255,255,.4)}",
    ".dt-empty,.dt-note{color:#9a9aa2;font-size:13px;margin:8px 0}",
    ".dt-scroll{overflow-x:auto}",
    ".dt-tb{border-collapse:collapse;font-size:12px;min-width:920px;width:100%;table-layout:fixed}.dt-tb tr>:first-child{width:52px}",
    ".dt-tb th,.dt-tb td{border:1px solid rgba(255,255,255,.1);padding:5px 4px;text-align:center;white-space:nowrap}",
    ".dt-tb th{background:rgba(255,255,255,.06);color:#9a9aa2;font-weight:600}",
    ".dt-tb td.r1{background:#f5e84a;color:#222;font-weight:700}",
    ".dt-tb td.r2{background:#f2b840;color:#222;font-weight:700}",
    ".dt-tb td.r3{background:#e9cfa0;color:#222}",
    ".dt-tb td.r4{background:#4a4a52;color:#fff}",
    ".dt-tb td.r5{background:#26262a;color:#d0d0d6}",
    ".dt-tb td.out{color:#5c5c63}",

    ".lv-chg{display:block;margin-top:2px;font-size:11px;font-weight:800;letter-spacing:0}",
    ".lv-chg.up{color:#ff6b6b}.lv-chg.down{color:#6fb1ff}.lv-chg.same{color:#808088}.lv-chg.new{color:#f2b840}",
    ".dt-sub .lv-chg{display:inline;margin:0 0 0 6px;font-size:13px}",
    ".lv-row{grid-template-columns:48px 52px minmax(0,1fr) auto}.lv-th{width:48px;height:48px;border-radius:4px;object-fit:cover;background:#2a2a2f;display:block}.lv-no{text-align:center;line-height:1.1}.lv-no small{display:none}",
  ].join("\n");
  var stEl = document.createElement("style"); stEl.textContent = css; document.head.appendChild(stEl);

  function topRank(s) {
    var base = String(s.title || "").replace(/\s+-\s+.*$/, "");
    var r = ((window.RECORDS || {}).charted || []).filter(function (x) { return x.title === base; })[0];
    var p = s.peak ? s.peak.rank : null;
    if (r && r.hot && (p == null || r.hot < p)) return { rank: r.hot, at: "" };
    return s.peak ? { rank: p, at: s.peak.at } : { rank: "-", at: "" };
  }
  var SH = 0, NV = "";
  function sk(k) { return SH ? keyOf(new Date(dateOf(k).getTime() - SH * 36e5)) : k; }
  function shiftMap(h) { if (!SH) return h; var o = {}; Object.keys(h).forEach(function (k) { o[sk(k)] = h[k]; }); return o; }
  function relHour(s, h) {
    var fk = Object.keys(h).sort()[0];
    if (!fk || !s.firstSeen || !DB || !DB.since || s.firstSeen.slice(0, 13) <= String(DB.since).slice(0, 13)) return 0;
    return +fk.slice(11, 13);
  }
  function dayPills(m, w) {
    var ds = {}; Object.keys(m).forEach(function (k) { ds[k.slice(0, 10)] = 1; });
    var list = Object.keys(ds).sort().reverse().slice(0, 8);
    if (list.length < 2) return "";
    return '<div class="dt-days" data-w="' + w + '">' + list.map(function (d) { return '<button type="button" class="dt-dp" data-d="' + d + '">' + lab(d) + "</button>"; }).join("") + "</div>";
  }
  function flip(b, asc) {
    var t = b.parentNode.nextElementSibling.querySelector("tbody") || b.parentNode.nextElementSibling.querySelector("table");
    var rs = [].slice.call(t.querySelectorAll("tr[data-day]"));
    rs.sort(function (x, y) { return asc ? (x.dataset.day < y.dataset.day ? -1 : 1) : (x.dataset.day < y.dataset.day ? 1 : -1); });
    rs.forEach(function (r) { r.parentNode.appendChild(r); });
    b.textContent = asc ? "오래된순 ↑" : "최신순 ↓";
  }
  function bc(r) { return r === 1 ? "#f5e84a" : r <= 3 ? "#f2b840" : r <= 10 ? "#e9cfa0" : r <= 20 ? "#e99a9a" : r <= 30 ? "#e3b07f" : r <= 40 ? "#a6c97a" : r <= 50 ? "#a9bde6" : "#5f86c9"; }
  function hr(i) { return (i + SH) % 24; }
  function hero(s, h, hn) {
    var fk = Object.keys(h).sort()[0] || "", dk = Object.keys(s.daily || {}).sort(), dr = dk.length ? s.daily[dk[dk.length - 1]] : null, pk = topRank(s).rank;
    function st(lb, v, sub, cl) { return '<div class="dt-st' + (cl ? " " + cl : "") + '"><small>' + lb + "</small><b>" + v + "</b>" + (sub ? "<em>" + sub + "</em>" : "") + "</div>"; }
    return '<div class="dt-hero">' + (s.img ? '<img src="' + esc(s.img) + '" alt="">' : "") +
      '<div><h3>' + esc(s.title) + '</h3><p class="dt-a">' + esc(s.artist) + "</p>" +
      "</div></div>" +
      '<div class="dt-stats">' +
        st("TOP100", s.rank ? s.rank + "<i>위</i>" : "-", change(s), "main") +
        st("최고", pk !== "-" && pk != null ? pk + "<i>위</i>" : "-") +
        st("HOT100", hn != null ? hn + "<i>위</i>" : "-") +
        st("일간", dr ? dr + "<i>위</i>" : "-") +
        (s.likeCnt ? st("좋아요", Number(s.likeCnt).toLocaleString()) : "") +
      "</div>";
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function keyOf(d) { return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()) + " " + pad(d.getUTCHours()); }
  function dateOf(k) { return new Date(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10), +k.slice(11, 13))); }
  function hourHistory(s) {
    var h = {}, src = s.history || {};
    Object.keys(src).forEach(function (k) { if (k.length === 13) h[k] = src[k]; });
    var fill = (window.MELON_FILL || {})[s.id] || {};
    Object.keys(fill).forEach(function (k) { if (h[k] == null) h[k] = fill[k]; });
    var st = window.MELON_START || "";
    if (st) Object.keys(h).forEach(function (k) { if (k < st) delete h[k]; });
    return h;
  }

  function change(s) {
    if (!s.rank) return "";
    var h = hourHistory(s);
    var prevKeys = Object.keys(h).filter(function (k) { return k < NOW; }).sort();
    if (!prevKeys.length) return "";
    var prev = h[prevKeys[prevKeys.length - 1]];
    if (prev === null) return '<span class="lv-chg new">NEW</span>';
    var d = prev - s.rank;
    if (d > 0) return '<span class="lv-chg up" title="직전 기록 대비">▲' + d + "</span>";
    if (d < 0) return '<span class="lv-chg down" title="직전 기록 대비">▼' + (-d) + "</span>";
    return '<span class="lv-chg same" title="직전 기록 대비">유지</span>';
  }

  function lab(d) {
    if (!d) return "";
    var t = NV.slice(0, 10), y = keyOf(new Date(dateOf(t + " 00").getTime() - 864e5)).slice(0, 10), md = d.slice(5, 7) + "." + d.slice(8, 10);
    return d === t ? "오늘 " + md : d === y ? "어제 " + md : md;
  }
  function cmpName(cmp, day) {
    if (!cmp) return "";
    if (NV) return lab(cmp);
    var n = Math.round((dateOf(day + " 00") - dateOf(cmp + " 00")) / 864e5), md = cmp.slice(5, 7) + "." + cmp.slice(8, 10);
    if (SH) return md;
    return n === 1 ? "어제 " + md : n === 7 ? "1주 전 " + md : md;
  }
  function chart(h, end, cmp, opt) {
    opt = opt || {};
    var nowH = +end.slice(11, 13), day = end.slice(0, 10), today = [], yest = [], cn = cmpName(cmp, day);
    for (var hh = 0; hh < 24; hh++) {
      var kt = day + " " + pad(hh);
      var ky = cmp ? cmp + " " + pad(hh) : "";
      today.push({ k: kt, r: hh <= nowH ? h[kt] : null });
      yest.push({ k: ky, r: ky ? h[ky] : undefined });
    }
    var all = today.concat(yest);
    var vals = all.map(function (p) { return p.r; }).filter(function (r) { return typeof r === "number"; });
    if (!vals.length) return '<p class="dt-empty">' + lab(day) + (cn ? ", " + cn : "") + " " + (opt.name || "TOP 100") + "에 오른 기록이 아직 없어요.</p>";
    var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals), span = Math.max(mx - mn, 4);
    var step = [1, 2, 5, 10, 20, 25].filter(function (x) { return span / x <= 4; })[0] || 25;
    var lo = Math.max(step === 1 ? 1 : 0, Math.floor((mn - 1) / step) * step), hi = Math.min(100, Math.ceil((mx + 1) / step) * step);
    if (lo < 1) lo = 1;
    var ticks = []; for (var tk = Math.ceil(lo / step) * step; tk <= hi; tk += step) if (tk >= 1) ticks.push(tk);
    if (ticks[0] !== lo) ticks.unshift(lo);
    lo = 1; hi = 100; ticks = [1, 20, 40, 60, 80, 100];   // 세로축은 항상 1~100위로 고정
    var mob = window.innerWidth < 560, W = mob ? 360 : 600, H = mob ? 210 : 240, L = mob ? 34 : 40, R = 14, T = 18, B = 26, P = 12;
    function X(i) { return L + P + i / 23 * (W - L - R - P); }
    function Y(r) { return T + (r - lo) / (hi - lo) * (H - T - B); }
    function fz(i) { var x = hr(i); return opt.freeze === "hot" ? x >= 2 && x <= 6 : opt.freeze !== false && x >= 1 && x <= 7; }   // HOT100은 2~6시만 회색
    var svg = '<svg class="dt-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="시간별 순위 추이">';
    ticks.forEach(function (r) {
      svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(r).toFixed(1) + '" y2="' + Y(r).toFixed(1) + '" stroke="rgba(255,255,255,.1)"/>' +
             '<text x="' + (L - 8) + '" y="' + (Y(r) + 3.5).toFixed(1) + '" text-anchor="end" font-size="' + (mob ? 9.5 : 10.5) + '" fill="#8a8a92">' + r + "위</text>";
    });
    for (var gi = 0; gi < 24; gi++) {
      if (gi % 6 === 0) svg += '<line x1="' + X(gi).toFixed(1) + '" x2="' + X(gi).toFixed(1) + '" y1="' + (T - 8) + '" y2="' + (H - B + 2) + '" stroke="rgba(255,255,255,' + ".08" + ')"/>';
      if (gi % 3 === 0) svg += '<text x="' + X(gi).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="' + (mob ? 9.5 : 10) + '" fill="#8a8a92">' + hr(gi) + "시</text>";
    }
    if (opt.freeze !== false && opt.freeze !== "hot") {
      var fs0 = -1;
      for (var fi = 0; fi <= 24; fi++) {
        if (fi < 24 && fz(fi)) { if (fs0 < 0) fs0 = fi; continue; }
        if (fs0 >= 0) {
          var fx1 = X(fs0), fx2 = X(fi - 1);
          svg += '<rect x="' + fx1.toFixed(1) + '" y="' + (T - 8) + '" width="' + (fx2 - fx1).toFixed(1) + '" height="' + (H - B - T + 10) + '" fill="rgba(255,255,255,.045)"/>' +
                 '<text x="' + ((fx1 + fx2) / 2).toFixed(1) + '" y="' + (T + 4) + '" text-anchor="middle" font-size="' + (mob ? 9.5 : 10.5) + '" fill="#6a6a72">프리징</text>';
          fs0 = -1;
        }
      }
    }
    function lines(arr, color, w, fzColor, dash) {
      var out = "", on = [];
      arr.forEach(function (p, i) { if (typeof p.r === "number") on.push({ i: i, r: p.r }); });
      on.forEach(function (p, j) {
        if (!j) return;
        var q = on[j - 1]; if (p.i - q.i > 1) return;
        var f = fz(q.i) || fz(p.i);
        out += '<line x1="' + X(q.i).toFixed(1) + '" y1="' + Y(q.r).toFixed(1) + '" x2="' + X(p.i).toFixed(1) + '" y2="' + Y(p.r).toFixed(1) + '" stroke="' + (f ? fzColor : color) + '" stroke-width="' + w + '"' + (dash && !f ? ' stroke-dasharray="' + dash + '"' : "") + ' stroke-linecap="round"/>';
      });
      return out;
    }
    svg += lines(yest, "rgba(255,255,255,.22)", 1.5, "rgba(255,255,255,.12)");
    svg += lines(today, "#6fb1ff", 2.5, "#55555d", "5 3");
    var on = [];
    today.forEach(function (p, i) { if (typeof p.r === "number") on.push({ i: i, r: p.r }); });
    yest.forEach(function (p, i) {
      if (typeof p.r !== "number" || fz(i)) return;
      svg += '<circle class="dt-hit" cx="' + X(i).toFixed(1) + '" cy="' + Y(p.r).toFixed(1) + '" r="9" fill="transparent" data-t="' + cn + " " + hr(i) + "시 · " + p.r + '위"/>';
    });
    var keep = {}, kept = [];
    for (var kj = on.length - 1; kj >= 0; kj--) {
      var kp = on[kj], kl = kj === on.length - 1, kv = kj ? on[kj - 1].r : null;
      if (!(kl || !mob || kp.i === 0 || kp.r !== kv || (fz(kp.i) && !fz(kp.i - 1)))) continue;
      var kx = X(kp.i), ky = Y(kp.r), kw = String(kp.r).length * 6 + 8;
      if (kept.some(function (o) { return Math.abs(o.x - kx) < (o.w + kw) / 2 + 1 && Math.abs(o.y - ky) < 16; })) continue;
      kept.push({ x: kx, y: ky, w: kw }); keep[kj] = 1;
    }
    on.forEach(function (p, j) {
      var last = j === on.length - 1, yr = yest[p.i].r, f = fz(p.i);
      if (keep[j]) {
        var s = String(p.r), fs = last ? 11.5 : mob ? 9 : 10, cw = s.length * fs * 0.62 + (mob ? 6 : 8), ch = fs + 6;
        svg += '<rect x="' + (X(p.i) - cw / 2).toFixed(1) + '" y="' + (Y(p.r) - ch / 2).toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + ch + '" rx="3" fill="' + (f ? "#2a2a30" : last ? bc(p.r) : "#1a1a1e") + '" stroke="' + bc(p.r) + '" stroke-width="' + (last ? 1 : 1.4) + '"' + (f ? ' stroke-dasharray="3 2"' : "") + '/>' +
               '<text x="' + X(p.i).toFixed(1) + '" y="' + (Y(p.r) + fs * 0.36).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" font-weight="' + (last ? 800 : 700) + '" fill="' + (f ? "#b8b8c0" : last ? (p.r > 50 ? "#fff" : "#1a1a1e") : "#e8ecf5") + '">' + s + "</text>";
      } else svg += '<circle cx="' + X(p.i).toFixed(1) + '" cy="' + Y(p.r).toFixed(1) + '" r="2.5" fill="' + (f ? "#55555d" : "#6fb1ff") + '"/>';
      svg += '<circle class="dt-hit" cx="' + X(p.i).toFixed(1) + '" cy="' + Y(p.r).toFixed(1) + '" r="10" fill="transparent" data-t="' + lab(day) + " " + hr(p.i) + "시 · " + p.r + "위" + (typeof yr === "number" ? " (" + cn + " " + yr + "위)" : "") + '"/>';
    });
    var lg = '<p class="dt-lg"><span><i></i>' + lab(day) + "</span>" + (cn ? '<span><i class="y"></i>' + cn + "</span>" : "") + "</p>";
    if (!on.length) return lg + svg + "</svg>";
    return '<div class="dt-wrap">' + lg + svg + '</svg><p class="dt-tip" hidden></p></div>';
  }

  function dayChart(s) {
    var d = s.daily || {}, ks = Object.keys(d).sort().slice(-14);
    var vals = ks.map(function (k) { return d[k]; }).filter(function (r) { return typeof r === "number"; });
    if (!vals.length) return '<p class="dt-empty">일간 TOP 100에 오른 기록이 아직 없어요.</p>';
    var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals), span = Math.max(mx - mn, 4);
    var step = [1, 2, 5, 10, 20, 25].filter(function (x) { return span / x <= 4; })[0] || 25;
    var lo = Math.max(1, Math.floor((mn - 1) / step) * step), hi = Math.min(100, Math.ceil((mx + 1) / step) * step);
    if (hi <= lo) hi = lo + step;
    var ticks = []; for (var tk = Math.ceil(lo / step) * step; tk <= hi; tk += step) if (tk >= 1) ticks.push(tk);
    if (ticks[0] !== lo) ticks.unshift(lo);
    var mob = window.innerWidth < 560, W = mob ? 360 : 600, H = mob ? 210 : 230, L = mob ? 32 : 38, R = 14, T = 26, B = 30, n = ks.length;
    function X(i) { return n > 1 ? L + i / (n - 1) * (W - L - R) : (L + W - R) / 2; }
    function Y(r) { r = Math.max(lo, Math.min(hi, r)); return T + (r - lo) / (hi - lo) * (H - T - B); }
    var svg = '<svg class="dt-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="일간 순위 추이">';
    ticks.forEach(function (r) {
      svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(r).toFixed(1) + '" y2="' + Y(r).toFixed(1) + '" stroke="rgba(255,255,255,.12)"/>' +
             '<text x="' + (L - 6) + '" y="' + (Y(r) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#9a9aa2">' + r + "위</text>";
    });
    var every = n > 8 ? 2 : 1;
    ks.forEach(function (k, i) {
      if (i % every === 0 || i === n - 1) svg += '<text x="' + X(i).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" fill="#9a9aa2">' + +k.slice(5, 7) + "/" + +k.slice(8, 10) + "</text>";
    });
    var prev = null;
    ks.forEach(function (k, i) {
      var r = d[k];
      if (typeof r === "number" && prev !== null) svg += '<line x1="' + X(prev.i).toFixed(1) + '" y1="' + Y(prev.r).toFixed(1) + '" x2="' + X(i).toFixed(1) + '" y2="' + Y(r).toFixed(1) + '" stroke="#6fb1ff" stroke-width="2.5"/>';
      prev = typeof r === "number" ? { i: i, r: r } : null;
    });
    ks.forEach(function (k, i) {
      var r = d[k]; if (typeof r !== "number") return;
      var last = i === n - 1;
      svg += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(r).toFixed(1) + '" r="' + (last ? 5 : 3.5) + '" fill="#6fb1ff" stroke="#0b0b0d" stroke-width="1.5"/>' +
             '<text x="' + X(i).toFixed(1) + '" y="' + (Y(r) - (last ? 10 : 8)).toFixed(1) + '" text-anchor="middle" font-size="' + (last ? 12 : 10) + '" font-weight="' + (last ? 800 : 600) + '" fill="' + (last ? "#fff" : "#a9cdf5") + '">' + r + "</text>" +
             '<circle class="dt-hit" cx="' + X(i).toFixed(1) + '" cy="' + Y(r).toFixed(1) + '" r="11" fill="transparent" data-t="' + +k.slice(5, 7) + "/" + +k.slice(8, 10) + " · " + r + '위"/>';
    });
    return '<div class="dt-wrap">' + svg + '</svg><p class="dt-tip" hidden></p></div>';
  }
  function hotHour(id) {
    var src = ((((DB || {}).charts || {}).hot100 || {}).history || {})[id] || {}, h = {};
    Object.keys(src).forEach(function (k) { if (k.length === 13) h[k] = src[k]; });
    return h;
  }
  function hotNow(id) {
    var it = (((((DB || {}).charts || {}).hot100 || {}).periods || {}).latest || {})[id];
    return it ? it.rank : null;
  }
  function daily(s) {
    var d = s.daily || {}, ks = Object.keys(d).sort().reverse().slice(0, 14);
    if (!ks.length) return "";
    return "<div class=\"dt-scroll\"><table class=\"dt-tb dt-day\" style=\"table-layout:fixed;width:" + (ks.length * 50) + "px\"><colgroup>" + ks.map(function () { return '<col style="width:50px">'; }).join("") + "</colgroup><tr>" +
      ks.map(function (k) { return "<th>" + k.slice(5, 7) + "/" + k.slice(8, 10) + "</th>"; }).join("") + "</tr><tr>" +
      ks.map(function (k) { return d[k] == null ? '<td class="out">–</td>' : "<td>" + d[k] + "</td>"; }).join("") + "</tr></table></div>" +
      "";
  }
  function table(h, nf) {
    var keys = Object.keys(h).sort();
    if (!keys.length) return '<p class="dt-empty">시간별 기록은 자동 수집이 시작되면 쌓여요.</p>';
    var days = {};
    keys.forEach(function (k) { var d = k.slice(0, 10); (days[d] = days[d] || {})[+k.slice(11, 13)] = h[k]; });
    var curDay = NV ? NV.slice(0, 10) : "", curH = NV ? +NV.slice(11, 13) : -1;
    var order = Object.keys(days).sort().reverse().slice(0, 8);
    var best = null, bestAt = "";
    keys.forEach(function (k) { var r = h[k]; if (typeof r === "number" && (best === null || r < best)) { best = r; bestAt = k; } });
    function fz(hh) { var x = hr(hh); return nf === "hot" ? x >= 2 && x <= 6 : !nf && x >= 1 && x <= 7; }
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function cls(r, d, hh, skipFz) {
      var c = [];
      if (r === null) c.push("out");
      else if (r !== undefined) c.push(r === 1 ? "r1" : r <= 3 ? "r2" : r <= 10 ? "r3" : r <= 50 ? "r4" : "r5", r > 10 ? "k" + Math.min(5, Math.ceil(r / 10) - 1) : "");
      if (!c[c.length - 1]) c.pop();
      if (!skipFz && fz(hh)) c.push("fz");
      if (d === curDay && hh === curH) c.push("now");
      return c.length ? ' class="' + c.join(" ") + '"' : "";
    }
    function val(r) { return r === undefined ? "" : r === null ? "–" : r; }
    function md(d) { return d.slice(5).replace("-", "/"); }
    var hh;

    var legend = "";

    var head = "<tr><th>날짜</th>";
    for (hh = 0; hh < 24; hh++) {
      var hc = (fz(hh) ? "fz " : "") + (hh === curH ? "cur" : "");
      head += "<th" + (hc.trim() ? ' class="' + hc.trim() + '"' : "") + ">" + hr(hh) + "</th>";
    }
    var rows = order.map(function (d) {
      var tr = '<tr data-day="' + d + '"><th class="dt-pick' + (d === curDay ? " today" : "") + '" title="눌러서 그래프와 비교">' + md(d) + "</th>";
      for (hh = 0; hh < 24; hh++) { var r = days[d][hh]; tr += "<td" + cls(r, d, hh) + ">" + val(r) + "</td>"; }
      return tr + "</tr>";
    }).join("");

    var vd = order;
    var pills = '<div class="hg-pills">' + vd.map(function (d, i) {
      return '<button type="button" class="hg-pill' + (i ? "" : " on") + '" data-i="' + i + '" data-day="' + d + '">' + (d === curDay ? "오늘" : md(d)) + "</button>";
    }).join("") + "</div>";
    var grids = vd.map(function (d, i) {
      var cells = "";
      for (hh = 0; hh < 24; hh++) {
        var r = days[d][hh], v = val(r);
        var yd = keyOf(new Date(dateOf(d + " 00").getTime() - 86400000)).slice(0, 10), y = (days[yd] || {})[hh], cmp = "";
        if (typeof r === "number" && typeof y === "number") cmp = y > r ? '<u class="up">▲' + (y - r) + "</u>" : y < r ? '<u class="dn">▼' + (r - y) + "</u>" : "<u>–</u>";
        else if (typeof r === "number" && y === null) cmp = '<u class="nw">NEW</u>';
        cells += "<div" + cls(r, d, hh).replace('class="', 'class="hc ').replace(/^$/, ' class="hc"') + "><small>" + hr(hh) + "시</small><b>" + (v === "" ? "&nbsp;" : v) + "</b>" + (cmp || "<u>&nbsp;</u>") + "</div>";
      }
      return '<div class="hg"' + (i ? " hidden" : "") + ">" + cells + "</div>";
    }).join("");
    return legend +
      '<div class="dt-ordrow"><small>날짜를 누르면 그래프에 보여요 · 2개까지 비교</small><button type="button" class="dt-ord">최신순 ↓</button></div>' +
      '<div class="dt-scroll dt-h"><table class="dt-tb">' + head + "</tr>" + rows + "</table></div>" +
      '<div class="dt-vert">' + pills + grids + '<p class="hg-note">▲▼ 어제 같은 시간 대비 · 파란 점 = 그래프 표시</p></div>';
  }


  var BUN2 = new Image(); BUN2.src = "ptr-bunny.png";
  // ── 시간별 순위 이미지 (사이트 칸 색 그대로) ──
  function shareGrid(s, chartName, day, grid) {
    if (!grid) return;
    var F = getComputedStyle(document.body).fontFamily, B = function (t) { return String(t || "").replace(/\s*[\(\[-].*$/, "").toLowerCase().replace(/[^0-9a-z가-힣]/g, ""); };
    var own = ""; (typeof ALBUMS !== "undefined" ? ALBUMS : []).some(function (al) { var hit = B(al.title) === B(s.title) || (al.tracks || []).some(function (t) { return B(t) === B(s.title); }); if (hit && al.image) own = al.image; return hit && own; });
    var cells = [].map.call(grid.querySelectorAll(".hc"), function (c) {
      var cs = getComputedStyle(c), b = c.querySelector("b"), u = c.querySelector("u"), sm = c.querySelector("small");
      return { bg: cs.backgroundColor, fz: c.classList.contains("fz"), now: c.classList.contains("now"), h: sm.textContent, v: b.textContent.trim(), vc: getComputedStyle(b).color, sc: getComputedStyle(sm).color, u: u ? u.textContent.trim() : "", uc: u ? getComputedStyle(u).color : "" };
    });
    var im = new Image(), done = false; im.crossOrigin = "anonymous";
    function go(ok) { if (done) return; done = true; (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { paint(ok ? im : null); }); }
    im.onload = function () { go(true); }; im.onerror = function () { go(false); };
    var src = own || s.img; if (src) { im.src = src; setTimeout(function () { go(false); }, 2500); } else go(false);
    function paint(art) {
      var W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; var x = c.getContext("2d");
      function t(str, X, Y, size, w, col, al, sp) { x.font = w + " " + size + "px " + F; x.fillStyle = col; x.textAlign = al || "left"; if ("letterSpacing" in x) x.letterSpacing = (sp || 0) + "px"; x.fillText(str, X, Y); if ("letterSpacing" in x) x.letterSpacing = "0px"; }
      function rr(X, Y, w, h, r) { x.beginPath(); x.roundRect(X, Y, w, h, r); }
      if (art) { x.filter = "blur(60px) saturate(140%)"; x.drawImage(art, -200, -200, W + 400, H + 400); x.filter = "none"; x.fillStyle = "rgba(8,8,12,0.62)"; x.fillRect(0, 0, W, H); }
      else { var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2a2236"); g.addColorStop(0.5, "#141419"); g.addColorStop(1, "#1d2230"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
      var cy = 170, ch = 920, cx = 70, cw = W - 140, px = cx + 56;
      x.save(); x.shadowColor = "rgba(0,0,0,0.5)"; x.shadowBlur = 80; x.shadowOffsetY = 30; rr(cx, cy, cw, ch, 52); x.fillStyle = "rgba(22,22,28,0.85)"; x.fill(); x.restore();
      x.strokeStyle = "rgba(255,255,255,0.12)"; x.lineWidth = 2; rr(cx, cy, cw, ch, 52); x.stroke();
      t("HOURLY CHART · " + chartName.toUpperCase(), px, cy + 86, 26, "700", "rgba(255,255,255,0.55)", "left", 3);
      t(day.slice(5).replace("-", "."), cx + cw - 56, cy + 86, 28, "700", "rgba(255,255,255,0.6)", "right");
      var A = 120, ay = cy + 120;
      x.save(); rr(px, ay, A, A, 18); x.clip(); if (art) x.drawImage(art, px, ay, A, A); else { x.fillStyle = "#33303d"; x.fillRect(px, ay, A, A); } x.restore();
      t(String(s.title).replace(/\s*\((feat|with)[^)]*\)/i, "").trim(), px + A + 32, ay + 62, 52, "800", "#fff", "left", -1);
      t(String(s.artist || "").replace(/&nbsp;/g, " ").replace(/\s*\(.*?\)/g, ""), px + A + 32, ay + 104, 28, "500", "rgba(255,255,255,0.55)");
      var gx = px, gw = cw - 112, gap = 12, cwid = (gw - gap * 7) / 8, chh = 150, gy = ay + A + 60;
      cells.forEach(function (d, i) {
        var X = gx + (i % 8) * (cwid + gap), Y = gy + Math.floor(i / 8) * (chh + gap);
        x.fillStyle = d.bg; rr(X, Y, cwid, chh, 14); x.fill();
        if (d.fz) { x.setLineDash([8, 6]); x.strokeStyle = "#3a3a42"; x.lineWidth = 2; rr(X + 1, Y + 1, cwid - 2, chh - 2, 13); x.stroke(); x.setLineDash([]); }
        if (d.now) { x.strokeStyle = "#dcdce1"; x.lineWidth = 4; rr(X + 2, Y + 2, cwid - 4, chh - 4, 12); x.stroke(); }
        t(d.h, X + cwid / 2, Y + 36, 22, "500", d.sc, "center");
        if (d.v) t(d.v, X + cwid / 2, Y + 90, 40, "800", d.vc, "center");
        if (d.u) t(d.u, X + cwid / 2, Y + 128, 22, "800", d.uc, "center");
      });
      t("▲▼ 어제 같은 시간 대비", gx, gy + 3 * (chh + gap) + 34, 22, "500", "rgba(255,255,255,0.45)");
      var bn = BUN2, bs = 45; x.font = "700 28px " + F; var tw = x.measureText("정국 음원정보팀").width, ok = bn.complete && bn.naturalWidth, sx = W / 2 - ((ok ? bs + 10 : 0) + tw) / 2;
      if (ok) { x.drawImage(bn, sx, cy + ch + 70 - bs * 0.78, bs, bs); sx += bs + 10; }
      t("정국 음원정보팀", sx, cy + ch + 70, 28, "700", "rgba(255,255,255,0.85)");
      t("0901hz.github.io/stream", W / 2, cy + ch + 112, 24, "500", "rgba(255,255,255,0.45)", "center", 1);
      c.toBlob(function (bl) {
        var name = "jk-hourly-" + day.replace(/\D/g, "") + ".png", f = new File([bl], name, { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () {}); return; }
        var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = name; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      }, "image/png");
    }
  }
  var SONGS = {}, NOW = "", DB = null, EXT = {};
  var EXTN = { genie: "지니", bugs: "벅스", flo: "플로" };
  function bkey(t) { return String(t || "").toLowerCase().replace(/\s*[\(\[].*$/, "").replace(/\s+/g, " ").trim(); }
  function extHist(s, k) {   // 지니·벅스·플로 시간별 기록 (곡 제목으로 맞춰요)
    var e = EXT[k], out = {}; if (!e || !e.history) return out;
    Object.keys(e.history).forEach(function (t) { if (bkey(t) === bkey(s.title)) { var hh = e.history[t]; Object.keys(hh).forEach(function (x) { out[x] = hh[x]; }); } });
    return out;
  }
  ["genie", "bugs", "flo"].forEach(function (k) { fetch("data/" + k + ".json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d) EXT[k] = d; }).catch(function () {}); });
  var ov = null;
  function close() {
    if (ov) { ov.remove(); ov = null; document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); }
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  function open(id, tab) {
    var s = SONGS[id];
    if (!s && /^x:/.test(id)) {   // 멜론엔 없고 지니·벅스·플로에만 있는 곡
      ["genie", "bugs", "flo"].forEach(function (k) { ((EXT[k] || {}).songs || []).forEach(function (r) { if (!s && "x:" + bkey(r.title) === id) s = { id: id, title: r.title, artist: r.artist, img: r.img, rank: null, history: {}, daily: {} }; }); });
    }
    if (!s) return;
    var h0 = hourHistory(s), hh0 = hotHour(id), hn = hotNow(id);
    SH = 0; NV = NOW;
    var h = shiftMap(h0), hh = shiftMap(hh0);
    var hasTop = Object.keys(h).length > 0, hasHot = Object.keys(hh).length > 0 || hn != null, hasDay = Object.keys(s.daily || {}).length > 0;
    var M = { top: h, hot: hh };
    ["genie", "bugs", "flo"].forEach(function (k) { M[k] = extHist(s, k); });
    var OPT = { top: {}, hot: { name: "HOT100", freeze: "hot" }, genie: { name: "지니", freeze: false }, bugs: { name: "벅스", freeze: false }, flo: { name: "플로", freeze: false } };
    if (!(tab in M) && tab !== "day") tab = hasTop || s.rank ? "top" : hasHot ? "hot" : ["genie", "bugs", "flo"].filter(function (k) { return Object.keys(M[k]).length; })[0] || (hasDay ? "day" : "top");
    function extPane(k) {
      var m = M[k];
      return '<div class="dt-pane" data-p="' + k + '" hidden><div class="dt-cbox">' + (Object.keys(m).length ? "" : '<p class="dt-empty">' + EXTN[k] + " 시간별 기록은 이 곡이 " + EXTN[k] + " 차트에 오르면 쌓이기 시작해요.</p>") + "</div>" +
        (Object.keys(m).length ? '<p class="dt-sec dt-sec2">시간별 순위</p>' + table(m, true) : "") + "</div>";
    }
    close();
    ov = document.createElement("div"); ov.className = "dt-ov";
    ov.innerHTML = '<div class="dt-box" role="dialog" aria-modal="true" aria-label="' + esc(s.title) + ' 상세 기록">' +
      '<button class="dt-x" type="button" aria-label="닫기">×</button>' +
      hero(s, h0, hn) +
      '<p class="dt-sec">차트 순위 변화</p>' +
      '<div class="dt-tabs" role="tablist" aria-label="차트 선택">' +
        '<button type="button" role="tab" data-t="top">TOP100</button>' +
        '<button type="button" role="tab" data-t="hot">HOT100</button>' +
        '<button type="button" role="tab" data-t="genie">지니</button>' +
        '<button type="button" role="tab" data-t="bugs">벅스</button>' +
        '<button type="button" role="tab" data-t="flo">플로</button>' +
        '<button type="button" role="tab" data-t="day">일간</button></div>' +
      '<div class="dt-pane" data-p="top">' +
        '<div id="dtChart" class="dt-cbox"></div>' +
        '<p class="dt-sec dt-sec2">시간별 순위</p>' + table(h) +
        "</div>" +
      '<div class="dt-pane" data-p="hot" hidden>' +
        '<div id="dtChartHot" class="dt-cbox">' + (Object.keys(hh).length ? "" : '<p class="dt-empty">HOT100 시간별 기록은 이 곡이 HOT100에 오르면 쌓이기 시작해요.</p>') + "</div>" +
        (Object.keys(hh).length ? '<p class="dt-sec dt-sec2">시간별 순위</p>' + table(hh, "hot") : "") +
        "</div>" +
      extPane("genie") + extPane("bugs") + extPane("flo") +
      '<div class="dt-pane" data-p="day" hidden>' +
        (daily(s) || '<p class="dt-empty">일간 TOP 100에 오른 기록이 아직 없어요.</p>') + "</div>" +
      "</div>";
    function agoDay(n) { return n ? keyOf(new Date(dateOf(NV.slice(0, 10) + " 00").getTime() - n * 864e5)).slice(0, 10) : ""; }
    var SEL = {};   // 그래프에 그릴 날짜 (최대 2개)
    Object.keys(M).forEach(function (k) { SEL[k] = [NV.slice(0, 10)]; });
    function draw(w) {
      var m = M[w], box = ov.querySelector('[data-p="' + w + '"] .dt-cbox');
      if (!box || !m || !Object.keys(m).length) return;
      var sel = SEL[w].slice().sort().reverse(), p = sel[0], c = sel[1] || "";
      box.innerHTML = chart(m, p === NV.slice(0, 10) ? NV : p + " 23", c, OPT[w]);
      [].forEach.call(ov.querySelectorAll('[data-w="' + w + '"] .dt-dp'), function (b) { b.classList.toggle("on", SEL[w].indexOf(b.dataset.d) >= 0); });
      [].forEach.call(ov.querySelectorAll('[data-p="' + w + '"] .dt-h tr[data-day]'), function (tr) { tr.classList.toggle("sel", SEL[w].indexOf(tr.dataset.day) >= 0); });
      [].forEach.call(ov.querySelectorAll('[data-p="' + w + '"] .hg-pill'), function (b) { b.classList.toggle("g", SEL[w].indexOf(b.dataset.day) >= 0); });
      lens(box, m, p === NV.slice(0, 10) ? NV : p + " 23");
    }
    // 그래프를 손가락으로 밀면 유리 돋보기가 따라가며 그 시각 순위를 보여 줘요
    function lens(box, m, end) {
      var svg = box.querySelector(".dt-svg"); if (!svg) return;
      var vb = svg.viewBox.baseVal, W = vb.width, H = vb.height, mob = W < 400, L = mob ? 34 : 40, R = 14, T = 18, B = 26, P = 12;
      var day = end.slice(0, 10), nowH = +end.slice(11, 13), pts = [];
      for (var hh = 0; hh <= nowH; hh++) { var r = m[day + " " + pad(hh)]; if (typeof r === "number") pts.push([hh, r]); }
      if (!pts.length) return;
      box.style.position = "relative";
      var ln = document.createElement("i"), tp = document.createElement("b");
      ln.className = "hgr-lens"; tp.className = "hgr-tip"; box.appendChild(ln); box.appendChild(tp);
      function at(p) {
        var sx = svg.getBoundingClientRect(), bx = box.getBoundingClientRect(), k = sx.width / W;
        var x = (L + P + p[0] / 23 * (W - L - R - P)) * k + sx.left - bx.left, y = (T + (p[1] - 1) / 99 * (H - T - B)) * k + sx.top - bx.top;
        ln.style.left = tp.style.left = x + "px"; ln.style.top = y + "px"; tp.style.top = (y - 18) + "px";
        tp.textContent = p[0] + "시 " + p[1] + "위";
      }
      function near(cx) {
        var sx = svg.getBoundingClientRect(), i = ((cx - sx.left) / (sx.width / W) - L - P) / (W - L - R - P) * 23, best = pts[0];
        pts.forEach(function (q) { if (Math.abs(q[0] - i) < Math.abs(best[0] - i)) best = q; }); return best;
      }
      function mv(e) { at(near((e.touches ? e.touches[0] : e).clientX)); }
      svg.addEventListener("pointerdown", mv); svg.addEventListener("pointermove", function (e) { if (e.buttons || e.pointerType !== "mouse") mv(e); else mv(e); });
      svg.addEventListener("touchmove", mv, { passive: true });
      requestAnimationFrame(function () { at(pts[pts.length - 1]); });   // 처음엔 지금 시각에
    }
    function setCmp(d, w) {
      var t = NV.slice(0, 10); w = w || "top";
      SEL[w] = !d || d === t ? [t] : [t, d];
      draw(w);
    }
    function showTab(k) {
      [].forEach.call(ov.querySelectorAll(".dt-tabs button"), function (b) { b.classList.toggle("on", b.dataset.t === k); b.setAttribute("aria-selected", b.dataset.t === k ? "true" : "false"); });
      [].forEach.call(ov.querySelectorAll(".dt-pane"), function (pn) { pn.hidden = pn.dataset.p !== k; });
      if (k === "top") {
        var scr = ov.querySelector('[data-p="top"] .dt-h'), curTh = scr && scr.querySelector("th.cur");
        if (scr && curTh) scr.scrollLeft = Math.max(0, curTh.offsetLeft - scr.clientWidth + curTh.offsetWidth + 24);
      }
    }
    ov.addEventListener("click", function (e) {
      var tb = e.target.closest && e.target.closest(".dt-tabs button");
      if (tb) { showTab(tb.dataset.t); return; }
      var ob = e.target.closest && e.target.closest(".dt-ord");
      if (ob) { var asc = !/오래된/.test(ob.textContent); [].forEach.call(ov.querySelectorAll(".dt-ord"), function (b) { flip(b, asc); }); try { localStorage.setItem("dtOrd", asc ? "asc" : "desc"); } catch (er) {} return; }
      var dp = e.target.closest && e.target.closest(".dt-dp");
      if (dp) {
        var dw = dp.parentNode.dataset.w, arr = SEL[dw], di = arr.indexOf(dp.dataset.d);
        if (di >= 0) { if (arr.length > 1) arr.splice(di, 1); } else { arr.push(dp.dataset.d); if (arr.length > 2) arr.shift(); }
        draw(dw); return;
      }
      var pk = e.target.closest && e.target.closest(".dt-pick");
      if (pk) {
        var pw = pk.closest(".dt-pane").dataset.p, pa = SEL[pw], pd = pk.parentNode.dataset.day, pi = pa.indexOf(pd);
        if (pi >= 0) { if (pa.length > 1) pa.splice(pi, 1); } else { pa.push(pd); if (pa.length > 2) pa.shift(); }
        draw(pw); return;
      }
      var hp = e.target.closest && e.target.closest(".hg-pill");
      if (hp) {
        var vt = hp.closest(".dt-vert");
        [].forEach.call(vt.querySelectorAll(".hg-pill"), function (b) { b.classList.toggle("on", b === hp); });
        [].forEach.call(vt.querySelectorAll(".hg"), function (g, j) { g.hidden = j !== +hp.dataset.i; });
        var gw = hp.closest(".dt-pane").dataset.p, ga = SEL[gw], gd = hp.dataset.day, gi = ga.indexOf(gd);
        if (gi >= 0) { if (ga.length > 1) ga.splice(gi, 1); } else { ga.push(gd); if (ga.length > 2) ga.shift(); }
        draw(gw);
        return;
      }
      var ft = e.target.closest && e.target.closest(".fz-t");
      if (ft) {
        var tb = ft.closest(".dt-vtb"), closed = tb.classList.toggle("fz-closed");
        ft.setAttribute("aria-expanded", closed ? "false" : "true");
        ft.querySelector(".fz-l").textContent = closed ? "펼치기" : "접기";
        return;
      }
      if (e.target === ov || e.target.className === "dt-x") close();
    });
    function tip(e) {
      var c = e.target.closest && e.target.closest(".dt-hit"); if (!c) return;
      var w = c.closest(".dt-wrap"), t = w.querySelector(".dt-tip"), r = c.getBoundingClientRect(), q = w.getBoundingClientRect();
      t.textContent = c.getAttribute("data-t"); t.hidden = false;
      var x = r.left + r.width / 2 - q.left, half = t.offsetWidth / 2;
      t.style.left = Math.min(Math.max(x, half), q.width - half) + "px"; t.style.top = (r.top + r.height / 2 - q.top) + "px";
    }
    ov.addEventListener("mouseover", tip); ov.addEventListener("click", tip);
    ov.addEventListener("mouseout", function (e) { if (e.target.closest && e.target.closest(".dt-hit")) { var t = ov.querySelector(".dt-tip"); if (t && e.pointerType !== "touch") t.hidden = true; } });
    document.body.appendChild(ov);
    // 시간별 순위 칸을 이미지로 공유 (제목 옆 버튼)
    [].forEach.call(ov.querySelectorAll(".dt-pane .dt-sec2"), function (hd) {
      if (!hd.closest(".dt-pane").querySelector(".hg")) return;
      hd.insertAdjacentHTML("beforeend", '<button type="button" class="hg-share" aria-label="시간별 순위 이미지 공유"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>공유</button>');
    });
    ov.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".hg-share"); if (!b) return;
      var pane = b.closest(".dt-pane"), tabB = ov.querySelector('.dt-tabs button[data-t="' + pane.dataset.p + '"]');
      var pill = pane.querySelector(".hg-pill.on") || pane.querySelector(".hg-pill"), gi = pill ? +pill.dataset.i : 0;
      shareGrid(s, (tabB ? tabB.textContent : "").replace(/^TOP100$/, "멜론 TOP100").replace(/^HOT100$/, "멜론 HOT100"), pill ? pill.dataset.day : NV.slice(0, 10), pane.querySelectorAll(".hg")[gi]);
    });
    Object.keys(M).forEach(draw);
    try { if (localStorage.getItem("dtOrd") === "asc") [].forEach.call(ov.querySelectorAll(".dt-ord"), function (b) { flip(b, true); }); } catch (er) {}
    showTab(tab);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
  }
  window.mxOpen = open;
  box.addEventListener("click", function (e) { var r = e.target.closest(".lv-row[data-id]"); if (r) open(r.dataset.id); });
  box.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var r = e.target.closest(".lv-row[data-id]"); if (r) { e.preventDefault(); open(r.dataset.id); }
  });

  fetch("data/melon.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (db) {
    NOW = String(db.checked || "").slice(0, 13); DB = db;
    var ids = Object.keys(db.songs);
    ids.forEach(function (k) { SONGS[k] = db.songs[k]; SONGS[k].id = k; });
    Object.keys(db.charts || {}).forEach(function (ck) {
      var ps = (db.charts[ck] || {}).periods || {};
      Object.keys(ps).forEach(function (pk) {
        Object.keys(ps[pk]).forEach(function (sid) {
          if (!SONGS[sid]) SONGS[sid] = { id: sid, title: ps[pk][sid].title, artist: ps[pk][sid].artist, img: ps[pk][sid].img, rank: null, history: {}, daily: {} };
        });
      });
    });
    var on = ids.filter(function (k) { return SONGS[k].rank; }).sort(function (a, b) { return SONGS[a].rank - SONGS[b].rank; });
    var off = ids.filter(function (k) { return !SONGS[k].rank; }).sort(function (a, b) { return ((SONGS[a].peak || {}).rank || 999) - ((SONGS[b].peak || {}).rank || 999); });
    function row(id) {
      var s = SONGS[id];
      return '<article class="lv-row' + (s.rank ? " on" : "") + '" data-id="' + esc(id) + '" tabindex="0" role="button" aria-label="' + esc(s.title) + ' 상세 기록 보기">' +
        (s.img ? '<img class="lv-th" src="' + esc(s.img) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' : '<span class="lv-th"></span>') +
        '<p class="lv-no">' + (s.rank ? s.rank + "<small>위</small>" + change(s) : "차트 밖") + "</p>" +
        '<div class="lv-main"><h3>' + esc(s.title) + "</h3><p>" + esc(s.artist) + "</p></div>" +
        '<p class="lv-like"><i style="font-style:normal;color:#00cd3c">♥</i> ' + Number(s.likeCnt || 0).toLocaleString("ko-KR") + "</p></article>";
    }
    box.innerHTML = '<h3 class="rec-h">멜론 실시간 TOP 100 (현재)' + (ids.length ? '<small class="lv-hint">곡을 누르면 시간별 순위를 볼 수 있어요. ▲▼ 한 시간 전 대비</small>' : "") + "</h3>" +
      (on.length ? '<div class="lv-list">' + on.map(row).join("") + "</div>" : '<p class="lv-empty">지금 TOP 100 안에 있는 곡이 없어요.</p>') +
      (off.length ? '<h3 class="rec-h">기록 시작 후 차트인했던 곡</h3><div class="lv-list">' + off.map(row).join("") + "</div>" : "");
    var ck = String(db.checked || ""); window.stDates.melon = ck ? +ck.slice(5, 7) + "." + +ck.slice(8, 10) + " " + ck.slice(11, 13) + ":00 기준" : ""; done();
  }).catch(function () {
    box.innerHTML = '<p class="lv-empty">실시간 순위 기록은 자동 수집이 시작되면 이곳에 표시돼요.</p>';
  });

})();
