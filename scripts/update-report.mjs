/* 곡별 리포트를 모아 data/report.json 에 저장해요. 받아오는 주소는 GitHub Secret 에 있어요 (REPORT_LIVE, REPORT_DAILY).
   live   기준 시각별 (10분 단위): n 지금 듣는 사람 · r 현재 순위 · p 다음 정각 예측 (예측이 있을 때만, 30·40·50분)
   daily  받은 날짜별 (하루 한 번, 오후 3시 이후): u 데일리 감상자 · tu 누적 감상자 · tl 누적 감상 수
          · f 여성% · m 남성% · age 연령대별% (멜론이 준 순서 그대로)
   기록할 곡: data/melon.json, data/melon-ids.json, download-data.js 의 DOWN_IDS 에서 자동으로 읽어요. */
import fs from "fs";

const FILE = "data/report.json";
const LIVE_DAYS = 14;        // 10분 단위 기록을 보관하는 날 수 (daily 는 계속 보관)
const DAILY_FROM = "15:05";
const DAILY_FORCE = "18:00";
const LIVE_URL = (process.env.REPORT_LIVE || "").trim(), DAILY_URL = (process.env.REPORT_DAILY || "").trim();
if (![LIVE_URL, DAILY_URL].every((u) => /^https?:\/\//.test(u) && u.includes("{ID}"))) {
  console.error("Secret 을 확인해 주세요: REPORT_LIVE, REPORT_DAILY (http 로 시작하고 {ID} 가 들어 있어야 해요)");
  process.exit(1);
}
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";

const nowMs = process.env.NOW ? Date.parse(process.env.NOW) : Date.now();
const kstOf = (ms) => new Date(ms + 9 * 3600e3).toISOString().replace("T", " ").slice(0, 16);
const kst = kstOf(nowMs), today = kst.slice(0, 10), hm = kst.slice(11);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const num = (v) => {
  const s = String(v ?? "").replace(/[^\d]/g, "");
  return s ? Number(s) : null;
};
const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return null; } };

async function get(url) {
  let err;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA, "Accept-Language": "ko-KR,ko;q=0.9" }, signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error("응답 " + res.status);
      const r = (await res.json()).response;
      if (!r) throw new Error("내용이 비어 있어요");
      return r;
    } catch (e) { err = e; if (i < 2) await sleep(2000 * (i + 1)); }
  }
  throw new Error(/http/i.test(err.message) ? "주소 오류" : err.message);
}

function slotOf(t) {
  if (!/^\d{2}:\d{2}$/.test(t ?? "")) return null;
  let s = `${today} ${t}`;
  if (Date.parse(s.replace(" ", "T") + ":00+09:00") > nowMs + 5 * 60e3) s = `${kstOf(nowMs - 864e5).slice(0, 10)} ${t}`;
  return s;
}

const melon = readJson("data/melon.json")?.songs ?? {};
const ids = new Map(Object.entries(melon).map(([id, s]) => [id, s.title]));
for (const [t, s] of Object.entries(readJson("data/melon-ids.json")?.songs ?? {})) if (s.id && !ids.has(String(s.id))) ids.set(String(s.id), t);
try {
  const block = fs.readFileSync("download-data.js", "utf8").match(/var DOWN_IDS\s*=\s*\{([\s\S]*?)\};/)?.[1] ?? "";
  for (const m of block.matchAll(/"([^"]+)"\s*:\s*"(\d+)"/g)) if (!ids.has(m[2])) ids.set(m[2], m[1]);
} catch {  }

if (fs.existsSync(FILE) && !readJson(FILE)) { console.error("data/report.json 이 깨져 있어서 멈췄어요 (기록 보호)"); process.exit(1); }
const db = readJson(FILE) ?? { since: kst, songs: {} };
const song = (id, title) => { const s = (db.songs[id] ??= { title }); s.title = title || s.title; return s; };
// 봇을 켜기 전날 값 (직접 확인한 숫자)
const FIRST = {
  "604165914": { u: 96615, tu: 362097, tl: 3782139, f: 64, m: 36, age: [3, 20, 32, 31, 13, 2] },
  "36617841": { u: 49239, f: 53, m: 47, age: [2, 13, 31, 33, 16, 4] },
};
for (const [id, row] of Object.entries(FIRST)) if (ids.has(id)) (song(id, ids.get(id)).daily ??= {})["2026-12-16"] ??= row;
let tried = 0, ok = 0;
let spare;
const backup = () => spare ??= fetch("https://live.0901hz.workers.dev/", { signal: AbortSignal.timeout(20000) })
  .then((r) => r.json()).then((j) => j.live ?? {}).catch(() => ({}));

for (const [id, s] of Object.entries(melon)) {
  if (s.rank == null) continue;
  tried++;
  try {
    const r = await get(LIVE_URL.replace("{ID}", id));
    const slot = slotOf(r.RECENTTIME), n = num(r.LISTENERCHART?.TITLE?.VALUE);
    if (!slot || n == null) throw new Error("듣는 사람 수가 없어요");
    const at = (r.RANKCHART?.XLABELS ?? []).findIndex((x) => x.XLABEL === "예측");
    const p = at < 0 ? null : (r.RANKCHART.PREDICTEDDATA ?? []).find((d) => d.XINDEX === at)?.VALUE;
    const row = { n, r: num(r.SONGINFO?.CURRANK) };
    if (Number.isFinite(p) && p > 0) row.p = p;
    (song(id, s.title).live ??= {})[slot] = row;
    ok++;
    console.log(`${s.title} ${slot} 듣는 사람 ${n} · 현재 ${row.r}위 · 예측 ${row.p ?? "-"}`);
  } catch (e) {
    const v = (await backup())[id];   // 멜론에 바로 연결이 안 되면 실시간 서버가 받은 값으로 채워요
    if (v?.at?.slice(0, 13) >= kstOf(nowMs - 10 * 60e3).slice(0, 13) && v.n != null) {
      const row = { n: v.n, r: v.r ?? null };
      if (v.p > 0) row.p = v.p;
      (song(id, s.title).live ??= {})[v.at] ??= row;
      ok++;
      console.log(`${s.title} ${v.at} 실시간 서버에서 받음 · 예측 ${row.p ?? "-"}`);
    } else console.error(`차트 리포트 실패 ${s.title}:`, e.message);
  }
  await sleep(300);
}

const todo = hm >= DAILY_FROM ? [...ids].filter(([id]) => !db.songs[id]?.daily?.[today]) : [];
const got = [];
for (const [id, title] of todo) {
  tried++;
  try {
    const r = (await get(DAILY_URL.replace("{ID}", id))).STREAMREPORTINFO;
    const row = { u: num(r?.DAILYLISTENERCNT), tu: num(r?.TOTALLISTENERCNT), tl: num(r?.TOTALLISTENCNT) };
    if (row.u == null && row.tl == null) throw new Error("리포트가 없어요");
    row.f = num(r.GENDERPERCENT?.FEMALE); row.m = num(r.GENDERPERCENT?.MALE);
    if (Array.isArray(r.AGEPERCENT)) row.age = r.AGEPERCENT.map(num);
    got.push([id, title, row]);
    ok++;
  } catch (e) { console.error(`스트리밍 리포트 실패 ${title}:`, e.message); }
  await sleep(300);
}
const last = (id) => { const d = db.songs[id]?.daily ?? {}; return d[Object.keys(d).sort().pop()]; };
const cmp = got.filter(([id]) => last(id));
const stale = cmp.length > 0 && cmp.every(([id, , row]) => last(id).u === row.u);
if (stale && hm < DAILY_FORCE) console.log("데일리 감상자가 아직 안 바뀌었어요. 다음에 다시 받을게요.");
else {
  for (const [id, title, row] of got) (song(id, title).daily ??= {})[today] = row;
  if (got.length) console.log(`데일리 저장 ${today}: ${got.length}곡`);
}

if (tried && !ok) { console.error("하나도 못 받았어요. 멜론이 막았거나 주소가 바뀌었을 수 있어요."); process.exit(1); }

const cut = kstOf(nowMs - LIVE_DAYS * 864e5);
for (const s of Object.values(db.songs)) for (const k of Object.keys(s.live ?? {})) if (k < cut) delete s.live[k];
const body = JSON.stringify(db.songs);
if (body !== JSON.stringify(readJson(FILE)?.songs ?? {})) {
  db.checked = kst;
  fs.writeFileSync(FILE, JSON.stringify(db));
}
