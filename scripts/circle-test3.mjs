// 시험 3: 발매 뒤 11월까지 "모든 주"에 100위 안에 들었고, 12월(49·50주차)에만 빠진 앨범으로 확인해요 (저장 안 함)
// 비교: 주간 단순 합(1~48주차) · 11월 월간 "2026 누적" · 지금 받은 누적(Total_CNT)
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
const nov = new Map((await get("month", 2026, 11)).map((x) => [key(x), x]));
const info = new Map();   // 앨범마다 든 주차 목록
for (let w = 1; w <= 50; w++) for (const x of W[w]) { const k = key(x); if (!info.has(k)) info.set(k, { x, weeks: [], cnt: {} }); const a = info.get(k); a.weeks.push(w); a.cnt[w] = +x.Album_CNT; a.last = x; }
let n = 0;
for (const [k, a] of info) {
  const first = a.weeks[0], upto48 = a.weeks.filter((w) => w <= 48);
  const allWeeks = upto48.length === 48 - first + 1;      // 처음 든 주부터 48주차까지 한 주도 안 빠짐
  if (!allWeeks || a.weeks.includes(49) || a.weeks.includes(50) || !nov.has(k)) continue;
  const sum = upto48.reduce((s, w) => s + a.cnt[w], 0), nm = +nov.get(k).Total_CNT, now = +a.last.Total_CNT;
  console.log(`${a.x.ALBUM_NAME} (${a.x.ARTIST_NAME}) | ${first}~48주차 매주 진입(${upto48.length}주) | 주간 단순합 ${sum} | 11월말 누적 ${nm} | 지금 누적 ${now} | 12월 변화 ${now - nm}`);
  n++;
}
console.log("찾은 앨범", n);
