(function () {
  var box = document.getElementById("maBox");
  var seg = document.getElementById("maSeg");
  var dateEl = document.getElementById("maDate");
  if (!box) return;

  var KEYS = ["top", "hot100", "genie", "bugs", "flo"];
  var TITLE = { top: "TOP100", hot100: "HOT100", genie: "지니", bugs: "벅스", flo: "플로", day: "일간", week: "주간", month: "월간", year: "연간" };
  var db = null, view = "song", EXT = {};
  function bkey(t) { return String(t || "").toLowerCase().replace(/\s*[\(\[].*$/, "").replace(/\s+/g, " ").trim(); }

  function ar(a) { a = String(a == null ? "" : a).replace(/\s+/g, " ").trim(); var d = a.match(/^(.{2,}?)\s*\1$/); return d ? d[1].trim() : a; }

  function esc(s) { return String(s == null ? "" : s).replace(/&nbsp;/g, " ").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function chart(k) {
    var out = { ranks: {}, label: "", at: "" }, songs = db.songs || {};
    if (EXT[k] !== undefined) {
      var e = EXT[k] || {}, ix = {};
      out.at = e.checked || "";
      Object.keys(songs).forEach(function (id) { ix[bkey(songs[id].title)] = id; });
      (e.songs || []).forEach(function (r) { var id = ix[bkey(r.title)] || "x:" + bkey(r.title); if (!out.ranks[id]) out.ranks[id] = { rank: r.rank, title: r.title, artist: r.artist, img: r.img, prev: r.prev }; });
    } else if (k === "top") {
      out.at = db.checked || "";
      Object.keys(songs).forEach(function (id) { var s = songs[id]; if (typeof s.rank === "number") out.ranks[id] = { rank: s.rank, title: s.title, artist: s.artist }; });
    } else if (k === "day") {
      out.label = db.dailyDate || "";
      Object.keys(songs).forEach(function (id) { var s = songs[id], r = s.daily && out.label && s.daily[out.label]; if (typeof r === "number") out.ranks[id] = { rank: r, title: s.title, artist: s.artist }; });
    } else {
      var c = db.charts && db.charts[k], keys = c && c.periods ? Object.keys(c.periods).sort() : [];
      if (keys.length) { out.label = keys[keys.length - 1]; out.at = c.at || ""; out.ranks = c.periods[out.label] || {}; }
    }
    return out;
  }

  function nice(k, ch) {
    if (k === "day") { var d = String(ch.label).split("-"); return d.length === 3 ? +d[1] + "월 " + +d[2] + "일 기준" : ""; }
    if (k === "week") return ch.label ? String(ch.label).replace(/-/g, ".") + " 주간" : "";
    if (k === "month") { var m = String(ch.label).split("-"); return ch.label ? m[0] + "년 " + +m[1] + "월" : ""; }
    if (k === "year") return ch.label ? ch.label + "년" : "";
    var t = String(ch.at || "").match(/(\d+)-(\d+)-(\d+) (\d+:\d+)/);
    return t ? +t[2] + "." + +t[3] + " " + t[4].slice(0, 2) + ":00 기준" : "";
  }

  var TAB = { top: "top", hot100: "hot", genie: "genie", bugs: "bugs", flo: "flo", day: "day" };
  function cell(k, r, chg, err, rest, wait) {
    return '<div class="ma-c' + (r ? " on" : "") + (wait ? ' wait' : "") + '"' + (TAB[k] ? ' data-tab="' + TAB[k] + '"' : "") + '><small>' + (k === "top" ? "멜론 TOP" : k === "hot100" ? "멜론 HOT" : TITLE[k]) + '</small>' +
      (r ? '<b>' + r.rank + '<i>위</i>' + (wait ? '<span class="mc-chg same">' + wait + "</span>" : chg || "") + '</b>' : rest ? '<b class="no err" style="letter-spacing:0">집계 없음</b>' : err ? (WAIT() ? '<b class="no" style="letter-spacing:.1em">···</b><span style="font-size:11px;font-weight:500;color:var(--L-fg-8a8a92,#8a8a92)">집계 중</span>' : '<b class="no err">ERROR</b>') : '<b class="no">-</b>') + '</div>';
  }

  function bySong(cs) {
    var songs = {};
    KEYS.forEach(function (k) {
      Object.keys(cs[k].ranks).forEach(function (id) {
        var r = cs[k].ranks[id], s = songs[id] || (songs[id] = { id: id, title: r.title, artist: ar(r.artist), r: {} });
        s.r[k] = r;
      });
    });
    Object.keys(db.songs || {}).forEach(function (id) {
      if (!songs[id]) songs[id] = { id: id, title: db.songs[id].title, artist: ar(db.songs[id].artist), r: {} };
    });
    var list = Object.keys(songs).map(function (id) {
      var s = songs[id], best = 999;
      KEYS.forEach(function (k) { if (s.r[k] && s.r[k].rank < best) best = s.r[k].rank; });
      s.best = best; return s;
    }).sort(function (a, b) { return a.best - b.best; });
    if (!list.length) return '<p class="lv-empty">차트에 오른 곡이 없어요.</p>';
    return list.map(function (s) {
      return '<div class="ma-card" data-id="' + esc(s.id) + '" tabindex="0" role="button" aria-label="' + esc(s.title) + ' 순위 그래프 보기"><div class="ma-hd">' + coverOf(s) + '<div><h3>' + esc(s.title) + '</h3><p>' + esc(s.artist) + '</p></div></div><div class="ma-grid">' +
        KEYS.map(function (k) { var r = s.r[k]; return cell(k, r, r && !cs[k].wait ? chgOf(k, s.id, cs[k], r.rank) + pkOf(k, s.id, cs[k], r.rank) : "", cs[k].err, cs[k].rest, cs[k].wait); }).join("") + '</div>' + (WAIT() ? (function (ks) { return ks.length ? '<p class="lv-hint" style="display:block;margin:8px 0 0;font-size:12px">' + waitNote(ks) + "</p>" : ""; })(KEYS.filter(function (k) { return cs[k].err; })) : "") + dod(s, cs) + '</div>';
    }).join("");
  }

  var HIX = {};
  function histOf(k, id, title) {
    if (EXT[k] !== undefined) {
      var e = EXT[k] || {}; if (!e.history) return null;
      if (e.history[title]) return e.history[title];
      if (!HIX[k]) { HIX[k] = {}; Object.keys(e.history).forEach(function (t) { HIX[k][bkey(t)] = e.history[t]; }); }
      return HIX[k][bkey(title)] || null;
    }
    if (k === "top") return (db.songs[id] || {}).history || null;
    if (k === "hot100") return (db.charts && db.charts.hot100 && db.charts.hot100.history && db.charts.hot100.history[id]) || null;
    return null;
  }
  function dod(s, cs) {
    var ref = String(db.checked || "").slice(0, 13); if (ref.length !== 13) return "";
    var d0 = new Date(ref.replace(" ", "T") + ":00:00Z"), WD = "일월화수목금토";
    var hs = {}; KEYS.forEach(function (k) { hs[k] = histOf(k, s.id, s.title); });
    var days = [];
    for (var i = 0; i <= 15; i++) {
      var dt = new Date(d0 - i * 864e5), key = dt.toISOString().slice(0, 13).replace("T", " ");
      days.push({ dt: dt, v: KEYS.map(function (k) {
        if (i === 0) return s.r[k] && !cs[k].err && !cs[k].wait ? s.r[k].rank : null;
        var v = hs[k] && hs[k][key]; return typeof v === "number" ? v : null;
      }) });
    }
    var rows = [];
    for (i = 0; i <= 14; i++) {
      var d = days[i];
      if (i > 0 && !d.v.some(function (x) { return x != null; })) continue;
      var tds = d.v.map(function (v, j) {
        if (v == null) return '<td class="n">–</td>';
        return "<td>" + v + "</td>";
      }).join("");
      var lb = i === 0 ? "오늘" : i === 1 ? "어제" : (d.dt.getUTCMonth() + 1) + "." + d.dt.getUTCDate();
      rows.push("<tr" + (i === 0 ? ' class="td"' : i > 7 ? ' class="old"' : "") + "><th>" + lb + " <small>(" + WD[d.dt.getUTCDay()] + ")</small></th>" + tds + "</tr>");
    }
    if (rows.length < 2) return "";
    var old = rows.filter(function (r) { return r.indexOf('class="old"') > 0; }).length;
    return '<div class="ma-dod"><p>동시간 대비 <small>' + +ref.slice(11, 13) + "시 순위</small></p><table><tr><td></td>" + KEYS.map(function (k) { return "<td>" + (k === "top" ? "TOP" : k === "hot100" ? "HOT" : TITLE[k]) + "</td>"; }).join("") + "</tr>" + rows.join("") + "</table>" +
      (old ? '<button type="button" class="dod-more" data-n="' + old + '">이전 ' + old + "일 더보기 ▾</button>" : "") + "</div>";
  }
  function coverOf(s) {
    var img = ((db.songs || {})[s.id] || {}).img || "";
    KEYS.forEach(function (k) { if (!img && s.r[k] && s.r[k].img) img = s.r[k].img; });
    return img ? '<img class="ma-cv" src="' + esc(img) + '" alt="" loading="lazy" onerror="this.remove()">' : "";
  }
  function prevDay(l) { var d = new Date(l + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); }
  function chgOf(k, id, ch, rank) {
    var p, now = String(db.checked || "").slice(0, 13);
    if (EXT[k] !== undefined) {
      var r0 = ch.ranks[id]; p = r0 ? r0.prev : undefined;
      if (p === 0 || p === "new") p = null;
    } else if (k === "top" || k === "hot100") {
      var h = k === "top" ? (db.songs[id] || {}).history : db.charts && db.charts.hot100 && db.charts.hot100.history && db.charts.hot100.history[id];
      if (!h) return "";
      var ks = Object.keys(h).filter(function (x) { return x < now; }).sort();
      if (!ks.length) return "";
      p = h[ks[ks.length - 1]];
    } else if (k === "day") {
      var dd = (db.songs[id] || {}).daily, pl = ch.label && prevDay(ch.label);
      if (!dd || !pl || !(pl in dd)) return "";
      p = dd[pl];
    } else {
      var c = db.charts && db.charts[k], pk = c && c.periods ? Object.keys(c.periods).sort() : [], i = pk.indexOf(ch.label);
      if (i < 1) return "";
      var pr = c.periods[pk[i - 1]]; p = pr && pr[id] ? pr[id].rank : null;
    }
    if (p === undefined || p === "") return "";
    if (p === null) return '<span class="mc-chg new">NEW</span>';
    var d2 = p - rank;
    return d2 > 0 ? '<span class="mc-chg up">▲' + d2 + '</span>' : d2 < 0 ? '<span class="mc-chg down">▼' + (-d2) + '</span>' : '<span class="mc-chg same">유지</span>';
  }

  function hbest(h, now) { var v = Object.keys(h || {}).filter(function (x) { return x.slice(0, 13) < now; }).map(function (x) { return h[x]; }).filter(function (x) { return typeof x === "number"; }); return v.length ? Math.min.apply(null, v) : 0; }
  function hlast(h, now) { var ks = Object.keys(h || {}).filter(function (x) { return x.length === 13 && x < now; }).sort(); return ks.length ? h[ks[ks.length - 1]] : undefined; }
  function pkOf(k, id, ch, rank) {
    var h, now, p, sv;
    if (window.mxLate && window.mxLate((ch.ranks[id] || {}).title)) return "";
    if (EXT[k] !== undefined) {
      var e = EXT[k] || {}, r0 = ch.ranks[id];
      if (!e.history || !r0) return "";
      h = e.history[r0.title]; sv = (e.peaks || {})[r0.title]; now = String(e.checked || "").slice(0, 13); p = r0.prev;
    } else if (k === "top" || k === "hot100") {
      now = String(db.checked || "").slice(0, 13);
      h = k === "top" ? (db.songs[id] || {}).history : db.charts && db.charts.hot100 && db.charts.hot100.history && db.charts.hot100.history[id];
      if (!h) return "";
      sv = k === "top" ? (db.songs[id] || {}).peak : (db.charts.hot100.peaks || {})[id];
      p = hlast(h, now);
    } else return "";
    var b = hbest(h, now);
    if (sv && String(sv.at).slice(0, 13) < now && (!b || sv.rank < b)) b = sv.rank;
    var t = !b || rank < b ? "피크" : rank === b && p != null && p > b ? "재피크" : "";
    return t ? '<em class="nc-pk ma-pk">' + t + "</em>" : "";
  }

  function byChart(cs) {
    return KEYS.map(function (k) {
      var ch = cs[k], ids = Object.keys(ch.ranks).sort(function (a, b) { return ch.ranks[a].rank - ch.ranks[b].rank; });
      var h = '<h3 class="rec-h">' + (EXT[k] !== undefined ? "" : "멜론 ") + TITLE[k] + ' <span class="lv-hint">' + esc(nice(k, ch)) + '</span></h3>';
      if (ch.rest) return h + '<p class="lv-empty">벅스는 새벽 2~6시에 순위를 집계하지 않아요. 7시부터 다시 보여요.</p>';
      if (ch.err && WAIT()) return h + '<p class="lv-empty">집계 중이에요. ' + waitNote([k]) + '.</p>';
      if (ch.err) return h + '<p class="lv-empty"><b class="ma-err">ERROR</b> 아직 이번 시간 차트를 못 가져왔어요.</p>';
      if (!ids.length) return h + '<p class="lv-empty">차트에 오른 곡이 없어요.</p>';
      var like = k === "top";
      return h + '<div class="mc-list' + (like ? "" : " nolike") + '"><div class="mc-hd"><span class="h-rk">순위</span><span class="h-tx">곡정보</span><span class="h-al">앨범</span>' + (like ? '<span class="h-lk">좋아요</span>' : "") + '</div>' + ids.map(function (id) {
        var r = ch.ranks[id], s = (db.songs || {})[id] || {}, img = r.img || s.img || "";
        return '<div class="mc-row" data-id="' + esc(id) + '"' + (TAB[k] ? ' data-tab="' + TAB[k] + '"' : "") + ' tabindex="0" role="button" aria-label="' + esc(r.title) + ' 순위 기록 보기">' +
          '<span class="mc-rk">' + r.rank + '</span><span class="mc-cg">' + (ch.wait ? '<span class="mc-chg same">' + ch.wait + '</span>' : chgOf(k, id, ch, r.rank) + pkOf(k, id, ch, r.rank)) + '</span>' +
          (img ? '<img class="mc-th" src="' + esc(img) + '" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'">' : '<span class="mc-th"></span>') +
          '<div class="mc-tx"><h3>' + esc(r.title) + '</h3><p>' + esc(ar(r.artist)) + '</p></div>' +
          '<span class="mc-al">' + esc(s.album || "") + '</span>' +
          (like ? '<span class="mc-lk"><i class="mc-heart" style="font-style: normal;color:#00cd3c">♥</i> ' + Number(s.likeCnt || 0).toLocaleString("ko-KR") + '</span>' : "") + '</div>';
      }).join("") + '</div>';
    }).join("");
  }

  function WAIT() { return !window.mxReady || new Date(Date.now()).getMinutes() < 20; }   // 정각~20분: 집계 중, 그 뒤에도 없으면 ERROR
  function waitNote(ks) { var nm = { top: "멜론 TOP", hot: "멜론 HOT", hot100: "멜론 HOT", genie: "지니", bugs: "벅스", flo: "플로" }; return ks.length ? ks.map(function (k) { return nm[k]; }).join("·") + "는" + " 보통 정각 몇 분 뒤에 반영돼요" : ""; }
  var WV = null; setInterval(function () { var w = WAIT(); if (WV !== null && w !== WV && db) render(); WV = w; }, 1e4);
  function render() {
    if (seg) [].forEach.call(seg.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.dataset.v === view ? "true" : "false"); });
    if (!db) { box.innerHTML = '<p class="lv-empty sk">불러오는 중...</p>'; return; }
    var cs = {};
    KEYS.forEach(function (k) { cs[k] = chart(k); });
    var hr = function (x) { return String(x || "").slice(0, 13); }, ref = hr(db.checked);
    KEYS.forEach(function (k) { if (EXT[k] !== undefined && hr(cs[k].at) > ref) ref = hr(cs[k].at); });
    var rh = +ref.slice(11, 13);
    // 이번 시간 순위가 온 차트만 보여 주고, 아직 안 온 차트는 ERROR
    var hh = (db.charts && db.charts.hot100 && db.charts.hot100.history) || {}, hotAt = "";
    Object.keys(hh).forEach(function (id) { Object.keys(hh[id]).forEach(function (t) { if (t.length === 13 && t > hotAt) hotAt = t; }); });
    KEYS.forEach(function (k) {
      var at = k === "hot100" ? hotAt : EXT[k] !== undefined || k === "top" ? hr(cs[k].at) : ref;
      if (at && at >= ref) return;
      if (k === "bugs" && at && rh >= 2 && rh <= 6) { cs[k].rest = true; cs[k].ranks = {}; return; }
      cs[k].err = true; cs[k].ranks = {};
    });
    box.innerHTML = (view === "song" ? bySong(cs) : byChart(cs));
    if (dateEl) dateEl.textContent = nice("top", cs.top);
  }

  function openSong(el, tabEl) {
    if (!el || !window.mxOpen) return;
    window.mxOpen(el.dataset.id, (tabEl && tabEl.dataset.tab) || el.dataset.tab || "top");
  }
  box.addEventListener("click", function (e) {
    var mb = e.target.closest(".dod-more");
    if (mb) { var w = mb.closest(".ma-dod"), op = w.classList.toggle("open"); mb.textContent = op ? "접기 ▴" : "이전 " + mb.dataset.n + "일 더보기 ▾"; return; }
    openSong(e.target.closest("[data-id]"), e.target.closest(".ma-c[data-tab]")); });
  box.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var el = e.target.closest("[data-id]"); if (!el || e.target !== el) return;
    e.preventDefault(); openSong(el, null);
  });

  if (seg) seg.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    view = b.dataset.v; render();
  });

  ["genie", "bugs", "flo"].forEach(function (k) {
    EXT[k] = null;
    fetch("data/" + k + ".json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (EXT[k]) return; EXT[k] = d || {}; if (db) render(); }).catch(function () {});
  });
  window.addEventListener("mxdata", function (e) {   // 새 순위가 들어오면 카드도 바꿔요 (펼쳐 둔 표는 그대로)
    var op = [].map.call(box.querySelectorAll(".ma-dod.open"), function (w) { return (w.closest("[data-id]") || w.parentNode).dataset.id; });
    db = e.detail.db; HIX = {};
    ["genie", "bugs", "flo"].forEach(function (k) { if (e.detail.ext[k]) EXT[k] = e.detail.ext[k]; });
    render();
    [].forEach.call(box.querySelectorAll(".ma-dod"), function (w) {
      var b = w.querySelector(".dod-more"); if (b && op.indexOf((w.closest("[data-id]") || w.parentNode).dataset.id) >= 0) b.click();
    });
  });
  fetch("data/melon.json?t=" + Date.now())
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (d) {
      // 실시간 서버에서 받은 새 순위(mxCur/db)가 이미 있으면 파일로 되돌리지 않아요. 파일이 더 새로울 때만 바꿔요
      var c = db || window.mxCur;
      db = c && String(c.checked) >= String(d.checked) ? c : d; render();
    })
    .catch(function () { db = { songs: {}, charts: {} }; render(); });

  render();
})();
