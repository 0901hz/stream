/* 차트 페이지 "앨범" 탭: 써클차트 앨범 판매량 (data/circle.json, 봇이 매주 저장) */
(function () {
  var box = document.getElementById("stCircle");
  if (!box) return;
  var NM = { "": "일반", Weverse: "위버스", LP: "LP" };
  function f(n) { return Number(n).toLocaleString(); }
  function base(n) { return n.replace(/\s*\([^)]*\)\s*$/, ""); }
  function ver(n) { var m = n.match(/\(([^)]*)\)\s*$/); return NM[m ? m[1] : ""] || (m ? m[1] : ""); }
  function wkDate(k) {   // 써클차트 주차: 1월 1일이 든 주의 일요일부터 시작
    var y = +k.slice(0, 4), w = +k.slice(5), j = new Date(Date.UTC(y, 0, 1)), s = new Date(j - j.getUTCDay() * 864e5 + (w - 1) * 7 * 864e5), e = new Date(+s + 6 * 864e5);
    function d(x) { return String(x.getUTCMonth() + 1).padStart(2, "0") + "." + String(x.getUTCDate()).padStart(2, "0"); }
    return d(s) + " ~ " + d(e);
  }
  function wkName(k) { return k.slice(0, 4) + "년 " + +k.slice(5) + "주차"; }
  var COL = ["var(--cc)", "color-mix(in srgb,var(--cc) 55%,transparent)", "color-mix(in srgb,var(--cc) 28%,transparent)", "color-mix(in srgb,var(--cc) 15%,transparent)"];   // 한 가지 색의 진하기로 버전 구분
  var J = null;
  function render() {
    window.stDates = window.stDates || {}; window.stDates.album = J && J.last ? wkName(J.last) + " 기준" : "";
    if (location.hash === "#album") document.getElementById("stDate").textContent = window.stDates.album;
    box.innerHTML = total(J);
  }
  // 연도 상자: 마우스를 올리면(PC) 또는 손으로 누르면(폰) 그 해 버전별 숫자가 아래에 떠요
  function yShow(b, show) {
    var card = b.closest(".cc-card");
    [].forEach.call(card.querySelectorAll(".cc-yr button"), function (x) { x.setAttribute("aria-pressed", String(show && x === b)); });
    [].forEach.call(card.querySelectorAll(".cc-yd"), function (x) { x.hidden = !show || x.dataset.y !== b.dataset.y; });
  }
  box.addEventListener("pointerover", function (e) { var b = e.target.closest(".cc-yr button"); if (b && e.pointerType === "mouse") yShow(b, true); });
  box.addEventListener("pointerout", function (e) { var r = e.target.closest(".cc-yr"); if (r && e.pointerType === "mouse" && !r.contains(e.relatedTarget)) { var b = r.querySelector("button"); if (b) yShow(b, false); } });
  box.addEventListener("click", function (e) {
    var b = e.target.closest(".cc-yr button"); if (!b) return;
    yShow(b, b.getAttribute("aria-pressed") !== "true" || e.pointerType === "mouse");
  });
  function total(j) {
    if (!j || !j.albums) return '<p class="lv-empty' + (J === null ? " sk" : "") + '">' + (J === null ? "불러오는 중..." : "기록을 불러오지 못했어요.") + "</p>";
    var L = j.last, groups = {};
    Object.keys(j.albums).forEach(function (n) { (groups[base(n)] = groups[base(n)] || []).push(n); });
    var html = "";
    Object.keys(groups).forEach(function (g) {
      var al = (typeof ALBUMS !== "undefined" ? ALBUMS : []).filter(function (a) { return a.title === g; })[0] || {};
      var vs = groups[g].sort(function (a, b) { return j.albums[b].total - j.albums[a].total; });
      var sum = vs.reduce(function (s, n) { return s + j.albums[n].total; }, 0), wk = 0;
      vs.forEach(function (n) { var r = (j.weeks[L] || []).filter(function (x) { return x[0] === n; })[0]; if (r) wk += r[2]; });
      var bar = vs.map(function (n, i) { return '<i style="flex:' + j.albums[n].total + ";background:" + COL[i % 4] + '"></i>'; }).join("");
      var leg = vs.map(function (n, i) { var t = j.albums[n].total; return '<li><i style="background:' + COL[i % 4] + '"></i><span>' + ver(n) + "</span><b>" + f(t) + "</b><em>" + (t / sum * 100 < 1 ? "1% 미만" : Math.round(t / sum * 100) + "%") + "</em></li>"; }).join("");
      var yrs = {}; vs.forEach(function (n) { var y = j.albums[n].years || {}; Object.keys(y).forEach(function (k) { yrs[k] = (yrs[k] || 0) + y[k]; }); });
      html += '<div class="cc-card"><div class="cc-l"><div class="cc-hd">' + (al.image ? '<img src="' + al.image + '" alt="">' : "") + "<div><h3>" + g + "</h3><p>" + (al.type || "앨범") + (al.date ? " · " + al.date : "") + "</p></div></div>" +
        '<div class="cc-big"><span>누적 판매량</span><b>' + f(sum) + "<i>장</i></b>" + (wk ? '<em>이번 주 +' + f(wk) + "장</em>" : "") + "</div></div>" +
        '<div class="cc-r"><div class="cc-bar">' + bar + '</div><ul class="cc-leg">' + leg + "</ul>" +
        '<div class="cc-yr' + (Object.keys(yrs).length > 4 ? " y5" : "") + '">' + Object.keys(yrs).sort().map(function (y) { return '<button type="button" data-y="' + y + '"><i>' + y + "년</i>" + f(yrs[y]) + "</button>"; }).join("") + "</div>" +
        Object.keys(yrs).sort().map(function (y) { return '<div class="cc-yd" data-y="' + y + '" hidden>' + vs.map(function (n) { var v = (j.albums[n].years || {})[y]; return v ? "<span>" + ver(n) + " <b>" + f(v) + "</b></span>" : ""; }).join("") + "</div>"; }).join("") + "</div></div>";
    });
    var ws = 0; Object.keys(j.weeks).forEach(function (k) { j.weeks[k].forEach(function (x) { ws += x[2]; }); });   // 주간 차트(100위)에 나온 숫자 단순 합
    html += '<p class="cc-ft"><i class="cc-i">i</i><span>써클차트가 주는 연도별 누적을 더한 값이에요. 주간 차트 단순 합은 <b>' + f(ws) + "장</b>이에요.</span></p>" +
      '<p class="cc-ft cc-ft2">써클차트 기준 · ' + wkName(L) + " (" + wkDate(L) + ") · 출하량(−반품량) · 매주 목요일 발표</p>";
    return html;
  }
  document.head.insertAdjacentHTML("beforeend", "<style>" +
    "#stCircle{max-width:560px;--cc:var(--accent)}#stCircle i{font-style:normal}" +
    "#stCircle .cc-card{padding:18px;border-radius:20px;background:rgba(var(--fg-rgb,255,255,255),.05);border:1px solid rgba(var(--fg-rgb,255,255,255),.08);margin:4px 0 14px}" +
    "#stCircle .cc-hd{display:flex;align-items:center;gap:14px}#stCircle .cc-hd img{width:60px;height:60px;border-radius:10px;object-fit:cover;box-shadow:0 6px 18px rgba(0,0,0,.25)}#stCircle .cc-hd h3{margin:0;font-size:var(--fs-card, 14.5px);letter-spacing:-.3px}#stCircle .cc-hd p{margin:3px 0 0;font-size:var(--fs-sub,12px);color:var(--muted)}" +
    "#stCircle .cc-big{margin:18px 0 14px}#stCircle .cc-big span{display:block;font-size:12px;color:var(--muted)}#stCircle .cc-big b{display:block;font-size:26px;font-weight:800;letter-spacing:-.6px;line-height:1.15;font-variant-numeric:tabular-nums}#stCircle .cc-big b i{font-size:13px;font-weight:600;margin-left:3px;letter-spacing:0}" +
    "#stCircle .cc-big em{display:inline-block;margin-top:6px;padding:3px 9px;border-radius:99px;font-style:normal;font-size:12px;font-weight:700;color:var(--cc);background:color-mix(in srgb,var(--cc) 15%,transparent)}" +
    "#stCircle .cc-bar{display:flex;gap:2px;height:10px;border-radius:99px;overflow:hidden}#stCircle .cc-bar i{min-width:3px}" +
    "#stCircle .cc-leg{list-style:none;margin:12px 0 0;padding:0}#stCircle .cc-leg li{display:flex;align-items:center;gap:8px;padding:5px 0;font-size:13.5px}#stCircle .cc-leg li>i{width:8px;height:8px;border-radius:50%}#stCircle .cc-leg span{min-width:44px;color:var(--muted)}#stCircle .cc-leg b{margin-left:auto;font-variant-numeric:tabular-nums}#stCircle .cc-leg em{width:52px;text-align:right;font-style:normal;font-size:12px;color:var(--muted)}" +
    "#stCircle .cc-yr button[aria-pressed=true]{border-color:rgba(var(--fg-rgb,255,255,255),.35)}#stCircle .cc-yd{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:8px;padding:10px 12px;border-radius:12px;background:rgba(var(--fg-rgb,255,255,255),.04);font-size:12.5px;color:var(--muted)}#stCircle .cc-yd[hidden]{display:none}#stCircle .cc-yd b{color:var(--text,inherit);font-variant-numeric:tabular-nums}" +
    "#stCircle .cc-yr{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:6px;margin-top:14px;padding-top:14px;border-top:1px solid rgba(var(--fg-rgb,255,255,255),.08)}#stCircle .cc-yr button{font:inherit;color:inherit;border:1px solid transparent;cursor:pointer;padding:8px 6px;border-radius:12px;background:rgba(var(--fg-rgb,255,255,255),.05);font-size:13px;font-weight:700;text-align:center;font-variant-numeric:tabular-nums}#stCircle .cc-yr i{display:block;font-size:11px;font-weight:500;color:var(--muted);margin-bottom:1px}" +
    "@media(max-width:480px){#stCircle .cc-yr.y5{grid-template-columns:repeat(3,1fr)}}" +   // 연도가 5칸부터는 폰에서 3칸씩
        "@media(min-width:860px){#stCircle{max-width:none}#stCircle .cc-card{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:36px;align-items:center;padding:24px 28px}#stCircle .cc-card .cc-big{margin-bottom:0}#stCircle .cc-big b{font-size:30px}}" +
    "#stCircle .cc-ft{word-break:keep-all}#stCircle .cc-ft2{display:block!important;margin-top:4px!important;padding-left:20px}" +
    "#stCircle .cc-ft{display:flex;gap:6px;align-items:flex-start}#stCircle .cc-i{flex:none;display:inline-grid;place-items:center;width:14px;height:14px;margin-top:2px;border:1px solid currentColor;border-radius:50%;font-size:9.5px;font-weight:700;font-style:normal;line-height:1}#stCircle .cc-ft b{font-weight:700;color:var(--text,inherit)}" +
    "#stCircle .cc-ft{margin:2px 2px 0;font-size:11.5px;line-height:1.6;color:var(--muted)}" +
    "</style>");
  fetch("data/circle.json?t=" + Math.floor(Date.now() / 36e5)).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { J = j || false; render(); }).catch(function () { J = false; render(); });
  render();
})();
