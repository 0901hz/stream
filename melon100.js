/* 차트 › 멜론: TOP100 전체 (실시간 · 일간 + 데일리 감상자). 탭을 열 때만 불러와요 */
(function () {
  var root = document.getElementById("stM100"); if (!root) return;
  var START = "2026-12-13", DAY0 = "2026-12-16", HOT0 = "2026-12-24", LIVE = "https://live.0901hz.workers.dev";
  var css = document.createElement("style");
  css.textContent = [
    ".mh-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 14px}.mh-top .mx-seg{margin:0}",
    ".mh-nv{display:inline-flex;align-items:center;height:34px;padding:0 3px;background:var(--surface);border:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.08 * var(--wk, 1)));border-radius:99px}.mh-nv button{display:grid;place-items:center;width:32px;height:32px;padding:0;color:var(--text);background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}.mh-nv button:disabled{opacity:.25;cursor:default}",
    ".mh-nv{position:relative}.mh-nv .mh-lb{display:block;width:auto;height:32px;padding:0 5px;font:inherit;font-size:13.5px;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}",
    ".mh-cal{position:absolute;top:calc(100% + 8px);left:0;z-index:30;width:300px;padding:14px;background:var(--surface);border:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.1 * var(--wk, 1)));border-radius:20px;box-shadow:0 12px 32px rgba(0,0,0,.28)}.mh-cal button{width:auto;height:auto;font:inherit;font-variant-numeric:tabular-nums}",
    ".mh-ch{display:flex;align-items:center;padding:0 0 8px 8px}.mh-ch b{flex:1;font-size:15px;font-weight:800}.mh-ch button{width:34px;height:30px}",
    ".mh-cg{display:grid;grid-template-columns:repeat(7,1fr);text-align:center}.mh-cg small{padding-bottom:4px;font-size:11px;color:var(--muted)}.mh-cg button{position:relative;justify-self:center;width:34px;height:32px;font-size:13.5px;font-weight:600;border-radius:10px}.mh-cg .td::after{content:\"\";position:absolute;left:50%;bottom:2px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:#6fb1ff}",
    ".mh-ct{margin-top:10px;padding-top:10px;border-top:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.1 * var(--wk, 1)))}.mh-ct small{display:block;margin:0 0 6px 6px;font-size:11px;color:var(--muted)}.mh-ct div{display:grid;grid-template-columns:repeat(8,1fr);gap:4px}.mh-ct button{height:30px;font-size:12.5px;font-weight:600;border-radius:8px;background:rgba(var(--fg-rgb, 255, 255, 255), calc(.07 * var(--wk, 1)))}",
    ".mh-cal .on{color:var(--bg)!important;background:var(--text)!important}@media (hover:hover){.mh-cal button:not(:disabled):not(.on):hover{background:rgba(var(--fg-rgb, 255, 255, 255), calc(.14 * var(--wk, 1)))}}",
    ".mh-jk{margin-left:auto;height:34px;padding:0 14px;font:inherit;font-size:12.5px;font-weight:600;color:var(--muted);background:none;border:1px solid var(--line);border-radius:99px;cursor:pointer}.mh-jk[aria-pressed=true]{color:var(--bg);background:var(--text);border-color:var(--text)}",
    ".mh-ls{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--n,50),auto);grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;margin:0;padding:0;list-style:none}",
    ".mh-r{display:flex;align-items:center;gap:12px;width:100%;padding:8px 14px;font:inherit;color:inherit;text-align:left;background:var(--surface);border:0;border-bottom:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.07 * var(--wk, 1)));cursor:pointer;-webkit-tap-highlight-color:transparent}.mh-r:hover{background:color-mix(in srgb, var(--surface) 94%, var(--text))}.mh-r.jk{background:rgba(255,255,255,.1);box-shadow:inset 3px 0 0 #1fbf5c}.mh-r.jk .mh-t b{color:#2ee07a}:root[data-theme=\"light\"] .mh-r.jk{background:color-mix(in srgb, #1fbf5c 9%, var(--surface));box-shadow:none}:root[data-theme=\"light\"] .mh-r.jk .mh-t b{color:#1fbf5c}",
    ".mh-ls li:first-child .mh-r,.mh-ls li.c2 .mh-r{border-radius:16px 16px 0 0}.mh-ls li:last-child .mh-r,.mh-ls li.c1 .mh-r{border-bottom:0;border-radius:0 0 16px 16px}.mh-ls li:only-child .mh-r{border-radius:16px}",
    ".mh-k{flex:none;width:34px;text-align:center}.mh-k b{display:block;font-size:16px;font-weight:800;line-height:1.25;font-variant-numeric:tabular-nums}.mh-k .lv-chg{margin:0;line-height:1.3}",
    ".mh-r i{flex:none;width:44px;height:44px;border-radius:8px;background:var(--line) center/cover}.mh-t{flex:1;min-width:0}.mh-t b,.mh-t span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mh-t b{font-size:var(--fs-card, 14.5px);font-weight:700}.mh-t span{margin-top:1px;font-size:12px;color:var(--muted)}",
    ".mh-v{flex:none;text-align:right;font-variant-numeric:tabular-nums}.mh-v b{display:block;font-size:13px;font-weight:700;white-space:nowrap}.mh-v b em{font-style:normal;color:#ff375f}.mh-v small{font-size:11px;color:var(--muted)}.mh-v small.up{color:#ff375f}.mh-v small.dn{color:#4a9eff}",
    ".mh-pk{margin:0 0 14px;padding:14px 16px 10px;background:var(--surface);border:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.08 * var(--wk, 1)));border-radius:18px;scroll-margin-top:72px}",
    ".pk-hd{display:flex;align-items:center;gap:12px}.pk-hd i{flex:none;width:46px;height:46px;border-radius:9px;background:var(--line) center/cover}.pk-t{flex:1;min-width:0}.pk-t b,.pk-t span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pk-t b{font-size:var(--fs-card, 14.5px);font-weight:800}.pk-t span{margin-top:1px;font-size:12px;color:var(--muted)}",
    ".pk-now{flex:none;text-align:right;font-variant-numeric:tabular-nums}.pk-now b{display:block;font-size:22px;font-weight:800;line-height:1.1}.pk-now b i{margin-left:1px;font-size:12px;font-style:normal;font-weight:600;color:var(--muted)}.pk-now small{font-size:11.5px;color:var(--muted)}.pk-now small em{font-style:normal;font-weight:700;color:#1fbf5c}",
    ".pk-sec{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:12px 0 2px;font-size:12px;font-weight:700;color:var(--muted)}.pk-sec button{margin-left:auto;padding:3px 10px;font:inherit;font-size:11.5px;font-weight:600;color:var(--text);background:none;border:1px solid var(--line);border-radius:99px;cursor:pointer}",
    ".pk-sec button{white-space:nowrap}.pk-lb i{font-style:normal}.pk-mt{display:inline-flex;padding:2px;border-radius:99px;background:rgba(var(--fg-rgb, 255, 255, 255), calc(.07 * var(--wk, 1)))}.pk-sec .pk-mt button{margin:0;padding:3px 11px;border:0;color:var(--muted)}.pk-sec .pk-mt button[aria-pressed=true]{color:var(--bg);background:var(--text)}",
    "@media (max-width:600px){.pk-cmp .pk-li{flex-basis:100%}}",
    ".pk-gap{display:flex;flex-wrap:wrap;gap:3px 12px;margin:8px 0 0;font-size:12px;color:var(--muted)}.pk-gap:empty{display:none}.pk-gl{white-space:nowrap}@media (max-width:600px){.pk-gap{display:block}.pk-gap span{display:block}}.pk-gap i{font-style:normal;font-weight:700;color:var(--text)}.pk-gap b{font-weight:800;color:var(--text)}.pk-gap b.up{color:#ff375f}.pk-gap b.dn{color:#4a9eff}",
    ".vs-cap{display:flex;align-items:center;justify-content:center;gap:5px;margin:2px 0 6px;font-size:11px;color:var(--muted)}.vs-cap i{display:grid;place-items:center;width:14px;height:14px;font:italic 700 9.5px Georgia,serif;border:1px solid currentColor;border-radius:50%}.vs-row .vs-c small.vs-n{margin-top:1px;font-size:12px;font-weight:700;color:var(--text)}",
    ".vs-row{display:grid;grid-template-columns:repeat(var(--k),minmax(0,1fr));align-items:center;row-gap:4px;max-width:600px;margin:2px auto 4px}.vs-nw{font-style:normal}.vs-lb{font-size:11px;font-weight:600;color:var(--muted);white-space:nowrap;padding-right:6px}.vs-row>.vs-d{margin-top:-3px;text-align:center;font-size:11px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--muted)}.vs-row>.vs-d.up{color:#ff375f}.vs-row>.vs-d.dn{color:#4a9eff}.vs-row>.vs-n{text-align:center;font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--text);margin:0}@media (max-width:600px){.vs-row{grid-template-columns:repeat(var(--k),minmax(0,1fr))}.vs-lb:first-child{display:none}.vs-lb{grid-column:1/-1;margin-top:2px;padding:0;font-size:10.5px;text-align:center}.vs-row>.vs-n{font-size:11px}}.vs-c{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;padding:0 4px}.vs-c i{position:relative;width:56px;height:56px;border-radius:10px;background:var(--line) center/cover;box-shadow:0 0 0 2px var(--cc)}.vs-c i b{position:absolute;right:4px;bottom:0;font-size:22px;font-weight:300;font-style:normal;line-height:1;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.6)}.vs-c small.vs-n{margin-top:-3px;font-size:11px;font-weight:600;color:var(--muted)}.vs-c small{width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;font-size:11px;font-weight:700}",
    ".vs-gap{position:absolute;left:0;top:28px;z-index:2;transform:translate(-50%,-50%);white-space:nowrap;padding:2px 7px;font-style:normal;font-size:11px;font-weight:700;line-height:1.5;font-variant-numeric:tabular-nums;color:var(--text);background:var(--surface);border:1px solid rgba(var(--fg-rgb, 255, 255, 255),.16);border-radius:99px;box-shadow:0 1px 4px rgba(0,0,0,.12)}.vs-gap:empty{visibility:hidden}.vs-gap .ga{margin:0 3px;font-style:normal;font-weight:400;opacity:.45}",
    ".vs-wrap{position:relative}.vs-i{position:absolute;top:-8px;right:-10px;display:grid;place-items:center;width:20px;height:20px;padding:0;font:italic 700 12px Georgia,serif;color:var(--muted);background:none;border:1px solid var(--line);border-radius:50%;cursor:pointer}",
    ".vs-note{margin:0 0 4px;font-size:11px;color:var(--muted);text-align:center}",
    ".lg-img{flex:none;width:22px!important;height:22px!important;border-radius:50%!important;background:var(--line) center/cover}.lg-dot{flex:none;width:8px!important;height:8px!important;border-radius:50%!important}",
    "@media (max-width:600px){.vs-c i{width:40px;height:40px;border-radius:8px}.vs-c i b{right:3px;font-size:16px}.vs-gap{top:20px;font-size:9.5px;padding:1px 5px}}",
    ".pk-svg{display:block;width:100%;height:auto}.pk-foot{display:flex;margin:8px 0 0;border-top:1px solid var(--line)}.pk-foot button+button{border-left:1px solid var(--line)}.pk-add{flex:1;padding:8px;font:inherit;font-size:12.5px;font-weight:700;color:#1fbf5c;background:none;border:0;cursor:pointer}.pk-back{display:block;flex:1;width:100%;margin:0;padding:8px;font:inherit;font-size:12.5px;font-weight:600;color:var(--muted);background:none;border:0;cursor:pointer}",
    ".pk-cmp{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:10px 0 0;padding:7px 10px;font-size:12px;border-radius:10px;background:rgba(var(--fg-rgb, 255, 255, 255), calc(.05 * var(--wk, 1)))}.pk-li{display:flex;align-items:center;gap:6px;flex:1 1 40%;min-width:0}.pk-n{flex:none;margin-left:auto;font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--text)}.pk-n:empty{display:none}.pk-tip{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;margin:6px 0 0;font-size:12px;font-variant-numeric:tabular-nums}.pk-tip b{font-weight:800}.pk-tip span{display:inline-flex;align-items:center;gap:4px;font-weight:700}.pk-tip i{width:8px;height:8px;border-radius:50%}.pk-cmp i{flex:none;width:14px;height:3px;border-radius:2px}.pk-cmp b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}.pk-cmp button{flex:none;padding:0 4px;font:inherit;font-size:15px;line-height:1;color:var(--muted);background:none;border:0;cursor:pointer}",
    ".pk-wait{margin:10px 0 0;padding:8px;font-size:12.5px;font-weight:600;text-align:center;color:#4a9eff;border:1px dashed #4a9eff;border-radius:10px}",
    ".mh-r.cmp{box-shadow:inset 3px 0 0 var(--cc,#4a9eff)}",
    ".mh-r{position:relative}.mh-r.sel{background:color-mix(in srgb, var(--surface) 86%, #1fbf5c)}.mh-r.sel::after{content:attr(data-n);position:absolute;left:6px;top:6px;display:grid;place-items:center;width:18px;height:18px;font-size:11px;font-weight:800;color:#fff;background:#1fbf5c;border-radius:50%}",
    ".pk-sel{height:30px;padding:0 26px 0 10px;font:inherit;font-size:12.5px;font-weight:700;color:var(--text);background:rgba(var(--fg-rgb, 255, 255, 255), calc(.06 * var(--wk, 1))) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%238a8a92' stroke-width='1.6'/%3E%3C/svg%3E\") no-repeat right 10px center;border:1px solid var(--line);border-radius:9px;-webkit-appearance:none;appearance:none;cursor:pointer}",
    ".mh-fb{position:fixed;left:50%;bottom:28px;z-index:60;display:flex;align-items:center;height:44px;padding:0 6px 0 5px;color:var(--text);background:color-mix(in srgb, var(--surface) 72%, transparent);-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);border:1px solid rgba(var(--fg-rgb, 255, 255, 255),.14);border-radius:99px;box-shadow:0 8px 22px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.35);transform:translateX(-50%)}.mh-fb[hidden]{display:none}.mh-fb button{flex:none;white-space:nowrap;display:inline-flex;align-items:center;gap:8px;height:34px;font:inherit;font-size:13.5px;font-weight:800;color:inherit;background:none;border:0;cursor:pointer}.fb-go{padding:0 6px 0 0}.fb-go i{display:grid;place-items:center;width:30px;height:30px;font-style:normal;font-size:15px;font-weight:800;color:#fff;background:#1fbf5c;border-radius:50%}.fb-go:disabled{cursor:default}.fb-go:disabled i{opacity:.55}.fb-x{width:28px;justify-content:center;font-size:12px!important;font-weight:600!important;opacity:.45}",
    "@media (max-width:860px){.mh-fb{bottom:calc(env(safe-area-inset-bottom) + 96px)}}",
    "@media (min-width:861px){.mh-pk{max-width:680px;margin:0 auto 14px}}",
    ".pk-best{margin:8px 0 0}.pk-best span{display:inline-block;padding:2px 9px;font-size:11.5px;font-weight:700;line-height:1.5;color:#2ee07a;border:1px solid #1fbf5c;border-radius:99px}:root[data-theme=\"light\"] .pk-best span{color:#12924a}",
    ".mh-sp{flex:none;width:48px;color:#8a8a92}.mh-sp svg{display:block;width:48px;height:22px;overflow:visible}.mh-sp path{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}.mh-sp circle{fill:currentColor}.mh-sp.up{color:#ff4d6a}.mh-sp.dn{color:#4a9eff}.mh-sp+.mh-v{min-width:66px}@media (max-width:380px){.mh-sp,.mh-sp svg{width:34px}.mh-sp svg{height:16px}.mh-r:has(.mh-sp){gap:9px;padding-left:10px;padding-right:10px}}@media (max-width:340px){.mh-sp{display:none}}",
    ".dyt{width:100%;border-collapse:collapse;font-size:13.5px;font-variant-numeric:tabular-nums}.dyt th{padding:8px 4px;font-size:12px;font-weight:600;color:var(--muted);text-align:right;border-bottom:1px solid var(--line)}.dyt td{padding:10px 4px;text-align:right;white-space:nowrap;border-bottom:1px solid var(--line)}.dyt th:first-child,.dyt td:first-child{text-align:left}.dyt tr:last-child td{border-bottom:0}.dyt small{font-size:12px;color:var(--muted)}.dyt b{font-weight:700}.dyt .mx b{color:#1fbf5c}.dyt .d0 td,.dyt .d7 td{background:rgba(var(--fg-rgb, 255, 255, 255),.07)}.dyt .d0 td{background:rgba(31,191,92,.14)}.dyt .d0 td:first-child,.dyt .d7 td:first-child{border-radius:8px 0 0 8px}.dyt .d0 td:last-child,.dyt .d7 td:last-child{border-radius:0 8px 8px 0}.dyt em{margin-left:6px;font-size:11px;font-style:normal;font-weight:700;color:var(--muted)}.dyt .d0 em{color:#1fbf5c}.dyt .mx td:first-child::after{content:'최고';margin-left:6px;font-size:11px;font-weight:700;color:#1fbf5c}@media (max-width:380px){.dyt em,.dyt .mx td:first-child::after{margin-left:3px;font-size:10.5px}.dyt th,.dyt td{padding-left:2px;padding-right:2px}}@media (max-width:350px){.dyt em,.dyt .mx td:first-child::after{display:none}}.dyt .up{color:#ff4d6a}.dyt .dn{color:#4a9eff}.dyt-m{width:100%;margin-top:10px;padding:11px;font:inherit;font-size:13px;font-weight:600;color:var(--text);background:none;border:1px solid var(--line);border-radius:10px;cursor:pointer}.dyt-m[hidden]{display:none}",
    ".pk-more{position:relative}.pk-more::after{content:'';position:absolute;inset:-9px -5px}",   // 누르는 범위만 넓혀요
    ".mh-pk.wt{box-sizing:border-box;height:381px}@media (max-width:360px){.mh-pk.wt{height:393px}}@media (min-width:861px){.mh-pk.wt{height:374px}}#stM100:has(.wt) .mh-lb span{visibility:hidden}.pk-gap.rs:empty{display:block;min-height:19px}",   // 그래프가 오기 전 자리
    ".mh-r.pick{box-shadow:inset 3px 0 0 #1fbf5c}",
    "@media (max-width:860px){.mh-ls{display:block}.mh-ls li.c1 .mh-r,.mh-ls li.c2 .mh-r{border-radius:0;border-bottom:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.07 * var(--wk, 1)))}.mh-r{gap:10px;padding:8px 12px 8px 8px}}",
    "@media (max-width:600px){.mh-top{gap:6px}.mh-top .mx-seg button{padding-left:10px;padding-right:10px}.mh-nv button{width:28px}.mh-jk{padding:0 12px}.mh-jk span,.pk-sec .pk-lb i{display:none}}",
    "@media (max-width:600px){.mh-jk{order:1}.mh-nv{order:2}.mh-top .mh-q{order:3;flex:1 1 0;width:auto;min-width:0}}",   // 폰: 첫 줄 차트 종류 · 정국, 둘째 줄 날짜 · 검색
    ".mh-v .hp{margin-right:4px;vertical-align:-1.5px}.mh-v .lk{display:block;white-space:nowrap}.mh-v .lk em,.mh-cp em{font-style:normal;color:#ff375f}.mh-cps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;margin:0 0 7px}.mh-cp{display:block;padding:0 14px;text-align:right;font-size:11.5px;color:var(--muted);white-space:nowrap}.mh-cp .hp{margin-right:4px;vertical-align:-1.5px}.mh-cp i{font-style:normal;opacity:.75}.mh-cp u{margin:0 6px;text-decoration:none;opacity:.5}@media (max-width:860px){.mh-cps{display:block}.mh-cp+.mh-cp{display:none}}",
    "@media (max-width:380px){.mh-top{gap:5px}.mh-top .mx-seg button{padding-left:8px;padding-right:8px}.mh-nv button{width:24px}.mh-nv .mh-lb{padding:0 3px;font-size:13px}.mh-jk{padding:0 10px}.pk-sec{gap:5px}.pk-sel{padding:0 19px 0 7px;font-size:12px;background-position:right 6px center}.pk-sec button{padding:3px 8px}}"
  ].join("");
  css.textContent += [
    ".mh-q{position:relative;display:block;width:210px;margin-left:auto}.mh-q svg{position:absolute;left:12px;top:10px;color:var(--muted);pointer-events:none}.mh-q input{width:100%;height:34px;box-sizing:border-box;margin:0;padding:0 12px 0 33px;font:inherit;font-size:13px;color:var(--text);background:var(--surface);border:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.08 * var(--wk, 1)));border-radius:99px;outline:0;-webkit-appearance:none;appearance:none}.mh-q input::placeholder{color:var(--muted)}.mh-q input:focus{border-color:var(--accent)}.mh-q input::-webkit-search-cancel-button{filter:grayscale(1);cursor:pointer}.mh-q+.mh-jk{margin-left:0}",
    "@media (max-width:600px){.mh-q{order:9;flex:0 0 100%;width:auto}.mh-q+.mh-jk{margin-left:auto}}@supports (-webkit-touch-callout:none){.mh-q{height:34px;overflow:hidden}.mh-q svg{z-index:1}.mh-q input{width:123.077%;height:42px;padding:0 15px 0 41px;font-size:16px;transform:scale(.8125);transform-origin:0 0}}",   // 아이폰은 16px 이상이라야 누를 때 화면이 안 커져요. 16px로 두고 13px 크기로 줄여 보여요
    ".pk-g{position:relative;touch-action:pan-y;cursor:crosshair}.pk-tp{position:absolute;top:2px;z-index:2;margin:0;padding:6px 10px;border-radius:10px;font-size:12px;font-weight:600;line-height:1.5;white-space:nowrap;pointer-events:none;color:var(--text);background:var(--L-bg-26262c,#26262c);border:1px solid rgba(var(--fg-rgb, 255, 255, 255), calc(.12 * var(--wk, 1)))}.pk-tp[hidden]{display:none}.pk-tp b{display:block;font-weight:700}.pk-tp span{display:flex;align-items:center;gap:6px}.pk-tp i{flex:none;width:8px;height:8px;border-radius:50%}.pk-tp em{margin-left:auto;padding-left:8px;font-style:normal;font-weight:800}.pk-tp u{max-width:120px;overflow:hidden;text-overflow:ellipsis;text-decoration:none}"
  ].join("");
  document.head.appendChild(css);

  var AR = function (d) { return '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  root.innerHTML = '<div class="mh-top"><div class="mx-seg" role="group" aria-label="차트 종류"><button type="button" data-v="live" aria-pressed="true">TOP100</button><button type="button" data-v="hot" aria-pressed="false">HOT100</button><button type="button" data-v="day" aria-pressed="false">일간</button></div>' +
    '<span class="mh-nv"><button type="button" data-mv="-1" aria-label="이전">' + AR("M15 5l-7 7 7 7") + '</button><button type="button" class="mh-lb" aria-haspopup="dialog" aria-expanded="false"><span class="mh-d"></span><span class="mh-h"></span> ▾</button><button type="button" data-mv="1" aria-label="다음">' + AR("M9 5l7 7-7 7") + "</button></span>" +
    '<label class="mh-q"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg><input type="search" placeholder="곡 · 가수 검색" aria-label="곡이나 가수 검색" autocomplete="off" enterkeyhint="search"></label>' +
    '<button type="button" class="mh-jk" aria-pressed="false">정국<span> 곡만</span></button></div><div class="mh-pk wt"></div><div class="mh-b"><p class="lv-empty sk">불러오는 중...</p></div>';
  var $ = function (q) { return root.querySelector(q); };
  var box = $(".mh-b"), nv = $(".mh-nv").querySelectorAll("[data-mv]"), lb = $(".mh-lb"), cal = null, cm = null;
  var pk = root.querySelector(".mh-pk"), pick = null, pickJ = null, cmps = [], sel = [], picking = false, tcmp = 24, dcmp = 7, MJ = null, metric = "rank", span = view === "day" ? 7 : 12, tipI = -1;
  var view = "live"; try { var sv = sessionStorage.getItem("jkM100View"); if (sv === "hot" || sv === "day") view = sv; } catch (e) {}   // 새로고침해도 보던 탭 그대로 (창을 닫으면 TOP100부터)
  window.m100View = view;
  var only = false, C = {}, date = null, hour = null, dd = null, dLast = null, seq = 0, on = false;

  $(".mh-d").textContent = dlb(today()); $(".mh-h").textContent = " " + +kst().slice(11, 13) + "시";   // 자리만 잡아 둬요 (숫자가 오기 전까지 안 보여요)
  function noPk() { if (pk.classList.contains("wt")) { pk.classList.remove("wt"); pk.hidden = true; } }

  function esc(s) { return String(s == null ? "" : s).replace(/&nbsp;/g, " ").replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function kst(ms) { return new Date((ms || Date.now()) + 9 * 3600e3).toISOString(); }
  function today() { return kst().slice(0, 10); }
  function shift(d, n) { return new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10); }
  function sg(n) { return (n < 0 ? "−" : "+") + Math.abs(n).toLocaleString(); }
  function sm(n) { return '<small class="' + (n > 0 ? "up" : n < 0 ? "dn" : "") + '">' + sg(n) + "</small>"; }   // 늘면 빨강, 줄면 파랑
  function man(n) { return n >= 1e4 ? (n / 1e4).toFixed(1).replace(/\.0$/, "") + "만" : n.toLocaleString(); }
  function dlb(d) { return (innerWidth < 600 ? d.slice(5).replace("-", ".") + " (" : +d.slice(5, 7) + "월 " + +d.slice(8) + "일 (") + "일월화수목금토"[new Date(d + "T00:00:00Z").getUTCDay()] + ")"; }
  function load(dir, d) {
    var k = dir + d;
    if (d < (dir === "melon100" ? START : dir === HD ? HOT0 : DAY0)) return Promise.resolve(null);
    if (C[k] && Date.now() - C[k].t < (d === today() ? 6e4 : 36e5)) return C[k].p;
    var p = fetch("data/" + dir + "/" + d + ".json?t=" + Math.floor(Date.now() / 6e4)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    C[k] = { t: Date.now(), p: p };
    return p;
  }
  // HOT100도 TOP100과 같은 모양으로 시간마다 모아요 (data/melon100/hot/날짜.json)
  var HD = "melon100/hot";
  function dir() { return view === "hot" ? HD : "melon100"; }
  function st0() { return view === "hot" ? HOT0 : START; }
  var hr = function (d) { return load(dir(), d); }, dy = function (d) { return load("melon100-day", d); };
  function hours(j) { return j ? Object.keys(j.hours).sort() : []; }
  function map(rows) { var o = {}; (rows || []).forEach(function (x) { o[x[0]] = x; }); return o; }
  function chg(p, x, has) {
    if (!has) return "";
    var d = p ? p[1] - x[1] : null;
    return d === null ? '<span class="lv-chg new">NEW</span>' : '<span class="lv-chg ' + (d > 0 ? "up" : d < 0 ? "down" : "same") + '">' + (d > 0 ? "▲" + d : d < 0 ? "▼" + -d : "–") + "</span>";
  }
  var Q = "", LAST = null;
  function nm(s) { return String(s == null ? "" : s).replace(/&nbsp;/g, " ").toLowerCase().replace(/[\s·.,'’()\-]/g, ""); }
  function hit(s) {   // 곡 이름이나 가수에 검색어가 있는지 (띄어쓰기 · 대소문자 상관없이)
    if (!Q) return true;
    if (s.j && /^(정국|jungkook|jk)$/.test(Q)) return true;
    return nm(s.t).indexOf(Q) >= 0 || nm(s.a).indexOf(Q) >= 0 || (Q === "bts" && nm(s.a).indexOf("방탄소년단") >= 0);
  }
  // 목록의 듣는 사람 (LN 곡별 숫자 · LT 모은 시각)
  var LN = null, LT = "", AT_END = false, HP = '<svg class="hp" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#1fbf5c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-label="듣는 사람"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.6"/></svg>';
  function t10(t) { return t.slice(0, 4) + "0"; }   // 멜론 숫자는 10분 단위라 12:21에 받은 건 "12:20 기준"
  // 10분 숫자: 사이트 반영이 몇 분씩 늦어서 저장소에서도 바로 읽고, 둘 중 새것을 써요
  function nowL() {
    var u = "data/melon100-live/now.json?t=" + Math.floor(Date.now() / 6e4);
    function get(a) { return fetch(a, { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
    var late = new Promise(function (ok) { setTimeout(function () { ok(null); }, 2500); });   // 저장소가 느리면 기다리지 않아요
    return Promise.all([get(u), Promise.race([get("https://raw.githubusercontent.com/0901hz/stream/main/" + u), late])]).then(function (a) {
      var x = a[0], y = a[1]; return x && y ? (y.t > x.t ? y : x) : x || y;
    });
  }
  function cap(two) {   // 목록 위 이름표
    if (view === "day" || !LN) return "";
    var c = '<span class="mh-cp">' + HP + "듣는 사람" + (LT ? " <i>" + LT + (/평균/.test(LT) ? "" : " 기준") + "</i>" : "") + "<u>/</u>" + (view === "hot" ? "TOP100 순위" : "<em>♥</em> 좋아요") + "</span>";
    return '<div class="mh-cps">' + c + (two ? c : "") + "</div>";
  }
  setInterval(function () {   // 열어 둔 동안 듣는 사람 숫자만 새로 받아요
    if (location.hash !== "#top100" || document.hidden || view === "day" || picking || !AT_END || !LAST) return;
    nowL().then(function (n) { if (!n || !AT_END || view === "day" || picking || t10(n.t.slice(11)) === LT || Date.now() - Date.parse(n.t.replace(" ", "T") + ":00+09:00") > 72e5) return; LN = n.n; LT = t10(n.t.slice(11)); list(LAST[0], LAST[1], LAST[2], LAST[3], true); });
  }, 6e4);
  // 일간 목록의 작은 그래프: 최근 2주 이용자수 그대로
  function sparks() {
    var end = dd, ds = []; for (var i = 13; i >= 0; i--) { var d = shift(end, -i); if (d >= DAY0) ds.push(d); }
    Promise.all(ds.map(dy)).then(function (a) {
      if (view !== "day" || dd !== end) return;
      var mp = a.map(function (j) { return j ? map(j.rows) : null; }), L = ds.length - 1; if (L < 1) return;
      [].forEach.call(box.querySelectorAll(".mh-r"), function (b) {
        var id = b.dataset.id, q = [], e = b.querySelector(".mh-sp"); if (!e) return;
        mp.forEach(function (m, k) { var u = m && ((m[id] && m[id][2]) || (a[k].out && a[k].out[id])); if (u) q.push([k, Math.log(u)]); });
        if (q.length < 2) return;
        var n = q.length, mx = 0, my = 0, sxy = 0, sxx = 0, syy = 0;
        q.forEach(function (o) { mx += o[0] / n; my += o[1] / n; }); q.forEach(function (o) { sxy += (o[0] - mx) * (o[1] - my); sxx += (o[0] - mx) * (o[0] - mx); syy += (o[1] - my) * (o[1] - my); });
        var w = (Math.exp(sxy / sxx * 7) - 1) * 100, r2 = syy ? sxy * sxy / sxx / syy : 0, c = n >= 7 && r2 > .5 && Math.abs(w) > 3 ? (w > 0 ? "up" : "dn") : "";   // 한 주에 3% 넘게, 꾸준히 움직일 때만
        var ys = q.map(function (o) { return o[1]; }), lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), sp = Math.max(.12, hi - lo), mid = (lo + hi) / 2;
        function P(o) { return (3 + o[0] / L * 42).toFixed(1) + " " + (11 - (o[1] - mid) / sp * 16).toFixed(1); }
        var z = P(q[n - 1]).split(" ");
        e.className = "mh-sp " + c;
        e.innerHTML = '<svg viewBox="0 0 48 22" role="img" aria-label="' + (n < 7 ? "기록 모으는 중" : c === "up" ? "우상향" : c === "dn" ? "우하향" : "유지") + '"><path d="M' + q.map(P).join("L") + '"/><circle cx="' + z[0] + '" cy="' + z[1] + '" r="2.4"/></svg>';
      });
    });
  }
  function list(j, rows, prev, val, quiet) {
    LAST = [j, rows, prev, val];
    var pm = map(prev), r = rows.filter(function (x) { var s = j.songs[x[0]] || {}; return (!only || s.j) && hit(s); }), n = Math.ceil(r.length / 2);
    box.innerHTML = !r.length ? '<p class="lv-empty">' + (Q ? "검색한 곡이 이 차트에 없어요." : only ? "정국 곡이 없어요." : "기록이 없어요.") + "</p>" : cap(r.length > 1) + '<ol class="mh-ls" style="--n:' + n + '">' + r.map(function (x, i) {
      var s = j.songs[x[0]] || {}, p = pm[x[0]];
      return "<li" + (i === n - 1 && r.length > 1 ? ' class="c1"' : i === n ? ' class="c2"' : "") + '><button type="button" class="mh-r' + (s.j ? " jk" : "") + '" data-id="' + esc(x[0]) + '"><span class="mh-k"><b>' + x[1] + "</b>" + chg(p, x, prev) + '</span><i style="background-image:url(&quot;' + esc(s.img) + '&quot;)"></i><span class="mh-t"><b>' + esc(s.t) + "</b><span>" + esc(s.a) + '</span></span>' + (view === "day" ? '<span class="mh-sp"></span>' : "") + '<span class="mh-v">' + val(x, p) + "</span></button></li>";
    }).join("") + "</ol>";
    if (view === "day") sparks();
    if (quiet) { rowMarks(); return; }   // 검색 중에는 위 그래프를 그대로 둬요
    if (!r.length && !Q) { pk.hidden = true; pk.classList.remove("wt"); return; }
    if (Q) r = rows;
    var inR = function (id) { return rows.some(function (x) { return x[0] === id; }); };
    cmps = cmps.filter(inR);   // 이 차트에 없는 곡은 비교에서 빠져요
    if (pick && !inR(pick) && cmps.length) pick = cmps.shift();
    if (!pick || !inR(pick)) { var jk = r.filter(function (x) { return (j.songs[x[0]] || {}).j; })[0]; pick = (jk || r[0])[0]; AUTO = true; }
    pickJ = j; drawPick();
  }
  // 맨 위 차트: 고른 곡의 최근 12시간(실시간) · 최근 7일(일간) 순위
  function pts(id, off) {
    if (view === "day") {
      var ds = []; for (var i = span - 1; i >= 0; i--) ds.push(shift(dd, -i - (off || 0)));
      return Promise.all(ds.map(function (d) { return d < DAY0 ? null : dy(d); })).then(function (a) {
        return ds.map(function (d, i) { var x = a[i] ? map(a[i].rows)[id] : null; return { l: +shift(d, off || 0).slice(5, 7) + "/" + +shift(d, off || 0).slice(8), r: x ? x[1] : null, u: x ? x[2] : null, has: !!a[i] }; });
      });
    }
    off = off || 0;
    var back = 2 + Math.ceil(off / 24), ds = []; for (var q = back; q >= 0; q--) ds.push(shift(date, -q));
    MJ = MJ || fetch("data/melon.json?t=" + Math.floor(Date.now() / 6e4)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    return Promise.all(ds.map(function (d) { return d < st0() ? null : hr(d); }).concat([MJ])).then(function (a) {
      return metric === "rank" ? [a, [], {}] : Promise.all([Promise.all(ds.map(lis)), repOf(id)]).then(function (b) { return [a, b[0], b[1]]; });
    }).then(function (ab) {
      var a = ab[0], out = [], H = +hour, mj = a[a.length - 1] || {}, jh = (view === "hot" ? (((mj.charts || {}).hot100 || {}).history || {})[id] : ((mj.songs || {})[id] || {}).history) || {};   // 정국 곡은 멜론 기록(2주)으로 빈 시간을 채워요
      for (var k = span - 1; k >= (off ? -1 : 0); k--) {
        var t = H - k - off, dI = back + Math.floor(t / 24), j = a[dI], hh = ((t % 24) + 24) % 24, h = (hh < 10 ? "0" : "") + hh, row = j && j.hours[h] ? map(j.hours[h])[id] : null;
        out.push({ l: k ? (hh ? h + "시" : +shift(date, dI - back).slice(8) + "일") : "현재", r: row ? row[1] : (jh[shift(date, dI - back) + " " + h] || null), u: metric === "rank" ? null : lisAt(ab[1][dI], ab[2], shift(date, dI - back), h, id) || (!off && !k && NOWN[id] && NOWN[id].h === date + " " + h ? NOWN[id].n : null), f: +shift(date, dI - back).slice(5, 7) + "/" + +shift(date, dI - back).slice(8) + " " + hh + "시", has: !!(j && j.hours[h]) || (shift(date, dI - back) + " " + h) in jh, hh: hh });
      }
      if (off) out[out.length - 1].nx = 1;   // 예측 칸에 맞춰 그릴 다음 시간
      return out;
    });
  }
  // 듣는 사람: 모든 곡을 10분마다 모아 한 시간 평균으로 남긴 기록 (data/melon100-live/날짜.json) · 정국 곡은 10분마다 모은 기록도 같이
  var LS0 = "2026-12-23", RPP = null, NOWN = {};
  function lis(d) { return d < LS0 ? Promise.resolve(null) : load("melon100-live", d); }
  function rep() { return RPP = RPP || fetch("data/report.json?t=" + Math.floor(Date.now() / 6e5)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); }
  function repOf(id) { return ((pickJ && pickJ.songs[id]) || {}).j ? rep().then(function (j) { return ((j && j.songs[id]) || {}).live || {}; }) : Promise.resolve({}); }
  function lisAt(j, lv, d, h, id) {   // 그 시간의 듣는 사람 (10분마다 모은 숫자의 한 시간 평균)
    for (var a = 0, c = 0, i = 0; i < 6; i++) { var x = lv[d + " " + h + ":" + i + "0"]; if (x && x.n != null) { a += x.n; c++; } }
    if (c) return Math.round(a / c);
    var o = j && j.h && j.h[h]; return (o && o.n[id]) || null;
  }
  function yday(id, at) {   // 어제 이 시각의 듣는 사람 (시간별 기록 사이는 비율로 이어서)
    var y = shift(at.slice(0, 10), -1);
    return Promise.all([lis(y), lis(shift(y, -1)), lis(at.slice(0, 10)), repOf(id)]).then(function (a) {
      var ex = a[3][y + at.slice(10)]; if (ex && ex.n != null) return ex.n;
      var T = Date.parse(y + "T" + at.slice(11) + ":00Z"), P = [];
      [[a[1], shift(y, -1)], [a[0], y], [a[2], at.slice(0, 10)]].forEach(function (b) { var h = (b[0] && b[0].h) || {}; Object.keys(h).forEach(function (k) { if (h[k].n[id]) P.push([Date.parse(b[1] + "T" + h[k].t + ":00Z"), h[k].n[id]]); }); });
      P.sort(function (p, q) { return p[0] - q[0]; });
      var lo = P.filter(function (p) { return p[0] <= T; }).pop(), hi = P.filter(function (p) { return p[0] >= T; })[0];
      if (lo && T - lo[0] > 36e5 * 1.2) lo = null; if (hi && hi[0] - T > 36e5 * 1.2) hi = null;
      if (lo && hi) return hi[0] === lo[0] ? lo[1] : Math.round(lo[1] + (hi[1] - lo[1]) * (T - lo[0]) / (hi[0] - lo[0]));
      var one = lo || hi; return one && Math.abs(one[0] - T) <= 9e5 ? one[1] : null;
    });
  }
  function yLine(id, v) {   // 곡 이름 아래: 듣는 사람 숫자의 시각과 어제 이 시간과의 비교
    if (view === "day" || cmps.length || !v || !v.at) return;
    yday(id, v.at).then(function (y) {
      var el = pk.querySelector(".pk-gap"); if (!el || id !== pick || view === "day" || cmps.length) return;
      if (y == null) { el.classList.remove("rs"); return; }   // 어제 기록이 없는 곡은 빈 줄을 없애요
      var d = v.n - y; el.innerHTML = "<span><i>" + esc(v.at.slice(11)) + "</i> 듣는 사람, 어제 이 시간보다 <b class=\"" + (d > 0 ? "up" : d < 0 ? "dn" : "") + "\">" + (d > 0 ? "▲" : d < 0 ? "▼" : "") + (d ? Math.abs(d).toLocaleString() + "명" : "같음") + "</b></span>";
    });
  }
  function rowMarks() { [].forEach.call(box.querySelectorAll(".mh-r"), function (b) { var k = cmps.indexOf(b.dataset.id); b.classList.toggle("pick", b.dataset.id === pick); b.classList.toggle("cmp", k >= 0); b.style.setProperty("--cc", k >= 0 ? CC[k] : ""); }); marks(); }
  var CC = ["#4a9eff", "#ff9f40", "#b57bff"];
  function marks() { [].forEach.call(box.querySelectorAll(".mh-r"), function (b) { var si = sel.indexOf(b.dataset.id); b.classList.toggle("sel", si >= 0); if (si >= 0) b.setAttribute("data-n", si + 1); else b.removeAttribute("data-n"); }); }
  var fb = document.createElement("div"); fb.className = "mh-fb"; fb.hidden = true;
  fb.innerHTML = '<button type="button" class="fb-go"><span></span>곡 선택 · <em>비교하기 →</em></button><button type="button" class="fb-x" aria-label="선택 취소">✕</button>';
  document.body.appendChild(fb);
  var AUTO = false;   // 처음에 저절로 뜬 곡이면 비교에 미리 넣지 않아요 (고른 곡만)
  function sel0() { return AUTO && !cmps.length ? [] : [pick].concat(cmps); }
  var OFFER = false;   // 곡을 누른 뒤 아래에 "그래프 비교" 알약
  function bar() {
    fb.hidden = !(picking || OFFER) || location.hash !== "#top100";
    var go = fb.querySelector(".fb-go");
    go.innerHTML = picking ? "<i>" + sel.length + "</i>곡 선택 · 비교하기" : "<i>＋</i>그래프 비교";
    go.disabled = picking && sel.length < 2;
  }
  fb.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("fb-go") && !picking) { picking = true; OFFER = false; sel = sel0(); marks(); bar(); drawPick(); return; }   // 여러 곡 고르기 시작
    OFFER = false;
    if (b.classList.contains("fb-go")) {
      var J = function (x) { return ((pickJ && pickJ.songs[x]) || {}).j; }, jk = sel.filter(J), ot = sel.filter(function (x) { return !J(x); });
      var all = jk.concat(ot).slice(0, 4); pick = all[0]; cmps = all.slice(1); AUTO = false; tipI = -1;
    }
    var go = b.classList.contains("fb-go");
    picking = false; sel = []; marks(); bar(); drawPick(); if (go) pk.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  addEventListener("hashchange", bar);   // 비교 곡 색 (최대 3곡)
  var PRED = {};   // 곡별 다음 시간 예측 순위 (실시간 서버)
  function wk(n) { return n === 1 ? "어제" : n === 7 ? "지난주" : "일월화수목금토"[new Date(shift(date, -n) + "T00:00:00Z").getUTCDay()] + "요일"; }   // n일 전 이름 (비교 고르기)
  function bestOf(b, r) {   // 이 시간의 최고 순위를 새로 썼을 때만
    if (!b || !r) return "";
    var k = date + " " + hour, o = b.at === k ? b.p : k > b.at && r < b.r ? b.r : null;
    return o ? '<p class="pk-best"><span>' + +hour + "시 최고 순위 갱신 · 전 최고 " + o + "위</span></p>" : "";
  }
  function drawPick() {
    var id = pick, s = (pickJ && pickJ.songs[id]) || {}, my = ++seqP;
    var day = view === "day", tc = day ? dcmp : tcmp, live = !cmps.length, others = live ? (tc ? [pts(id, tc)] : []) : cmps.map(function (c) { return pts(c); });
    Promise.all([pts(id)].concat(others)).then(function (pp) { return (day ? Promise.resolve(null) : MJ).then(function (mj) { return [pp, mj]; }); }).then(function (pm) {
      if (my !== seqP) return;
      var pp = pm[0], hb = view === "live" && live && ((((pm[1] || {}).songs || {})[id] || {}).hourBest || {})[hour];   // 발매 후 같은 시간대 최고 순위 (Love is Blind)
      var p = pp[0], qs = pp.slice(1), L = pp.length;
      // 멜론 앱처럼 "현재" 다음에 예측 순위를 점선으로 (한 곡 · 순위 · 지금 시간을 볼 때만)
      var isNow = !day && date === today() && pickJ && pickJ.hours && Object.keys(pickJ.hours).sort().pop() === hour, pr = PRED[id];
      var withP = isNow && view === "live" && live && metric === "rank" && pr && pr.p && pr.h === hour && p.length && p[p.length - 1].r;
      if (withP) { p = p.concat([{ l: "예측", r: pr.p, pred: 1 }]); pp[0] = p; }
      pp.forEach(function (r, k) { if (k && r.length && r[r.length - 1].nx && !withP) pp[k] = r.slice(0, -1); });   // 예측이 없으면 어제 다음 시간도 빼요
      qs = pp.slice(1);
      pk.hidden = false; pk.classList.remove("wt");
      var m = innerWidth < 600, W = Math.max(300, pk.clientWidth - 34), n = p.length, user = metric !== "rank";
      var NR = withP ? n - 2 : n - 1;   // 실제 마지막(현재) 칸
      var n0 = NR + 1, few = n0 > (m ? 12 : 16) || (user && !day), crowd = L >= 3, tap = few || crowd, step = Math.ceil(n0 / (m ? 6 : 12));   // 예측 칸은 세지 않아요
      var PAD = user ? (m ? 20 : 30) : 22, GH = innerWidth > 860 ? 80 : 62;
      var PR = crowd && user ? PAD + (m ? 64 : 84) : crowd || (n0 > (m ? 12 : 16) && metric === "rank") ? PAD + 22 : PAD; if (withP) PR = Math.max(PR, PAD + 14); function X(i) { return PAD + i * (W - PAD - PR) / (n - 1); }
      function V(x) { return user ? x.u : x.r; }
      var vs = []; pp.forEach(function (r) { r.forEach(function (x) { if (V(x)) vs.push(V(x)); }); });
      var lo = Math.min.apply(null, vs.concat([1e9])), hi = Math.max.apply(null, vs.concat([0])), sp = user ? Math.max(1, hi - lo) : Math.max(4, hi - lo);
      function Y(v) { return user ? 20 + (1 - (v - lo) / sp) * (GH - 4) : 18 + (v - lo) / sp * GH; }
      function F(v) { return user ? man(v) : v; }
      function pct(r, i) { if (!user) return ""; for (var k = i - 1; k >= 0; k--) if (V(r[k])) { var d = (V(r[i]) - V(r[k])) / V(r[k]) * 100; return " " + (d > 0 ? "+" : d < 0 ? "−" : "±") + Math.abs(d).toFixed(1) + "%"; } return ""; }   // 확대돼 보여도 실제 크기를 알 수 있게
      function lastV(r) { for (var q2 = r.length - 1; q2 >= 0; q2--) if (V(r[q2]) && !r[q2].pred) return q2; return -1; }   // 마지막 날 값이 아직 없으면 그 전날
      function lab(i, r) {   // 숫자를 적을지: 많으면 마지막 날·누른 날만
        if (i === tipI) return !tap;   // 누른 날 숫자는 그래프 아래 줄에
        if (crowd) return i === lastV(r);
        if (few) { var bi = -1; r.forEach(function (y, k) { var v = V(y); if (v && (bi < 0 || (user ? v > V(r[bi]) : v < V(r[bi])))) bi = k; }); return i === 0 || i === lastV(r) || i === bi; }
        return true;
      }
      var g = "", bare = tap;   // 숫자가 줄어들면 오른쪽에 축
      if (!day) p.forEach(function (x, i) { if (x.hh >= 1 && x.hh <= 6) g += '<rect x="' + (X(i) - (W - PAD - PR) / (n - 1) / 2) + '" y="6" width="' + (W - PAD - PR) / (n - 1) + '" height="' + (GH + 30) + '" fill="rgba(var(--fg-rgb, 255, 255, 255),.045)"/>'; });
      if (!day) [24, 48].forEach(function (b) { var i = n - 1 - b; if (i > 0) g += '<line x1="' + X(i) + '" x2="' + X(i) + '" y1="4" y2="' + (GH + 36) + '" stroke="#8a8a92" stroke-dasharray="3 3" stroke-width="1"/><text x="' + (X(i) + 4) + '" y="13" font-size="9.5" fill="#8a8a92">' + b + "시간 전</text>"; });
      if (bare && !user && !crowd) [lo, Math.round((lo + hi) / 2), hi].filter(function (v, k, a) { return a.indexOf(v) === k; }).forEach(function (v) { g += '<text x="' + (W - 2) + '" y="' + (Y(v) + 3.5) + '" text-anchor="end" font-size="9.5" fill="#8a8a92">' + v + "</text>"; });
      p.forEach(function (x, i) {
        g += '<line x1="' + X(i) + '" x2="' + X(i) + '" y1="8" y2="' + (GH + 34) + '" style="stroke:rgba(var(--fg-rgb, 255, 255, 255),' + (i === tipI ? ".28" : ".06") + ')"/>';
        g += '<text x="' + X(i) + '" y="' + (GH + 52) + '" text-anchor="middle" font-size="' + (m ? 9.5 : 11) + '" fill="' + (i >= NR ? "#1fbf5c" : "#8a8a92") + '">' + (i <= NR && ((NR - i) % (few ? step : m && view !== "day" ? 2 : 1)) && i !== tipI ? "" : x.l) + "</text>";
      });
      // 위 선은 숫자를 위에, 아래 선은 아래에 (두 곡일 때)
      var av = function (r) { var v = r.map(V).filter(Boolean); return v.length ? v.reduce(function (a, b) { return a + b; }) / v.length : 0; };
      var mainUp = L === 2 ? (user ? av(p) >= av(qs[0]) : av(p) <= av(qs[0])) : true;
      var out = "", ends = [];
      qs.forEach(function (q, k) {
        var c = live ? "#8a8a92" : CC[k], ln = "", pv = null, t = "", off = L === 2 ? (mainUp ? 15 : -8) : -8;
        q.forEach(function (x, i) {
          if (!V(x)) return;
          ln += (pv === i - 1 ? "L" : "M") + X(i).toFixed(1) + " " + Y(V(x)).toFixed(1); pv = i;
          if (crowd && i === lastV(q)) { ends.push({ y: Y(V(x)), c: c, v: F(V(x)), p: pct(q, i) }); t += '<circle cx="' + X(i) + '" cy="' + Y(V(x)) + '" r="3" fill="' + c + '"/>'; return; }
          if (live && V(x) === V(p[i])) return;   // 같은 순위면 초록 상자만
          t += '<circle cx="' + X(i) + '" cy="' + Y(V(x)) + '" r="3" fill="' + c + '"/>' + (lab(i, q) ? '<text x="' + X(i) + '" y="' + (Y(V(x)) + off) + '" text-anchor="middle" font-size="' + (m ? 9.5 : 11) + '" font-weight="700" fill="' + c + '">' + F(V(x)) + "</text>" : "");
        });
        out += '<path d="' + ln + '" fill="none" stroke="' + c + '" stroke-width="2" stroke-dasharray="4 3"/>' + t;
      });
      // 고른 곡: 순위는 상자, 이용자수는 초록 선
      var ln = "", pv = null, t = "";
      p.forEach(function (x, i) {
        if (!V(x)) { if (x.has && !L) t += ""; return; }
        if (x.pred) {   // 예측: 현재에서 점선으로 이어요
          var pw = String(x.r).length * 6 + 8, px = p[i - 1];
          var dx = X(i) - X(i - 1), dy = Y(x.r) - Y(px.r), k = 1 - Math.min(pw / 2 / Math.abs(dx || 1e-9), 8.5 / Math.abs(dy || 1e-9), 1);   // 점선은 상자 가장자리에서 멈춰요
          t = '<path d="M' + X(i - 1).toFixed(1) + " " + Y(px.r).toFixed(1) + "L" + (X(i - 1) + dx * k).toFixed(1) + " " + (Y(px.r) + dy * k).toFixed(1) + '" fill="none" stroke="#1fbf5c" stroke-width="2" stroke-dasharray="4 3"/>' + t +   // 점선은 상자 뒤로
            '<rect x="' + (X(i) - pw / 2) + '" y="' + (Y(x.r) - 8.5) + '" width="' + pw + '" height="17" rx="5" fill="rgba(31,191,92,.14)" stroke="#1fbf5c" stroke-width="1.2"/><text x="' + X(i) + '" y="' + (Y(x.r) + 3.8) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1fbf5c">' + x.r + "</text>";
          return;
        }
        ln += (pv === i - 1 ? "L" : "M") + X(i).toFixed(1) + " " + Y(V(x)).toFixed(1); pv = i;
        var last = i === NR;
        if (user && crowd && i === lastV(p)) { ends.push({ y: Y(x.u), c: "#1fbf5c", v: man(x.u), p: pct(p, i) }); t += '<circle cx="' + X(i) + '" cy="' + Y(x.u) + '" r="4.5" fill="#1fbf5c"/>'; }
        else if (user) t += '<circle cx="' + X(i) + '" cy="' + Y(x.u) + '" r="' + (last || i === tipI ? 4.5 : 3.5) + '" fill="#1fbf5c"/>' + (lab(i, p) ? '<text x="' + X(i) + '" y="' + (Y(x.u) + (mainUp ? -8 : 16)) + '" text-anchor="middle" font-size="' + (m ? 9 : 11) + '" font-weight="700" fill="#1fbf5c">' + man(x.u) + (day && i === lastV(p) ? pct(p, i) : "") + "</text>" : "");
        else if ((!crowd && !few) || lab(i, p)) { var w = String(x.r).length * 6 + 8; t += '<rect x="' + (X(i) - w / 2) + '" y="' + (Y(x.r) - 8.5) + '" width="' + w + '" height="17" rx="5" fill="' + (last || L > 1 ? "#1fbf5c" : "#6b6b73") + '"/><text x="' + X(i) + '" y="' + (Y(x.r) + 3.8) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">' + x.r + "</text>"; }
        else t += '<circle cx="' + X(i) + '" cy="' + Y(x.r) + '" r="3.5" fill="' + (L > 1 ? "#1fbf5c" : "#6b6b73") + '"/>';
      });
      out += '<path d="' + ln + '" fill="none" stroke="' + (user || L > 1 ? "#1fbf5c" : "#8a8a92") + '" stroke-width="' + (user || L > 1 ? 2.2 : 1.6) + '"/>' + t;
      if (ends.length) {   // 겹치면 위아래로 벌려요
        ends.sort(function (a, b) { return a.y - b.y; });
        var my0 = -99, gap = 12;
        ends.forEach(function (e, k) { var ty = e.y + 4; if (Math.abs(ty - my0) < gap) ty = my0 + (ty >= my0 ? gap : -gap); if (k && ty - ends[k - 1].ty < gap) ty = ends[k - 1].ty + gap; e.ty = ty; out += '<text x="' + (X(n - 1) + 9) + '" y="' + ty + '" text-anchor="start" font-size="' + (m ? 9.5 : 11) + '" font-weight="700" fill="' + e.c + '">' + e.v + (e.p ? '<tspan font-weight="500" font-size="' + (m ? 8.5 : 10) + '"> ' + e.p + "</tspan>" : "") + "</text>"; });
      }
      out += '<line class="pk-cur" x1="0" x2="0" y1="6" y2="' + (GH + 36) + '" stroke="#8a8a92" stroke-width="1.2" visibility="hidden"/>';
      var names = live ? [{ t: "최근 " + span + (day ? "일" : "시간") }].concat(tc ? [{ t: day ? "지난주 같은 요일" : wk(tc / 24) + " 같은 시간" + " (" + +shift(date, -tc / 24).slice(5, 7) + "." + +shift(date, -tc / 24).slice(8) + ")" }] : []) : [s].concat(cmps.map(function (c) { return pickJ.songs[c] || {}; })), cols = ["#1fbf5c"].concat(live ? ["#8a8a92"] : CC);
      SC = { W: W, c: p.map(function (x, i) { return [X(i), x.pred ? "다음 시간 예측" : (x.f || x.l), pp.map(function (r, k) { var v = r[i] && V(r[i]); return [cols[k], live ? (k ? (day || tc === 168 ? "일주일 전" : tc === 24 ? "하루 전" : wk(tc / 24)) : user ? (day ? "이용자" : "시간 평균") : "순위") : esc(names[k].t), v ? v.toLocaleString() + (user ? "명" : "위") : "–"]; })]; }) };   // 손대면 세로선 + 그 시간 숫자
      var tip = "";
      var now = p[NR].r;
      var head = "", ord = null;
      function vsRow(o, val, note) {   // 앨범 줄 · 곡 이름 아래 숫자 · ⓘ 설명
        var any = o.some(function (x) { return val(x); });
        return '<div class="vs-row" style="--k:' + o.length + '">' + o.map(function (x, i) {
          var gap = i && val(o[i - 1]) && val(x) ? '<em class="vs-gap">' + gapTxt(val(o[i - 1]), val(x)) + "</em>" : "";
          return '<span class="vs-c" style="--cc:' + (x.k ? CC[x.k - 1] : "#1fbf5c") + '"><i style="background-image:url(&quot;' + esc(x.s.img) + '&quot;)"><b>' + (x.r || "-") + "</b></i>" + gap + "<small>" + esc(x.s.t) + "</small>" + (any ? '<small class="vs-n">' + (val(x) ? val(x).toLocaleString() + "명" : "–") + "</small>" : "") + "</span>";
        }).join("") + "</div>" + (any ? '<p class="vs-cap"><i>i</i>' + note + "</p>" : "");
      }
      if (!live) {
        ord = [id].concat(cmps).map(function (x, k) { return { id: x, k: k, s: pickJ.songs[x] || {}, r: pp[k][n - 1].r, u: (pp[k].filter(function (x) { return x.u; }).pop() || {}).u }; }).sort(function (a, b) { return (a.r || 999) - (b.r || 999); });
        head = '<div class="vs-wrap">' + vsRow(ord, function (x) { return day ? x.u : 0; }, day ? "일간 이용자 수 · 사이 숫자는 두 곡 차이" : "지금 듣는 사람") + "</div>";
      }
      pk.innerHTML = (head ? head : '<div class="pk-hd"><i style="background-image:url(&quot;' + esc(s.img) + '&quot;)"></i><span class="pk-t"><b>' + esc(s.t) + "</b><span>" + esc(s.a) + '</span></span><span class="pk-now">' + (now ? "<b>" + now + "<i>위</i></b>" : "<b>-</b>") + '<small class="pk-live">' + (view === "day" ? "일간" : +hour + "시") + "</small></span></div>") +
        (head ? "" : '<p class="pk-gap' + (!day && isNow ? " rs" : "") + '"></p>' + bestOf(hb, now)) +
        '<p class="pk-sec">' + ('<select class="pk-sel" data-k="metric" aria-label="항목">' + (day ? [["rank", m ? "순위" : "일간 순위"], ["user", m ? "이용자수" : "일간 이용자수"]] : [["rank", m ? "순위" : view === "hot" ? "HOT100 순위" : "TOP100 순위"], ["user", "듣는 사람"]]).map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === metric ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>") + (!live ? "" : '<select class="pk-sel" data-k="tcmp" aria-label="비교">' + (day ? [[7, m ? "지난주와" : "지난주와 비교"], [0, "비교 안 함"]] : [1, 2, 3, 4, 5, 6, 7].map(function (k) { return [k * 24, wk(k) + (k === 1 || k === 7 ? "와" : "과") + (m ? "" : " 비교")]; }).concat([[0, "비교 안 함"]])).map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === tc ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>") + '<select class="pk-sel" data-k="span" aria-label="기간">' + (view === "day" ? [7, 14] : [12, 24, 48]).map(function (o) { return '<option value="' + o + '"' + (o === span ? " selected" : "") + ">" + (m ? "" : "최근 ") + o + (view === "day" ? "일" : "시간") + "</option>"; }).join("") + '</select>' + ('<span style="margin-left:auto;display:flex;gap:6px">' + (cmps.length && !picking ? '<button type="button" class="pk-vs">비교 해제</button>' : "") + (s.j || day ? '<button type="button" class="pk-more">자세히</button>' : "") + "</span>") + "</p>" +
        '<div class="pk-g"><svg class="pk-svg" viewBox="0 0 ' + W + " " + (GH + 58) + '" role="img" aria-label="순위 추이">' + g + out + "</svg></div>" + (user && !day && vs.length < 2 ? '<p class="vs-note" style="margin-top:4px">듣는 사람은 매시간 모으고 있어요. 기록이 쌓이면 그래프가 채워져요</p>' : "") + (day && p[n - 1].r && p[n - 1].u == null ? '<p class="vs-note" style="margin-top:4px">' + p[n - 1].l + " 이용자 수는 오후 3시쯤 채워져요</p>" : "") + tip +
        (names.length > 1 ? '<div class="pk-cmp' + (live ? " tm" : "") + '">' + names.map(function (x, k) { return '<span class="pk-li">' + (live ? '<i style="background:' + cols[k] + '"></i>' : '<i class="lg-img" style="background-image:url(&quot;' + esc(x.img) + '&quot;)"></i>') + "<b>" + esc(x.t) + "</b>" + (live ? "" : '<i class="lg-dot" style="background:' + cols[k] + '"></i>') + (live ? "" : '<button type="button" class="pk-cx" data-cx="' + (k - 1) + '" aria-label="비교에서 빼기"' + (k ? "" : ' data-main="1"') + ">×</button>") + "</span>"; }).join("") + "</div>" : "") +
        (picking ? '<p class="pk-wait">목록에서 곡을 눌러 고르고, 아래 "비교하기"를 눌러 주세요 (최대 4곡)</p>' : "") +
        '<div class="pk-foot"><button type="button" class="pk-back">목록으로 ↓</button>' + (!picking && cmps.length < 3 ? '<button type="button" class="pk-add">' + (cmps.length ? "＋ 곡 추가" : "＋ 다른 곡과 비교") + "</button>" : "") + "</div>";
      [].forEach.call(box.querySelectorAll(".mh-r"), function (b) { var k = cmps.indexOf(b.dataset.id); b.classList.toggle("pick", b.dataset.id === id); b.classList.toggle("cmp", k >= 0); b.style.setProperty("--cc", k >= 0 ? CC[k] : ""); var si = sel.indexOf(b.dataset.id); b.classList.toggle("sel", si >= 0); if (si >= 0) b.setAttribute("data-n", si + 1); else b.removeAttribute("data-n"); });
      bar();
      var NOW = !day && date === today() && pickJ && pickJ.hours && Object.keys(pickJ.hours).sort().pop() === hour;   // 지난 시간을 볼 때는 "지금 듣는 사람" 안 보여요
      if (NOW) fetch(LIVE + "/song?id=" + id).then(function (r) { return r.json(); }).then(function (r) {
        var v = r.live, el = pk.querySelector(".pk-live"); if (!v || !el || my !== seqP) return;
        el.innerHTML = "지금 <em>" + v.n.toLocaleString() + "</em>명";
        yLine(id, v);
        var had = NOWN[id] && NOWN[id].h === date + " " + hour; NOWN[id] = { n: v.n, h: date + " " + hour };
        if (user && !had) { drawPick(); return; }
        var o = PRED[id]; PRED[id] = { p: v.p || 0, h: hour };
        if (v.p && (!o || o.p !== v.p || o.h !== hour) && !cmps.length && metric === "rank" && view !== "day") drawPick();   // 예측이 새로 오면 그래프에 넣어요
      }).catch(function () {});
      if (head && NOW) {
        var NN = {}, ps = [id].concat(cmps).map(function (x) { return fetch(LIVE + "/song?id=" + x).then(function (r) { return r.json(); }).then(function (r) { if (r.live) NN[x] = r.live.n; }).catch(function () {}); });
        Promise.all(ps).then(function () {   // 실시간: 순위순 그대로, 앨범 아래에 지금 듣는 사람만
          var w = pk.querySelector(".vs-wrap"); if (my !== seqP || !w) return;
          ord.forEach(function (x) { x.n = NN[x.id]; });
          w.innerHTML = vsRow(ord, function (x) { return x.n; }, "지금 듣는 사람").replace(/<em class="vs-gap">[^<]*<\/em>/g, "");
        });
      }
      if (!head && day) gapLine(id, my);   // 위·아래 곡 차이는 일간에서만
      [].forEach.call(pk.querySelectorAll(".pk-n"), function (el) {   // 비교 곡마다 지금 듣는 사람
        fetch(LIVE + "/song?id=" + el.dataset.id).then(function (r) { return r.json(); }).then(function (r) { if (r.live && my === seqP) el.textContent = r.live.n.toLocaleString() + "명"; }).catch(function () {});
      });
    });
  }
  var seqP = 0, SC = null;
  function scrub(e) {   // 그래프에 손이나 마우스를 대면 가장 가까운 시간에 세로선
    var g = e.target.closest && e.target.closest(".pk-g"); if (!g || !SC) return;
    var sv = g.querySelector("svg"), r = sv.getBoundingClientRect(), q = g.getBoundingClientRect(), k = r.width / SC.W, x = (e.clientX - r.left) / k, best = null;
    SC.c.forEach(function (o) { if (!best || Math.abs(o[0] - x) < Math.abs(best[0] - x)) best = o; }); if (!best) return;
    var ln = sv.querySelector(".pk-cur"); ln.setAttribute("x1", best[0]); ln.setAttribute("x2", best[0]); ln.setAttribute("visibility", "visible");
    var t = g.querySelector(".pk-tp"); if (!t) { t = document.createElement("p"); t.className = "pk-tp"; g.appendChild(t); }
    t.innerHTML = "<b>" + best[1] + "</b>" + best[2].map(function (s) { return '<span><i style="background:' + s[0] + '"></i><u>' + s[1] + "</u><em>" + s[2] + "</em></span>"; }).join(""); t.hidden = false;
    var px = r.left - q.left + best[0] * k, w = t.offsetWidth; t.style.left = Math.max(0, px + 12 + w < q.width ? px + 12 : px - 12 - w) + "px";
  }
  function unscrub(e) {
    var g = pk.querySelector(".pk-g"); if (!g || (e && e.type === "pointerout" && (e.pointerType === "touch" || (e.relatedTarget && g.contains(e.relatedTarget))))) return;
    var ln = g.querySelector(".pk-cur"), t = g.querySelector(".pk-tp"); if (ln) ln.setAttribute("visibility", "hidden"); if (t) t.hidden = true;
  }
  pk.addEventListener("pointermove", scrub); pk.addEventListener("pointerdown", scrub); pk.addEventListener("pointerout", unscrub);
  document.addEventListener("pointerdown", function (e) { if (!e.target.closest || !e.target.closest(".pk-g")) unscrub(); });
  function gapTxt(a, b) { var d = a - b, f = function (v) { return v >= 1e4 && innerWidth < 600 ? man(v) : v.toLocaleString(); }; return d === 0 ? "같음" : '<span class="ga">‹</span>' + f(Math.abs(d)) + '<span class="ga">›</span>'; }   // 화살표는 가늘고 옅게
  // 일간 기준 위·아래 곡과의 데일리 감상자 차이
  function gapLine(id, my) {
    (day0() ).then(function (l) {
      if (!l || my !== seqP) return;
      return dy(l).then(function (j) {
        var el = pk.querySelector(".pk-gap"); if (!j || !el || my !== seqP) return;
        var rows = j.rows.slice().sort(function (a, b) { return a[1] - b[1]; }), i = rows.map(function (x) { return x[0]; }).indexOf(id); if (i < 0 || !rows[i][2]) return;
        var me = rows[i], up = rows[i - 1], dn = rows[i + 1], md = +l.slice(5, 7) + "/" + +l.slice(8);
        el.innerHTML = (up && up[2] ? '위 곡과 <b class="up">' + (up[2] - me[2]).toLocaleString() + "명</b> 차" : "") + (up && up[2] && dn && dn[2] ? " · " : "") + (dn && dn[2] ? '아래 곡과 <b class="dn">' + (me[2] - dn[2]).toLocaleString() + "명</b> 차" : "");
      });
    });
  }
  function day0() { return last(); }
  function stamp(t) { (window.stDates = window.stDates || {}).m100 = t; if (window.stRender && location.hash === "#top100") document.getElementById("stDate").textContent = t; }

  // 실시간
  function drawLive() {
    var me = ++seq;
    (date ? Promise.resolve() : hr(today()).then(function (j) { date = hours(j).length ? today() : shift(today(), -1); })).then(function () { return Promise.all([hr(date), hr(shift(date, -1)), hr(today()), view === "hot" ? load("melon100", date) : null, lis(date), lis(shift(date, -1)), date === today() ? nowL() : null]); }).then(function (a) {
      if (me !== seq) return;
      var j = a[0], h = hours(j);
      $(".mh-d").textContent = dlb(date);
      if (!h.length) { nv[0].disabled = date <= st0(); nv[1].disabled = date >= today(); $(".mh-h").textContent = ""; noPk(); box.innerHTML = view === "hot" && date <= HOT0 ? '<p class="lv-empty">HOT100은 이제 막 모으기 시작했어요. 다음 정각이 지나면 보여요.</p>' : '<p class="lv-empty">이 날짜는 기록이 없어요.</p>'; return; }
      if (hour === "last" || hour === null) hour = h[h.length - 1]; else if (hour === "first") hour = h[0]; else if (h.indexOf(hour) < 0) hour = h[h.length - 1];
      var i = h.indexOf(hour), ph = hours(a[1]);
      $(".mh-h").textContent = " " + +hour + "시";
      nv[0].disabled = date <= st0() && !i; nv[1].disabled = i === h.length - 1 && (date >= today() || (date === shift(today(), -1) && !hours(a[2]).length));
      stamp(date.slice(5).replace("-", ".") + " " + hour + ":00 기준");
      var tp = view === "hot" && a[3] && a[3].hours[hour] ? map(a[3].hours[hour]) : null;   // HOT100: 오른쪽에 같은 시간 TOP100 순위
      // 듣는 사람: 지금 시간은 10분마다 모은 숫자, 지난 시간은 그 시간 30분쯤 숫자
      var end = i === h.length - 1 && date === today(), lh = a[4] && a[4].h, o = lh && lh[hour];
      if (end) { if (a[6] && Date.now() - Date.parse(a[6].t.replace(" ", "T") + ":00+09:00") < 72e5) o = { t: a[6].t.slice(11), n: a[6].n }; else if (!o) o = i ? lh && lh[h[i - 1]] : a[5] && a[5].h && a[5].h["23"]; }
      LN = o ? o.n : null; LT = !o ? "" : o.c ? +o.t.slice(0, 2) + "시 평균" : t10(o.t); AT_END = end;
      list(j, j.hours[hour], i ? j.hours[h[i - 1]] : ph.length ? a[1].hours[ph[ph.length - 1]] : null, function (x, p) {
        if (LN) return "<b>" + HP + (LN[x[0]] ? LN[x[0]].toLocaleString() + "명" : "–") + '</b><small class="lk">' + (view === "hot" ? (tp ? "TOP100 " + (tp[x[0]] ? tp[x[0]][1] + "위" : "밖") : "") : x[2] == null ? "" : "<em>♥</em> " + man(x[2]) + (p && p[2] != null ? " " + sm(x[2] - p[2]) : "")) + "</small>";
        if (view === "hot") return !tp ? "" : tp[x[0]] ? "<small>TOP100</small><b>" + tp[x[0]][1] + "위</b>" : "<small>TOP100</small><b>밖</b>";
        return x[2] == null ? "" : "<b><em>♥</em> " + man(x[2]) + "</b>" + (p && p[2] != null ? sm(x[2] - p[2]) : "");
      });
    });
  }
  // 일간
  function last() {
    var a = shift(today(), -1), b = shift(a, -1);
    return dy(a).then(function (j) { return j ? a : dy(b).then(function (k) { return k ? b : null; }); });
  }
  function drawDay() {
    var me = ++seq;
    last().then(function (l) {
      if (me !== seq) return;
      dLast = l;
      if (!l) { $(".mh-d").textContent = "일간"; nv[0].disabled = nv[1].disabled = true; noPk(); box.innerHTML = '<p class="lv-empty">일간 기록을 모으는 중이에요.</p>'; stamp(""); return; }
      dd = dd || l; $(".mh-d").textContent = dlb(dd);
      nv[0].disabled = dd <= DAY0; nv[1].disabled = dd >= l;
      stamp(dd.slice(5).replace("-", ".") + " 일간 차트");
      return Promise.all([dy(dd), dy(shift(dd, -1))]).then(function (a) {
        if (me !== seq) return;
        if (!a[0]) { noPk(); box.innerHTML = '<p class="lv-empty">이 날짜는 기록이 없어요.</p>'; return; }
        list(a[0], a[0].rows, a[1] && a[1].rows, function (x, p) { return "<b>" + (x[2] ? x[2].toLocaleString() + "명" : "-") + "</b>" + (p && p[2] && x[2] ? sm(x[2] - p[2]) : ""); });
      });
    });
  }
  function draw() {
    $(".mh-h").hidden = view === "day";
    [].forEach.call($(".mx-seg").children, function (b) { b.setAttribute("aria-pressed", b.dataset.v === view); });
    if (view === "day") drawDay(); else drawLive();
  }

  // 열어 둔 채로 정각이 지나면 (3분쯤부터) 새 순위를 알아서 받아요. 이번 시간 순위가 올 때까지 5분마다 다시 확인
  var tryAt = 0;
  setInterval(function () {   // 곡 그래프를 열어 둔 동안 1분마다 "지금 ○명"과 예측 순위를 새로 받아요
    if (location.hash !== "#top100" || document.hidden || !pick || pk.hidden || view === "day") return;
    if (!(date === today() && pickJ && pickJ.hours && Object.keys(pickJ.hours).sort().pop() === hour)) return;
    var id = pick, h = hour;
    fetch(LIVE + "/song?id=" + id).then(function (r) { return r.json(); }).then(function (r) {
      var v = r.live, el = pk.querySelector(".pk-live"); if (!v || id !== pick || h !== hour) return;
      if (el) el.innerHTML = "지금 <em>" + v.n.toLocaleString() + "</em>명";
      yLine(id, v);
      var o = PRED[id]; PRED[id] = { p: v.p || 0, h: h };
      if ((v.p || 0) !== (o && o.h === h ? o.p : 0) && !cmps.length && metric === "rank") drawPick();
    }).catch(function () {});
  }, 6e4);
  setInterval(function () {
    if (location.hash !== "#top100" || document.hidden || view === "day" || picking || Date.now() - tryAt < 4e4) return;   // 정각 지나 1분부터 40초마다 확인
    var k = kst(), t = k.slice(0, 10), H = k.slice(11, 13);
    if (+k.slice(14, 16) < 1) return;
    var c = C[dir() + t];
    (c ? c.p : Promise.resolve(null)).then(function (j0) {
      var h0 = hours(j0), last = h0[h0.length - 1];
      var late = view === "hot" && +k.slice(14, 16) < 30, old = last && JSON.stringify(j0.hours[last]);   // HOT100은 정각보다 몇 분 늦게 바뀌어서 30분까지는 다시 확인
      if (last === H && !late) return;   // 이미 이번 시간 순위가 있어요
      tryAt = Date.now();
      return Promise.resolve(date ? hr(date) : null).then(function (jd) {
        var hd = hours(jd), at = !date || hour === hd[hd.length - 1];   // 맨 마지막 시간을 보고 있었나
        delete C[dir() + t];
        return hr(t).then(function (j) {
          var h = hours(j); if (!h.length || (h[h.length - 1] === last && (!late || JSON.stringify(j.hours[last]) === old))) return;
          if (at) { date = t; hour = "last"; }
          if (!picking && view !== "day") draw();
        });
      });
    });
  }, 3e4);

  // 곡 창 (정국 곡은 원래 있는 자세한 창)
  var ov = null;
  function close() { if (ov) { ov.remove(); ov = null; document.body.style.overflow = ""; } }
  function row(a, b, u, c) { return '<div class="dt-live"><span>' + a + "</span><b>" + b + "<i>" + u + "</i></b>" + (c ? "<em>" + c + "</em>" : "") + "</div>"; }
  function graph(j, id) {
    var pt = []; hours(j).forEach(function (h) { var x = map(j.hours[h])[id]; if (x) pt.push([+h, x[1]]); });
    if (!pt.length) return "";
    var hi = Math.max.apply(null, pt.map(function (p) { return p[1]; })) > 50 ? 100 : 50, g = "", d = "", m = innerWidth < 600, W = m ? 350 : 600;
    function X(a) { return 34 + a / 23 * (W - (m ? 78 : 90)); } function Y(v) { return 14 + (v - 1) / (hi - 1) * 150; }
    [1, .2, .4, .6, .8, 1].map(function (v, i) { return i ? v * hi : 1; }).forEach(function (v) { g += '<line x1="30" x2="' + (W - 40) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" style="stroke:rgba(var(--fg-rgb, 255, 255, 255),.1)"/><text x="24" y="' + (Y(v) + 3.5) + '" text-anchor="end" font-size="10.5" fill="#8a8a92">' + v + "</text>"; });
    for (var i = 0; i < 24; i += 3) g += '<text x="' + X(i) + '" y="186" text-anchor="middle" font-size="10.5" fill="#8a8a92">' + i + "시</text>";
    pt.forEach(function (p, i) { d += (i && p[0] - pt[i - 1][0] === 1 ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); });
    var e = pt[pt.length - 1];
    return '<svg class="dt-svg" viewBox="0 0 ' + W + ' 194" role="img" aria-label="시간별 순위 추이">' + g + '<path d="' + d + '" fill="none" stroke="#6fb1ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="' + X(e[0]) + '" cy="' + Y(e[1]) + '" r="4" fill="#6fb1ff"/><text x="' + (X(e[0]) + 9) + '" y="' + (Y(e[1]) + 4) + '" font-size="12.5" font-weight="800" fill="#6fb1ff">' + e[1] + "위</text></svg>";
  }
  // 일간 "자세히": 날짜별 순위 · 이용자수 표 (14일씩, 최근 날부터)
  function dayTable(id, s) {
    close();
    var my = ov = document.createElement("div"), body, n = 0;
    my.className = "dt-ov"; my.innerHTML = '<div class="dt-box" role="dialog" aria-modal="true" aria-label="' + esc(s.t) + ' 일간 이용자수"><button type="button" class="dt-x" aria-label="닫기">×</button><div class="dt-hero"><img src="' + esc(s.img) + '" alt=""><div><h3>' + esc(s.t) + '</h3><p class="dt-a">' + esc(s.a) + '</p></div></div><p class="dt-sec">일간 이용자수 추이</p><table class="dyt"><thead><tr><th>날짜</th><th>순위</th><th>이용자수</th><th>전날보다</th></tr></thead><tbody></tbody></table><button type="button" class="dyt-m" hidden>이전 기록 더 보기</button></div>';
    document.body.appendChild(my); document.body.style.overflow = "hidden"; body = my.querySelector("tbody");
    my.onclick = function (e) { if (e.target === my || e.target.closest(".dt-x")) close(); else if (e.target.closest(".dyt-m")) more(); };
    function more() {
      last().then(function (l) {
        var ds = []; for (var i = n; i <= n + 14; i++) ds.push(l ? shift(l, -i) : ""); n += 14;
        return Promise.all(ds.map(function (d) { return d && d >= DAY0 ? dy(d) : null; }).concat([s.j ? rep() : null])).then(function (a) {
          if (ov !== my) return;
          var own = ((((a.pop() || {}).songs || {})[id]) || {}).daily || {};   // 정국 곡은 차트 밖이어도 따로 받은 이용자수가 있어요 (받은 날짜 = 다음 날)
          function users(i) { var x = a[i] ? map(a[i].rows)[id] : null, o = ds[i] ? own[shift(ds[i], 1)] : null; return (x && x[2]) || (o && o.u) || (a[i] && a[i].out && a[i].out[id]) || null; }
          for (var i = 0; i < 14 && ds[i] >= DAY0; i++) {
            var x = a[i] ? map(a[i].rows)[id] : null, u = users(i), pu = users(i + 1), g = u && pu ? u - pu : null, w = new Date(ds[i] + "T00:00:00Z").getUTCDay();
            body.insertAdjacentHTML("beforeend", "<tr" + (u ? ' data-u="' + u + '"' : "") + (ds[i] === l ? ' class="d0"' : ds[i] === shift(l, -7) ? ' class="d7"' : "") + "><td>" + ds[i].slice(5).replace("-", ".") + " <small>" + "일월화수목금토"[w] + "</small>" + (ds[i] === l ? "<em>최근</em>" : ds[i] === shift(l, -7) ? "<em>1주 전</em>" : "") + "</td><td>" + (x ? x[1] + "위" : '<small>' + (a[i] ? "차트 밖" : "기록 없음") + "</small>") + "</td><td><b>" + (u ? u.toLocaleString() + "명" : "–") + '</b></td><td class="' + (g > 0 ? "up" : g < 0 ? "dn" : "") + '">' + (g == null ? "–" : g > 0 ? "▲" + g.toLocaleString() : g < 0 ? "▼" + (-g).toLocaleString() : "같음") + "</td></tr>");
          }
          my.querySelector(".dyt-m").hidden = !(ds[14] >= DAY0);
          if (!(ds[14] >= DAY0)) while (body.rows.length > 1 && !body.lastChild.dataset.u && !body.lastChild.previousSibling.dataset.u) body.lastChild.remove();   // 차트에 들어오기 전 날은 한 줄만
          var tr = [].slice.call(body.querySelectorAll("tr[data-u]")), mx = Math.max.apply(null, tr.map(function (e) { return +e.dataset.u; }));   // 가장 많았던 날
          tr.forEach(function (e) { e.classList.toggle("mx", tr.length > 1 && +e.dataset.u === mx); });
        });
      });
    }
    more();
  }
  function open(id, s) {
    if (s.j && window.mxOpen) { window.mxOpen(id, undefined, "m100"); if (document.querySelector(".dt-ov")) return; }
    close();
    var day = view === "day", gd = day ? dd : date, my = ov = document.createElement("div");
    my.className = "dt-ov"; my.innerHTML = '<div class="dt-box" role="dialog" aria-modal="true" aria-label="' + esc(s.t) + '"><button type="button" class="dt-x" aria-label="닫기">×</button></div>';
    document.body.appendChild(my); document.body.style.overflow = "hidden";
    my.onclick = function (e) { if (e.target === my || e.target.closest(".dt-x")) close(); };
    last().then(function (l) { return Promise.all([hr(gd), day ? dy(dd) : null, l ? dy(l) : null, l ? dy(shift(l, -1)) : null]); }).then(function (a) {
      if (ov !== my) return;
      var h = day ? hours(a[0]).pop() : hour, x = a[0] && h ? map(a[0].hours[h])[id] : null, y = day && a[1] ? map(a[1].rows)[id] : null;
      var u = a[2] ? map(a[2].rows)[id] : null, pu = a[3] ? map(a[3].rows)[id] : null, g = graph(a[0], id);
      function st(n, v) { return '<div class="dt-st"><small>' + n + "</small><b>" + v + "</b></div>"; }
      my.firstChild.insertAdjacentHTML("beforeend", '<div class="dt-hero"><img src="' + esc(s.img) + '" alt=""><div><h3>' + esc(s.t) + '</h3><p class="dt-a">' + esc(s.a) + "</p></div></div>" +
        '<div class="dt-stats">' + (y ? st("일간", y[1] + "<i>위</i>") : "") + (x ? st("TOP100 · " + +h + "시", x[1] + "<i>위</i>") + (x[2] != null ? st("좋아요", x[2].toLocaleString()) : "") : "") + "</div>" +
        (u && u[2] ? row("데일리 감상자", u[2].toLocaleString(), "명", pu && pu[2] ? "전날보다 " + sg(u[2] - pu[2]) : "") : "") +
        (g ? '<p class="dt-sec">' + +gd.slice(5, 7) + "/" + +gd.slice(8) + " 시간별 순위</p>" + g : ""));
      fetch(LIVE + "/song?id=" + id).then(function (r) { return r.json(); }).then(function (r) {
        var v = r.live; if (!v || ov !== my) return;
        my.querySelector(".dt-stats").insertAdjacentHTML("afterend", row("지금 듣는 사람", v.n.toLocaleString(), "명", v.at.slice(11) + " 기준") + (v.p ? row((+v.at.slice(11, 13) + 1) % 24 + "시 예측", v.p, "위", v.at.slice(14) + "분 예측") : ""));
      }).catch(function () {});
    });
  }

  root.addEventListener("change", function (e) {
    var t = e.target; if (!t.classList.contains("pk-sel")) return;
    if (t.dataset.k === "metric") metric = t.value; else if (t.dataset.k === "tcmp") { if (view === "day") dcmp = +t.value; else tcmp = +t.value; } else span = +t.value;
    tipI = -1; drawPick();
  });
  $(".mh-q input").addEventListener("input", function (e) {
    var q = nm(e.target.value); if (q === Q) return; Q = q;
    if (LAST) list(LAST[0], LAST[1], LAST[2], LAST[3], true);
  });
  $(".mh-q input").addEventListener("keydown", function (e) { if (e.key === "Enter") e.target.blur(); });
  root.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || b.disabled) return;
    if (b.dataset.v || b.dataset.mv) shut();
    if (b.dataset.v) { if (b.dataset.v !== view) { sel = []; marks(); bar(); picking = false; view = b.dataset.v; if (view === "hot" && date && date < HOT0) { date = null; hour = null; }   // 비교 중인 곡은 그대로 두고 TOP100↔일간만 바꿔요
      try { sessionStorage.setItem("jkM100View", view); } catch (e) {}
      window.m100View = view; if (window.stRender && location.hash === "#top100") window.stRender(); metric = "rank"; span = view === "day" ? 7 : 12; tipI = -1; draw(); } return; }
    if (b.classList.contains("mh-jk")) { only = !only; b.setAttribute("aria-pressed", only); draw(); return; }
    if (b.dataset.mv) {
      var n = +b.dataset.mv;
      if (view === "day") { dd = shift(dd, n); draw(); return; }
      hr(date).then(function (j) { var h = hours(j), i = h.indexOf(hour) + n; if (h[i]) hour = h[i]; else { date = shift(date, n); hour = n > 0 ? "first" : "last"; } draw(); });
      return;
    }
    if (b.classList.contains("pk-more")) { var q = pick; if (view === "day") { dayTable(q, (pickJ && pickJ.songs[q]) || {}); return; } hr(date).then(function (j) { open(q, j.songs[q] || {}); }); return; }
    if (b.classList.contains("pk-add")) { OFFER = false; picking = true; sel = sel0(); marks(); bar(); drawPick(); var ra = box.querySelector('.mh-r[data-id="' + pick + '"]'); if (ra) ra.scrollIntoView({ behavior: "smooth", block: "center" }); return; }   // 목록에서 곡 고르기 시작
    if (b.classList.contains("pk-back")) { var rw = box.querySelector('.mh-r[data-id="' + pick + '"]'); if (rw) rw.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    if (b.classList.contains("vs-i")) { var nt = b.nextElementSibling; nt.hidden = !nt.hidden; return; }
    if (b.classList.contains("pk-vs") && cmps.length && !picking) { cmps = []; tipI = -1; drawPick(); return; }   // 비교 해제
    if (b.classList.contains("pk-vs")) { OFFER = false; picking = !picking; sel = picking ? sel0() : []; marks(); bar(); drawPick(); return; }
    if (b.classList.contains("pk-cx")) { if (b.dataset.main) { if (cmps.length) pick = cmps.shift(); } else cmps.splice(+b.dataset.cx, 1); tipI = -1; drawPick(); return; }   // 정국 곡도 뺄 수 있어요
    if (false) { pick = b.dataset.id; tipI = -1; drawPick(); if (pk.getBoundingClientRect().top < 0 || pk.getBoundingClientRect().bottom > innerHeight) pk.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (b.dataset.id) {   // 평소: 그 곡 그래프 · 비교 고르는 중: 체크 (최대 4곡) → 아래 "그래프 비교"
      var nid = b.dataset.id;
      if (picking) { var k = sel.indexOf(nid); if (k >= 0) sel.splice(k, 1); else if (sel.length < 4) sel.push(nid); marks(); bar(); return; }   // "비교" 누른 뒤에만 체크 ①②③
      pick = nid; AUTO = false; cmps = []; tipI = -1; OFFER = false; bar(); drawPick();   // 비교는 차트 아래 "다른 곡과 비교" 버튼으로
      var rc = pk.getBoundingClientRect(); if (rc.top < 0 || rc.bottom > innerHeight) pk.scrollIntoView({ behavior: "smooth", block: "start" });
    }


  });
  // 달력 (실시간은 시간까지 한 번에)
  function shut() { if (cal) { cal.remove(); cal = null; lb.setAttribute("aria-expanded", "false"); } }
  function drawCal() {
    var day = view === "day", cur = day ? dd : date, lo = day ? DAY0 : st0(), hi = day ? dLast : today();
    (day ? Promise.resolve(null) : hr(cur)).then(function (j) {
      if (!cal) return;
      var y = +cm.slice(0, 4), m = +cm.slice(5, 7), n = new Date(Date.UTC(y, m, 0)).getUTCDate(), g = "", hh = hours(j);
      "일월화수목금토".split("").forEach(function (w) { g += "<small>" + w + "</small>"; });
      for (var i = new Date(cm + "-01T00:00:00Z").getUTCDay(); i > 0; i--) g += "<span></span>";
      for (i = 1; i <= n; i++) {
        var d = cm + "-" + (i < 10 ? "0" : "") + i;
        g += '<button type="button" data-d="' + d + '" aria-label="' + dlb(d) + '"' + (d < lo || d > hi ? " disabled" : "") + ' class="' + (d === cur ? "on" : "") + (d === today() ? " td" : "") + '">' + i + "</button>";
      }
      cal.innerHTML = '<div class="mh-ch"><b>' + y + "년 " + m + '월</b><button type="button" data-m="-1" aria-label="이전 달"' + (cm <= lo.slice(0, 7) ? " disabled" : "") + ">" + AR("M15 5l-7 7 7 7") + '</button><button type="button" data-m="1" aria-label="다음 달"' + (cm >= hi.slice(0, 7) ? " disabled" : "") + ">" + AR("M9 5l7 7-7 7") + '</button></div><div class="mh-cg">' + g + "</div>" +
        (day ? "" : '<div class="mh-ct"><small>시간</small><div>' + Array.apply(null, Array(24)).map(function (_, k) { var h = (k < 10 ? "0" : "") + k; return '<button type="button" data-h="' + h + '" aria-label="' + k + '시"' + (hh.indexOf(h) < 0 ? " disabled" : "") + (h === hour ? ' class="on"' : "") + ">" + k + "</button>"; }).join("") + "</div></div>");
    });
  }
  lb.addEventListener("click", function () {
    if (cal) { shut(); return; }
    if (view === "day" ? !dLast : !date) return;
    var x = $(".mh-nv").getBoundingClientRect().left, left = Math.min(0, document.documentElement.clientWidth - 312 - x);
    cal = document.createElement("div"); cal.className = "mh-cal"; cal.style.left = left + "px"; cal.setAttribute("role", "dialog"); cal.setAttribute("aria-label", "날짜 고르기");
    $(".mh-nv").appendChild(cal); lb.setAttribute("aria-expanded", "true");
    cm = (view === "day" ? dd : date).slice(0, 7);
    cal.addEventListener("click", function (e) {
      e.stopPropagation();
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.m) { cm = shift(cm + (b.dataset.m > 0 ? "-28" : "-01"), b.dataset.m > 0 ? 5 : -1).slice(0, 7); drawCal(); }
      else if (b.dataset.h) { hour = b.dataset.h; shut(); draw(); }
      else if (b.dataset.d && view === "day") { dd = b.dataset.d; shut(); draw(); }
      else if (b.dataset.d) { date = b.dataset.d; hr(date).then(function (j) { var h = hours(j); if (h.length && h.indexOf(hour) < 0) hour = h[h.length - 1]; draw(); drawCal(); }); }
    });
    drawCal();
  });
  document.addEventListener("pointerdown", function (e) { if (cal && !$(".mh-nv").contains(e.target)) shut(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (cal) shut(); else close(); } });
  function go() { if (location.hash === "#top100" && !on) { on = true; draw(); } }
  addEventListener("hashchange", go); go();
})();
