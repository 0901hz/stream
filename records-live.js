(function () {
  var box = document.getElementById("recLive");
  if (!box) return;
  window.stDates = window.stDates || {};
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function done() { if (window.stRender) window.stRender(); }

  var css = [
    ".lv-row[data-id]{cursor:pointer}",
    ".dt-tabs{display:flex;gap:5px;margin:4px 0 2px;flex-wrap:wrap}",
    ".dt-lb{display: flex;align-items: center;gap: 5px;margin: 14px 0 4px;font-size: var(--fs-2, 12px);color: var(--L-fg-8a8a92, #8a8a92)}.dt-lb2{margin-top: 18px}",
    ".dt-lb i{display: inline-grid;place-items: center;width: 15px;height: 15px;font-size: var(--fs-1, 11px);font-style: normal;border: 1px solid var(--L-bd-6a6a72, #6a6a72);border-radius: 50%}",
    ".dt-tabs button{padding: 4px 11px;border-radius: 999px;border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.18 * var(--wk, 1)));background: transparent;color: var(--L-fg-cfd3dd, #cfd3dd);font: inherit;font-size: var(--fs-2, 12px);font-weight: 700;cursor: pointer}",
    ".dt-tabs button.on{background: var(--L-bg-6fb1ff, #6fb1ff);border-color: var(--L-bd-6fb1ff, #6fb1ff);color: var(--L-fg-0b0b0d, #0b0b0d)}",
    "@media(max-width:600px){.dt-tabs{flex-wrap:nowrap;gap:4px}.dt-tabs button{flex:1 1 auto;padding:4px 0;font-size:var(--fs-2, 12px);white-space:nowrap}}",
    ".dt-pane[hidden]{display:none}",
    ".lv-row[data-id]:hover,.lv-row[data-id]:focus-visible{border-color: var(--L-bd-6f9be8, #6f9be8);outline: none}",
    ".dt-ov{position: fixed;inset: 0;z-index: 999;background: rgba(var(--bg-rgb, 0, 0, 0), .7);display: flex;align-items: center;justify-content: center;padding: 16px}",
    ".dt-box{position: relative;width: 100%;max-width: 600px;max-height: 90vh;overflow: auto;background: var(--L-bg-141416, #141416);color: var(--L-fg-e8ecf5, #e8ecf5);border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.14 * var(--wk, 1)));border-radius: 16px;padding: 22px 20px}",
    ".dt-hero{display:flex;gap:14px;align-items:center;margin:0 28px 16px 0}.dt-hero img{width:76px;height:76px;flex:none;border-radius:8px;object-fit:cover}",
    ".dt-k{margin: 0 0 3px;font-size: var(--fs-1, 11px);font-weight: 800;letter-spacing: .08em;color: var(--L-fg-6fb1ff, #6fb1ff)}.dt-hero h3{margin: 0 0 3px;font-size: var(--fs-6, 18px);line-height: 1.25}.dt-a{margin: 0;font-size: var(--fs-3, 13px);color: var(--L-fg-b8b8c0, #b8b8c0)}.dt-f{margin: 3px 0 0;font-size: var(--fs-2, 12px);color: var(--L-fg-7a7a82, #7a7a82)}",
    ".dt-stats{display: flex;gap: 6px;margin: 0 0 18px}.dt-st{flex: 1;min-width: 0;padding: 7px 10px 6px;background: var(--L-bg-1c1c20, #1c1c20);border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.07 * var(--wk, 1)));border-radius: 10px}",
    ".dt-st small{display: block;font-size: var(--fs-1, 11px);color: var(--L-fg-8a8a92, #8a8a92)}.dt-st b{display: inline-block;margin-top: 1px;font-size: var(--fs-5, 16px);font-weight: 800;line-height: 1.2;color: var(--L-fg-f2f2f5, #f2f2f5);white-space: nowrap}.dt-st b i{font-style: normal;font-size: var(--fs-2, 12px);font-weight: 600;margin-left: 1px;color: var(--L-fg-9a9aa2, #9a9aa2)}",
    ".dt-st.main b{color: var(--L-fg-6fb1ff, #6fb1ff)}.dt-st em{display: inline-block;font-style: normal;font-size: var(--fs-1, 11px);margin-left: 4px;vertical-align: 2px}.dt-st em .lv-chg{margin: 0;font-size: var(--fs-1, 11px)}",
    ".dt-ordrow{display: flex;justify-content: flex-end;align-items: center;gap: 10px;margin: -30px 0 8px}.dt-ordrow small{font-size: var(--fs-2, 12px);color: var(--L-fg-7a7a82, #7a7a82)}.dt-ord{padding: 3px 10px;font: inherit;font-size: var(--fs-2, 12px);color: var(--L-fg-a8a8b0, #a8a8b0);background: none;border: 1px solid var(--L-bd-3a3a42, #3a3a42);border-radius: 99px;cursor: pointer}.dt-ord:hover{color: var(--L-fg-ffffff, #fff);border-color: var(--L-bd-5a5a62, #5a5a62)}",
    "@media (max-width:600px){.dt-ordrow{display:none}}",
    ".dt-tb tr.dt-old{display:none}.dt-scroll.show-old .dt-tb tr.dt-old{display:table-row}",
    ".hg-pill.old{display: none}.hg-pills.show-old .hg-pill.old{display: inline-block}.hg-more{flex: none;padding: 6px 11px;font: inherit;font-size: var(--fs-2, 12px);font-weight: 600;color: var(--L-fg-a8a8b0, #a8a8b0);background: none;border: 1px dashed rgba(var(--fg-rgb, 255, 255, 255), calc(.2 * var(--wk, 1)));border-radius: 99px;cursor: pointer}",
    ".dt-dmore,.dt-more{display: block;width: 100%;margin: 8px 0 0;padding: 9px;font: inherit;font-size: var(--fs-2, 12px);font-weight: 600;color: var(--L-fg-a8a8b0, #a8a8b0);background: rgba(var(--fg-rgb, 255, 255, 255), calc(.04 * var(--wk, 1)));border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.08 * var(--wk, 1)));border-radius: 12px;cursor: pointer}.dt-more:hover{color: var(--L-fg-ffffff, #fff)}",
    ".dt-sec2.has-ord{gap: 0;min-width: 0}.dt-sec2.has-ord small{flex: 1 1 auto;min-width: 0;margin-left: 12px;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;text-align: right;font-size: var(--fs-2, 12px);font-weight: 500;color: var(--L-fg-7a7a82, #7a7a82)}.dt-sec2.has-ord .dt-ord{flex: none;margin-left: 10px}.dt-sec2.has-ord .hg-share{flex: none;margin-left: 8px}",
    "@media (max-width:600px){.dt-sec2.has-ord .dt-ord{display:none}.dt-sec2.has-ord small{margin:0 8px 0 10px;font-size:var(--fs-1, 11px)}.dt-sec2.has-ord .hg-share{margin-left:auto}}",
    ".dt-days{display: flex;flex-wrap: wrap;gap: 5px;margin: 8px 0 8px}.dt-dp{padding: 4px 11px;font: inherit;font-size: var(--fs-2, 12px);color: var(--L-fg-a8a8b0, #a8a8b0);background: none;border: 1px solid var(--L-bd-3a3a42, #3a3a42);border-radius: 99px;cursor: pointer}.dt-dp.on{color: var(--L-fg-141416, #141416);font-weight: 700;background: var(--L-bg-6fb1ff, #6fb1ff);border-color: var(--L-bd-6fb1ff, #6fb1ff)}@media (min-width:601px){.dt-days{display: none}}",
    ".dt-sec2 .hg-share{gap: 3px;padding: 3px 9px;font-size: var(--fs-2, 12px)}.dt-sec2 .hg-share svg{width: 13px;height: 13px}.dt-sec2{margin-top: 30px}.dt-sec{margin: 0 0 8px;font-size: var(--fs-4, 14px);font-weight: 800;color: var(--L-fg-e8ecf5, #e8ecf5)}",
    "@media (max-width:600px){.dt-hero img{width:64px;height:64px}.dt-hero h3{font-size:var(--fs-5, 16px)}.dt-stats{flex-wrap:wrap}.dt-st{flex:1 1 30%;padding:6px 8px}.dt-st b{font-size:var(--fs-5, 16px)}}",
    ".dt-x{position: absolute;top: 10px;right: 12px;background: none;border: 0;color: var(--L-fg-9a9aa2, #9a9aa2);font-size: var(--fs-8, 28px);line-height: 1;cursor: pointer}",
    ".dt-box h3{margin:0 32px 4px 0;font-size:var(--fs-7, 22px)}",
    ".dt-sub{margin: 0 0 16px;color: var(--L-fg-9a9aa2, #9a9aa2);font-size: var(--fs-4, 14px)}",
    ".dt-box h4{margin: 20px 0 8px;font-size: var(--fs-5, 16px);color: var(--L-fg-cfcfd4, #cfcfd4)}",
    ".dt-svg{width:100%;height:auto;display:block}",
    ".dt-box .dt-tabs{margin-bottom:10px!important}.dt-box .dt-pane .dt-sec2{margin-top:18px!important}:root[data-theme=light] .dt-svg .bxn{fill:#fff}:root[data-theme=light] .dt-svg .bxf{fill:#ececf0}:root[data-theme=light] .dt-svg .txn{fill:#1a1a1e}:root[data-theme=light] .dt-svg .txf{fill:#7a7a82}.dt-st{white-space:nowrap}.dt-st em{white-space:nowrap}",
    ".dt-wrap{position:relative}.dt-hit{cursor:pointer}.dt-scrub{touch-action:pan-y;cursor:crosshair}.dt-tip.dt-tip2{transform:translate(-50%,0);padding:6px 10px;border-radius:10px;font-weight:600;color:var(--L-fg-e8e8ee,#e8e8ee);background:var(--L-bg-26262c,#26262c);border:1px solid rgba(var(--fg-rgb,255,255,255),.14);box-shadow:0 6px 16px rgba(0,0,0,.35);line-height:1.55}.dt-tip2 b{display:block;font-size:var(--fs-1, 11px);font-weight:700;color:var(--L-fg-9a9aa2,#9a9aa2)}.dt-tip2 span{display:flex;align-items:center;gap:6px;font-size:var(--fs-2, 12px)}.dt-tip2 i{width:10px;height:3px;border-radius:2px;background:#6fb1ff}.dt-tip2 i.y{background:#8f8f98}.dt-tip2 em{font-style:normal;font-weight:800;margin-left:auto;padding-left:8px}:root[data-theme=light] .dt-tip.dt-tip2{color:#1a1a1e;background:#fff;border-color:rgba(0,0,0,.12);box-shadow:0 6px 16px rgba(0,0,0,.14)}:root[data-theme=light] .dt-tip2 b{color:#6a6a72}",
    ".dt-tb.dt-day{min-width:0;width:auto;table-layout:auto}.dt-tb.dt-day th,.dt-tb.dt-day td{min-width:44px}",
    ".dt-tip{position: absolute;margin: 0;padding: 4px 10px;font-size: var(--fs-2, 12px);font-weight: 700;color: var(--L-fg-0b0b0d, #0b0b0d);background: var(--L-bg-6fb1ff, #6fb1ff);border-radius: 99px;white-space: nowrap;pointer-events: none;transform: translate(-50%,-130%)}",
    ".dt-lg{display: flex;gap: 14px;margin: 0 0 6px;font-size: var(--fs-2, 12px);color: var(--L-fg-9a9aa2, #9a9aa2)}.dt-lg span{display: flex;align-items: center;gap: 5px}.dt-lg i{display: block;width: 14px;height: 3px;border-radius: 2px;background: var(--L-bg-6fb1ff, #6fb1ff)}.dt-lg i.y{height: 2px;background: rgba(var(--fg-rgb, 255, 255, 255), calc(.4 * var(--wk, 1)))}",
    ".dt-empty,.dt-note{color: var(--L-fg-9a9aa2, #9a9aa2);font-size: var(--fs-3, 13px);margin: 8px 0}",
    ".dt-scroll{overflow-x:auto}",
    ".dt-tb{border-collapse:collapse;font-size:var(--fs-2, 12px);min-width:920px;width:100%;table-layout:fixed}.dt-tb tr>:first-child{width:52px}",
    ".dt-tb th,.dt-tb td{border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.1 * var(--wk, 1)));padding: 5px 4px;text-align: center;white-space: nowrap}",
    ".dt-tb th{background: rgba(var(--fg-rgb, 255, 255, 255), calc(.06 * var(--wk, 1)));color: var(--L-fg-9a9aa2, #9a9aa2);font-weight: 600}",
    ".dt-tb td.r1{background: var(--L-bg-f5e84a, #f5e84a);color: var(--L-fg-222222, #222);font-weight: 700}",
    ".dt-tb td.r2{background: var(--L-bg-f2b840, #f2b840);color: var(--L-fg-222222, #222);font-weight: 700}",
    ".dt-tb td.r3{background: var(--L-bg-e9cfa0, #e9cfa0);color: var(--L-fg-222222, #222)}",
    ".dt-tb td.r4{background: var(--L-bg-4a4a52, #4a4a52);color: var(--L-fg-ffffff, #fff)}",
    ".dt-tb td.r5{background: var(--L-bg-26262a, #26262a);color: var(--L-fg-d0d0d6, #d0d0d6)}",
    ".dt-tb td.out{color: var(--L-fg-5c5c63, #5c5c63)}",

    ".lv-chg{display:block;margin-top:2px;font-size:var(--fs-1, 11px);font-weight:800;letter-spacing:0}",
    ".lv-chg.up{color: var(--L-fg-ff6b6b, #ff6b6b)}.lv-chg.down{color: var(--L-fg-6fb1ff, #6fb1ff)}.lv-chg.same{color: var(--L-fg-808088, #808088)}.lv-chg.new{color: var(--L-fg-f2b840, #f2b840)}",
    ".dt-pane{position:relative}.dt-peak{position:absolute;right:0;top:0;z-index:1;margin:0;font-size:var(--fs-2, 12px);line-height:20px;color:var(--muted)}.dt-peak b{font-weight:700;color:var(--text)}[data-p=day] .dt-sec2 .hg-share{margin-left:auto!important}@media (min-width:601px){.hg.dt-dg{grid-template-columns:repeat(14,minmax(0,1fr))}}.hc.dold{display:none}.dt-dg.all .hc.dold{display:block}.dt-sec2.has-ord{display:flex;align-items:center}",
    "@media (max-width:600px){.dt-stats{flex-wrap:nowrap;gap:5px}.dt-st{flex:1 1 0;padding:6px 7px 5px}.dt-st small{font-size:var(--fs-1, 11px)}.dt-st b{font-size:var(--fs-5, 16px)}.dt-st b i{font-size:var(--fs-1, 11px)}.dt-st em{display:block;margin:1px 0 0;font-size:var(--fs-1, 11px);vertical-align:0}.dt-st em .lv-chg{font-size:var(--fs-1, 11px)}}",   // 폰: 카드 4개를 한 줄로
    ".dt-ov.m100 .dt-box>.dt-sec,.dt-ov.m100 .dt-tabs,.dt-ov.m100 .dt-pane{display:none!important}.dt-ov.m100 .lg-box{margin-bottom:4px}",
    ".dt-pane.tbl-off .dt-sec2~*{display:none!important}.dt-pane.tbl-off .hg-share{display:none}.dt-tgl{margin-left:auto;padding:4px 11px;font:inherit;font-size:var(--fs-2, 12px);font-weight:700;color:var(--text);background:none;border:1px solid var(--line);border-radius:99px;cursor:pointer}.dt-sec2{display:flex;align-items:center;gap:6px}",
    ".lg-ft{display:flex;align-items:center;gap:8px}.lg-lg{display:flex;gap:8px;margin-left:auto;font-size:var(--fs-1, 11px);color:var(--muted);white-space:nowrap}.lg-lg span{display:inline-flex;align-items:center;gap:4px}.lg-lg i{width:9px;height:9px;border-radius:2px}.lg-sel{margin-left:auto;height:26px;padding:0 22px 0 9px;font:inherit;font-size:var(--fs-2, 12px);font-weight:700;color:var(--text);background:rgba(var(--fg-rgb, 255, 255, 255),.07) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='5'%3E%3Cpath d='M1 1l3.5 3 3.5-3' fill='none' stroke='%238a8a92' stroke-width='1.5'/%3E%3C/svg%3E\") no-repeat right 8px center;border:0;border-radius:99px;-webkit-appearance:none;appearance:none;cursor:pointer}.lg-tg button{white-space:nowrap}.lg-hd .lg-w button[aria-pressed=true]{color:var(--text);background:rgba(var(--fg-rgb, 255, 255, 255),.14)}.lg-tg{display:inline-flex;padding:2px;border-radius:99px;background:rgba(var(--fg-rgb, 255, 255, 255),.07)}.lg-tg button{padding:3px 10px;font:inherit;font-size:var(--fs-2, 12px);font-weight:700;color:var(--muted);background:none;border:0;border-radius:99px;cursor:pointer}.lg-tg button[aria-pressed=true]{color:var(--bg);background:var(--text)}",
    ".lg-box{margin:-8px 0 18px;padding:10px 12px 8px;background: var(--L-bg-1c1c20, #1c1c20);border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.07 * var(--wk, 1)));border-radius:12px}.lg-hd{display:flex;flex-wrap:wrap;gap:6px 0;align-items:center;margin:0 0 4px;font-size:var(--fs-2, 12px);font-weight:700}.lg-hd em{margin-left:auto;display:flex;align-items:center;gap:5px;font-style:normal;font-size:var(--fs-1, 11px);font-weight:500;color:var(--muted)}.lg-hd i{display:inline-block;width:12px;height:2.5px;border-radius:2px}.lg-hd i.d{margin-left:6px;background:repeating-linear-gradient(90deg,#8a8a92 0 4px,transparent 4px 7px)}.lg-svg{display:block;width:100%;max-width:520px;height:auto;margin:0 auto}.lg-ft{margin:2px 0 0;font-size:var(--fs-2, 12px);color:var(--muted)}.lg-ft b{color:var(--text)}.lg-ft b.up{color:#ff375f}.lg-ft b.dn{color:#4a9eff}",
    ".dt-yd{font-size:var(--fs-1, 11px);font-weight:500;color:var(--muted);white-space:nowrap}.dt-live .dt-yd b{margin-left:2px;font-size:var(--fs-2, 12px);font-weight:800;color:var(--muted)}.dt-live .dt-yd.up b{color:#ff375f}.dt-live .dt-yd.down b{color:#4a9eff}",
    ".dt-live{display:flex;align-items:baseline;gap:8px;margin:-12px 0 18px;padding:7px 10px;font-size:var(--fs-1, 11px);color:var(--muted);background: var(--L-bg-1c1c20, #1c1c20);border: 1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.07 * var(--wk, 1)));border-radius: 10px}.dt-live b{font-size:var(--fs-5, 16px);font-weight:800;line-height:1.2;color:var(--text)}.dt-live b i{font-style:normal;font-size:var(--fs-2, 12px);font-weight:600;margin-left:1px;color:var(--muted)}.dt-live em{margin-left:auto;font-style:normal}.dt-live+.dt-live{margin-top:-12px}.dt-rf{align-self:center;flex:none;display:grid;place-items:center;width:32px;height:32px;margin:-10px -9px -10px -9px;padding:0;border:0;background:none;color:var(--muted);cursor:pointer}.dt-rf:hover{color:var(--text)}.dt-rf.go svg{animation:dtRf .8s linear infinite}@keyframes dtRf{to{transform:rotate(360deg)}}.dt-ov.re,.dt-ov.re .dt-box{animation:none!important}.ma-c.wait{opacity:.45}",
    ".dt-pd{margin:8px 0 0;font-size:var(--fs-2, 12px);line-height:18px;color:var(--muted)}.dt-pd b{font-weight:700;color:var(--text)}",
    "[data-p=top] .hg .hc:not(.nt),[data-p=top] .dt-tb td:not(.nt){cursor:pointer}[data-p=top] .hg .hc.pk,[data-p=top] .dt-tb td.pk{box-shadow:inset 0 0 0 2.5px #2f86f0!important}[data-p=top] .hg .hc:not(.nt):active{transform:scale(.95)}@media (hover:hover){[data-p=top] .hg .hc:not(.nt):not(.pk):hover{box-shadow:inset 0 0 0 1px rgba(var(--fg-rgb, 255, 255, 255),.45)}}",
    ".dt-du{margin-top:26px}.dt-du .dt-sec{display:flex;align-items:baseline;justify-content:space-between}.dt-du .dt-sec small{font-size:var(--fs-2, 12px);font-weight:500;color:var(--muted)}.du-t{display:flex;align-items:flex-end;justify-content:space-between;gap:10px}.du-n{margin:0 0 2px;font-size:var(--fs-2, 12px);line-height:1.5;color:var(--muted)}.du-n b{display:block;white-space:nowrap}.du-n b{font-size:var(--fs-6, 18px);font-weight:800;letter-spacing:-.02em;color:var(--text)}",
    ".du-b{display:grid;grid-auto-flow:column;grid-auto-columns:27px;gap:3px;height:70px;flex:none}.du-b button{padding:0;border:0;background:none;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;font-size:var(--fs-1, 11px);white-space:nowrap;color:var(--muted)}.du-b i{width:100%;max-width:14px;margin:3px 0 4px;border-radius:4px 4px 2px 2px;background:rgba(var(--fg-rgb, 255, 255, 255),.18)}.du-b .l{font-weight:700;color:var(--text)}.du-b .l i{background: var(--L-bg-6fb1ff, #6fb1ff)}",
    ".du-k{margin:14px 0 0;border-top:1px solid rgba(var(--fg-rgb, 255, 255, 255),.1)}.du-k p{display:flex;justify-content:space-between;margin:0;padding:9px 0;font-size:var(--fs-3, 13px);color:var(--muted)}.du-k p+p{border-top:1px solid rgba(var(--fg-rgb, 255, 255, 255),.07)}.du-k b{font-weight:700;color:var(--text)}",
    ".dt-sub .lv-chg{display:inline;margin:0 0 0 6px;font-size:var(--fs-3, 13px)}",
    ".lv-row{grid-template-columns: 48px 52px minmax(0,1fr) auto}.lv-th{width: 48px;height: 48px;border-radius: 4px;object-fit: cover;background: var(--L-bg-2a2a2f, #2a2a2f);display: block}.lv-no{text-align: center;line-height: 1.1}.lv-no small{display: none}",
  ].join("\n");
  var stEl = document.createElement("style"); stEl.textContent = css; document.head.appendChild(stEl);

  function lateSong(t) {
    var b = function (x) { return String(x || "").toLowerCase().replace(/\s*[\(\[].*$/, "").replace(/\s+/g, " ").trim(); }, k = b(t), FROM = "2026.11.25";
    return ((window.RECORDS || {}).charted || []).some(function (r) { return b(r.title) === k && r.date < FROM; }) ||
      (typeof ALBUMS !== "undefined" ? ALBUMS : []).some(function (al) { return al.date < FROM && (b(al.title) === k || (al.tracks || []).some(function (x) { return b(x) === k; })); });
  }
  window.mxLate = lateSong;
  function peakLine(s, h, saved) {
    if (lateSong(s.title)) return "";
    var r = null;
    Object.keys(h || {}).forEach(function (k) { if (typeof h[k] === "number" && (r == null || h[k] < r)) r = h[k]; });
    if (saved && saved.rank && (r == null || saved.rank < r)) r = saved.rank;
    return r == null ? "" : '<p class="dt-peak">피크 순위 <b>' + r + "위</b></p>";
  }
  var REP = {}, REPC = "", REPP = null, REPT = 0;
  function getJ(n) { return fetch("data/" + n + ".json?t=" + Date.now()).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  function setRep(d) { REP = d.songs || {}; REPC = d.checked || ""; if (LJ) liveRep(LJ); }
  // 실시간 서버: 순위·듣는 사람·예측을 바로 받아요. 안 되면 봇이 저장한 기록만 보여요
  var LIVE = "https://live.0901hz.workers.dev", LJ = null, LT = 0;
  function getLive() {
    LT = Date.now();
    var c = window.AbortController ? new AbortController() : null, t = setTimeout(function () { if (c) c.abort(); }, 8000);
    return fetch(LIVE, c ? { signal: c.signal } : {}).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { clearTimeout(t); if (!j || !j.songs || !j.live) throw 0; return j; });
  }
  function liveRep(j) {
    Object.keys(j.live).forEach(function (id) {
      var v = j.live[id], o = REP[id] = REP[id] || {}, lv = o.live = o.live || {}, w = lv[v.at] || {};
      lv[v.at] = { n: v.n, r: v.r, p: v.p || w.p };
    });
  }
  function liveDb(db, j) {
    if (!j.hour || j.count !== 100 || j.hour <= String(db.checked).slice(0, 13)) return;
    if (!db.base) db.base = db.checked;
    db.checked = j.hour + ":00";
    Object.keys(db.songs).forEach(function (id) {
      var s = db.songs[id]; if (s.rank == null || j.songs[id]) return;
      (s.history = s.history || {})[j.hour] = null; s.rank = null;
    });
    Object.keys(j.songs).forEach(function (id) {
      var v = j.songs[id], s = db.songs[id] = db.songs[id] || { title: v.title, artist: v.artist, img: v.img, history: {}, daily: {} };
      (s.history = s.history || {})[j.hour] = v.r; s.rank = v.r;
    });
  }
  // 나머지 차트(HOT100·지니·벅스·플로)도 정각 직후엔 실시간 서버에서. 멜론 순위가 새 시간으로 바뀐 뒤에만 합쳐요
  var LM = {}, MT = 0;
  function hr13(s) { return String(s || "").slice(0, 13); }
  function liveExt(e, m, max) {
    if (!e || !m || !m.hour || m.count < 50 || m.hour > max || m.hour <= hr13(e.checked)) return;
    var ph = new Date(Date.parse(m.hour.replace(" ", "T") + ":00Z") - 36e5).toISOString().slice(0, 13).replace("T", " "), hs = e.hours = e.hours || [], old = e.songs || [];
    e.history = e.history || {};
    e.songs = m.songs.map(function (r) {
      var h = e.history[r.title] = e.history[r.title] || {}, o = old.filter(function (x) { return x.title === r.title; })[0] || {}, n = { id: r.id, rank: r.rank, title: r.title, artist: r.artist, album: o.album || "", img: o.img || "" };
      if (hs.indexOf(ph) >= 0) n.prev = h[ph] == null ? null : h[ph];
      h[m.hour] = r.rank;
      return n;
    });
    if (hs.indexOf(m.hour) < 0) hs.push(m.hour);
    e.checked = m.hour + ":00";
  }
  function hotH13(db) {
    var c = db.charts && db.charts.hot100, b = "";
    Object.keys((c && c.history) || {}).forEach(function (id) { Object.keys(c.history[id]).forEach(function (k) { if (k.length === 13 && k > b) b = k; }); });
    return b;
  }
  function liveHot(db, m, max) {
    var c = db.charts && db.charts.hot100;
    if (!c || !c.periods || !m || !m.hour || m.count < 50 || m.hour > max || m.hour <= hotH13(db)) return;
    var k = Object.keys(c.periods).sort().pop(), old = c.periods[k] || {}, it = {}, h = c.history = c.history || {};
    m.songs.forEach(function (r) { var o = old[r.id] || db.songs[r.id] || {}; it[r.id] = { rank: r.rank, title: o.title || r.title, artist: o.artist || r.artist, img: o.img || "" }; h[r.id] = h[r.id] || {}; });
    Object.keys(h).forEach(function (id) { h[id][m.hour] = it[id] ? it[id].rank : null; });
    c.periods[k || "latest"] = it; c.at = m.hour + ":00";
  }
  function lagging(db, ext) {   // 이번 시간 순위가 아직 안 온 차트
    var now = new Date(Date.now() + 324e5).toISOString().slice(0, 13).replace("T", " "), h = +now.slice(11);
    if (!db || hr13(db.checked) !== now) return [];
    return ["hot", "genie", "bugs", "flo"].filter(function (k) { return k === "hot" ? hotH13(db) < now : !(k === "bugs" && h >= 2 && h <= 6) && ext[k] && hr13(ext[k].checked) < now; });
  }
  function getMore(ks) {
    MT = Date.now();
    return Promise.all(ks.map(function (k) { return fetch(LIVE + "/more?c=" + k).then(function (r) { return r.json(); }).then(function (j) { if (j[k] && j[k].hour && !(LM[k] && LM[k].hour > j[k].hour)) LM[k] = j[k]; }).catch(function () {}); }));
  }
  function mergeMore() {
    var max = hr13(DB.checked);
    EXK.forEach(function (k) { liveExt(EXT[k], LM[k], max); });
    liveHot(DB, LM.hot, max);
  }
  function liveAt() { return LJ ? Object.keys(LJ.live).map(function (k) { return LJ.live[k].at; }).sort().pop() || "" : ""; }
  function loadRep() {
    if (!REPP || Date.now() - REPT > 3e5) {
      REPT = Date.now();
      REPP = getJ("report").then(setRep).catch(function () {});
    }
    return REPP;
  }
  loadRep();
  function kstNow() { return new Date(Date.now() + 324e5).toISOString().replace("T", " ").slice(0, 16); }
  function addH(k, n) { return keyOf(new Date(dateOf(k).getTime() + n * 36e5)).slice(0, 13); }
  function preds(id, k) {   // k = "2026-12-17 15" 시의 순위를 앞 시각 30·40·50분에 예측한 값
    var lv = (REP[id] || {}).live || {}, pv = addH(k, -1), o = ["30", "40", "50"].map(function (m) { return (lv[pv + ":" + m] || {}).p; });
    return o.some(Boolean) ? o : null;
  }
  function nextPred(id) {   // 아직 안 온 다음 정각의 예측
    var k = addH(kstNow().slice(0, 13), 1), o = preds(id, k);
    return o && { k: k, o: o, r: o.filter(Boolean).pop() };
  }
  function predLine(k, o, real) {
    var d = k.slice(0, 10) === NV.slice(0, 10) || real === undefined ? "" : +k.slice(5, 7) + "/" + +k.slice(8, 10) + " ", t = d + +k.slice(11, 13) + "시 예측";
    if (!o) return t + " 기록 없음";
    return t + " &nbsp;" + o.map(function (p, i) { return (i + 3) + "0분 <b>" + (p || "–") + "</b>"; }).join(" · ") + (real === undefined ? "" : " → 실제 <b>" + (real === null ? "차트 밖" : real + "위") + "</b>");
  }
  function yday(lv, k) {   // 어제 같은 시각 기록이 있을 때만
    var y = new Date(Date.parse(k.replace(" ", "T") + ":00Z") - 864e5).toISOString().slice(0, 16).replace("T", " ");
    return lv[y] ? { n: lv[y].n, t: k.slice(11) } : null;
  }
  function liveRow(id) {
    var lv = (REP[id] || {}).live || {}, k = Object.keys(lv).sort().pop();
    if (!k || Date.parse(kstNow().replace(" ", "T")) - Date.parse(k.replace(" ", "T")) > 54e5) return "";
    var y = yday(lv, k), dv = y ? lv[k].n - y.n : null;   // 어제 같은 시각과 비교
    return '<div class="dt-live"><span>지금 듣는 사람</span><b>' + lv[k].n.toLocaleString() + "<i>명</i></b>" + (y ? '<span class="dt-yd ' + (dv > 0 ? "up" : dv < 0 ? "down" : "") + '" title="어제 이 시간 ' + y.n.toLocaleString() + '명">어제보다 <b>' + (dv > 0 ? "▲" + dv.toLocaleString() : dv < 0 ? "▼" + (-dv).toLocaleString() : "같음") + "</b></span>" : "") + "<em>" + k.slice(11) + "</em>" +
      '<button type="button" class="dt-rf" aria-label="새로고침"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5A8 8 0 1 0 18 17.3"/><path d="M20.5 5.5v6h-6"/></svg></button></div>';
  }
  // 듣는 사람: 오늘 vs 어제 (시간마다 평균)
  var LGW = 1;   // 비교: 1 = 어제, 7 = 지난주
  var LGR = "d";   // 시간 평균만 써요 (최근 3시간 보기는 뺐어요)   // d = 하루(시간 평균), r = 최근 3시간(10분 단위)
  function liveGraph(id, mode) {
    mode = mode || "n";
    var lv = (REP[id] || {}).live || {}, lk = ((((DB || {}).songs || {})[id]) || {}).likes || {}, td = kstNow().slice(0, 10), yw = LGW === 7 ? "지난주" : "어제";
    function sh(key, ms) { return new Date(Date.parse(key.replace(" ", "T") + ":00Z") + ms).toISOString().slice(0, 16).replace("T", " "); }
    var ten = mode === "n" && LGR === "r", T = [], Y = [], L = [];
    if (ten) {   // 최근 3시간: 마지막 기록부터 10분씩 18칸
      var last = Object.keys(lv).sort().pop();
      for (var i = 17; i >= 0; i--) { var k = sh(last, -i * 6e5), yk = sh(k, -LGW * 864e5); T.push(lv[k] ? lv[k].n : null); Y.push(lv[yk] ? lv[yk].n : null); L.push(k.slice(11)); }
    } else {
      var yd = new Date(Date.parse(td + "T00:00:00Z") - LGW * 864e5).toISOString().slice(0, 10);
      var hrs = function (d) {
        var o = [];
        for (var h = 0; h < 24; h++) {
          var hh = (h < 10 ? "0" : "") + h;
          if (mode === "l") { var pk = sh(d + " " + hh + ":00", -36e5).slice(0, 13), a = lk[d + " " + hh], b = lk[pk]; o.push(a != null && b != null ? a - b : null); continue; }   // 좋아요: 한 시간 동안 늘어난 수
          var v = Object.keys(lv).filter(function (k) { return k.slice(0, 13) === d + " " + hh; }).map(function (k) { return lv[k].n; });
          o.push(v.length ? Math.round(v.reduce(function (a, b) { return a + b; }) / v.length) : null);
        }
        return o;
      };
      T = hrs(td); Y = hrs(yd); for (var h2 = 0; h2 < 24; h2++) L.push(h2 + "시");
    }
    if (T.filter(function (v) { return v != null; }).length < 2 && !ten) return mode === "l" ? "" : liveGraph(id, "l");
    var N = T.length, W = 330, H = 120, all = T.concat(Y).filter(function (v) { return v != null; });
    function X(i) { return 14 + i * (W - 28) / (N - 1); }
    var ti = -1; T.forEach(function (v, i) { if (v != null) ti = i; });
    var g = "", slot = (W - 28) / (N - 1);
    if (!ten) for (var h = 1; h <= 6; h++) g += '<rect x="' + (X(h) - slot / 2) + '" y="6" width="' + slot + '" height="' + (H - 26) + '" fill="rgba(var(--fg-rgb, 255, 255, 255),.045)"/>';
    (ten ? L.map(function (l, i) { return /:00$/.test(l) || i === N - 1 ? i : -1; }).filter(function (i) { return i >= 0; }) : [0, 6, 12, 18, 23]).forEach(function (i) { g += '<text x="' + X(i) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="10" fill="#8a8a92">' + (ten ? L[i].replace(/:00$/, "시") : L[i]) + "</text>"; });
    var mx = Math.max.apply(null, all.concat([1])), mn = Math.min.apply(null, all.concat([mx])), base = ten ? Math.max(0, mn - (mx - mn) * 0.6) : 0, bw = slot / 2.6, bars = "";   // 3시간은 차이가 보이게 바닥을 올려요
    for (var j = 0; j < N; j++) [[Y[j], "#8a8a92", -bw / 2 - 0.5], [T[j], "#1fbf5c", bw / 2 + 0.5]].forEach(function (z) {
      if (z[0] == null || z[0] < 0) { if (ten && z[1] === "#1fbf5c") bars += '<text x="' + (X(j) + z[2]) + '" y="' + (H - 28) + '" text-anchor="middle" font-size="8" fill="#8a8a92">–</text>'; return; }
      var hh = Math.max(2, (z[0] - base) / Math.max(1, mx - base) * (H - 40));
      bars += '<rect x="' + (X(j) + z[2] - bw / 2) + '" y="' + (H - 26 - hh) + '" width="' + bw + '" height="' + hh + '" rx="1.5" fill="' + z[1] + '"' + (z[1] === "#8a8a92" ? ' opacity=".6"' : "") + "/>";
    });
    var tv = ti >= 0 ? T[ti] : null, yv = ti >= 0 ? Y[ti] : null, dv = tv != null && yv != null ? tv - yv : null;
    var unit = mode === "l" ? "개" : "명", what = mode === "l" ? "좋아요" : ten ? "" : "평균", when = ti < 0 ? "" : ten ? L[ti] : ti + "시";
    var cur = mode === "l" ? "l" : LGR;
    return '<div class="lg-box" data-id="' + id + '" data-m="' + mode + '"><p class="lg-hd"><span class="lg-tg">' + [["d", "듣는 사람"], ["l", "좋아요"]].map(function (o) { return '<button type="button" data-lv="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '">' + o[1] + "</button>"; }).join("") + "</span>" +
      '<select class="lg-sel" aria-label="비교">' + [[1, "어제와"], [7, "지난주와"]].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === LGW ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></p>" +
      '<svg viewBox="0 0 ' + W + " " + H + '" class="lg-svg" role="img" aria-label="듣는 사람 비교">' + g + bars + "</svg>" +
      '<p class="lg-ft"><span>' + (tv != null ? when + " " + (what ? what + " " : "") + "<b>" + (mode === "l" ? "+" : "") + tv.toLocaleString() + unit + "</b>" : "") + (dv != null ? " · " + yw + " " + (mode === "l" ? "+" : "") + yv.toLocaleString() + unit + ' <b class="' + (dv > 0 ? "up" : dv < 0 ? "dn" : "") + '">' + (dv > 0 ? "▲" + dv.toLocaleString() : dv < 0 ? "▼" + (-dv).toLocaleString() : "같음") + "</b>" : "") + (Y.every(function (v) { return v == null; }) ? " · " + yw + " 기록 없음" : "") + '</span><span class="lg-lg"><span><i style="background:#1fbf5c"></i>오늘</span><span><i style="background:#8a8a92;opacity:.6"></i>' + yw + "</span></span></p></div>";
  }
  function nextRow(id) {
    var nx = nextPred(id);
    if (!nx) {   // 예측이 아직 없는 시간: 방금 끝난 예측과 실제 순위
      var k = NV, o = preds(id, k), hs = (SONGS[id] || {}).history || {}, a = hs[k];
      if (!o || a === undefined || addH(k, 2) <= kstNow().slice(0, 13)) return "";
      return '<div class="dt-live"><span>지난 ' + +k.slice(11, 13) + "시 예측</span><b>" + o.filter(Boolean).pop() + "<i>위</i></b><em>실제 " + (a === null ? "차트 밖" : a + "위") + "</em></div>";
    }
    return '<div class="dt-live"><span>' + +nx.k.slice(11, 13) + "시 예측</span><b>" + nx.r + "<i>위</i></b><em>" + nx.o.map(function (p, i) { return p ? (i + 3) + "0분 " + p : ""; }).filter(Boolean).join(" · ") + "</em></div>";
  }
  function dailyUsers(id) {
    var d = (REP[id] || {}).daily || {}, ks = Object.keys(d).filter(function (k) { return d[k].u; }).sort(), n = ks.length;
    if (!n) return "";
    var k = ks[n - 1], v = d[k], w = ks.slice(-7);
    var mx = Math.max.apply(null, w.map(function (x) { return d[x].u; })), a = v.age || [], ai = a.indexOf(Math.max.apply(null, a));
    function sh(u) { return u >= 1e4 ? (u / 1e4).toFixed(1) + "만" : u.toLocaleString(); }
    function df(x) {
      var y = d[addH(x + " 00", -24).slice(0, 10)], g = y && y.u ? d[x].u - y.u : null;
      return g == null ? "" : "전날보다 " + (g > 0 ? "+" : g < 0 ? "−" : "") + Math.abs(g).toLocaleString();
    }
    return '<div class="dt-du"><p class="dt-sec">데일리 감상자<small>매일 오후 3시 갱신</small></p>' +
      '<div class="du-t"><p class="du-n"><b>' + v.u.toLocaleString() + "명</b><span>" + (df(k) || "&nbsp;") + "</span></p>" +
      '<div class="du-b">' + w.map(function (x) { return '<button type="button" aria-label="' + +x.slice(5, 7) + "월 " + +x.slice(8, 10) + "일 " + d[x].u.toLocaleString() + '명" data-u="' + d[x].u.toLocaleString() + '" data-df="' + df(x) + '"' + (x === k ? ' class="l"' : "") + ">" + sh(d[x].u) + '<i style="height:' + Math.max(3, Math.round(d[x].u / mx * 38)) + 'px"></i>' + +x.slice(5, 7) + "/" + +x.slice(8, 10) + "</button>"; }).join("") + "</div></div>" +
      '<div class="du-k">' + (v.tl ? "<p>누적 감상 수<b>" + v.tl.toLocaleString() + "회</b></p>" : "") + (v.tu ? "<p>누적 감상자<b>" + v.tu.toLocaleString() + "명</b></p>" : "") +
      (a.length === 6 && v.f != null ? "<p>많이 듣는 층<b>" + (ai + 1) + "0대 · " + (v.f >= v.m ? "여성 " + v.f : "남성 " + v.m) + "%</b></p>" : "") + "</div></div>";
  }
  var SH = 0, NV = "";
  function sk(k) { return SH ? keyOf(new Date(dateOf(k).getTime() - SH * 36e5)) : k; }
  function shiftMap(h) { if (!SH) return h; var o = {}; Object.keys(h).forEach(function (k) { o[sk(k)] = h[k]; }); return o; }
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
    var dk = Object.keys(s.daily || {}).sort(), dr = dk.length ? s.daily[dk[dk.length - 1]] : null;
    function st(lb, v, sub, cl) { return '<div class="dt-st' + (cl ? " " + cl : "") + '"><small>' + lb + "</small><b>" + v + "</b>" + (sub ? "<em>" + sub + "</em>" : "") + "</div>"; }
    return '<div class="dt-hero">' + (s.img ? '<img src="' + esc(s.img) + '" alt="">' : "") +
      '<div><h3>' + esc(s.title) + '</h3><p class="dt-a">' + esc(s.artist) + "</p>" +
      "</div></div>" +
      '<div class="dt-stats">' +
        st("TOP100", s.rank ? s.rank + "<i>위</i>" : "-", change(s), "main") +
        st("HOT100", hn != null ? hn + "<i>위</i>" : "-") +
        st("일간", dr ? dr + "<i>위</i>" : "-") +
        (s.likeCnt ? st("좋아요", Number(s.likeCnt).toLocaleString(), likeToday(s)) : "") +
      "</div>";
  }
  function likeToday(s) {
    var ks = Object.keys(s.likeDay || {}).sort(); if (!ks.length) return "";
    var today = ks[ks.length - 1], prev = ks.length > 1 ? s.likeDay[ks[ks.length - 2]] : null;
    if (prev == null) { var lk = Object.keys(s.likes || {}).filter(function (k) { return k.slice(0, 10) === today; }).sort(); prev = lk.length ? s.likes[lk[0]] : null; }
    if (prev == null) return "";
    var d = (s.likeCnt || s.likeDay[today]) - prev;
    return '<span class="lk-up">오늘 ' + (d >= 0 ? "+" : "") + d.toLocaleString() + "</span>";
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
    // 1~100위 고정 대신 이 곡 순위 범위에 맞춰 눈금을 늘려요 (작은 변화도 보이게)
    var mob = window.innerWidth < 560, W = mob ? 360 : 600, H = mob ? 210 : 190, L = mob ? 34 : 40, R = 14, T = 18, B = 26, P = 12;
    function X(i) { return L + P + i / 23 * (W - L - R - P); }
    function Y(r) { return T + (r - lo) / (hi - lo) * (H - T - B); }
    function fz(i) { var x = hr(i); return opt.freeze === "hot" || opt.freeze === "bugs" ? x >= 2 && x <= 6 : opt.freeze !== false && x >= 1 && x <= 7; }
    var svg = '<svg class="dt-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="시간별 순위 추이">';
    ticks.forEach(function (r) {
      svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(r).toFixed(1) + '" y2="' + Y(r).toFixed(1) + '" style="stroke:rgba(var(--fg-rgb, 255, 255, 255),.1)"/>' +
             '<text x="0" y="' + (Y(r) + 3.5).toFixed(1) + '" text-anchor="start" font-size="' + (mob ? 9.5 : 10.5) + '" fill="#8a8a92">' + r + "위</text>";
    });
    for (var gi = 0; gi < 24; gi++) {
      if (gi % 6 === 0) svg += '<line x1="' + X(gi).toFixed(1) + '" x2="' + X(gi).toFixed(1) + '" y1="' + (T - 8) + '" y2="' + (H - B + 2) + '" style="stroke:rgba(var(--fg-rgb, 255, 255, 255),' + ".08" + ')"/>';
      if (gi % 3 === 0 || gi === 23) svg += '<text x="' + X(gi).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="' + (mob ? 9.5 : 10) + '" fill="#8a8a92">' + hr(gi) + "시</text>";
    }
    if (opt.freeze !== false && opt.freeze !== "hot") {
      var fs0 = -1;
      for (var fi = 0; fi <= 24; fi++) {
        if (fi < 24 && fz(fi)) { if (fs0 < 0) fs0 = fi; continue; }
        if (fs0 >= 0) {
          var fx1 = X(fs0), fx2 = X(fi - 1);
          svg += '<rect x="' + fx1.toFixed(1) + '" y="' + (T - 8) + '" width="' + (fx2 - fx1).toFixed(1) + '" height="' + (H - B - T + 10) + '" style="fill:rgba(var(--fg-rgb, 255, 255, 255),.045)"/>' +
                 '<text x="' + ((fx1 + fx2) / 2).toFixed(1) + '" y="' + (H - B - 5) + '" text-anchor="middle" font-size="' + (mob ? 9.5 : 10.5) + '" fill="#6a6a72">' + (opt.freeze === "bugs" ? "집계 없음" : "프리징") + '</text>';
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
        out += '<line x1="' + X(q.i).toFixed(1) + '" y1="' + Y(q.r).toFixed(1) + '" x2="' + X(p.i).toFixed(1) + '" y2="' + Y(p.r).toFixed(1) + '" style="stroke:' + (f ? fzColor : color) + '" stroke-width="' + w + '"' + (dash && !f ? ' stroke-dasharray="' + dash + '"' : "") + ' stroke-linecap="round"/>';
      });
      return out;
    }
    svg += lines(yest, "#8f8f98", 2, "#8f8f98");
    svg += lines(today, "#6fb1ff", 2.5, "#55555d");
    var on = [];
    today.forEach(function (p, i) { if (typeof p.r === "number") on.push({ i: i, r: p.r }); });
    yest.forEach(function (p, i) {
      if (typeof p.r !== "number") return;
      svg += '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(p.r).toFixed(1) + '" r="2.5" fill="#8f8f98"/>';   // 비교 날도 점을 찍어요
    });
    var keep = {}, kept = [];
    for (var kj = on.length - 1; kj >= 0; kj--) {
      var kp = on[kj], kl = kj === on.length - 1, kv = kj ? on[kj - 1].r : null;
      if (cmp && !kl) continue;   // 비교할 때는 선이 가려지지 않게 지금 순위만 숫자로
      if (!(kl || !mob || kp.i === 0 || kp.r !== kv || (fz(kp.i) && !fz(kp.i - 1)))) continue;
      var kx = X(kp.i), ky = Y(kp.r), kw = String(kp.r).length * 6 + 8;
      if (kept.some(function (o) { return Math.abs(o.x - kx) < (o.w + kw) / 2 + 1 && Math.abs(o.y - ky) < 16; })) continue;
      kept.push({ x: kx, y: ky, w: kw }); keep[kj] = 1;
    }
    on.forEach(function (p, j) {
      var last = j === on.length - 1, yr = yest[p.i].r, f = fz(p.i);
      if (keep[j]) {
        var s = String(p.r), fs = last ? 11.5 : mob ? 9 : 10, cw = s.length * fs * 0.62 + (mob ? 6 : 8), ch = fs + 6;
        svg += '<rect x="' + (X(p.i) - cw / 2).toFixed(1) + '" y="' + (Y(p.r) - ch / 2).toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + ch + '" rx="3"' + (f ? ' class="bxf"' : last ? "" : ' class="bxn"') + ' fill="' + (f ? "#2a2a30" : last ? bc(p.r) : "#1a1a1e") + '" stroke="' + bc(p.r) + '" stroke-width="' + (last ? 1 : 1.4) + '"' + (f ? ' stroke-dasharray="3 2"' : "") + '/>' +
               '<text x="' + X(p.i).toFixed(1) + '" y="' + (Y(p.r) + fs * 0.36).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" font-weight="' + (last ? 800 : 700) + '"' + (f ? ' class="txf"' : last ? "" : ' class="txn"') + ' fill="' + (f ? "#b8b8c0" : last ? (p.r > 50 ? "#fff" : "#1a1a1e") : "#e8ecf5") + '">' + s + "</text>";
      } else svg += '<circle cx="' + X(p.i).toFixed(1) + '" cy="' + Y(p.r).toFixed(1) + '" r="2.5" fill="' + (f ? "#55555d" : "#6fb1ff") + '"/>';
    });
    var lg = '<p class="dt-lg"><span><i></i>' + lab(day) + "</span>" + (cn ? '<span><i class="y"></i>' + cn + "</span>" : "") + "</p>";
    var nx = opt.next;
    if (nx && nx.k.slice(0, 10) === day && end === NV) {
      var ni = +nx.k.slice(11, 13), px = X(ni), py = Y(nx.r), la = on[on.length - 1], side = px + 52 < W;
      if (la && la.i === ni - 1) {
        var lx = X(la.i), ly = Y(la.r), off = (String(la.r).length * 11.5 * 0.62 + (mob ? 6 : 8)) / 2 + 1;
        if (Math.abs(py - ly) > 14) svg += '<line x1="' + lx.toFixed(1) + '" y1="' + (ly + (py > ly ? 10 : -10)).toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + (py + (py > ly ? -4.5 : 4.5)).toFixed(1) + '" stroke="#6fb1ff" stroke-width="2" stroke-dasharray="2.5 2.5"/>';
        else if (px - 4 - lx > off) svg += '<line x1="' + (lx + off).toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + (px - 4).toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#6fb1ff" stroke-width="2" stroke-dasharray="2.5 2.5"/>';
      }
      svg += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="3.6" fill="none" stroke="#6fb1ff" stroke-width="1.8"/>' +
        '<text x="' + (side ? px + 8 : W - 2).toFixed(1) + '" y="' + (side ? py + 3.7 : py + 18).toFixed(1) + '"' + (side ? "" : ' text-anchor="end"') + ' font-size="10.5" fill="#8a8a92" style="paint-order:stroke;stroke:var(--L-bg-141416, #141416);stroke-width:4px">예측 <tspan font-weight="800" fill="#6fb1ff">' + nx.r + "</tspan></text>";
    }
    var cols = [];   // 손·마우스를 대면 세로줄과 그 시간 순위
    for (var ci = 0; ci < 24; ci++) {
      var tr = today[ci].r, yr2 = yest[ci].r;
      if (typeof tr !== "number" && typeof yr2 !== "number") continue;
      cols.push([+X(ci).toFixed(1), hr(ci) + "시", typeof tr === "number" ? tr : 0, typeof yr2 === "number" ? yr2 : 0, +Y(typeof tr === "number" ? tr : yr2).toFixed(1)]);
    }
    svg = svg.replace('<svg class="dt-svg"', '<svg class="dt-svg dt-scrub" data-w="' + W + '" data-c="' + encodeURIComponent(JSON.stringify({ c: cols, a: lab(day), b: cn })) + '"');
    svg += '<line class="dt-cur" x1="0" x2="0" y1="' + (T - 8) + '" y2="' + (H - B + 2) + '" stroke="#c8c8d0" stroke-width="1" stroke-dasharray="3 2" visibility="hidden"/>';
    if (!on.length) return lg + svg + "</svg>";
    return '<div class="dt-wrap">' + lg + svg + '</svg><p class="dt-tip" hidden></p></div>';
  }

  function dayKeys(s) {
    var ks = Object.keys(s.daily || {}).sort(), out = [];
    if (!ks.length) return out;
    for (var t = dateOf(ks[0] + " 00").getTime(), e = dateOf(ks[ks.length - 1] + " 00").getTime(); t <= e; t += 864e5) out.push(keyOf(new Date(t)).slice(0, 10));
    return out;
  }
  function dmd(k) { return +k.slice(5, 7) + "/" + +k.slice(8, 10); }
  function dayChart(s) {
    var d = s.daily || {}, ks = dayKeys(s).slice(-14), n = ks.length, on = [];
    ks.forEach(function (k, i) { if (typeof d[k] === "number") on.push({ i: i, k: k, r: d[k] }); });
    if (!on.length) return '<p class="dt-empty">일간 TOP 100에 오른 기록이 아직 없어요.</p>';
    var mob = window.innerWidth < 560, W = mob ? 360 : 600, H = mob ? 210 : 190, L = mob ? 34 : 40, R = 14, T = 18, B = 26, P = 12;
    function X(i) { return n > 1 ? L + P + i / (n - 1) * (W - L - R - P) : (L + W - R) / 2; }
    function Y(r) { return T + (Math.min(100, r) - 1) / 99 * (H - T - B); }
    var svg = '<svg class="dt-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="일간 순위 추이">';
    [1, 20, 40, 60, 80, 100].forEach(function (r) {
      svg += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(r).toFixed(1) + '" y2="' + Y(r).toFixed(1) + '" style="stroke:rgba(var(--fg-rgb, 255, 255, 255),.1)"/>' +
             '<text x="0" y="' + (Y(r) + 3.5).toFixed(1) + '" text-anchor="start" font-size="' + (mob ? 9.5 : 10.5) + '" fill="#8a8a92">' + r + "위</text>";
    });
    var every = n > 8 ? 2 : 1;
    ks.forEach(function (k, i) {
      if ((n - 1 - i) % every === 0) svg += '<text x="' + X(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="' + (mob ? 9.5 : 10) + '" fill="#8a8a92">' + dmd(k) + "</text>";
    });
    on.forEach(function (p, j) {
      var q = on[j - 1]; if (!q || p.i - q.i > 1) return;
      svg += '<line x1="' + X(q.i).toFixed(1) + '" y1="' + Y(q.r).toFixed(1) + '" x2="' + X(p.i).toFixed(1) + '" y2="' + Y(p.r).toFixed(1) + '" stroke="#6fb1ff" stroke-width="2.5" stroke-linecap="round"/>';
    });
    on.forEach(function (p, j) {
      var last = j === on.length - 1, t = String(p.r), fs = last ? 11.5 : mob ? 9 : 10, cw = t.length * fs * 0.62 + (mob ? 6 : 8), ch = fs + 6, x = X(p.i), y = Y(p.r), pv = d[keyOf(new Date(dateOf(p.k + " 00").getTime() - 864e5)).slice(0, 10)];
      svg += '<rect x="' + (x - cw / 2).toFixed(1) + '" y="' + (y - ch / 2).toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + ch + '" rx="3"' + (last ? "" : ' class="bxn"') + ' fill="' + (last ? bc(p.r) : "#1a1a1e") + '" stroke="' + bc(p.r) + '" stroke-width="' + (last ? 1 : 1.4) + '"/>' +
             '<text x="' + x.toFixed(1) + '" y="' + (y + fs * 0.36).toFixed(1) + '" text-anchor="middle" font-size="' + fs + '" font-weight="' + (last ? 800 : 700) + '"' + (last ? "" : ' class="txn"') + ' fill="' + (last ? (p.r > 50 ? "#fff" : "#1a1a1e") : "#e8ecf5") + '">' + t + "</text>" +
             '<circle class="dt-hit" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11" fill="transparent" data-t="' + dmd(p.k) + " · " + p.r + "위" + (typeof pv === "number" ? " (전날 " + pv + "위)" : "") + '"/>';
    });
    return '<div class="dt-wrap"><p class="dt-lg"><span><i></i>일간 ' + dmd(ks[0]) + " ~ " + dmd(ks[n - 1]) + "</span></p>" + svg + '</svg><p class="dt-tip" hidden></p></div>';
  }
  function daily(s) {
    var d = s.daily || {}, ks = dayKeys(s), n = ks.length, cut = Math.max(0, n - (window.innerWidth > 600 ? 14 : 16));
    if (!n) return "";
    var cells = ks.map(function (k, i) {
      var r = d[k], y = i ? d[ks[i - 1]] : undefined, c = ["hc"], u = "<u>&nbsp;</u>";
      if (typeof r !== "number") c.push("out");
      else { c.push(r === 1 ? "r1" : r <= 3 ? "r2" : r <= 10 ? "r3" : r <= 50 ? "r4" : "r5"); if (r > 10) c.push("k" + Math.min(5, Math.ceil(r / 10) - 1)); }
      if (i === n - 1) c.push("now");
      if (i < cut) c.push("dold");
      if (typeof r === "number" && typeof y === "number") u = y > r ? '<u class="up">▲' + (y - r) + "</u>" : y < r ? '<u class="dn">▼' + (r - y) + "</u>" : "<u>–</u>";
      else if (typeof r === "number" && i) u = '<u class="nw">NEW</u>';
      return '<div class="' + c.join(" ") + '"><small>' + dmd(k) + "</small><b>" + (typeof r === "number" ? r : "–") + "</b>" + u + "</div>";
    }).join("");
    return '<div class="dt-cbox">' + dayChart(s) + '</div><p class="dt-sec dt-sec2 has-ord">날짜별 순위</p><div class="hg dt-dg">' + cells + "</div>" +
      (cut ? '<button type="button" class="dt-dmore" data-n="' + cut + '">이전 ' + cut + "일 더보기 ▾</button>" : "") +
      '<p class="hg-note">▲▼ 전날 대비</p>';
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
  function table(h, nf) {
    var keys = Object.keys(h).sort();
    if (!keys.length) return '<p class="dt-empty">시간별 기록은 자동 수집이 시작되면 쌓여요.</p>';
    var days = {};
    keys.forEach(function (k) { var d = k.slice(0, 10); (days[d] = days[d] || {})[+k.slice(11, 13)] = h[k]; });
    var curDay = NV ? NV.slice(0, 10) : "", curH = NV ? +NV.slice(11, 13) : -1;
    var order = Object.keys(days).sort().reverse().slice(0, 31);
    var best = null, bestAt = "";
    keys.forEach(function (k) { var r = h[k]; if (typeof r === "number" && (best === null || r < best)) { best = r; bestAt = k; } });
    function fz(hh) { var x = hr(hh); return nf === "hot" ? x >= 2 && x <= 6 : !nf && x >= 1 && x <= 7; }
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
    var rows = order.map(function (d, i) {
      var tr = '<tr data-day="' + d + '"' + (i >= 7 ? ' class="dt-old"' : "") + '><th class="dt-pick' + (d === curDay ? " today" : "") + '" title="눌러서 그래프와 비교">' + md(d) + "</th>";
      for (hh = 0; hh < 24; hh++) { var r = days[d][hh]; tr += "<td" + cls(r, d, hh) + ">" + val(r) + "</td>"; }
      return tr + "</tr>";
    }).join("");

    var vd = order;
    var pills = '<div class="hg-pills">' + vd.map(function (d, i) {
      return '<button type="button" class="hg-pill' + (i ? "" : " on") + (i >= 7 ? " old" : "") + '" data-i="' + i + '" data-day="' + d + '">' + (d === curDay ? "오늘" : md(d)) + "</button>";
    }).join("") + (vd.length > 7 ? '<button type="button" class="hg-more">이전 ' + (vd.length - 7) + "일 ▸</button>" : "") + "</div>";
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
      '<div class="dt-ordrow"><small>날짜를 누르면 비교 (최대 2개)</small><button type="button" class="dt-ord">최신순 ↓</button></div>' +
      '<div class="dt-scroll dt-h"><table class="dt-tb">' + head + "</tr>" + rows + "</table></div>" +
      (order.length > 7 ? '<button type="button" class="dt-more dt-h" data-n="' + (order.length - 7) + '">이전 ' + (order.length - 7) + "일 더보기 ▾</button>" : "") +
      '<div class="dt-vert">' + pills + grids + '<p class="hg-note">▲▼ 어제 같은 시간 대비 · 파란 점 = 그래프 표시</p></div>';
  }

  var BUN2 = new Image(); BUN2.src = "ptr-bunny.png";
  function shareGrid(s, chartName, day, grid, isDay) {
    if (!grid) return;
    var F = getComputedStyle(document.body).fontFamily, B = function (t) { return String(t || "").replace(/\s*[\(\[-].*$/, "").toLowerCase().replace(/[^0-9a-z가-힣]/g, ""); };
    var own = ""; (typeof ALBUMS !== "undefined" ? ALBUMS : []).some(function (al) { var hit = B(al.title) === B(s.title) || (al.tracks || []).some(function (t) { return B(t) === B(s.title); }); if (hit && al.image) own = al.image; return hit && own; });
    var cells = [].filter.call(grid.querySelectorAll(".hc"), function (c) { return c.offsetWidth; }).slice(-24).map(function (c) {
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
      var rows = isDay ? Math.ceil(cells.length / 8) : 3, cut = (3 - rows) * 162, cy = 170 + cut / 2, ch = 920 - cut, cx = 70, cw = W - 140, px = cx + 56;
      x.save(); x.shadowColor = "rgba(0,0,0,0.5)"; x.shadowBlur = 80; x.shadowOffsetY = 30; rr(cx, cy, cw, ch, 52); x.fillStyle = "rgba(22,22,28,0.85)"; x.fill(); x.restore();
      x.strokeStyle = "rgba(255,255,255,0.12)"; x.lineWidth = 2; rr(cx, cy, cw, ch, 52); x.stroke();
      t((isDay ? "DAILY CHART · " : "HOURLY CHART · ") + chartName.toUpperCase(), px, cy + 86, 26, "700", "rgba(255,255,255,0.55)", "left", 3);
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
      t(isDay ? "▲▼ 전날 대비" : "▲▼ 어제 같은 시간 대비", gx, gy + rows * (chh + gap) + 34, 22, "500", "rgba(255,255,255,0.45)");
      var bn = BUN2, bs = 45; x.font = "700 28px " + F; var tw = x.measureText("정국 음원정보팀").width, ok = bn.complete && bn.naturalWidth, sx = W / 2 - ((ok ? bs + 10 : 0) + tw) / 2;
      if (ok) { x.drawImage(bn, sx, cy + ch + 70 - bs * 0.78, bs, bs); sx += bs + 10; }
      t("정국 음원정보팀", sx, cy + ch + 70, 28, "700", "rgba(255,255,255,0.85)");
      t("0901hz.github.io/stream", W / 2, cy + ch + 112, 24, "500", "rgba(255,255,255,0.45)", "center", 1);
      c.toBlob(function (bl) {
        var name = (isDay ? "jk-daily-" : "jk-hourly-") + day.replace(/\D/g, "") + ".png", f = new File([bl], name, { type: "image/png" });
        if (matchMedia("(pointer: coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () {}); return; }
        var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = name; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      }, "image/png");
    }
  }
  var SONGS = {}, NOW = "", DB = null, EXT = {};
  var EXTN = { genie: "지니", bugs: "벅스", flo: "플로" };
  function bkey(t) { return String(t || "").toLowerCase().replace(/\s*[\(\[].*$/, "").replace(/\s+/g, " ").trim(); }
  function extHist(s, k) {
    var e = EXT[k], out = {}; if (!e || !e.history) return out;
    Object.keys(e.history).forEach(function (t) { if (bkey(t) === bkey(s.title)) { var hh = e.history[t]; Object.keys(hh).forEach(function (x) { out[x] = hh[x]; }); } });
    return out;
  }
  function ready() { if (window.mxReady) return; window.mxReady = true; if (DB) { mergeMore(); show(); } else reload().catch(function () {}); }
  var BOT = ["genie", "bugs", "flo"].map(function (k) { return fetch("data/" + k + ".json?t=" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d && !(hr13(d.checked) < hr13((EXT[k] || {}).checked))) { EXT[k] = d; if (DB) { mergeMore(); show(); } } }).catch(function () {}); });
  Promise.all(BOT.concat(getMore(["hot", "genie", "bugs", "flo"]))).then(ready); setTimeout(ready, 8000);   // 봇 기록과 실시간 답이 다 온 뒤에야 ERROR 여부를 정해요
  var ov = null;
  function close() {
    if (ov) { ov.remove(); ov = null; document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); }
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  function open(id, tab, from) {
    var M100 = from === "m100";   // 멜론 탭 "자세히"로 열 때만: 듣는 사람·좋아요 그래프, 표 접기
    var s = SONGS[id];
    if (!s && /^x:/.test(id)) {
      ["genie", "bugs", "flo"].forEach(function (k) { ((EXT[k] || {}).songs || []).forEach(function (r) { if (!s && "x:" + bkey(r.title) === id) s = { id: id, title: r.title, artist: r.artist, img: r.img, rank: null, history: {}, daily: {} }; }); });
    }
    if (!s) return;
    var h0 = hourHistory(s), hh0 = hotHour(id), hn = hotNow(id);
    SH = 0; NV = NOW;
    var h = shiftMap(h0), hh = shiftMap(hh0);
    var hasTop = Object.keys(h).length > 0, hasHot = Object.keys(hh).length > 0 || hn != null, hasDay = Object.keys(s.daily || {}).length > 0;
    var M = { top: h, hot: hh };
    ["genie", "bugs", "flo"].forEach(function (k) { M[k] = extHist(s, k); });
    var OPT = { top: {}, hot: { name: "HOT100", freeze: "hot" }, genie: { name: "지니", freeze: false }, bugs: { name: "벅스", freeze: "bugs" }   , flo: { name: "플로", freeze: false } };
    if (!(tab in M) && tab !== "day") tab = hasTop || s.rank ? "top" : hasHot ? "hot" : ["genie", "bugs", "flo"].filter(function (k) { return Object.keys(M[k]).length; })[0] || (hasDay ? "day" : "top");
    function pkOfExt(k) { var ps = (EXT[k] || {}).peaks || {}, t = Object.keys(ps).filter(function (x) { return bkey(x) === bkey(s.title); })[0]; return t && ps[t]; }
    function extPane(k) {
      var m = M[k];
      return '<div class="dt-pane" data-p="' + k + '" hidden>' + peakLine(s, m, pkOfExt(k)) + '<div class="dt-cbox">' + (Object.keys(m).length ? "" : '<p class="dt-empty">' + EXTN[k] + " 시간별 기록은 이 곡이 " + EXTN[k] + " 차트에 오르면 쌓이기 시작해요.</p>") + "</div>" +
        (Object.keys(m).length ? '<p class="dt-sec dt-sec2">시간별 순위</p>' + table(m, true) : "") + "</div>";
    }
    close();
    ov = document.createElement("div"); ov.className = "dt-ov" + (M100 ? " m100" : "");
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
      '<div class="dt-pane" data-p="top">' + peakLine(s, h, s.peak) +
        '<div id="dtChart" class="dt-cbox"></div>' +
        '<p class="dt-sec dt-sec2">시간별 순위</p>' + table(h) + '<p class="dt-pd" hidden></p>' +
        "</div>" +
      '<div class="dt-pane" data-p="hot" hidden>' + peakLine(s, hh, ((((DB || {}).charts || {}).hot100 || {}).peaks || {})[id]) +
        '<div id="dtChartHot" class="dt-cbox">' + (Object.keys(hh).length ? "" : '<p class="dt-empty">HOT100 시간별 기록은 이 곡이 HOT100에 오르면 쌓이기 시작해요.</p>') + "</div>" +
        (Object.keys(hh).length ? '<p class="dt-sec dt-sec2">시간별 순위</p>' + table(hh, "hot") : "") +
        "</div>" +
      extPane("genie") + extPane("bugs") + extPane("flo") +
      '<div class="dt-pane" data-p="day" hidden>' + peakLine(s, s.daily) +
        (daily(s) || '<p class="dt-empty">일간 TOP 100에 오른 기록이 아직 없어요.</p>') + "</div>" +
      "</div>";
    var SEL = {};
    Object.keys(M).forEach(function (k) { SEL[k] = [NV.slice(0, 10)]; });
    function draw(w) {
      var m = M[w], box = ov.querySelector('[data-p="' + w + '"] .dt-cbox');
      if (!box || !m || !Object.keys(m).length) return;
      var sel = SEL[w].slice().sort().reverse(), p = sel[0], c = sel[1] || "";
      box.innerHTML = chart(m, p === NV.slice(0, 10) ? NV : p + " 23", c, OPT[w]);
      [].forEach.call(ov.querySelectorAll('[data-w="' + w + '"] .dt-dp'), function (b) { b.classList.toggle("on", SEL[w].indexOf(b.dataset.d) >= 0); });
      [].forEach.call(ov.querySelectorAll('[data-p="' + w + '"] .dt-h tr[data-day]'), function (tr) { tr.classList.toggle("sel", SEL[w].indexOf(tr.dataset.day) >= 0); });
      [].forEach.call(ov.querySelectorAll('[data-p="' + w + '"] .hg-pill'), function (b) { b.classList.toggle("g", SEL[w].indexOf(b.dataset.day) >= 0); });
    }
    function setCmp(d, w) {
      var t = NV.slice(0, 10); w = w || "top";
      SEL[w] = !d || d === t ? [t] : [t, d];
      draw(w);
    }
    var PK = null, myOv = ov;
    ov.sid = id; ov.day = NV.slice(0, 10); ov.sel = SEL; ov.draw = draw;
    ov.pk = function () { return PK; }; ov.pick = function (k) { pickHour(k); };
    function paintPred() {
      var el = myOv.querySelector(".dt-pd"), t = PK ? predLine(PK, preds(id, PK), h[PK]) : "";
      el.innerHTML = t; el.hidden = !t;
    }
    function cellKey(c) {
      if (c.tagName === "TD") return c.parentNode.dataset.day + " " + pad(c.cellIndex - 1);
      var g = c.parentNode, v = g.parentNode, p = v.querySelectorAll(".hg-pill")[[].indexOf.call(v.querySelectorAll(".hg"), g)];
      return p ? p.dataset.day + " " + pad([].indexOf.call(g.children, c)) : "";
    }
    function markCells() {
      [].forEach.call(myOv.querySelectorAll("[data-p=top] .dt-vert .hc,[data-p=top] .dt-tb td"), function (c) {
        var k = cellKey(c); c.classList.toggle("pk", k === PK); c.classList.toggle("nt", h[k] === undefined);
      });
    }
    function pickHour(k) { PK = !k || PK === k ? null : k; markCells(); paintPred(); }
    loadRep().then(function () {
      if (ov !== myOv) return;
      myOv.querySelector(".dt-stats").insertAdjacentHTML("afterend", liveRow(id) + nextRow(id) + (M100 ? liveGraph(id) : ""));
      myOv.querySelector("[data-p=day]").insertAdjacentHTML("beforeend", dailyUsers(id));
      OPT.top.next = nextPred(id); draw("top"); markCells(); paintPred();
    });
    function showTab(k) {
      [].forEach.call(ov.querySelectorAll(".dt-tabs button"), function (b) { b.classList.toggle("on", b.dataset.t === k); b.setAttribute("aria-selected", b.dataset.t === k ? "true" : "false"); });
      [].forEach.call(ov.querySelectorAll(".dt-pane"), function (pn) { pn.hidden = pn.dataset.p !== k; });
      if (k === "top") {
        var scr = ov.querySelector('[data-p="top"] .dt-h'), curTh = scr && scr.querySelector("th.cur");
        if (scr && curTh) scr.scrollLeft = Math.max(0, curTh.offsetLeft - scr.clientWidth + curTh.offsetWidth + 24);
      }
    }
    ov.addEventListener("change", function (e) {
      if (!e.target.classList.contains("lg-sel")) return;
      var bx = e.target.closest(".lg-box"); LGW = +e.target.value; bx.outerHTML = liveGraph(bx.dataset.id, bx.dataset.m);
    });
    ov.addEventListener("click", function (e) {
      var lgb = e.target.closest && e.target.closest(".lg-tg button");
      if (lgb) { var bx = lgb.closest(".lg-box"), lvv = lgb.dataset.lv; if (lvv !== "l") LGR = lvv; bx.outerHTML = liveGraph(bx.dataset.id, lvv === "l" ? "l" : "n"); return; }
      var tg = e.target.closest && e.target.closest(".dt-tgl");
      if (tg) { var pn = tg.closest(".dt-pane"), off = pn.classList.toggle("tbl-off"); tg.textContent = off ? "표로 보기 ▾" : "표 접기 ▴"; return; }
      var rf = e.target.closest && e.target.closest(".dt-rf");
      if (rf) { rfClick(rf); return; }
      var tb = e.target.closest && e.target.closest(".dt-tabs button");
      if (tb) { showTab(tb.dataset.t); return; }
      var hm = e.target.closest && e.target.closest(".hg-more");
      if (hm) { hm.parentNode.classList.add("show-old"); hm.remove(); return; }
      var mb = e.target.closest && e.target.closest(".dt-more");
      if (mb) { var sc = mb.previousElementSibling, op = sc.classList.toggle("show-old"); mb.textContent = op ? "접기 ▴" : "이전 " + mb.dataset.n + "일 더보기 ▾"; return; }
      var db2 = e.target.closest && e.target.closest(".dt-dmore");
      if (db2) { var dop = db2.previousElementSibling.classList.toggle("all"); db2.textContent = dop ? "접기 ▴" : "이전 " + db2.dataset.n + "일 더보기 ▾"; return; }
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
      var hc = e.target.closest && e.target.closest("[data-p=top] .dt-vert .hc,[data-p=top] .dt-tb td");
      if (hc) { if (!hc.classList.contains("nt")) pickHour(cellKey(hc)); return; }
      var hp = e.target.closest && e.target.closest(".hg-pill");
      if (hp) {
        if (PK && hp.closest("[data-p=top]")) pickHour();
        var vt = hp.closest(".dt-vert");
        [].forEach.call(vt.querySelectorAll(".hg-pill"), function (b) { b.classList.toggle("on", b === hp); });
        [].forEach.call(vt.querySelectorAll(".hg"), function (g, j) { g.hidden = j !== +hp.dataset.i; });
        setCmp(hp.dataset.day, hp.closest(".dt-pane").dataset.p);
        return;
      }
      var ft = e.target.closest && e.target.closest(".fz-t");
      if (ft) {
        var tb = ft.closest(".dt-vtb"), closed = tb.classList.toggle("fz-closed");
        ft.setAttribute("aria-expanded", closed ? "false" : "true");
        ft.querySelector(".fz-l").textContent = closed ? "펼치기" : "접기";
        return;
      }
      var ub = e.target.closest(".du-b button");   // 데일리 감상자 막대: 그날의 전체 숫자
      if (ub) {
        var un = ub.closest(".du-t").querySelector(".du-n");
        un.firstChild.textContent = ub.getAttribute("data-u") + "명"; un.lastChild.textContent = ub.getAttribute("data-df") || "\u00a0";
        [].forEach.call(ub.parentNode.children, function (b) { b.classList.toggle("l", b === ub); });
        return;
      }
      if (e.target === ov || e.target.className === "dt-x") close();
    });
    function tip(e) {
      var c = e.target.closest && e.target.closest(".dt-hit"); if (!c) return;
      var w = c.closest(".dt-wrap"), t = w.querySelector(".dt-tip"), r = c.getBoundingClientRect(), q = w.getBoundingClientRect();
      t.className = "dt-tip"; t.textContent = c.getAttribute("data-t"); t.hidden = false;
      var x = r.left + r.width / 2 - q.left, half = t.offsetWidth / 2;
      t.style.left = Math.min(Math.max(x, half), q.width - half) + "px"; t.style.top = (r.top + r.height / 2 - q.top) + "px";
    }
    ov.addEventListener("mouseover", tip); ov.addEventListener("click", tip);
    function scrub(e) {   // 시간별 그래프: 가장 가까운 시간에 세로줄, 위에 순위
      var g = e.target.closest && e.target.closest(".dt-scrub"); if (!g) return;
      var d = JSON.parse(decodeURIComponent(g.getAttribute("data-c"))), r = g.getBoundingClientRect(), k = r.width / +g.getAttribute("data-w");
      var x = (e.clientX - r.left) / k, best = null;
      d.c.forEach(function (o) { if (!best || Math.abs(o[0] - x) < Math.abs(best[0] - x)) best = o; });
      if (!best) return;
      var ln = g.querySelector(".dt-cur"); ln.setAttribute("x1", best[0]); ln.setAttribute("x2", best[0]); ln.setAttribute("visibility", "visible");
      var w = g.closest(".dt-wrap"), t = w.querySelector(".dt-tip"), q = w.getBoundingClientRect();
      t.className = "dt-tip dt-tip2";   // 시간 + 날짜별 한 줄씩, 세로줄 옆 위쪽에 띄워서 선을 가리지 않게
      t.innerHTML = "<b>" + best[1] + "</b><span><i></i>" + d.a + " <em>" + (best[2] ? best[2] + "위" : "–") + "</em></span>" + (d.b ? '<span><i class="y"></i>' + d.b + " <em>" + (best[3] ? best[3] + "위" : "–") + "</em></span>" : ""); t.hidden = false;
      var half = t.offsetWidth / 2, px = r.left - q.left + best[0] * k, side = px + 14 + t.offsetWidth < q.width;
      t.style.left = (side ? px + 12 + half : px - 12 - half) + "px"; t.style.top = (r.top - q.top + 4) + "px";
    }
    ov.addEventListener("pointermove", scrub); ov.addEventListener("pointerdown", scrub);
    ov.addEventListener("pointerout", function (e) {
      var g = e.target.closest && e.target.closest(".dt-scrub"); if (!g || e.pointerType === "touch" || (e.relatedTarget && g.contains(e.relatedTarget))) return;
      g.querySelector(".dt-cur").setAttribute("visibility", "hidden"); var t = g.closest(".dt-wrap").querySelector(".dt-tip"); if (t) t.hidden = true;
    });
    ov.addEventListener("mouseout", function (e) { if (e.target.closest && e.target.closest(".dt-hit")) { var t = ov.querySelector(".dt-tip"); if (t && e.pointerType !== "touch") t.hidden = true; } });
    document.body.appendChild(ov);
    if (M100) [].forEach.call(ov.querySelectorAll(".dt-pane .dt-sec2"), function (hd) {   // 표는 접어 두고 "표로 보기"로 펼쳐요
      hd.closest(".dt-pane").classList.add("tbl-off");
      hd.insertAdjacentHTML("beforeend", '<button type="button" class="dt-tgl">표로 보기 ▾</button>');
    });
    [].forEach.call(ov.querySelectorAll(".dt-pane .dt-sec2"), function (hd) {
      if (!hd.closest(".dt-pane").querySelector(".hg")) return;
      var orw = hd.nextElementSibling;
      if (orw && orw.classList.contains("dt-ordrow")) { while (orw.firstChild) hd.appendChild(orw.firstChild); orw.remove(); hd.classList.add("has-ord"); }
      hd.insertAdjacentHTML("beforeend", '<button type="button" class="hg-share" aria-label="시간별 순위 이미지 공유"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>공유</button>');
    });
    ov.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".hg-share"); if (!b) return;
      var pane = b.closest(".dt-pane"), tabB = ov.querySelector('.dt-tabs button[data-t="' + pane.dataset.p + '"]');
      if (pane.dataset.p === "day") { shareGrid(s, "멜론 일간", dayKeys(s).pop(), pane.querySelector(".hg"), true); return; }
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

  function applyDb(db) {
    SONGS = {}; NOW = String(db.checked || "").slice(0, 13); DB = db;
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
        '<p class="lv-like"><i style="font-style: normal;color:#00cd3c">♥</i> ' + Number(s.likeCnt || 0).toLocaleString("ko-KR") + "</p></article>";
    }
    box.innerHTML = '<h3 class="rec-h">멜론 실시간 TOP 100 (현재)' + (ids.length ? '<small class="lv-hint">곡을 누르면 시간별 순위를 볼 수 있어요. ▲▼ 한 시간 전 대비</small>' : "") + "</h3>" +
      (on.length ? '<div class="lv-list">' + on.map(row).join("") + "</div>" : '<p class="lv-empty">지금 TOP 100 안에 있는 곡이 없어요.</p>') +
      (off.length ? '<h3 class="rec-h">기록 시작 후 차트인했던 곡</h3><div class="lv-list">' + off.map(row).join("") + "</div>" : "");
    var ck = String(db.checked || ""); window.stDates.melon = ck ? +ck.slice(5, 7) + "." + +ck.slice(8, 10) + " " + ck.slice(11, 13) + ":00 기준" : ""; done();
  }
  getJ("melon").then(function (d) { applyDb(d); tick(); }).catch(function () {
    box.innerHTML = '<p class="lv-empty">실시간 순위 기록은 자동 수집이 시작되면 이곳에 표시돼요.</p>';
  });

  // 새 숫자 받기: 팝업의 ↻ 와 자동 갱신이 같이 써요
  var RL = null, RLT = Date.now(), EXK = ["genie", "bugs", "flo"];
  function sig() { return [(DB || {}).checked, REPC, liveAt(), DB ? hotH13(DB) : ""].concat(EXK.map(function (k) { return (EXT[k] || {}).checked; })).join("|"); }
  function reload() {
    if (RL) return RL;
    RLT = Date.now();
    var old = sig();
    RL = Promise.all([getJ("melon"), getJ("report").catch(function () {})].concat(EXK.map(function (k) { return getJ(k).catch(function () {}); }), [getLive().catch(function () {})])).then(function (a) {
      RL = null;
      if (a[5] && !(LJ && a[5].hour < LJ.hour)) LJ = a[5];   // 한 번 받은 시간보다 옛 순위로는 되돌아가지 않아요
      if (a[1]) { setRep(a[1]); REPP = Promise.resolve(); REPT = Date.now(); }
      EXK.forEach(function (k, i) { if (a[i + 2] && !(hr13(a[i + 2].checked) < hr13((EXT[k] || {}).checked))) EXT[k] = a[i + 2]; });
      if (LJ) { liveRep(LJ); liveDb(a[0], LJ); }
      var was = DB; DB = hr13(a[0].checked) < hr13((DB || {}).checked) ? DB : a[0]; mergeMore();
      if (sig() === old) { DB = was; return false; }
      show();
      return true;
    }, function (e) { RL = null; throw e; });
    return RL;
  }
  function show() {
    applyDb(DB);
    if (ov) redraw();
    window.mxCur = DB;
    window.dispatchEvent(new CustomEvent("mxdata", { detail: { db: DB, ext: EXT } }));
  }
  function tick() {
    getLive().then(function (j) {
      if (!DB) return;
      var old = sig();
      if (!(LJ && j.hour < LJ.hour)) LJ = j;
      liveRep(j); liveDb(DB, j); mergeMore();   // 멜론이 새 시간으로 바뀌면 이미 받아 둔 HOT·벅스·플로도 바로 합쳐요
      if (sig() !== old) show();
    }).catch(function () {});
  }
  // 멜론이 바뀌는 10분마다, 새 숫자가 올 때까지만 실시간 서버에 물어봐요
  setInterval(function () {
    if (document.hidden || !DB) return;
    var sec = (Date.now() / 1000) % 3600, need = Date.now() - MT > (sec < 600 ? 15e3 : 6e4) ? lagging(DB, EXT) : [];
    if (need.length) getMore(need).then(function () { var old = sig(); mergeMore(); if (sig() !== old) show(); });
    var n = Date.now(), from = Math.floor(n / 6e5) * 6e5;
    if (n - from < 3e3 || liveAt() >= new Date(from + 324e5).toISOString().replace("T", " ").slice(0, 16)) return;
    if (n - LT > (n - from < 3e5 ? 12e3 : 6e4)) tick();
  }, 4000);
  function redraw() {
    var o = ov, box = o.querySelector(".dt-box"), top = box.scrollTop, tab = o.querySelector(".dt-tabs .on").dataset.t, pk = o.pk(), st = {};
    [].forEach.call(o.querySelectorAll(".dt-pane"), function (p) {
      var on = p.querySelector(".hg-pill.on"), c = [];
      if (p.querySelector(".dt-scroll.show-old")) c.push(".dt-more");
      if (p.querySelector(".dt-dg.all")) c.push(".dt-dmore");
      if (p.querySelector(".hg-pills.show-old")) c.push(".hg-more");
      if (on && on.dataset.i !== "0") c.push('.hg-pill[data-day="' + on.dataset.day + '"]');
      st[p.dataset.p] = c;
    });
    var day = o.day, sel = o.sel;
    open(o.sid, tab);
    if (!ov || ov === o) return;
    ov.classList.add("re");
    Object.keys(st).forEach(function (k) {
      st[k].forEach(function (q) { var b = ov.querySelector('[data-p="' + k + '"] ' + q); if (b) b.click(); });
      if (sel[k] && sel[k].join() !== day) { ov.sel[k] = sel[k]; ov.draw(k); }
    });
    if (pk) ov.pick(pk);
    var n = ov; loadRep().then(function () { if (ov === n) n.querySelector(".dt-box").scrollTop = top; });
  }
  function nextMsg() {   // 멜론은 10분마다 바뀌고, 사이트에는 2분쯤 뒤에 올라와요
    var k = Object.keys(REP).map(function (i) { return Object.keys(REP[i].live || {}).sort().pop() || ""; }).sort().pop();
    var t = k ? Date.parse(k.replace(" ", "T") + ":00+09:00") + 6e5 : 0;
    return Date.now() < t ? "지금이 최신이에요" : "아직 갱신 전이에요";
  }
  function rfClick(b) {
    if (b.classList.contains("go")) return;
    b.classList.add("go");
    var t0 = Date.now();
    function end(msg) {
      setTimeout(function () {
        var nb = ov && ov.querySelector(".dt-rf"); b.classList.remove("go"); if (!nb) return;
        var em = nb.parentNode.querySelector("em"), tx = em.textContent; if (em.dataset.m) return;
        em.dataset.m = 1; em.textContent = msg; setTimeout(function () { em.textContent = tx; delete em.dataset.m; }, 2000);
      }, Math.max(0, 500 - (Date.now() - t0)));
    }
    reload().then(function (c) { end(c ? "새 숫자로 바꿨어요" : nextMsg()); }, function () { end("다시 눌러 주세요"); });
  }
  // 봇이 저장한 뒤 사이트에 올라올 즈음에만 확인 (화면을 보고 있을 때만)
  var AT = [3, 5, 7, 13, 15, 23, 25, 33, 35, 43, 45, 53, 55];
  function quiet() { reload().catch(function () {}); }
  setInterval(function () { if (!document.hidden && AT.indexOf(new Date().getMinutes()) >= 0 && Date.now() - RLT > 7e4) quiet(); }, 2e4);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && Date.now() - RLT > 18e4) quiet(); });
})();
