/* votes.js : 음악방송 투표 페이지 (내용은 vote-data.js) */
(function () {
  var box = document.getElementById("vtBox");
  if (!box || typeof VOTE_SHOWS === "undefined") return;
  var css = document.createElement("style");
  css.textContent = [
    ".vt-h{margin:30px 0 4px;font-size:19px;font-weight:800;letter-spacing:-.02em}",
    ".vt-sub{margin:0 0 12px;color:var(--muted);font-size:13px}.vt-key{color:var(--text);font-weight:800;background:linear-gradient(transparent 60%,color-mix(in srgb,var(--gold) 40%,transparent) 0);padding:0 1px}",
    ".vt-none{margin:4px 0 0;padding:14px 16px;border-radius:14px;background:var(--gold-soft);border:1px solid var(--gold-line);color:#e9e3d2;font-size:13.5px;line-height:1.6}",
    /* 후보 카드 */
    ".vt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}",
    ".vt-c{padding:16px;border-radius:16px;background:linear-gradient(180deg,var(--gold-soft),var(--surface) 75%);border:1px solid var(--gold-line)}",
    ".vt-c .t{display:flex;align-items:baseline;gap:8px}.vt-c .t b{font-size:17px}.vt-c .t small{color:var(--muted);font-size:12.5px}",
    ".vt-c .t em{margin-left:auto;font-style:normal;font-size:11px;font-weight:800;padding:3px 9px;border-radius:99px;color:var(--gold-ink);background:var(--gold)}",
    ".vt-c .t em.wait{color:var(--accent2);background:rgba(255,255,255,.08)}",
    ".vt-c .cd{margin:10px 0 2px;font-size:26px;font-weight:800;letter-spacing:-.03em;color:var(--gold)}.vt-c .cd small{margin-left:6px;font-size:12.5px;font-weight:600;color:var(--muted)}",
    ".vt-c .s{margin:0;color:#cfd3dd;font-size:13px}",
    ".vt-c a{display:inline-block;margin-top:10px;font-size:13px;font-weight:700;color:var(--gold);text-decoration:none}",
    ".vt-todo{display:flex;flex-direction:column;gap:8px}",
    ".vt-todo label{display:flex;align-items:center;gap:12px;padding:13px 16px;border-radius:14px;background:var(--surface);border:1px solid rgba(255,255,255,.08);font-size:14px;cursor:pointer}",
    ".vt-todo input{appearance:none;-webkit-appearance:none;width:22px;height:22px;border-radius:50%;border:2px solid rgba(255,255,255,.25);margin:0;flex:none;display:grid;place-items:center}",
    ".vt-todo input:checked{border-color:var(--gold);background:var(--gold)}.vt-todo input:checked::after{content:'✓';color:var(--gold-ink);font-size:13px;font-weight:900}",
    ".vt-todo label.ok span{color:var(--muted);text-decoration:line-through}.vt-todo small{margin-left:auto;color:var(--muted);font-size:12px}",
    /* 주간 일정표 */
    ".wk{display:grid;grid-template-columns:52px repeat(7,1fr);gap:7px 3px;padding:14px 12px;border-radius:16px;background:var(--surface);align-items:center}",
    ".wk-d{text-align:center;font-size:12px;color:var(--muted);font-weight:700;padding-bottom:2px}.wk-d.on{color:var(--gold)}",
    ".wk-n{font-size:13px;font-weight:700;white-space:nowrap;background:none;border:0;color:inherit;font-family:inherit;text-align:left;padding:0;cursor:pointer}.wk-n.sel{color:var(--gold)}",
    ".wk-b{height:26px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;overflow:hidden;white-space:nowrap}",
    ".wk-b.pre{background:rgba(255,255,255,.1);color:var(--accent2)}.wk-b.live{background:var(--gold);color:var(--gold-ink)}",
    ".wk-lg{display:flex;gap:14px;margin:8px 2px 0;font-size:12px;color:var(--muted)}.wk-lg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}",
    /* 방송 탭 */
    ".vt-tabs{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}",
    "@media (max-width:600px){.vt-tabs{grid-template-columns:repeat(3,1fr)}.wk{grid-template-columns:40px repeat(7,1fr);padding:12px 8px}.wk-n{font-size:12px}.wk-b{font-size:10px}}",
    ".vt-tabs button{padding:11px 4px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:var(--surface);color:#cfd3dd;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;line-height:1.3}",
    ".vt-tabs button small{display:block;font-size:11px;font-weight:600;color:var(--muted)}",
    ".vt-tabs button[aria-selected=true]{border-color:var(--gold);background:var(--gold-soft);color:#fff}.vt-tabs button[aria-selected=true] small{color:var(--gold)}",
    /* 상세 패널 */
    ".vt-p{margin-top:12px;padding:18px;border-radius:18px;background:var(--surface);border:1px solid rgba(255,255,255,.08)}",
    ".vt-ph{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.vt-ph b{font-size:22px;letter-spacing:-.02em}.vt-ph small{color:var(--muted);font-size:13px}",
    ".vt-sec{margin-top:20px}.vt-sec h4{margin:0 0 8px;font-size:13px;font-weight:800;color:var(--muted);letter-spacing:.02em}",
    ".vt-sec h4 em{font-style:normal;font-weight:700;color:var(--gold);margin-left:6px}",
    ".vt-row{padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.035);margin-bottom:6px}",
    ".vt-row .a{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.vt-row .a b{font-size:15px}.vt-row .a span{font-size:15px;font-weight:700;color:var(--gold)}",
    ".vt-kv{display:grid;grid-template-columns:76px 1fr;gap:4px 10px;margin:8px 0 0;font-size:13px;line-height:1.55}.vt-kv dt{color:var(--muted)}.vt-kv dd{margin:0;color:#e3e5ea}",
    ".vt-empty{margin:0;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.035);color:var(--muted);font-size:13px}",
    ".vt-coin{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px}",
    ".vt-coin div{padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.035);font-size:12.5px;line-height:1.5;color:#cfd3dd}",
    ".vt-coin b{font-size:14px;color:#fff;margin-right:6px}.vt-coin i{font-style:normal;font-size:10.5px;font-weight:800;padding:2px 6px;border-radius:6px;background:rgba(255,255,255,.1);color:var(--accent2);vertical-align:1px}.vt-coin i.f{background:var(--gold-soft);color:var(--gold)}",
    ".vt-coin p{margin:3px 0 0;color:var(--muted)}",
    ".vt-sc{display:flex;gap:2px;height:30px;border-radius:9px;overflow:hidden}",
    ".vt-sc i{display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.12);font-style:normal;font-size:11px;font-weight:800;color:var(--accent2);overflow:hidden;white-space:nowrap;min-width:0}",
    ".vt-sc i.v{background:var(--gold);color:var(--gold-ink)}.vt-sc i.o{background:repeating-linear-gradient(135deg,var(--gold) 0 6px,#d9ae55 6px 12px);color:var(--gold-ink)}",
    ".vt-sl{display:flex;flex-wrap:wrap;gap:4px 12px;margin:8px 0 0;font-size:12px;color:var(--muted)}.vt-sl span.v{color:var(--gold)}",
    ".vt-per{margin:8px 0 0;font-size:12.5px;color:var(--muted)}",
    ".vt-tip{margin:10px 0 0;padding:10px 12px;border-radius:10px;border:1px dashed var(--gold-line);color:#e9e3d2;font-size:12.5px;line-height:1.55}",
    ".vt-guide{margin:4px 0 14px;border-radius:16px;background:var(--surface);border:1px solid rgba(255,255,255,.1);overflow:hidden}",
    ".vt-guide summary{padding:15px 16px;font-size:15px;font-weight:800;cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px}.vt-guide summary::-webkit-details-marker{display:none}",
    ".vt-guide summary small{font-size:11px;font-weight:700;color:var(--gold-ink);background:var(--gold);padding:2px 7px;border-radius:99px}",
    ".vt-guide summary::after{content:'펼치기 ▾';margin-left:auto;font-size:12px;font-weight:700;color:var(--gold);padding:4px 10px;border-radius:99px;border:1px solid var(--gold-line)}.vt-guide[open] summary::after{content:'접기 ▴';color:var(--muted);border-color:rgba(255,255,255,.12)}",
    ".vt-guide ol{margin:0;padding:0 16px 16px;list-style:none;counter-reset:g;display:grid;gap:12px}",
    ".vt-guide li{counter-increment:g;position:relative;padding-left:34px}.vt-guide li::before{content:counter(g);position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:var(--gold-soft);border:1px solid var(--gold-line);color:var(--gold);font-size:12px;font-weight:800;display:grid;place-items:center}",
    ".vt-guide li > b{font-size:14px}.vt-guide li p{margin:3px 0 0;font-size:13px;line-height:1.6;color:#cfd3dd}.vt-guide li p b{color:var(--gold);font-weight:700}",
    ".vt-how{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:10px 0 0;padding:0;list-style:none;counter-reset:h}",
    ".vt-how li{counter-increment:h;font-size:12px;font-weight:600;color:#e3e5ea;background:rgba(255,255,255,.07);padding:5px 9px;border-radius:8px}",
    ".vt-how li::before{content:counter(h) '. ';color:var(--gold);font-weight:800}",
    ".vt-how li + li{margin-left:14px;position:relative}.vt-how li + li::after{content:'›';position:absolute;left:-12px;top:4px;color:var(--muted)}",
    ".vt-where{margin:0 0 8px;font-size:12.5px;color:#cfd3dd}",
    ".td-l{display:flex;flex-direction:column;gap:6px}",
    ".td-e{display:grid;grid-template-columns:62px 1fr;grid-template-rows:auto auto;column-gap:12px;align-items:center;padding:11px 14px;border-radius:13px;background:var(--surface);border:1px solid rgba(255,255,255,.07);text-decoration:none;color:inherit}",
    ".td-e em{grid-row:1/3;font-style:normal;font-size:11.5px;font-weight:800;text-align:center;padding:5px 0;border-radius:8px;background:rgba(255,255,255,.08);color:var(--accent2)}",
    ".td-e b{font-size:14px;font-weight:700}.td-e .tm{color:var(--gold);margin-right:6px}.td-e small{font-size:12px;color:var(--muted)}",
    ".td-e.end em{background:#3a1d1f;color:#ff8a8a}.td-e.start em{background:var(--gold-soft);color:var(--gold)}.td-e.live em{background:var(--gold);color:var(--gold-ink)}",
    ".td-e.done{opacity:.5}",
    ".vt-note{margin:0;padding:14px 16px 14px 32px;border-radius:14px;background:var(--surface);color:#cfd3dd;font-size:13px;line-height:1.75}",
    ".vt-tb{width:100%;border-collapse:collapse;font-size:13px}.vt-tb th,.vt-tb td{padding:10px 6px;border-bottom:1px solid rgba(255,255,255,.06);text-align:left}.vt-tb th{color:var(--muted);font-weight:600;font-size:12px}.vt-tb td.w{color:var(--gold);font-weight:800}"
  ].join("\n");
  document.head.appendChild(css);

  var DN = ["일", "월", "화", "수", "목", "금", "토"], S = VOTE_SHOWS;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function kst() { return new Date(Date.now() + 9 * 36e5); }   // 한국 시간 (UTC 값으로 다뤄요)
  function nextAt(base, dow, hm) { var p = hm.split(":"), d = new Date(base); d.setUTCHours(+p[0], +p[1], 59, 999); d.setUTCDate(d.getUTCDate() + (dow - d.getUTCDay() + 7) % 7); if (d < base) d.setUTCDate(d.getUTCDate() + 7); return d; }
  function span(p) { return DN[p.from[0]] + " " + p.from[1] + " ~ " + DN[p.to[0]] + " " + p.to[1]; }
  function openNow(p, now) { var end = nextAt(now, p.to[0], p.to[1]), st = nextAt(new Date(end.getTime() - 7 * 864e5), p.from[0], p.from[1]); return st <= now ? end : null; }
  function left(ms) { var m = Math.max(0, Math.floor(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return (d ? d + "일 " : "") + h + "시간" + (d ? "" : " " + (m % 60) + "분"); }
  function appsOf(s) {   // 이 방송에서 쓰는 투표 앱 이름 (문자·홈페이지 제외)
    var seen = {}, out = [];
    s.pre.concat(s.live).forEach(function (p) { var m = p.app.match(/\(([^)]+)\)/), n = (m ? m[1] : p.app).trim();
      if (/문자|홈페이지|위원회/.test(p.app) || seen[n]) return; seen[n] = 1; out.push(n + " 앱"); });
    return out.join(" · ");
  }
  function isVote(n) { return /투표/.test(n); }

  var today = kst().toISOString().slice(0, 10), done = {}, TK = "voteTodo";
  try { var v = JSON.parse(localStorage.getItem(TK) || "{}"); if (v.d === today) done = v.x || {}; } catch (e) {}
  function save() { try { localStorage.setItem(TK, JSON.stringify({ d: today, x: done })); } catch (e) {} }

  // 처음 고를 방송: 주소 #id → 지난번에 본 방송 → 오늘부터 가장 가까운 방송
  var sel = location.hash.slice(1);
  if (!S.some(function (s) { return s.id === sel; })) { try { sel = localStorage.getItem("voteTab") || ""; } catch (e) {} }
  if (!S.some(function (s) { return s.id === sel; })) { var t0 = kst().getUTCDay(); sel = S.slice().sort(function (a, b) { return (a.day - t0 + 7) % 7 - (b.day - t0 + 7) % 7; })[0].id; }

  // ① 이번 주 (후보일 때만)
  function top(now) {
    var on = S.filter(function (s) { return s.jk; });
    if (!on.length) return '<p class="vt-none">이번 주에는 정국 곡이 1위 후보에 오른 방송이 없어요. 후보에 오르면 여기에 투표 마감 시간과 오늘 할 일이 떠요.</p>';
    var todo = [], cards = on.map(function (s) {
      var open = null, p0 = s.pre[0];
      s.pre.forEach(function (p) { var e = openNow(p, now); if (e && (!open || e < open.end)) open = { p: p, end: e }; });
      if (open) s.pre.forEach(function (p) { if (openNow(p, now)) todo.push({ k: s.name + " · " + p.app, app: p.app }); });
      return '<div class="vt-c"><div class="t"><b>' + esc(s.name) + "</b><small>" + esc(s.jk) + "</small>" + (open ? "<em>투표 중</em>" : '<em class="wait">다음 투표 ' + (p0 ? DN[p0.from[0]] + " " + p0.from[1] : "") + "</em>") + "</div>" +
        (open ? '<div class="cd">' + left(open.end - now) + "<small>남음 · " + DN[open.p.to[0]] + " " + open.p.to[1] + " 마감</small></div>" : "") +
        '<p class="s">' + s.pre.map(function (p) { return esc(p.app); }).join(" · ") + (s.live.length ? " · 생방송 투표 " + esc(s.live[0].when.replace(/\s*생방송 중$/, "")) : "") + "</p>" +
        '<a href="#' + s.id + '" data-tab="' + s.id + '">투표 방법 보기 ›</a></div>';
    }).join("");
    var td = todo.length ? '<div class="vt-todo">' + todo.map(function (x) { var ok = !!done[x.k];
      return '<label' + (ok ? ' class="ok"' : "") + '><input type="checkbox" data-k="' + esc(x.k) + '"' + (ok ? " checked" : "") + "><span>" + esc(x.k) + " 사전투표</span></label>"; }).join("") + "</div>" : "";
    return '<h2 class="vt-h" style="margin-top:6px">이번 주 1위 후보</h2><p class="vt-sub">한국 시간 기준</p><div class="vt-grid">' + cards + "</div>" +
      (td ? '<h2 class="vt-h">오늘 할 일</h2><p class="vt-sub">' + today.replace(/-/g, ".") + " · 매일 자정에 다시 비워져요</p>" + td : "");
  }

  // ①-2 오늘의 투표: 오늘 시작·마감·진행 중·생방송 (요일·시간으로 자동)
  function short(t) { return String(t || "").replace(/\s*\(.*\)/, "").replace(/^한 번에 /, ""); }   // 괄호 설명은 빼고 짧게
  function todayList(now) {
    var d = now.getUTCDay(), hm = ("0" + now.getUTCHours()).slice(-2) + ":" + ("0" + now.getUTCMinutes()).slice(-2), ev = [];
    S.forEach(function (s) {
      s.pre.forEach(function (p) {
        if (/위원회/.test(p.app)) return;
        var nm = s.name + " · " + p.app.replace(/\s*\(.*\)/, ""), open = openNow(p, now);
        if (p.from[0] === d) ev.push({ t: p.from[1], k: p.from[1] <= hm ? "on" : "start", lb: p.from[1] <= hm ? "시작됨" : "시작", nm: nm, id: s.id, sub: "사전투표 · " + short(p.limit) + " · " + DN[p.to[0]] + " " + p.to[1] + " 마감" });
        else if (p.to[0] === d) ev.push({ t: p.to[1], k: p.to[1] < hm ? "done" : "end", lb: p.to[1] < hm ? "마감됨" : "마감", nm: nm, id: s.id, sub: "사전투표" + (p.to[1] < hm ? "" : " · " + short(p.limit) + " · 오늘 " + p.to[1] + "까지") });
        else if (open) ev.push({ t: "", k: "on", lb: "진행 중", nm: nm, id: s.id, sub: "사전투표 · " + short(p.limit) + " · " + DN[p.to[0]] + " " + p.to[1] + " 마감" });
      });
      var lend = ("0" + (+s.time.slice(0, 2) + 2)).slice(-2) + s.time.slice(2);   // 방송 시작 2시간 뒤면 끝난 걸로 봐요
      if (s.live.length && s.day === d) ev.push({ t: s.time, k: hm > lend ? "done" : "live", lb: hm > lend ? "방송 끝" : "생방송", nm: s.name + " · " + s.live.map(function (l) { return l.app.replace(/\s*\(.*\)/, ""); }).join(" · "), id: s.id, sub: "1위 후보일 때만 · " + short(s.live[0].limit) + " · 방송 중 투표" });
    });
    var ord = { end: 0, start: 1, live: 2, on: 3, done: 4 };
    ev.sort(function (a, b) { return ord[a.k] - ord[b.k] || (a.t < b.t ? -1 : a.t > b.t ? 1 : 0); });
    var list = ev.length ? '<div class="td-l">' + ev.map(function (e) {
      return '<a class="td-e ' + e.k + '" href="#' + e.id + '" data-tab="' + e.id + '"><em>' + e.lb + "</em><b>" + (e.t && e.k !== "on" ? '<span class="tm">' + e.t + "</span>" : "") + esc(e.nm) + "</b><small>" + esc(e.sub) + "</small></a>"; }).join("") + "</div>"
      : '<p class="vt-empty">오늘은 열려 있는 투표가 없어요.</p>';
    return '<h2 class="vt-h" style="margin-top:6px">오늘의 투표</h2><p class="vt-sub">' + (now.getUTCMonth() + 1) + "월 " + now.getUTCDate() + "일 " + DN[d] + "요일 · 투표 아이템을 모아 두었다가, <b class=\"vt-key\">정국 곡이 사전투표 혹은 생방송 후보에 오르면</b> 투표해요</p>" + list;
  }
  // ② 한 주 일정표 (오늘부터 7일)
  function week(now) {
    var t0 = now.getUTCDay(), COL = function (d) { return (d - t0 + 7) % 7; };
    var h = '<div></div>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<div class="wk-d' + (i ? "" : " on") + '">' + (i ? DN[(t0 + i) % 7] : "오늘") + "</div>"; }).join("");
    S.forEach(function (s, r) {
      var y = r + 2; h += '<button type="button" class="wk-n' + (s.id === sel ? " sel" : "") + '" data-tab="' + s.id + '" style="grid-row:' + y + '">' + esc(s.short || s.name) + "</button>";
      function bar(a, b, cls, t) { h += '<div class="wk-b ' + cls + '" style="grid-row:' + y + ";grid-column:" + (a + 2) + "/" + (b + 3) + '">' + t + "</div>"; }
      var p = s.pre[0];
      if (p) { var a = COL(p.from[0]), b = COL(p.to[0]); if (a <= b) bar(a, b, "pre", "사전투표"); else { bar(a, 6, "pre", "사전"); bar(0, b, "pre", "사전"); } }
      if (s.live.length) bar(COL(s.day), COL(s.day), "live", "생방");
    });
    return '<h2 class="vt-h">한 주 투표 일정</h2><p class="vt-sub">오늘부터 7일 · 방송 이름을 누르면 투표 방법이 나와요</p><div class="wk">' + h + "</div>" +
      '<p class="wk-lg"><span><i style="background:rgba(255,255,255,.18)"></i>사전투표</span><span><i style="background:var(--gold)"></i>생방송 투표 (1위 후보만)</span></p>';
  }

  // ③ 방송별 투표 방법 (탭)
  function panel(s) {
    var rows = function (list, live) {
      return list.map(function (p) {
        return '<div class="vt-row"><div class="a"><b>' + esc(p.app) + "</b><span>" + (live ? esc(p.when) : span(p)) + "</span></div>" +
          '<dl class="vt-kv"><dt>투표 수</dt><dd>' + esc(p.limit) + "</dd>" + (p.cost && p.cost !== "-" ? "<dt>1표에</dt><dd>" + (/필요 없음/.test(p.cost) ? "필요 없어요" : esc(p.cost)) + "</dd>" : "") + "</dl>" +
          (p.how ? '<ol class="vt-how">' + p.how.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" : "") + "</div>";
      }).join("");
    };
    var sc = s.score || [], fan = sc.filter(function (x) { return isVote(x[0]) && !/\*$/.test(x[0]); }).reduce(function (t, x) { return t + x[1]; }, 0);
    return '<div class="vt-p" role="tabpanel"><div class="vt-ph"><b>' + esc(s.name) + "</b><small>" + esc(s.ch) + " · 매주 " + DN[s.day] + "요일 " + esc(s.time) + "</small></div>" +
      '<div class="vt-sec"><h4>사전투표</h4>' + rows(s.pre) + "</div>" +
      '<div class="vt-sec"><h4>생방송 투표<em>1위 후보일 때만</em></h4>' + (s.live.length ? rows(s.live, true) : '<p class="vt-empty">생방송 투표가 없어요.</p>') + "</div>" +
      '<div class="vt-sec"><h4>투표 아이템 모으기' + (s.coin.length ? '<em>' + appsOf(s) + '</em>' : "") + '</h4>' + (s.where ? '<p class="vt-where">모으는 곳 · ' + esc(s.where) + "</p>" : "") + (s.coin.length ? '<div class="vt-coin">' + s.coin.map(function (c) {
        return "<div><b>" + esc(c.name) + '</b><i class="' + (/무료/.test(c.type) ? "f" : "") + '">' + esc(c.type) + "</i><p>" + esc(c.how) + (c.exp ? " · " + (/소멸/.test(c.exp) ? "" : "소멸 ") + esc(c.exp) : "") + "</p></div>"; }).join("") + "</div>" : "") +
        (s.week ? '<p class="vt-tip">일주일에 필요한 양 · ' + esc(s.week) + "</p>" : "") + (s.note ? '<p class="vt-tip">' + esc(s.note) + "</p>" : "") + "</div>" +
      '<div class="vt-sec"><h4>1위 점수 구성<em>팬 투표 ' + fan + "%</em></h4>" +
        '<div class="vt-sc">' + sc.map(function (x) { var star = /\*$/.test(x[0]); return '<i class="' + (isVote(x[0]) ? (star ? "o" : "v") : "") + '" style="flex:' + x[1] + '">' + (x[1] >= 10 ? x[1] : "") + "</i>"; }).join("") + "</div>" +
        '<p class="vt-sl">' + sc.map(function (x) { return '<span class="' + (isVote(x[0]) ? "v" : "") + '">' + esc(x[0].replace(/\*$/, "")) + " " + x[1] + "%" + (/\*$/.test(x[0]) ? " (후보만)" : "") + "</span>"; }).join("") + "</p>" +
        '<p class="vt-per">집계 기간 · ' + esc(s.period) + "</p></div></div>";
  }

  // 처음 온 사람을 위한 안내 (한 번 닫으면 다음부터 접혀 있어요)
  var gOpen = false;   // 처음엔 접혀 있고, 누르면 펼쳐져요
  function guide() {
    var st = [
      ["1위는 이렇게 정해져요", "음원 · 음반 · 방송 출연 점수에 <b>팬 투표</b>를 더해요. 이 중 팬이 바로 보탤 수 있는 게 투표예요."],
      ["투표는 두 가지예요", "<b>사전투표</b>는 방송 며칠 전부터 앱에서 누구나 해요. <b>생방송 투표</b>는 방송 중에, 1위 후보에 오른 곡에만 해요."],
      ["방송마다 앱이 달라요", "아래 '방송별 투표 방법'에서 방송을 누르면 어떤 앱을 쓰는지 나와요. 앱을 받아서 가입해 두세요."],
      ["대부분 '투표 아이템'이 필요해요", "앱마다 하트, 젬, 루비처럼 이름은 다르지만 모두 투표할 때 쓰는 앱 속 아이템이에요. 출석체크 · 광고 보기로 무료로 모을 수 있어요. 기한이 있으니 미리 조금씩 모아 두세요."],
      ["이렇게 투표해요", "<b>한 주 투표 일정</b>에서 지금 열린 투표를 보고 → 방송을 눌러 <b>따라하기</b> 순서대로 앱을 열고 → 정국 곡을 골라 투표해요."]
    ];
    return '<details class="vt-guide"' + (gOpen ? " open" : "") + '><summary>처음이라면 여기부터 읽어 보세요<small>1분</small></summary><ol>' +
      st.map(function (x) { return "<li><b>" + x[0] + "</b><p>" + x[1] + "</p></li>"; }).join("") + "</ol></details>";
  }
  function draw() {
    var now = kst(), cur = S.filter(function (s) { return s.id === sel; })[0] || S[0];
    var rs = typeof VOTE_RESULTS === "undefined" ? [] : VOTE_RESULTS;
    box.innerHTML = guide() + todayList(now) + week(now) +
      '<h2 class="vt-h">방송별 투표 방법</h2><p class="vt-sub">모든 방송 여러 계정으로 투표할 수 있어요 · 무료 아이템부터 쓰세요</p>' +
      '<div class="vt-tabs" role="tablist">' + S.map(function (s) { return '<button type="button" role="tab" data-tab="' + s.id + '" aria-selected="' + (s.id === cur.id) + '">' + esc(s.name) + "<small>" + DN[s.day] + " " + esc(s.time) + "</small></button>"; }).join("") + "</div>" +
      panel(cur) +
      (rs.length ? '<h2 class="vt-h">지난 결과</h2><table class="vt-tb"><tr><th>날짜</th><th>방송</th><th>곡</th><th>결과</th></tr>' + rs.map(function (r) { return "<tr><td>" + esc(r.date) + "</td><td>" + esc(r.show) + "</td><td>" + esc(r.song) + '</td><td class="' + (r.result === "1위" ? "w" : "") + '">' + esc(r.result) + (r.score ? " · " + esc(r.score) : "") + "</td></tr>"; }).join("") + "</table>" : "") +
      '<h2 class="vt-h">꼭 지켜 주세요</h2><ul class="vt-note"><li>공식 앱과 사이트에서만 투표해요.</li><li>투표 아이템은 소멸 기한이 있으니 무료 아이템부터 쓰세요.</li><li>투표 방법은 방송사 사정으로 바뀔 수 있어요.</li></ul>';
  }
  box.addEventListener("click", function (e) {
    var t = e.target.closest("[data-tab]"); if (!t) return;
    e.preventDefault(); sel = t.dataset.tab; try { localStorage.setItem("voteTab", sel); } catch (x) {}
    history.replaceState(null, "", "#" + sel); draw();
    if (t.tagName === "A" || t.classList.contains("wk-n")) document.querySelector(".vt-tabs").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  box.addEventListener("toggle", function (e) { if (e.target.classList && e.target.classList.contains("vt-guide")) gOpen = e.target.open; }, true);
  box.addEventListener("change", function (e) { var c = e.target.closest("input[data-k]"); if (!c) return; done[c.dataset.k] = c.checked; save(); draw(); });
  draw(); setInterval(draw, 60000);
})();
