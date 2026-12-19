// 시험: 100위 밖이던 주의 판매도 누적(Total_CNT)에 더해지는지 확인해요 (저장 안 함)
// 11월 월간 "2026 누적"(11월 말까지)과, 12월 주간(49·50주차)에 안 든 앨범을 지금 다시 받은 누적을 비교해요
const PAGE = process.env.CIRCLE_PAGE, API = process.env.CIRCLE_API;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36";
const u = new URL(PAGE), CUR = u.host + u.pathname + "?" + u.search.slice(1);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(term, y, t) {
  const body = new URLSearchParams({ nationGbn: "T", termGbn: term, hitYear: String(y), targetTime: String(t).padStart(2, "0"), yearTime: "3", curUrl: CUR });
  const r = await fetch(API, { method: "POST", headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest", Referer: PAGE }, body });
  const j = await r.json(); await wait(400); return Object.values(j.List || {});
}
const key = (x) => x.seq_aoa || x.ALBUM_NAME + "|" + x.ARTIST_NAME;
const month = await get("month", 2026, 11);
console.log("11월 월간", month.length, "줄. 예:", month[0] && month[0].ALBUM_NAME, month[0] && month[0].Album_CNT, "/", month[0] && month[0].Total_CNT);
const nov = new Map(month.map((x) => [key(x), x]));
const dec = new Set(); for (const w of [49, 50]) (await get("week", 2026, w)).forEach((x) => dec.add(key(x)));
const seen = new Map(); for (const w of [44, 45, 46, 47, 48]) for (const x of await get("week", 2026, w)) if (!seen.has(key(x))) seen.set(key(x), { w, x });
let up = 0, same = 0, down = 0; const ex = [];
for (const [k, m] of nov) {
  if (dec.has(k) || !seen.has(k)) continue;   // 12월 주간에 든 앨범, 11월 주간에 없는 앨범은 빼요
  const now = +seen.get(k).x.Total_CNT, nm = +m.Total_CNT, d = now - nm;
  if (d > 0) up++; else if (d === 0) same++; else down++;
  if (ex.length < 15) ex.push(`${m.ALBUM_NAME} (${m.ARTIST_NAME}) | 11월말 누적 ${nm} → 지금(${seen.get(k).w}주차 줄) ${now} | 차이 ${d}`);
}
console.log("비교한 앨범: 늘어남", up, "· 같음", same, "· 줄어듦", down);
ex.forEach((s) => console.log(s));
