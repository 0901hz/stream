// 써클차트 주간 앨범 차트에서 정국 앨범 줄만 모아 data/circle.json 에 저장해요
// 처음 한 번(또는 BACKFILL=1)은 2023년 27주차(Seven 발매)부터 지난 주까지 전부 채워요
import fs from "fs";
const PAGE = process.env.CIRCLE_PAGE, API = process.env.CIRCLE_API, FILE = "data/circle.json";
if (!PAGE || !API) { console.log("Secrets 없음"); process.exit(1); }
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36";
const u = new URL(PAGE), CUR = u.host + u.pathname + "?" + u.search.slice(1);
const JK = /정국|jung ?kook/i;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let db = { updated: "", last: null, weeks: {} };   // weeks["2026-50"] = [[앨범, 순위, 그 주, 누적, 지난주 순위], ...]
try { db = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch {}

async function week(y, w) {
  const body = new URLSearchParams({ nationGbn: "T", termGbn: "week", hitYear: String(y), targetTime: String(w).padStart(2, "0"), yearTime: "3", curUrl: CUR });
  for (let t = 0; t < 3; t++) {
    try {
      const r = await fetch(API, { method: "POST", headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", "X-Requested-With": "XMLHttpRequest", Referer: PAGE }, body });
      const j = await r.json();
      const list = Object.values(j.List || {});
      if (!list.length) return null;   // 아직 발표 전이거나 없는 주
      return list.filter((x) => JK.test(x.ARTIST_NAME || "")).map((x) => [x.ALBUM_NAME, +x.SERVICE_RANKING, +x.Album_CNT || 0, +x.Total_CNT || 0, +x.PRE_SERVICE_RANKING || 0]);
    } catch (e) { await wait(2000); }
  }
  return undefined;   // 받기 실패
}

const now = new Date(Date.now() + 9 * 3600e3), Y = now.getUTCFullYear();
const back = process.env.BACKFILL === "1" || !db.last;
let [y, w] = back ? [2023, 27] : db.last.split("-").map(Number);
if (!back) w++;
let got = 0, miss = 0;
while (y <= Y) {
  if (w > 53) { y++; w = 1; continue; }
  const k = y + "-" + String(w).padStart(2, "0"), rows = await week(y, w);
  if (rows === undefined) { console.log(k, "받기 실패 → 다음에 다시"); break; }
  if (rows === null) { miss++; if (y === Y || miss > 2) { if (y === Y) break; y++; w = 1; miss = 0; continue; } w++; continue; }
  miss = 0; db.weeks[k] = rows; db.last = k; got++;
  console.log(k, rows.map((r) => r[0] + " " + r[1] + "위 " + r[2] + "/" + r[3]).join(" | ") || "-");
  w++; await wait(400);
}
// 누적 새로 받기: 그 해 누적은 "요청한 순간까지" 값이라, 버전마다 올해 마지막으로 든 주차를 다시 받으면
// 100위 밖이던 주의 판매도 더해진 최신 누적이 와요 (1월에는 지난해 최종값도 한 번 더 받아요)
const years = [String(Y)].concat(now.getUTCMonth() === 0 ? [String(Y - 1)] : []), again = new Set();
for (const yy of years) {
  const lastWk = {};
  for (const k of Object.keys(db.weeks).sort()) if (k.startsWith(yy)) for (const r of db.weeks[k]) lastWk[r[0]] = k;
  Object.values(lastWk).forEach((k) => again.add(k));
}
for (const k of [...again].sort()) {
  const [yy, ww] = k.split("-").map(Number), rows = await week(yy, ww);
  if (!rows) { console.log(k, "다시 받기 실패"); continue; }
  for (const r of rows) {
    const old = (db.weeks[k] || []).find((x) => x[0] === r[0]);
    if (old && old[3] !== r[3]) console.log("누적 갱신", k, r[0], old[3], "→", r[3]);
  }
  db.weeks[k] = rows; await wait(400);
}

// 써클차트의 Total_CNT 는 "그 해 합계"예요 (차트 밖 주까지 포함). 해마다 마지막 값을 더하면 발매 뒤 누적이 돼요
const tot = {}, yr = {};
for (const k of Object.keys(db.weeks).sort()) for (const r of db.weeks[k]) { (yr[r[0]] = yr[r[0]] || {})[k.slice(0, 4)] = r[3]; tot[r[0]] = { week: k, rank: r[1] }; }
for (const a in tot) { tot[a].years = yr[a]; tot[a].total = Object.values(yr[a]).reduce((x, y) => x + y, 0); }
const changed = JSON.stringify(db.albums) !== JSON.stringify(tot);
db.albums = tot;
if (got || changed || !fs.existsSync(FILE)) {
  db.updated = new Date().toISOString();
  fs.mkdirSync("data", { recursive: true }); fs.writeFileSync(FILE, JSON.stringify(db));
}
console.log("새 주", got, "· 마지막", db.last, JSON.stringify(tot));
