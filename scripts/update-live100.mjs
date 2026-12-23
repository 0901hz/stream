/* 멜론 TOP100 모든 곡의 "지금 듣는 사람"을 한 시간에 한 번 모아 data/melon100-live/날짜.json 에 저장해요.
   h  시간별 { t: 모은 시각, n: { 곡 번호: 듣는 사람 } }
   받아오는 주소는 GitHub Secret 에 있어요 (REPORT_LIVE). 이번 시간을 이미 모았으면 바로 끝나요. */
import fs from "fs";

const DIR = "data/melon100-live", KEEP = 15, GAP = Number(process.env.GAP ?? 300);
const URL_T = (process.env.REPORT_LIVE || "").trim();
if (!/^https?:\/\//.test(URL_T) || !URL_T.includes("{ID}")) { console.error("Secret 을 확인해 주세요: REPORT_LIVE"); process.exit(1); }
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";
const nowMs = process.env.NOW ? Date.parse(process.env.NOW) : Date.now();
const kstOf = (ms) => new Date(ms + 9 * 3600e3).toISOString();
const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return null; } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const k = kstOf(nowMs), today = k.slice(0, 10), H = k.slice(11, 13), FILE = `${DIR}/${today}.json`;
if (+k.slice(14, 16) < 25) { console.log("30분쯤에 모아요."); process.exit(0); }
if (fs.existsSync(FILE) && !readJson(FILE)) { console.error(FILE + " 이 깨져 있어서 멈췄어요 (기록 보호)"); process.exit(1); }
const db = readJson(FILE) ?? { h: {} };
if (db.h[H]) { console.log("이번 시간은 이미 모았어요."); process.exit(0); }

const c = readJson(`data/melon100/${today}.json`) ?? readJson(`data/melon100/${kstOf(nowMs - 864e5).slice(0, 10)}.json`);
const last = c && Object.keys(c.hours).sort().pop();
if (!last) { console.error("TOP100 목록이 없어요."); process.exit(1); }

const n = {};
let miss = 0;
for (const [id] of c.hours[last]) {
  try {
    const res = await fetch(URL_T.replace("{ID}", id), { headers: { "User-Agent": UA, "Accept-Language": "ko-KR,ko;q=0.9" }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error("응답 " + res.status);
    const v = Number(String((await res.json()).response?.LISTENERCHART?.TITLE?.VALUE ?? "").replace(/[^\d]/g, ""));
    if (!v) throw new Error("숫자가 없어요");
    n[id] = v; miss = 0;
  } catch (e) {
    console.error(id, "실패:", /http/i.test(e.message) ? "주소 오류" : e.message);
    if (++miss >= 5) { console.error("연달아 실패해서 멈췄어요."); break; }
  }
  await sleep(GAP);
}
const got = Object.keys(n).length;
if (got < 50) { console.error(`${got}곡만 받아서 저장하지 않았어요. 10분 뒤에 다시 받을게요.`); process.exit(1); }
db.h[H] = { t: k.slice(11, 16), n };
fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(db));
const cut = kstOf(nowMs - KEEP * 864e5).slice(0, 10);
for (const f of fs.readdirSync(DIR)) if (/^\d{4}-\d\d-\d\d\.json$/.test(f) && f.slice(0, 10) < cut) fs.unlinkSync(`${DIR}/${f}`);
console.log(`${today} ${H}시: ${got}곡 저장`);
