(function () {
  var box = document.getElementById("nowBanner");
  if (!box) return;
  var cells = box.querySelectorAll(".now-box");
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // 공지: NOTICE 하나 또는 [ {...}, {...} ] 처럼 여러 개 (위에서부터 순서대로 보여요)
  var NL = typeof NOTICE === "undefined" ? [] : [].concat(NOTICE).filter(function (n) { return n && n.text; });
  NL = NL.filter(function (n) { return n.hot; }).concat(NL.filter(function (n) { return !n.hot; }));   // 중요(hot) 공지는 항상 맨 위로
  NL.slice().reverse().forEach(function (N, i) {
    var ann = document.createElement(N.link ? "a" : "p");   // 링크가 있으면 공지 줄 전체를 누를 수 있어요
    ann.className = "now-ann";
    if (i) ann.style.marginBottom = "8px";   // 공지끼리는 간격을 좁게
    if (N.link) { ann.href = N.link; if (/^https?:/.test(N.link)) { ann.target = "_blank"; ann.rel = "noopener"; } }
    if (N.hot) { ann.style.borderColor = "#ff5a5f"; ann.style.background = "rgba(255,90,95,.12)"; }   // hot: true 면 빨간 테두리로 강조
    ann.innerHTML = (N.hot ? '<b style="background:#ff5a5f;color:#fff">● 중요</b>' : "<b>공지</b>") + "<span>" + esc(N.text).replace(/\n/g, "<br>") + "</span>" + (N.link ? '<em class="more">자세히 ›</em>' : "");
    box.insertBefore(ann, box.firstChild);
  });

  function topRank(s) {
    var base = String(s.title || "").replace(/\s+-\s+.*$/, "");
    var r = ((window.RECORDS || {}).charted || []).filter(function (x) { return x.title === base; })[0];
    var p = s.peak ? s.peak.rank : null;
    if (r && r.hot && (p == null || r.hot < p)) return { rank: r.hot, at: "" };
    return s.peak ? { rank: p, at: s.peak.at } : { rank: "-", at: "" };
  }
  function chg(s, now) {
    var h = s.history || {}, keys = Object.keys(h).filter(function (k) { return k.length === 13 && k < now; }).sort();
    if (!keys.length) return "";
    var p = h[keys[keys.length - 1]];
    if (p === null) return '<span class="now-new">NEW</span>';
    var d = p - s.rank;
    return d > 0 ? '<span class="now-up">▲' + d + "</span>" : d < 0 ? '<span class="now-down">▼' + (-d) + "</span>" : '<span class="now-same">유지</span>';
  }
  function melonCell(html) {
    var a = document.createElement("a");
    a.className = "now-box now-m"; a.href = "streams.html#melon"; a.innerHTML = html;
    cells[0].replaceWith(a);
  }
  function getJ(u) { return fetch(u + "?t=" + Date.now()).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return null; }); }
  function base(t) { return String(t || "").replace(/\s*[\(\[-].*$/, "").toLowerCase().replace(/[^0-9a-z가-힣]/g, ""); }
  function sign(p, r) {
    if (p === undefined) return "";
    if (p === null) return '<span class="now-new">NEW</span>';
    var d = p - r;
    return d > 0 ? '<span class="now-up">▲' + d + "</span>" : d < 0 ? '<span class="now-down">▼' + (-d) + "</span>" : '<span class="now-same">유지</span>';
  }
  function best(h, now) { var v = Object.keys(h || {}).filter(function (k) { return !now || k.slice(0, 13) < now; }).map(function (k) { return h[k]; }).filter(function (x) { return typeof x === "number"; }); return v.length ? Math.min.apply(null, v) : 0; }
  function pk(r, b, p) { return !b || r < b ? "피크" : r === b && p != null && p > b ? "재피크" : ""; }   // 이전 최고보다 높으면 피크, 떨어졌다가 최고와 같아지면 재피크 (그대로 유지면 표시 안 해요)
  function lastBefore(h, now) {
    var ks = Object.keys(h || {}).filter(function (k) { return k.length === 13 && k < now; }).sort();
    return ks.length ? h[ks[ks.length - 1]] : undefined;
  }
  Promise.all([getJ("data/melon.json"), getJ("data/genie.json"), getJ("data/bugs.json"), getJ("data/flo.json")]).then(function (a) {
    var db = a[0], gn = a[1], bg = a[2], fl = a[3];
    if (!db) throw 0;
    var now = String(db.checked || "").slice(0, 13), map = {};
    function add(title, artist) {
      var k = base(title);
      return map[k] || (map[k] = { title: title, artist: artist, c: {} });
    }
    // 차트마다 마지막으로 가져온 시간이 지금(가장 최근 차트 시간)과 다르면 그 차트 칸은 비워요
    function hr(s) { return String(s || "").slice(0, 13); }
    function minus1(h) { var d = new Date(h.replace(" ", "T") + ":00:00Z"); d.setUTCHours(d.getUTCHours() - 1); return d.toISOString().slice(0, 13).replace("T", " "); }
    var topH = "";
    Object.keys(db.songs || {}).forEach(function (id) { Object.keys(db.songs[id].history || {}).forEach(function (k) { if (k.length === 13 && k > topH) topH = k; }); });
    var hc = db.charts && db.charts.hot100, hotH = "", gH = hr(gn && gn.checked), bH = hr(bg && bg.checked), fH = hr(fl && fl.checked);
    Object.keys((hc && hc.history) || {}).forEach(function (id) { Object.keys(hc.history[id] || {}).forEach(function (k) { if (k.length === 13 && k > hotH) hotH = k; }); });
    var ref = [topH, gH, bH, fH].sort().pop() || now;
    var bad = { top: topH < ref, hot: !hotH || hotH < ref, genie: !gH || gH < minus1(ref), bugs: !bH || bH < minus1(ref), flo: !fH || fH < minus1(ref) };   // 지니·벅스·플로는 정각보다 늦게 갱신될 수 있어서 1시간 전 기준까지는 정상으로 봐요   // 그 시간을 못 가져온 차트
    if (topH >= ref) Object.keys(db.songs || {}).forEach(function (id) {
      var s = db.songs[id];
      if (s.rank) add(s.title, s.artist).c.top = { rank: s.rank, chg: chg(s, now), pk: pk(s.rank, best(s.history, now), lastBefore(s.history, now)) };
    });
    var hp = hc && hc.periods ? hc.periods[Object.keys(hc.periods).sort().pop()] || {} : {};
    if (!bad.hot) Object.keys(hp).forEach(function (id) {
      var r = hp[id], h = hc.history && hc.history[id];
      add(r.title, r.artist).c.hot = { rank: r.rank, chg: h ? sign(lastBefore(h, now), r.rank) : "", pk: h ? pk(r.rank, best(h, now), lastBefore(h, now)) : "" };
    });
    [["genie", gn, gH], ["bugs", bg, bH], ["flo", fl, fH]].forEach(function (x) {
      if (!x[2] || x[2] < minus1(ref)) return;
      ((x[1] && x[1].songs) || []).forEach(function (r) { add(r.title, r.artist).c[x[0]] = { rank: r.rank, chg: "prev" in r ? sign(r.prev, r.rank) : "", pk: x[1].history ? pk(r.rank, best(x[1].history[r.title], x[2]), r.prev) : "", lag: x[2] < ref ? +x[2].slice(11, 13) + "시" : "" /* 아직 이번 시간 차트가 안 나와서 이전 시간 순위 */ }; });
    });
    var list = Object.keys(map).map(function (k) { var m = map[k], b = 999; ["top", "hot", "genie", "bugs", "flo"].forEach(function (c) { if (m.c[c] && m.c[c].rank < b) b = m.c[c].rank; }); m.best = b; return m; })
      .sort(function (x, y) { return x.best - y.best; });
    var lb = '<p class="now-lb"><i class="' + (list.length ? "live" : "") + '"></i>차트 실시간<em>' + esc(ref.slice(11, 13)) + ":00 기준</em></p>";
    if (!list.length) {
      melonCell(lb + '<div class="now-list"><div class="now-item"><div class="now-rk"><b>-</b></div><div class="now-t"><b>지금 실시간 차트에 없어요</b><span>같이 스밍해서 다시 올려 봐요!</span></div></div></div>');
      return;
    }
    var NAME = [["top", '멜론 TOP'], ["hot", '멜론 HOT'], ["genie", "지니"], ["bugs", "벅스"], ["flo", "플로"]];
    var show = list.slice(0, 1), more = list.length - show.length;
    melonCell(lb + show.map(function (m) {
      return '<div class="nc-song"><b class="nc-t">' + esc(m.title) + '</b><span class="nc-a">' + esc(m.artist || "") + '</span><div class="nc-grid">' +
        NAME.map(function (n) {
          var c = m.c[n[0]];
          return '<div class="nc' + (c ? " on" : "") + (c && c.pk ? " pk" : "") + '"' + (c && c.lag ? ' style="opacity:.6" title="아직 이번 시간 차트가 안 나와서 ' + c.lag + ' 순위예요"' : "") + '><small>' + n[1] + (c && c.lag ? ' <i style="font-style:normal;font-size:9px;opacity:.85">· ' + c.lag + "</i>" : "") + "</small>" + (c ? "<b>" + c.rank + "<i>위</i></b><span>" + (c.chg || "") + (c.pk ? '<em class="nc-pk">' + c.pk + "</em>" : "") + "</span>" : bad[n[0]] ? '<b class="no err">ERROR</b>' : '<b class="no">-</b>') + "</div>";
        }).join("") + "</div></div>";
    }).join("") + (more ? '<p class="now-sub2">그 외 ' + more + "곡 진입 ›</p>" : ""));
  }).catch(function () {
    melonCell('<p class="now-lb">차트 실시간</p><p class="now-wait">실시간 순위는 자동 수집이 시작되면 보여요.</p>');
  });

  if (typeof VIDEOS === "undefined") return;
  var list = VIDEOS.filter(function (v) { return v.id; });
  var STEP = 1e8, SOON = 5e6, TTL = 10 * 60 * 1000;
  function fmt(n) {
    if (n < 1e4) return n.toLocaleString("ko-KR");
    var eok = Math.floor(n / 1e8), man = Math.floor((n % 1e8) / 1e4), s = "";
    if (eok) s += eok.toLocaleString("ko-KR") + "억 ";
    if (man || !eok) s += man.toLocaleString("ko-KR") + "만";
    return s.trim();
  }
  function goalOf(v, n) { return v.goal && v.goal > n ? v.goal : (Math.floor(n / STEP) + 1) * STEP; }
  var SP = null;   // 스포티파이: 다음 1억까지 가장 빨리 닿을 곡
  fetch("data/streams.json").then(function (r) { return r.json(); }).then(function (db) {
    var a = db["6HaGTQPmzraVmaVxvz6EUc"]; if (!a) return;
    var VER = /remix|instrumental|acapella|a cappella|sped up|slowed|\bmix\b|band ver|alternate|extended/i, seen = {};
    var rows = Object.values(a.songs).filter(function (x) { return x.daily > 0 && !VER.test(x.title); }).map(function (x) {
      var g = (Math.floor(x.streams / STEP) + 1) * STEP; return { t: x.title.replace(/\s*[\(\[].*$/, ""), n: x.streams, goal: g, d: Math.ceil((g - x.streams) / x.daily) };
    }).filter(function (x) { var k = x.t.toLowerCase(); if (seen[k]) return false; seen[k] = 1; return true; }).sort(function (x, y) { return x.d - y.d; });
    if (rows.length) { SP = rows[0]; mvCell(LAST.stats, LAST.live, LAST.failed); }
  }).catch(function () {});
  function spHtml() {
    if (!SP) return "";
    var left = SP.goal - SP.n, prev = SP.goal - STEP, pct = Math.max(0, Math.min(100, (SP.n - prev) / STEP * 100));
    return '<a class="now-sec" href="streams.html#spotify"><p class="now-lb sp">스트리밍 카운트다운' + (SP.d <= 15 ? '<span class="now-hot soon">목표 임박</span>' : "") + "<em>스포티파이</em></p>" +
      '<div class="now-row"><span class="now-big now-goal">' + fmt(SP.goal) + "</span>" +
      '<div class="now-t"><b>' + esc(SP.t) + "</b><span>까지 <strong>" + fmt(left) + " 회</strong> 남음 · 약 " + SP.d + "일</span></div></div>" +
      '<div class="now-bar sp"><i style="width:' + pct.toFixed(1) + '%"></i></div></a>';
  }
  var LAST = { stats: null, live: false, failed: false };
  function mvCell(stats, live, failed) {
    LAST = { stats: stats, live: live, failed: failed };
    var rows = list.map(function (v) {
      var n = stats && stats[v.id] != null ? stats[v.id] : 0;
      return { v: v, n: n, goal: goalOf(v, n) };
    }).filter(function (r) { return r.n > 0; });
    var el = document.createElement("div");
    el.className = "now-box now-cd";
    if (!rows.length) {
      el.innerHTML = '<a class="now-sec" href="videos.html"><p class="now-lb">MV 카운트다운</p><p class="now-wait">' + (failed ? "조회수를 불러오지 못했어요." : "불러오는 중...") + "</p></a>" + spHtml();
    } else {
      rows.sort(function (a, b) { return (a.goal - a.n) - (b.goal - b.n); });
      var r = rows[0], left = r.goal - r.n, prev = Math.max(0, r.goal - STEP);
      var pct = Math.max(0, Math.min(100, (r.n - prev) / (r.goal - prev) * 100));
      var badge = left <= SOON ? '<span class="now-hot soon">목표 임박</span>' : "";
      el.innerHTML = '<a class="now-sec" href="videos.html"><p class="now-lb mv">MV 카운트다운' + badge + "<em>유튜브</em></p>" +
        '<div class="now-row"><span class="now-big now-goal">' + fmt(r.goal) + "</span>" +
        '<div class="now-t"><b>' + esc(r.v.title) + "</b><span>까지 <strong>" + fmt(left) + " 회</strong> 남음</span></div></div>" +
        '<div class="now-bar"><i style="width:' + pct.toFixed(1) + '%"></i></div></a>' + spHtml();
    }
    var cur = box.querySelectorAll(".now-box")[1];
    if (cur) cur.replaceWith(el);
  }
  mvCell(null, false);
  if (typeof YT_API_KEY === "undefined" || !YT_API_KEY || !list.length) { mvCell(null, false, true); return; }
  try {
    var c = JSON.parse(localStorage.getItem("yt-stats-v1") || "null");
    if (c && Date.now() - c.t < TTL && list.every(function (v) { return c.d[v.id] != null; })) { mvCell(c.d, true); return; }
  } catch (e) {}
  fetch("https://www.googleapis.com/youtube/v3/videos?part=statistics&id=" + list.map(function (v) { return v.id; }).join(",") + "&key=" + encodeURIComponent(YT_API_KEY))
    .then(function (r) { return r.json(); }).then(function (j) {
      if (!j.items) throw 0;
      var d = {};
      j.items.forEach(function (it) { d[it.id] = parseInt(it.statistics.viewCount, 10); });
      mvCell(d, true);
      try { localStorage.setItem("yt-stats-v1", JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
    }).catch(function () { mvCell(null, false, true); });
})();
