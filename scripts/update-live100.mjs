/* 멜론 TOP100 · HOT100 모든 곡의 "지금 듣는 사람"을 10분마다 모아요 (정각 직후는 순위 봇이 바빠서 쉬어요).
   now.json   방금 모은 숫자 { t: 모은 시각, n: { 곡 번호: 듣는 사람 } } — 10분마다 덮어써요
   날짜.json  시간별 기록. 그 시간에 모은 숫자들의 평균이에요
   h  시간별 { t: 모은 시각, n: { 곡 번호: 듣는 사람 }, c: 평균 낸 횟수 } (c 가 없으면 30분쯤 한 번 모은 예전 기록)
   acc.json   이번 시간에 모은 숫자들 (평균 계산용, 시간이 바뀌면 비워요)
   받아오는 주소는 GitHub Secret 에 있어요 (REPORT_LIVE). 방금 모았으면 바로 끝나요. */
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
const MIN = +k.slice(14, 16), NOWF = `${DIR}/now.json`, prevNow = readJson(NOWF);
if (MIN < 8) { console.log("정각 직후에는 쉬어요."); process.exit(0); }
const age = prevNow ? nowMs - Date.parse(prevNow.t.replace(" ", "T") + ":00+09:00") : Infinity;
if (fs.existsSync(FILE) && !readJson(FILE)) { console.error(FILE + " 이 깨져 있어서 멈췄어요 (기록 보호)"); process.exit(1); }
const db = readJson(FILE) ?? { h: {} };
if (age < 8 * 60e3) { console.log("방금 모았어요."); process.exit(0); }

const c = readJson(`data/melon100/${today}.json`) ?? readJson(`data/melon100/${kstOf(nowMs - 864e5).slice(0, 10)}.json`);
const last = c && Object.keys(c.hours).sort().pop();
if (!last) { console.error("TOP100 목록이 없어요."); process.exit(1); }

// HOT100에만 있는 곡도 같이 (TOP100 다음에 받아요)
const hot = readJson(`data/melon100/hot/${today}.json`), hl = hot && Object.keys(hot.hours).sort().pop();
const ids = [...new Set([...c.hours[last], ...(hl ? hot.hours[hl] : [])].map((x) => x[0]))];

const n = {};
let miss = 0;
for (const id of ids) {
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
fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(NOWF, JSON.stringify({ t: `${today} ${k.slice(11, 16)}`, n }));
const ACCF = `${DIR}/acc.json`, hk = `${today} ${H}`, old = readJson(ACCF);
const acc = old && old.h === hk ? old : { h: hk, c: 0, v: {} };
acc.c++;
for (const id in n) (acc.v[id] ??= []).push(n[id]);
fs.writeFileSync(ACCF, JSON.stringify(acc));
const avg = {};
for (const id in acc.v) avg[id] = Math.round(acc.v[id].reduce((a, b) => a + b, 0) / acc.v[id].length);
db.h[H] = { t: `${H}:30`, n: avg, c: acc.c };
fs.writeFileSync(FILE, JSON.stringify(db));
const cut = kstOf(nowMs - KEEP * 864e5).slice(0, 10);
for (const f of fs.readdirSync(DIR)) if (/^\d{4}-\d\d-\d\d\.json$/.test(f) && f.slice(0, 10) < cut) fs.unlinkSync(`${DIR}/${f}`);
console.log(`${today} ${k.slice(11, 16)}: ${got}곡 저장 (${H}시 평균 ${acc.c}번째)`);
