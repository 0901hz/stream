// 써클차트 시험: 데이터를 받아지는지, 어떤 모양인지 확인만 해요 (저장 안 함)
const PAGE = process.env.CIRCLE_PAGE, API = process.env.CIRCLE_API;
const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36" };

// 1) 차트 페이지가 데이터를 부를 때 쓰는 이름표 찾기
let html = "";
try { const r = await fetch(PAGE, { headers: UA }); html = await r.text(); console.log("page", r.status, html.length); } catch (e) { console.log("page fail", e.message); }
const i = html.indexOf("api/chart/album");
if (i >= 0) console.log("near:", html.slice(Math.max(0, i - 600), i + 900).replace(/\s+/g, " "));
for (const m of html.matchAll(/<script[^>]+src="([^"]+)"/g)) console.log("js:", m[1]);

// 2) 짐작한 이름표로 바로 요청
const tries = [
  { nationGbn: "T", termGbn: "week", hitYear: "2026", targetTime: "50", yearTime: "3", curUrl: "" },
  { nationGbn: "T", serviceGbn: "", termGbn: "week", hitYear: "2026", targetTime: "50", yearTime: "3" },
];
for (const p of tries) {
  try {
    const r = await fetch(API, { method: "POST", headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest", Referer: PAGE }, body: new URLSearchParams(p) });
    const t = await r.text();
    console.log("try", Object.keys(p).join(","), r.status, t.length, t.slice(0, 1200).replace(/\s+/g, " "));
  } catch (e) { console.log("try fail", e.message); }
}
