/* itunes-globe.js : 차트 > 실시간 아래 "해외 아이튠즈" 지구본
   data/itunes.json (update-itunes 봇이 모으는 41개국 아이튠즈 순위)을 읽어요.
   대륙 모양은 대략적인 윤곽선이라 지도처럼 정확하지는 않아요. */
var IT_ON = false;   // ← 순위를 보여 줄 때 true로 바꿔요 (false면 "준비 중" 카드)
(function () {
  var box = document.getElementById("itBox");
  if (!box) return;

  var KO = { us: "미국", ca: "캐나다", mx: "멕시코", br: "브라질", ar: "아르헨티나", cl: "칠레", co: "콜롬비아", pe: "페루", gb: "영국", ie: "아일랜드", fr: "프랑스", de: "독일", it: "이탈리아", es: "스페인", pt: "포르투갈", nl: "네덜란드", be: "벨기에", ch: "스위스", at: "오스트리아", se: "스웨덴", no: "노르웨이", dk: "덴마크", fi: "핀란드", pl: "폴란드", tr: "튀르키예", ae: "아랍에미리트", sa: "사우디아라비아", eg: "이집트", za: "남아공", "in": "인도", th: "태국", vn: "베트남", my: "말레이시아", sg: "싱가포르", id: "인도네시아", ph: "필리핀", tw: "대만", hk: "홍콩", jp: "일본", au: "호주", nz: "뉴질랜드" };
  var LL = { us: [39, -98], ca: [57, -100], mx: [23, -102], br: [-10, -52], ar: [-34, -64], cl: [-33, -71], co: [4, -73], pe: [-10, -76], gb: [54, -2], ie: [53, -8], fr: [46, 2], de: [51, 10], it: [42, 12.5], es: [40, -4], pt: [39.5, -8], nl: [52.2, 5.5], be: [50.6, 4.6], ch: [46.8, 8.2], at: [47.5, 14.5], se: [62, 15], no: [61, 9], dk: [56, 10], fi: [64, 26], pl: [52, 19], tr: [39, 35], ae: [24, 54], sa: [24, 45], eg: [26, 30], za: [-29, 24], "in": [21, 78], th: [15, 101], vn: [16, 107], my: [3.5, 102], sg: [1.35, 103.8], id: [-2, 118], ph: [12, 122], tw: [23.7, 121], hk: [22.3, 114.2], jp: [36, 138], au: [-25, 134], nz: [-41, 174] };
  var TOTAL = Object.keys(KO).length;
  // 대륙 윤곽 [경도, 위도] (대략)
  var LAND = [
    [[-168,66],[-156,71],[-140,70],[-125,70],[-95,72],[-80,73],[-62,60],[-55,52],[-66,45],[-70,41],[-76,35],[-81,31],[-80,25],[-84,30],[-90,29],[-97,26],[-97,21],[-92,18],[-87,21],[-88,16],[-83,10],[-79,9],[-82,8],[-86,12],[-92,14],[-105,20],[-110,23],[-112,30],[-117,33],[-124,40],[-124,48],[-133,56],[-150,60],[-165,60],[-162,55]],
    [[-50,60],[-42,60],[-20,70],[-18,77],[-30,83],[-60,82],[-70,77],[-55,70]],
    [[-78,9],[-62,11],[-51,4],[-35,-6],[-39,-14],[-48,-26],[-58,-34],[-65,-42],[-68,-52],[-74,-52],[-73,-40],[-71,-30],[-71,-18],[-76,-14],[-81,-5],[-80,1]],
    [[-10,36],[-9,43],[-2,43],[-5,48],[2,51],[8,54],[8,57],[5,62],[14,68],[25,71],[40,68],[44,66],[60,68],[60,50],[50,45],[40,41],[29,41],[26,40],[23,36],[20,40],[14,45],[12,44],[16,38],[10,44],[4,43],[-2,37]],
    [[-5,50],[1,51],[2,53],[-1,55],[-3,59],[-6,57],[-5,54],[-3,53]],
    [[-10,52],[-6,52],[-6,55],[-9,55]],
    [[-17,21],[-10,30],[-6,36],[10,37],[11,33],[20,31],[32,31],[34,28],[43,12],[51,12],[41,-2],[40,-15],[35,-25],[27,-34],[18,-34],[12,-17],[13,-6],[9,4],[-5,5],[-13,8],[-17,15]],
    [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
    [[26,40],[36,36],[35,32],[43,13],[52,17],[57,24],[60,25],[67,24],[72,21],[77,8],[80,15],[88,22],[92,22],[97,17],[98,8],[103,1],[104,10],[109,12],[106,20],[110,21],[117,23],[122,30],[121,38],[125,40],[129,35],[130,43],[141,47],[140,53],[135,55],[143,59],[160,60],[163,70],[180,68],[180,72],[140,73],[110,77],[90,76],[70,73],[60,68],[60,50],[50,45],[40,41],[29,41]],
    [[130,31],[135,33],[140,35],[141,40],[142,45],[140,45],[136,37],[131,34]],
    [[120,22],[122,25],[121,25],[120,23]],
    [[120,6],[126,7],[126,12],[124,18],[120,18],[121,13]],
    [[109,1],[117,7],[119,1],[116,-4],[110,-3]],
    [[95,5],[98,4],[106,-6],[104,-6],[96,2]],
    [[105,-6],[114,-7],[114,-8],[106,-7]],
    [[131,-1],[141,-3],[150,-10],[141,-9],[135,-4]],
    [[114,-22],[122,-18],[130,-12],[136,-12],[137,-16],[142,-11],[146,-19],[153,-25],[151,-34],[147,-38],[140,-38],[135,-35],[129,-32],[115,-34],[113,-26]],
    [[172,-34],[178,-38],[175,-41],[171,-44],[167,-46],[172,-41]]
  ];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function flag(cc) {   // (윈도우는 국기 이모지가 글자로 보여서 지금은 안 써요)
    return String.fromCodePoint.apply(null, cc.toUpperCase().split("").map(function (c) { return 127397 + c.charCodeAt(0); })); }

  var data = null, cur = null, lon0 = 110, lat0 = 18, spin = true, raf = 0;

  function songsNow() {   // 최근 6시간 안에 순위가 있는 곡
    var out = [];
    Object.keys(data.songs || {}).forEach(function (k) {
      var s = data.songs[k], ks = Object.keys(s.hist || {}).sort(), last = ks[ks.length - 1];
      if (!last || last < shift(data.checked, -6)) return;
      out.push({ k: k, title: String(s.title).replace(/\s*\(.*$/, ""), last: last, prevKey: ks[ks.length - 2], now: s.hist[last], prev: ks.length > 1 ? s.hist[ks[ks.length - 2]] : null });
    });
    return out.sort(function (a, b) { return Object.keys(b.now).length - Object.keys(a.now).length; });
  }
  function shift(h, n) { var d = new Date(String(h).replace(" ", "T") + ":00:00Z"); d.setUTCHours(d.getUTCHours() + n); return d.toISOString().slice(0, 13).replace("T", " "); }

  function render() {
    var list = songsNow();
    if (!list.length) { box.hidden = true; return; }
    box.hidden = false;
    var s = list.filter(function (x) { return x.k === cur; })[0] || list[0]; cur = s.k;
    var cc = Object.keys(s.now).sort(function (a, b) { return s.now[a] - s.now[b]; });
    var ones = cc.filter(function (c) { return s.now[c] === 1; }).length, best = cc[0];
    var t = s.last.match(/\d+-(\d+)-(\d+) (\d+)/);
    box.innerHTML =
      '<div class="it-hd"><h3>해외 아이튠즈</h3><span>' + (t ? +t[1] + "." + +t[2] + " " + +t[3] + "시 기준" : "") + "</span></div>" +
      (list.length > 1 ? '<div class="it-songs">' + list.map(function (x) { return '<button type="button" data-k="' + esc(x.k) + '"' + (x.k === cur ? ' class="on"' : "") + ">" + esc(x.title) + "</button>"; }).join("") + "</div>" : '<p class="it-t">' + esc(s.title) + "</p>") +
      '<div class="it-st"><div><small>진입 나라</small><b>' + cc.length + "<u>/" + TOTAL + '</u></b></div><div><small>1위</small><b>' + ones + '<u>개국</u></b></div><div><small>최고 순위</small><b>' + s.now[best] + '<u>위</u></b><small class="it-c">' + (KO[best] || best) + "</small></div></div>" +
      '<div class="it-body"><canvas class="it-gl" aria-label="아이튠즈 진입 나라 지구본" role="img"></canvas><ol class="it-ls">' +
      cc.slice(0, 8).map(function (c) {
        var r = s.now[c], p = s.prev && s.prev[c], ch = !s.prev ? "" : p == null ? '<em class="nw">NEW</em>' : p > r ? '<em class="up">▲' + (p - r) + "</em>" : p < r ? '<em class="dn">▼' + (r - p) + "</em>" : "<em>–</em>";
        return "<li><span>" + (KO[c] || c) + "</span><b>" + r + "위</b>" + ch + '<i><u style="width:' + Math.max(6, 100 - (r - 1) * 9) + '%"></u></i></li>';
      }).join("") + "</ol></div>" +
      (cc.length > 8 ? '<p class="it-more">그 외 ' + cc.slice(8).map(function (c) { return (KO[c] || c) + " " + s.now[c]; }).join(" · ") + "</p>" : "");
    var c0 = cc.filter(function (c) { return LL[c]; })[0];   // 처음엔 가장 순위 높은 나라 쪽을 보여 줘요
    if (c0) { lon0 = LL[c0][1]; }
    setupGlobe(box.querySelector(".it-gl"), s.now);
  }

  function setupGlobe(cv, ranks) {
    cancelAnimationFrame(raf);
    var x = cv.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, R = 0;
    function size() { W = cv.clientWidth || 220; cv.width = W * dpr; cv.height = W * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); R = W / 2 - 4; }
    size();
    var css = getComputedStyle(document.body), light = document.documentElement.dataset.theme === "light";
    var D = Math.PI / 180;
    function proj(lon, lat) {
      var l = (lon - lon0) * D, p = lat * D, p0 = lat0 * D;
      var px = Math.cos(p) * Math.sin(l), py = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
      var z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
      return [px, py, z];
    }
    function draw() {
      var c = W / 2;
      x.clearRect(0, 0, W, W);
      var g = x.createRadialGradient(c - R * 0.35, c - R * 0.4, R * 0.1, c, c, R);
      g.addColorStop(0, light ? "#ffffff" : "#2a3140"); g.addColorStop(0.6, light ? "#e4e9f2" : "#1a1f29"); g.addColorStop(1, light ? "#c3cddd" : "#10131a");
      x.fillStyle = g; x.beginPath(); x.arc(c, c, R, 0, Math.PI * 2); x.fill();
      // 경위선
      x.strokeStyle = light ? "rgba(60,80,120,.12)" : "rgba(255,255,255,.06)"; x.lineWidth = 1;
      for (var la = -60; la <= 60; la += 30) line(function (t) { return [-180 + t * 360, la]; });
      for (var lo = -180; lo < 180; lo += 30) line(function (t) { return [lo, -90 + t * 180]; });
      // 대륙
      x.fillStyle = light ? "rgba(140,158,190,.55)" : "rgba(150,165,195,.22)";
      LAND.forEach(function (poly) {
        var pts = [], vis = false;
        for (var i = 0; i < poly.length; i++) {
          var a = poly[i], b = poly[(i + 1) % poly.length];
          for (var k = 0; k < 6; k++) {
            var q = proj(a[0] + (b[0] - a[0]) * k / 6, a[1] + (b[1] - a[1]) * k / 6);
            if (q[2] > 0) vis = true; else { var m = Math.hypot(q[0], q[1]) || 1; q = [q[0] / m, q[1] / m, 0]; }
            pts.push(q);
          }
        }
        if (!vis) return;
        x.beginPath(); pts.forEach(function (q, i) { var X = c + R * q[0], Y = c - R * q[1]; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); }); x.closePath(); x.fill();
      });
      // 진입 나라 점 (순위가 높을수록 크게)
      var gold = css.getPropertyValue("--gold").trim() || "#e8c170";
      Object.keys(ranks).sort(function (a, b) { return ranks[b] - ranks[a]; }).forEach(function (cc) {
        var ll = LL[cc]; if (!ll) return;
        var q = proj(ll[1], ll[0]); if (q[2] <= 0) return;
        var r = ranks[cc], X = c + R * q[0], Y = c - R * q[1], rad = r === 1 ? 6 : r <= 10 ? 4.5 : 3;
        x.globalAlpha = 0.35 + 0.65 * q[2];
        if (r <= 10) { x.fillStyle = gold; x.globalAlpha *= 0.25; x.beginPath(); x.arc(X, Y, rad + 5, 0, Math.PI * 2); x.fill(); x.globalAlpha = 0.35 + 0.65 * q[2]; }
        x.fillStyle = gold; x.beginPath(); x.arc(X, Y, rad, 0, Math.PI * 2); x.fill();
        x.globalAlpha = 1;
      });
      // 가장자리 빛
      x.strokeStyle = light ? "rgba(255,255,255,.9)" : "rgba(255,255,255,.12)"; x.lineWidth = 1.5; x.beginPath(); x.arc(c, c, R, 0, Math.PI * 2); x.stroke();
    }
    function line(f) {
      var c = W / 2, on = false; x.beginPath();
      for (var i = 0; i <= 72; i++) { var p = f(i / 72), q = proj(p[0], p[1]); if (q[2] > 0) { var X = c + R * q[0], Y = c - R * q[1]; if (on) x.lineTo(X, Y); else x.moveTo(X, Y); on = true; } else on = false; }
      x.stroke();
    }
    var last = 0, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function tick(t) { if (spin && !reduce) { lon0 -= Math.min(50, t - (last || t)) * 0.006; } last = t; draw(); raf = requestAnimationFrame(tick); }
    raf = requestAnimationFrame(tick);
    // 끌어서 돌리기
    var dx = null;
    cv.addEventListener("pointerdown", function (e) { dx = [e.clientX, e.clientY, lon0, lat0]; spin = false; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", function (e) { if (!dx) return; lon0 = dx[2] - (e.clientX - dx[0]) * 0.5; lat0 = Math.max(-60, Math.min(60, dx[3] + (e.clientY - dx[1]) * 0.4)); });
    cv.addEventListener("pointerup", function () { dx = null; setTimeout(function () { spin = true; }, 2500); });
    addEventListener("resize", size);
  }

  if (!IT_ON) {   // 준비 중: 빈 지구본만 돌아가요
    box.hidden = false;
    box.innerHTML = '<div class="it-hd"><h3>해외 아이튠즈</h3><span class="it-soon">준비 중</span></div>' +
      '<div class="it-wait"><canvas class="it-gl" aria-label="지구본" role="img"></canvas>' +
      '<p><b>나라별 아이튠즈 순위를 준비하고 있어요</b></p></div>';
    setupGlobe(box.querySelector(".it-gl"), {});
    return;
  }
  box.addEventListener("click", function (e) { var b = e.target.closest(".it-songs button"); if (b) { cur = b.dataset.k; render(); } });
  fetch("data/itunes.json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d) { data = d; render(); } }).catch(function () {});
})();
