// 시험 4: 발매 뒤 10월까지 매주 100위 안에 들다가, 11·12월(45~50주차)에는 한 번도 안 든 앨범 (저장 안 함)
// 비교: 주간 단순 합 · 10월 월간 "2026 누적" · 11월 월간(있으면) · 지금 누적
const PAGE = process.env.CIRCLE_PAGE, API = process.env.CIRCLE_API;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36";
const u = new URL(PAGE), CUR = u.host + u.pathname + "?" + u.search.slice(1);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(term, y, t) {
  const body = new URLSearchParams({ nationGbn: "T", termGbn: term, hitYear: String(y), targetTime: String(t).padStart(2, "0"), yearTime: "3", curUrl: CUR });
  for (let i = 0; i < 3; i++) { try {
    const r = await fetch(API, { method: "POST", headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest", Referer: PAGE }, body });
    const j = await r.json(); await wait(350); return Object.values(j.List || {}); } catch (e) { await wait(1500); } }
  return [];
}
const key = (x) => x.seq_aoa || x.ALBUM_NAME + "|" + x.ARTIST_NAME;
const W = {}; for (let w = 1; w <= 50; w++) W[w] = await get("week", 2026, w);
const oct = new Map((await get("month", 2026, 10)).map((x) => [key(x), x]));
const nov = new Map((await get("month", 2026, 11)).map((x) => [key(x), x]));
const info = new Map();
for (let w = 1; w <= 50; w++) for (const x of W[w]) { const k = key(x); if (!info.has(k)) info.set(k, { x, weeks: [], cnt: {} }); const a = info.get(k); a.weeks.push(w); a.cnt[w] = +x.Album_CNT; a.last = x; }
let n = 0;
for (const [k, a] of info) {
  const first = a.weeks[0], last = a.weeks[a.weeks.length - 1];
  if (last > 44 || a.weeks.length !== last - first + 1 || !oct.has(k)) continue;   // 처음~마지막 주 빠짐없이, 44주차(10.25~10.31)까지만
  const sum = a.weeks.reduce((s, w) => s + a.cnt[w], 0), oc = +oct.get(k).Total_CNT, now = +a.last.Total_CNT, nv = nov.get(k);
  console.log(`${a.x.ALBUM_NAME} (${a.x.ARTIST_NAME}) | ${first}~${last}주차 매주 진입 | 주간 단순합 ${sum} | 10월말 누적 ${oc} | 11월 월간 ${nv ? nv.Album_CNT + " / 누적 " + nv.Total_CNT : "100위 밖"} | 지금 누적 ${now} | 11·12월 변화 ${now - oc}`);
  n++;
}
console.log("찾은 앨범", n);
