(function () {
  var box = document.getElementById("nowBanner");
  if (!box) return;
  var cells = box.querySelectorAll(".now-box");
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // 공지: NOTICE 하나 또는 [ {...}, {...} ] 처럼 여러 개 (위에서부터 순서대로 보여요)
  var NL = typeof NOTICE === "undefined" ? [] : [].concat(NOTICE).filter(function (n) { return n && n.text; });
  NL = NL.filter(function (n) { return n.hot; }).concat(NL.filter(function (n) { return !n.hot; }));   // 중요(hot) 공지는 항상 맨 위로
  // 공지는 맨 위 한 줄로 모아서, 여러 개면 몇 초마다 위로 넘어가요
  if (NL.length) {
    var tk = document.createElement("div");
    tk.className = "now-tick" + (NL[0].hot ? " hot" : "");
    tk.setAttribute("role", "region"); tk.setAttribute("aria-label", "공지");
    tk.innerHTML = '<div class="tk-roll">' + NL.map(function (N) {
      var ext = N.link && /^https?:/.test(N.link);
      return (N.link ? '<a class="tk-i' + (N.hot ? " hot" : "") + '" href="' + esc(N.link) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" : '<p class="tk-i' + (N.hot ? " hot" : "") + '">') +
        "<b>" + (N.hot ? "중요" : "공지") + "</b><span>" + esc(N.text).replace(/\n/g, " ") + "</span>" + (N.link ? "<em>›</em></a>" : "</p>");
    }).join("") + "</div>" + (NL.length > 1 ? '<i class="tk-n">1/' + NL.length + "</i>" : "");
    var hero = document.querySelector(".home-hero");
    (hero ? hero.parentNode : box.parentNode).insertBefore(tk, hero || box);
    if (NL.length > 1) {
      var roll = tk.firstChild, n = tk.querySelector(".tk-n"), at = 0, stop = false;
      tk.addEventListener("pointerenter", function () { stop = true; }); tk.addEventListener("pointerleave", function () { stop = false; });
      setInterval(function () {
        if (stop || document.hidden) return;
        at = (at + 1) % NL.length;
        roll.style.transform = "translateY(" + -at * 100 + "%)";
        tk.classList.toggle("hot", !!NL[at].hot);
        n.textContent = at + 1 + "/" + NL.length;
      }, 3500);
    }
  }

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
  // 갱신 시각 옆 "3분 전" (1분마다 다시 계산)
  function ago() {
    document.querySelectorAll(".now-ago").forEach(function (el) {
      var t = Date.parse(el.getAttribute("data-at"));
      if (!t) { el.textContent = ""; return; }
      var m = Math.max(0, Math.floor((Date.now() - t) / 60000));
      el.textContent = " · " + (m < 1 ? "방금" : m < 60 ? m + "분 전" : Math.floor(m / 60) + "시간 전");
      el.classList.toggle("old", m >= 60);
    });
  }
  setInterval(ago, 60000);

  var BUN = new Image(); BUN.src = "ptr-bunny.png";   // 공유 이미지 아래 사이트 이름 옆 토끼
  function footBun(x, F, cxm, y, size) {   // "정국 음원정보팀" 가운데 정렬 + 앞에 토끼
    x.font = "700 " + size + "px " + F; var tw = x.measureText("정국 음원정보팀").width, b = size * 1.6, all = (BUN.complete && BUN.naturalWidth ? b + 10 : 0) + tw, sx = cxm - all / 2;
    if (BUN.complete && BUN.naturalWidth) { x.drawImage(BUN, sx, y - b * 0.78, b, b); sx += b + 10; }
    x.fillStyle = "rgba(255,255,255,0.85)"; x.textAlign = "left"; x.fillText("정국 음원정보팀", sx, y);
  }
  // "12.09 10AM" 형식 (자정은 0AM)
  function stamp(ref) {
    var h = +ref.slice(11, 13), d = ref.slice(5, 10).replace("-", ".");
    return d + " " + (h < 12 ? h + "AM" : h === 12 ? "12PM" : h - 12 + "PM");
  }
  // 트위터용 글: 'Love is Blind' 음원차트 — 12.09 10AM
  var ORDER = ["top", "hot", "bugs", "genie", "flo"], LONG = { top: "멜론 TOP100", hot: "멜론 HOT100", bugs: "벅스", genie: "지니", flo: "플로" };
  function shareText(m, ref) {
    var title = String(m.title).replace(/\s*\((feat|with)[^)]*\)/i, "").trim();
    return "‘" + title + "’ 음원차트 — " + stamp(ref) + "\n\n" + ORDER.filter(function (k) { return m.c[k]; }).map(function (k) {
      var r = m.c[k], ch = String(r.chg || "").replace(/<[^>]+>/g, "").trim(), pk = String(r.pk || "").replace(/<[^>]+>/g, "").trim();
      var d = /▲\s*(\d+)/.test(ch) ? "+" + RegExp.$1 : /▼\s*(\d+)/.test(ch) ? "-" + RegExp.$1 : /NEW/i.test(ch) ? "NEW" : "=";
      return "• " + LONG[k] + " — " + r.rank + "위 (" + d + ")" + (pk === "피크" ? " *NEW PEAK" : pk ? " *PEAK" : "");
    }).join("\n");
  }
  function toast(msg) {
    var el = document.createElement("div"); el.className = "share-toast"; el.textContent = msg; document.body.appendChild(el);
    setTimeout(function () { el.classList.add("out"); }, 1400); setTimeout(function () { el.remove(); }, 1800);
  }
  // 공유 버튼: 이미지 저장 · 글 복사 · X에 올리기
  function shareMenu(btn, m, NAME, ref) {
    var old = document.querySelector(".share-menu"); if (old) { old.remove(); return; }
    var box = document.createElement("div"); box.className = "share-menu"; box.setAttribute("role", "menu");
    box.innerHTML = '<small>이미지 저장</small><button type="button" data-k="img">지금 순위</button><button type="button" data-k="same">동시간 대비</button><hr><button type="button" data-k="copy">글 복사</button><button type="button" data-k="x">X에 올리기</button>';
    document.body.appendChild(box);
    var made = null, wait = [];   // 메뉴가 열리면 이미지를 미리 만들어 둬요 (누르자마자 공유 창이 뜨게)
    shareCard(m, NAME, ref, function (b, name) { made = [b, name]; wait.splice(0).forEach(function (f) { f(b, name); }); });
    function img(f) { if (made) f(made[0], made[1]); else wait.push(f); }
    var r = btn.getBoundingClientRect();
    box.style.top = (r.bottom + scrollY + 6) + "px"; box.style.right = Math.max(10, innerWidth - r.right - 4) + "px";
    function close() { box.remove(); document.removeEventListener("click", out, true); }
    function out(e) { if (!box.contains(e.target) && e.target !== btn && !btn.contains(e.target)) close(); }
    setTimeout(function () { document.addEventListener("click", out, true); }, 0);
    box.addEventListener("click", function (e) {
      var k = e.target.getAttribute("data-k"); if (!k) return;
      close();
      var txt = shareText(m, ref);
      if (k === "img") img(saveImg);
      else if (k === "same") withArt(m, function (art) { drawSame(m, NAME, ref, art, saveImg); });
      else if (k === "copy") copyText(txt, function () { toast("복사했어요"); });
      else img(function (b, name) { postX(b, name, txt); });
    });
  }

  // ── 시간별 순위 이미지 (그래프 · 표) ──
  var HCOL = { top: "#3fd17a", hot: "#a6e3b8", bugs: "#ff6b5e", genie: "#4aa3ff", flo: "#b48cff" };
  function hrs(ref, n) { var a = [], d = new Date(ref.replace(" ", "T") + ":00:00Z"); for (var i = n - 1; i >= 0; i--) { var t = new Date(d - i * 36e5); a.push(t.toISOString().slice(0, 13).replace("T", " ")); } return a; }
  function hLabel(k) { var h = +k.slice(11, 13); return h < 12 ? h + "AM" : h === 12 ? "12PM" : h - 12 + "PM"; }
  function canvasBase(art, F) {
    var W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
    var x = c.getContext("2d");
    if (art) { x.filter = "blur(60px) saturate(140%)"; x.drawImage(art, -200, -200, W + 400, H + 400); x.filter = "none"; x.fillStyle = "rgba(8,8,12,0.62)"; x.fillRect(0, 0, W, H); }
    else { var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2a2236"); g.addColorStop(0.5, "#141419"); g.addColorStop(1, "#1d2230"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    var t = function (s, X, Y, size, w, col, al, sp) { x.font = w + " " + size + "px " + F; x.fillStyle = col; x.textAlign = al || "left"; if ("letterSpacing" in x) x.letterSpacing = (sp || 0) + "px"; x.fillText(s, X, Y); if ("letterSpacing" in x) x.letterSpacing = "0px"; };
    var rr = function (X, Y, w, h, r) { x.beginPath(); x.roundRect(X, Y, w, h, r); };
    return { c: c, x: x, t: t, rr: rr, W: W, H: H };
  }
  function cardHead(o, m, ref, art, label, cy) {
    var x = o.x, t = o.t, rr = o.rr, cx = 70, cw = o.W - 140, px = cx + 56;
    t(label, px, cy + 86, 26, "700", "rgba(255,255,255,0.55)", "left", 4);
    t(stamp(ref), cx + cw - 56, cy + 86, 28, "700", "rgba(255,255,255,0.6)", "right");
    var A = 120, ay = cy + 120;
    x.save(); rr(px, ay, A, A, 18); x.clip(); if (art) x.drawImage(art, px, ay, A, A); else { x.fillStyle = "#33303d"; x.fillRect(px, ay, A, A); } x.restore();
    var title = String(m.title).replace(/\s*\((feat|with)[^)]*\)/i, "").trim();
    t(title, px + A + 32, ay + 62, 52, "800", "#fff", "left", -1);
    t(String(m.artist || "").replace(/&nbsp;/g, " ").replace(/\s*\(.*?\)/g, ""), px + A + 32, ay + 104, 28, "500", "rgba(255,255,255,0.55)");
    return ay + A + 50;
  }
  function cardShell(o, cy, ch) {
    var x = o.x, rr = o.rr;
    x.save(); x.shadowColor = "rgba(0,0,0,0.5)"; x.shadowBlur = 80; x.shadowOffsetY = 30; rr(70, cy, o.W - 140, ch, 52); x.fillStyle = "rgba(22,22,28,0.85)"; x.fill(); x.restore();
    x.strokeStyle = "rgba(255,255,255,0.12)"; x.lineWidth = 2; rr(70, cy, o.W - 140, ch, 52); x.stroke();
  }
  function cardFoot(o, y) { footBun(o.x, getComputedStyle(document.body).fontFamily, o.W / 2, y, 28); o.t("0901hz.github.io/stream", o.W / 2, y + 42, 24, "500", "rgba(255,255,255,0.45)", "center", 1); }
  function drawGraph(m, NAME, ref, art, cb) {
    var F = getComputedStyle(document.body).fontFamily, o = canvasBase(art, F), x = o.x, t = o.t;
    var cy = 110, ch = 1050; cardShell(o, cy, ch);
    var top = cardHead(o, m, ref, art, "24H CHART", cy);
    var ks = hrs(ref, 24), keys = ORDER.filter(function (k) { return m.h && m.h[k]; });
    var all = []; keys.forEach(function (k) { ks.forEach(function (h) { var v = m.h[k][h]; if (v) all.push(v); }); });
    var lo = Math.max(1, Math.min.apply(null, all.concat([999])) - 3), hi = Math.max.apply(null, all.concat([1])) + 3;
    var gx = 126, gw = o.W - 126 - 190, gy = top + 70, gh = 560;
    // 눈금
    x.font = "500 22px " + F;
    for (var i = 0; i <= 4; i++) { var v = Math.round(lo + (hi - lo) * i / 4), y = gy + gh * i / 4; x.fillStyle = "rgba(255,255,255,0.07)"; x.fillRect(gx, y, gw, 2); t(v + "위", gx - 14, y + 8, 22, "500", "rgba(255,255,255,0.4)", "right"); }
    ks.forEach(function (h, i) { if (i % 6 === 0 || i === ks.length - 1) t(hLabel(h), gx + gw * i / (ks.length - 1), gy + gh + 44, 22, "600", "rgba(255,255,255,0.45)", "center"); });
    function X(i) { return gx + gw * i / (ks.length - 1); } function Y(v) { return gy + gh * (v - lo) / (hi - lo); }
    var ends = [];
    keys.forEach(function (k) {
      var hs = m.h[k]; x.strokeStyle = HCOL[k]; x.lineWidth = 6; x.lineJoin = "round"; x.lineCap = "round";
      x.beginPath(); var on = false, last = null;
      ks.forEach(function (h, i) { var v = hs[h]; if (!v) { on = false; return; } if (on) x.lineTo(X(i), Y(v)); else x.moveTo(X(i), Y(v)); on = true; last = [i, v]; });
      x.stroke();
      if (last) { x.fillStyle = HCOL[k]; x.beginPath(); x.arc(X(last[0]), Y(last[1]), 9, 0, 7); x.fill(); ends.push([k, last[1], Y(last[1])]); }
    });
    // 오른쪽 끝 이름표 (겹치지 않게)
    ends.sort(function (a, b) { return a[2] - b[2]; }); var prev = -99;
    ends.forEach(function (e) { var y = Math.max(e[2], prev + 40); prev = y; t(e[1] + "위", gx + gw + 26, y + 9, 26, "800", HCOL[e[0]]); t(LONG[e[0]].replace("멜론 ", "").replace("100", ""), gx + gw + 92, y + 9, 20, "600", "rgba(255,255,255,0.55)"); });
    // 범례
    var lx = 126, ly = gy + gh + 104;
    keys.forEach(function (k) { x.fillStyle = HCOL[k]; o.rr(lx, ly - 14, 34, 10, 5); x.fill(); t(LONG[k], lx + 44, ly, 24, "600", "rgba(255,255,255,0.75)"); x.font = "600 24px " + F; lx += 44 + x.measureText(LONG[k]).width + 30; });
    cardFoot(o, cy + ch + 70);
    o.c.toBlob(function (b) { cb(b, "jk-24h-" + ref.replace(/\D/g, "").slice(0, 10) + ".png"); }, "image/png");
  }
  function drawTable(m, NAME, ref, art, cb) {
    var F = getComputedStyle(document.body).fontFamily, o = canvasBase(art, F), x = o.x, t = o.t;
    var cy = 80, ch = 1140; cardShell(o, cy, ch);
    var top = cardHead(o, m, ref, art, "HOURLY CHART", cy);
    var ks = hrs(ref, 12).reverse(), keys = ORDER;
    var tx = 126, tw = o.W - 252, cw0 = 150, cw = (tw - cw0) / keys.length, ty = top + 10, rh = 60;
    t("시간", tx, ty + 30, 22, "600", "rgba(255,255,255,0.45)");
    keys.forEach(function (k, j) { t(LONG[k].replace("100", ""), tx + cw0 + cw * j + cw / 2, ty + 30, 22, "700", HCOL[k], "center"); });
    ks.forEach(function (h, i) {
      var y = ty + 56 + i * rh;
      if (i === 0) { x.fillStyle = "rgba(255,255,255,0.07)"; o.rr(tx - 16, y, tw + 32, rh, 14); x.fill(); }
      else { x.fillStyle = "rgba(255,255,255,0.06)"; x.fillRect(tx, y, tw, 2); }
      t(hLabel(h), tx, y + 42, 26, i === 0 ? "800" : "600", i === 0 ? "#fff" : "rgba(255,255,255,0.6)");
      keys.forEach(function (k, j) {
        var hs = m.h && m.h[k], v = hs && hs[h], pv = hs && hs[ks[i + 1]], mx = tx + cw0 + cw * j + cw / 2;
        if (!v) { t("-", mx, y + 42, 26, "500", "rgba(255,255,255,0.25)", "center"); return; }
        var col = i === 0 ? "#fff" : "rgba(255,255,255,0.85)";
        t(String(v), mx - 8, y + 43, 30, "800", col, "center");
        if (pv && pv !== v) t(pv > v ? "▲" : "▼", mx + 24, y + 40, 16, "800", pv > v ? "#ff5a7a" : "#4aa3ff");
      });
    });
    cardFoot(o, cy + ch + 70);
    o.c.toBlob(function (b) { cb(b, "jk-hourly-" + ref.replace(/\D/g, "").slice(0, 10) + ".png"); }, "image/png");
  }

  // 동시간 대비: 같은 시각의 순위를 최근 7일 비교
  function drawSame(m, NAME, ref, art, cb) {
    var F = getComputedStyle(document.body).fontFamily, o = canvasBase(art, F), x = o.x, t = o.t;
    var cy = 110, ch = 1050; cardShell(o, cy, ch);
    var top = cardHead(o, m, ref, art, "DAY-OVER-DAY · " + hLabel(ref), cy);
    var d0 = new Date(ref.replace(" ", "T") + ":00:00Z"), days = [];
    for (var i = 0; i < 7; i++) days.push(new Date(d0 - i * 864e5).toISOString().slice(0, 13).replace("T", " "));
    days = days.filter(function (h, i) { return i === 0 || ORDER.some(function (k) { return m.h && m.h[k] && m.h[k][h]; }); }).slice(0, 6);   // 기록 없는 날(발매 전)은 빼요
    var keys = ORDER, tx = 126, tw = o.W - 252, cw0 = 170, cw = (tw - cw0) / keys.length, ty = top + 10, rh = 96;
    t(hLabel(ref) + " 기준", tx, ty + 30, 22, "700", "rgba(255,255,255,0.55)");
    keys.forEach(function (k, j) { t(LONG[k].replace("100", ""), tx + cw0 + cw * j + cw / 2, ty + 30, 22, "700", HCOL[k], "center"); });
    days.forEach(function (h, i) {
      var y = ty + 56 + i * rh;
      if (i === 0) { x.fillStyle = "rgba(255,255,255,0.08)"; o.rr(tx - 16, y, tw + 32, rh, 16); x.fill(); }
      else { x.fillStyle = "rgba(255,255,255,0.06)"; x.fillRect(tx, y, tw, 2); }
      var dl = h.slice(5, 10).replace("-", "."), wd = "일월화수목금토"[new Date(h.slice(0, 10) + "T00:00:00Z").getUTCDay()];
      t(i === 0 ? "오늘" : i === 1 ? "어제" : dl, tx, y + 44, 28, i === 0 ? "800" : "600", i === 0 ? "#fff" : "rgba(255,255,255,0.7)");
      t(i < 2 ? dl + " (" + wd + ")" : "(" + wd + ")", tx, y + 74, 20, "500", "rgba(255,255,255,0.4)");
      keys.forEach(function (k, j) {
        var hs = m.h && m.h[k], v = hs && hs[h], mx = tx + cw0 + cw * j + cw / 2;
        if (!v) { t("-", mx, y + 56, 28, "500", "rgba(255,255,255,0.25)", "center"); return; }
        t(String(v), mx, y + 58, i === 0 ? 40 : 32, "800", i === 0 ? "#fff" : "rgba(255,255,255,0.82)", "center");
        var spk = i === 0 && m.c[k] && m.c[k].rank === v ? String(m.c[k].pk || "").replace(/<[^>]+>/g, "").trim() : "";
        if (spk) {   // 오늘 칸이 피크 · 재피크면 숫자 위에 금색 표시
          x.font = "900 15px " + F; var sw = x.measureText(spk).width + 16;
          x.fillStyle = "#e8c170"; o.rr(mx - sw / 2, y + 4, sw, 21, 10.5); x.fill();
          t(spk, mx, y + 20, 15, "900", "#2a1f08", "center", 0.5);
        }
        if (i === 0) { var pv = hs[days[1]]; if (pv) { var d = pv - v; t(d > 0 ? "▲" + d : d < 0 ? "▼" + -d : "=", mx, y + 84, 20, "800", d > 0 ? "#ff5a7a" : d < 0 ? "#4aa3ff" : "rgba(255,255,255,0.45)", "center"); } }
      });
    });
    t("오늘 아래 ▲▼ 는 어제 같은 시각과 비교", tx, ty + 56 + days.length * rh + 46, 20, "500", "rgba(255,255,255,0.4)");
    cardFoot(o, cy + ch + 70);
    o.c.toBlob(function (b) { cb(b, "jk-sametime-" + ref.replace(/\D/g, "").slice(0, 10) + ".png"); }, "image/png");
  }
  function withArt(m, f) {
    var im = new Image(), done = false, k = base(m.title), own = "";
    (typeof ALBUMS !== "undefined" ? ALBUMS : []).some(function (al) { var hit = base(al.title) === k || (al.tracks || []).some(function (tr) { return base(tr) === k; }); if (hit && al.image) own = al.image; return hit && own; });
    function go(ok) { if (done) return; done = true; (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { f(ok ? im : null); }); }
    im.crossOrigin = "anonymous"; im.onload = function () { go(true); }; im.onerror = function () { go(false); };
    var src = own || m.img; if (src) { im.src = src; setTimeout(function () { go(false); }, 2500); } else go(false);
  }
  window.__hourly = function (kind, cb) { var m = window.__top; withArt(m, function (art) { ({ graph: drawGraph, table: drawTable, same: drawSame })[kind](m, null, window.__ref, art, cb); }); };
  // 순위 이미지 만들기 (1080×1350) → 폰은 공유 창, PC는 내려받기
  function shareCard(m, NAME, ref, cb) {
    var im = new Image(); im.crossOrigin = "anonymous";
    var done = false; function go(ok) { if (done) return; done = true; var f = document.fonts && document.fonts.ready; (f || Promise.resolve()).then(function () { draw(m, NAME, ref, ok ? im : null, cb); }); }
    im.onload = function () { go(true); }; im.onerror = function () { go(false); };
    // 앨범 사진: 사이트에 있는 앨범 이미지(albums-data.js)를 먼저 써요 (멜론 이미지는 저장이 막힐 수 있어요)
    var k = base(m.title), own = "";
    (typeof ALBUMS !== "undefined" ? ALBUMS : []).some(function (al) {
      var hit = base(al.title) === k || (al.tracks || []).some(function (tr) { return base(tr) === k; });
      if (hit && al.image) own = al.image;
      return hit && own;
    });
    var src = own || m.img;
    if (src) { im.src = src; setTimeout(function () { go(false); }, 2500); } else go(false);
  }
  function draw(m, NAME, ref, art, cb) {
    var W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
    var x = c.getContext("2d"), F = getComputedStyle(document.body).fontFamily;
    function t(s, X, Y, size, w, col, al, sp) { x.font = w + " " + size + "px " + F; x.fillStyle = col; x.textAlign = al || "left"; if ("letterSpacing" in x) x.letterSpacing = (sp || 0) + "px"; x.fillText(s, X, Y); if ("letterSpacing" in x) x.letterSpacing = "0px"; }
    function rr(X, Y, w, h, r) { x.beginPath(); x.roundRect(X, Y, w, h, r); }
    // 배경: 앨범 사진을 크게 흐려서 깔고 어둡게 (사진이 없으면 차분한 그라데이션)
    if (art) { x.filter = "blur(60px) saturate(140%)"; x.drawImage(art, -200, -200, W + 400, H + 400); x.filter = "none"; x.fillStyle = "rgba(8,8,12,0.55)"; x.fillRect(0, 0, W, H); }
    else { var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2a2236"); g.addColorStop(0.5, "#141419"); g.addColorStop(1, "#1d2230"); x.fillStyle = g; x.fillRect(0, 0, W, H); }
    // 카드
    var cx = 90, cy = 240, cw = W - 180, ch = 800;
    x.save(); x.shadowColor = "rgba(0,0,0,0.5)"; x.shadowBlur = 80; x.shadowOffsetY = 30; rr(cx, cy, cw, ch, 56); x.fillStyle = "rgba(22,22,28,0.82)"; x.fill(); x.restore();
    x.strokeStyle = "rgba(255,255,255,0.12)"; x.lineWidth = 2; rr(cx, cy, cw, ch, 56); x.stroke();
    var hl = x.createLinearGradient(0, cy, 0, cy + 200); hl.addColorStop(0, "rgba(255,255,255,0.07)"); hl.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = hl; rr(cx, cy, cw, 200, 56); x.fill();
    var px = cx + 70;
    // 카드 위: 라벨 · 시각
    t("REAL-TIME CHART", px, cy + 100, 26, "700", "rgba(255,255,255,0.55)", "left", 4);
    t(stamp(ref), cx + cw - 70, cy + 100, 30, "700", "rgba(255,255,255,0.6)", "right");
    // 앨범 + 제목
    var A = 230, ay = cy + 150;
    x.save(); rr(px, ay, A, A, 28); x.clip();
    if (art) x.drawImage(art, px, ay, A, A);
    else { var g2 = x.createLinearGradient(px, ay, px + A, ay + A); g2.addColorStop(0, "#3a3446"); g2.addColorStop(1, "#22222a"); x.fillStyle = g2; x.fillRect(px, ay, A, A); t("♪", px + A / 2, ay + A / 2 + 36, 100, "600", "rgba(255,255,255,0.35)", "center"); }
    x.restore();
    x.strokeStyle = "rgba(255,255,255,0.1)"; rr(px, ay, A, A, 28); x.stroke();
    var title = String(m.title).replace(/\s*\((feat|with)[^)]*\)/i, "").trim(), tx = px + A + 48, tw = cx + cw - 70 - tx, size = 64;
    x.font = "800 " + size + "px " + F;
    var lines = [""]; title.split(" ").forEach(function (w) { var n = (lines[lines.length - 1] + " " + w).trim(); if (x.measureText(n).width > tw && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = n; });
    if (lines.length > 2) { size = 48; lines = lines.slice(0, 2); }
    var ty = ay + A / 2 - (lines.length - 1) * (size / 2 + 4);
    lines.forEach(function (l, i) { t(l, tx, ty + i * (size + 8), size, "800", "#fff", "left", -1); });
    t(String(m.artist || "").replace(/&nbsp;/g, " ").replace(/\s*\(.*?\)/g, ""), tx, ty + (lines.length - 1) * (size + 8) + 58, 30, "500", "rgba(255,255,255,0.55)");
    // 구분선
    var ly = ay + A + 70; x.fillStyle = "rgba(255,255,255,0.1)"; x.fillRect(px, ly, cw - 140, 2);
    // 순위: 사이트 카드와 똑같은 칸 (차트 이름 · 굵은 순위+위 · 변동)
    var gap = 16, bw = (cw - 140 - gap * (NAME.length - 1)) / NAME.length, bh = 210, by = ly + 60;
    NAME.forEach(function (n, i) {
      var r = m.c[n[0]], bx = px + (bw + gap) * i, lx = bx + 20;
      x.fillStyle = "#0c0c0f"; rr(bx, by, bw, bh, 22); x.fill();
      x.lineWidth = 2.5; x.strokeStyle = r ? "rgba(255,255,255,0.38)" : "rgba(255,255,255,0.14)"; rr(bx, by, bw, bh, 22); x.stroke();
      x.font = "500 25px " + F; var lab = n[1], ls = 25; while (x.measureText(lab).width > bw - 32 && ls > 18) { ls--; x.font = "500 " + ls + "px " + F; }
      t(lab, lx, by + 50, ls, "500", "#9a9aa2");
      if (!r) { t("-", lx, by + 118, 34, "500", "#5c5c64"); return; }
      t(String(r.rank), lx, by + 122, 50, "800", "#ececee", "left", -0.5);
      x.font = "800 50px " + F; var nw = x.measureText(String(r.rank)).width;
      t("위", lx + nw + 5, by + 120, 27, "500", "#c8c8ce");
      var chg = String(r.chg || "").replace(/<[^>]+>/g, "").trim();
      if (chg) t(chg, lx, by + 178, 32, chg === "유지" ? "600" : "700", /▲|NEW/.test(chg) ? "#ff5a7a" : /▼/.test(chg) ? "#4aa3ff" : "#9a9aa2");
      var pk = String(r.pk || "").replace(/<[^>]+>/g, "").trim();
      if (pk) {   // 피크 · 재피크: 칸을 금색 테두리로 두르고 위 모서리에 금색 표시 (사이트 카드와 같은 색)
        x.lineWidth = 3; x.strokeStyle = "#e8c170"; rr(bx, by, bw, bh, 22); x.stroke();
        x.font = "900 21px " + F; var pw = x.measureText(pk).width + 26, ph = 34;
        x.fillStyle = "#e8c170"; rr(bx + bw / 2 - pw / 2, by - ph / 2, pw, ph, 17); x.fill();
        t(pk, bx + bw / 2, by + 7, 21, "900", "#2a1f08", "center", 1);
      }
    });
    // 카드 밖 아래: 사이트
    footBun(x, F, W / 2, cy + ch + 110, 30);
    t("0901hz.github.io/stream", W / 2, cy + ch + 156, 26, "500", "rgba(255,255,255,0.45)", "center", 1);
    try {
      c.toBlob(function (b) { cb(b, "jk-chart-" + ref.replace(/\D/g, "").slice(0, 10) + ".png"); }, "image/png");
    } catch (e) { if (art) draw(m, NAME, ref, null, cb); }
  }
  function saveImg(b, name) {
    var f = new File([b], name, { type: "image/png" });
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () {}); return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function copyText(txt, ok) {
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(ok, function () {
      var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); ok(); } catch (er) {} ta.remove();
    });
  }
  // X에 올리기: 폰은 공유 창에 이미지+글을 같이 넘겨요 (X 고르면 사진 붙은 채로 열림). PC는 이미지 저장 + 글 넣은 트윗 창
  function postX(b, name, txt) {
    var f = new File([b], name, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [f], text: txt })) {
      navigator.share({ files: [f], text: txt }).catch(function (e) { if (e && e.name === "NotAllowedError") tapToShare(f, txt); });
      return;
    }
    saveImg(b, name);
    open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(txt), "_blank", "noopener");
    toast("이미지를 저장했어요 · 트윗에 첨부해 주세요");
  }
  function tapToShare(f, txt) {   // 이미지 만드는 사이 공유 권한이 풀리면 한 번 더 눌러서 열어요
    var bt = document.createElement("button"); bt.type = "button"; bt.className = "share-toast tap"; bt.textContent = "눌러서 X에 공유하기";
    bt.onclick = function () { bt.remove(); navigator.share({ files: [f], text: txt }).catch(function () {}); };
    document.body.appendChild(bt); setTimeout(function () { bt.remove(); }, 6000);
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
    var bad = { top: topH < ref, hot: !hotH || hotH < ref, genie: !gH || gH < ref, bugs: !bH || bH < ref, flo: !fH || fH < ref };   // 그 시간을 못 가져온 차트
    if (topH >= ref) Object.keys(db.songs || {}).forEach(function (id) {
      var s = db.songs[id];
      if (s.rank) { var e0 = add(s.title, s.artist); if (s.img && !e0.img) e0.img = s.img; } if (s.rank) { var e1 = add(s.title, s.artist); (e1.h = e1.h || {}).top = s.history; } if (s.rank) add(s.title, s.artist).c.top = { rank: s.rank, chg: chg(s, now), pk: pk(s.rank, best(s.history, now), lastBefore(s.history, now)) };
    });
    var hp = hc && hc.periods ? hc.periods[Object.keys(hc.periods).sort().pop()] || {} : {};
    if (!bad.hot) Object.keys(hp).forEach(function (id) {
      var r = hp[id], h = hc.history && hc.history[id];
      var e2 = add(r.title, r.artist); (e2.h = e2.h || {}).hot = h;
      add(r.title, r.artist).c.hot = { rank: r.rank, chg: h ? sign(lastBefore(h, now), r.rank) : "", pk: h ? pk(r.rank, best(h, now), lastBefore(h, now)) : "" };
    });
    [["genie", gn, gH], ["bugs", bg, bH], ["flo", fl, fH]].forEach(function (x) {
      if (!x[2] || x[2] < ref) return;
      ((x[1] && x[1].songs) || []).forEach(function (r) { var e3 = add(r.title, r.artist); (e3.h = e3.h || {})[x[0]] = x[1].history && x[1].history[r.title]; add(r.title, r.artist).c[x[0]] = { rank: r.rank, chg: "prev" in r ? sign(r.prev, r.rank) : "", pk: x[1].history ? pk(r.rank, best(x[1].history[r.title], x[2]), r.prev) : "" }; });
    });
    var list = Object.keys(map).map(function (k) { var m = map[k], b = 999; ["top", "hot", "genie", "bugs", "flo"].forEach(function (c) { if (m.c[c] && m.c[c].rank < b) b = m.c[c].rank; }); m.best = b; return m; })
      .sort(function (x, y) { return x.best - y.best; });
    if (!document.getElementById("ncShCss")) document.head.insertAdjacentHTML("beforeend", '<style id="ncShCss">.now-lb .nc-share{width:auto;height:auto;margin:-4px 0 -4px auto;display:inline-flex;align-items:center;gap:3px;padding:3px 9px;font:inherit;font-size:11.5px;font-weight:600;color:#c8c8ce;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:99px;cursor:pointer}.now-lb .nc-share:hover{color:#fff;background:rgba(255,255,255,.1)}.now-lb .nc-share svg{width:13px;height:13px}</style>');   // 공유 버튼은 사이트 전체 같은 모양
    var share = list.length ? '<span class="nc-share" role="button" tabindex="0" aria-label="순위 공유" aria-haspopup="menu"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>공유</span>' : "";
    var lb = '<p class="now-lb"><i class="' + (list.length ? "live" : "") + '"></i>차트 실시간<em>' + esc(ref.slice(11, 13)) + ':00 기준<span class="now-ago" data-at="' + esc(db.checkedAt || "") + '"></span></em>' + share + "</p>";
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
          return '<div class="nc' + (c ? " on" : "") + (c && c.pk ? " pk" : "") + '"><small>' + n[1] + "</small>" + (c ? "<b>" + c.rank + "<i>위</i></b><span>" + (c.chg || "") + (c.pk ? '<em class="nc-pk">' + c.pk + "</em>" : "") + "</span>" : bad[n[0]] ? '<b class="no err">ERROR</b>' : '<b class="no">-</b>') + "</div>";
        }).join("") + "</div></div>";
    }).join("") + (more ? '<p class="now-sub2">그 외 ' + more + "곡 진입 ›</p>" : ""));
    ago();
    var sb = document.querySelector(".nc-share"), top = show[0]; window.__top = top; window.__ref = ref;
    if (sb) {
      var go = function (e) { e.preventDefault(); e.stopPropagation(); shareMenu(sb, top, NAME, ref); };
      sb.addEventListener("click", go);
      sb.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") go(e); });
    }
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
