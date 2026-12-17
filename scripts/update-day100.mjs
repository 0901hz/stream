/* 멜론 일간 TOP100 전체와 곡별 데일리 감상자를 data/melon100-day/날짜.json 에 저장해요 (날짜 = 차트 기준일, 하루 전).
   rows  [곡 번호, 순위, 데일리 감상자] · users 감상자를 받은 날
   감상자는 하루 한 번 바뀌어요. data/report.json 에 오늘 값이 들어온 뒤에만 받아서, 바뀌기 전 값은 안 섞여요. */
import fs from "fs";

const DIR = "data/melon100-day", GAP = Number(process.env.GAP ?? 500);
const URL_T = (process.env.REPORT_DAILY || "").trim();
const nowMs = process.env.NOW ? Date.parse(process.env.NOW) : Date.now();
const day = (n) => new Date(nowMs + 9 * 3600e3 - n * 864e5).toISOString().slice(0, 10);
const today = day(0), yday = day(1), hour = new Date(nowMs + 9 * 3600e3).getUTCHours();
const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return null; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (t) => (t || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const PC = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";
const APP = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";

if (hour < 13) { console.log("일간 차트가 나오기 전이에요."); process.exit(0); }
const FILE = `${DIR}/${yday}.json`;
let db = readJson(FILE);
fs.mkdirSync(DIR, { recursive: true });
const save = () => fs.writeFileSync(FILE, JSON.stringify(db));

if (!db) {
  const res = await fetch("https://www.melon.com/chart/day/index.htm", { headers: { "User-Agent": PC, "Accept-Language": "ko-KR,ko;q=0.9" }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error("일간 차트 응답 " + res.status);
  const html = await res.text(), songs = {}, rows = [];
  const known = { ...readJson(`data/melon100/${yday}.json`)?.songs, ...readJson(`data/melon100/${today}.json`)?.songs };
  for (const m of html.matchAll(/<tr[^>]*class="lst(?:50|100)"[^>]*data-song-no="(\d+)"[\s\S]*?<\/tr>/g)) {
    const row = m[0], id = m[1], rank = Number(row.match(/<span class="rank\s*">\s*(\d+)/)?.[1]);
    if (!rank) continue;
    const t = strip(row.match(/class="ellipsis rank01">([\s\S]*?)<\/div>/)?.[1]), a = strip((row.match(/class="checkEllipsis"[^>]*>([\s\S]*?)<\/span>/) ?? row.match(/class="ellipsis rank02">([\s\S]*?)<\/div>/))?.[1]);
    const img = row.match(/<img[^>]*src="(https?:\/\/cdnimg\.melon\.co\.kr[^"]+?\.jpg)/)?.[1] ?? "";
    songs[id] = known[id] ?? { t, a, img, ...(/정국|Jung ?Kook/i.test(t + " " + a) ? { j: 1 } : {}) };
    rows.push([id, rank, null]);
  }
  if (rows.length < 50) throw new Error("일간 곡 수가 이상해요: " + rows.length);
  db = { songs, rows };
  save();
  console.log(`일간 저장 ${yday}: ${rows.length}곡`);
}

const left = db.rows.filter((r) => r[2] == null);
if (!left.length) { console.log("오늘 감상자는 이미 다 받았어요."); process.exit(0); }
if (!/^https?:\/\//.test(URL_T) || !URL_T.includes("{ID}")) { console.error("Secret 을 확인해 주세요: REPORT_DAILY"); process.exit(1); }
const rep = readJson("data/report.json")?.songs ?? {};
if (!Object.values(rep).some((s) => s.daily?.[today])) { console.log("데일리 감상자가 아직 안 바뀌었어요. 다음에 받을게요."); process.exit(0); }

let ok = 0, miss = 0;
for (const r of left) {
  const have = rep[r[0]]?.daily?.[today]?.u;
  if (have) { r[2] = have; ok++; continue; }
  try {
    const res = await fetch(URL_T.replace("{ID}", r[0]), { headers: { "User-Agent": APP, "Accept-Language": "ko-KR,ko;q=0.9" }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error("응답 " + res.status);
    const u = Number(String((await res.json()).response?.STREAMREPORTINFO?.DAILYLISTENERCNT ?? "").replace(/[^\d]/g, ""));
    if (!u) throw new Error("숫자가 없어요");
    r[2] = u; ok++; miss = 0;
  } catch (e) {
    console.error(`${r[1]}위 실패:`, /http/i.test(e.message) ? "주소 오류" : e.message);
    if (++miss >= 5) { console.error("연달아 실패해서 멈췄어요. 남은 곡은 다음에 받을게요."); break; }
  }
  await sleep(GAP);
}
db.users = today;
save();
console.log(`감상자 ${ok}/${left.length}곡 받음`);
