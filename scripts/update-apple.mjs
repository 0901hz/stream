// 애플 뮤직 나라별 Top 100(일간)에서 정국 곡 순위를 모아 data/apple.json에 쌓아요. 하루 한 번 실행.
import fs from "node:fs";

const FILE = "data/apple.json";
const MAIN = ["kr", "us", "jp", "gb"];
const CC = ("kr us jp gb ca au nz ie de fr it es nl be at ch se no dk fi pl pt gr cz hu ro bg hr si sk lt lv ee lu mt cy is " +
  "br mx ar cl co pe ec uy py bo cr pa gt hn sv ni do jm tt ve " +
  "tw hk mo sg my th ph id vn in pk lk np bd mn kh la mm bn mv kz uz kg tj tm " +
  "ae sa qa kw bh om jo lb il eg ma tn dz tr ru ua by am az ge md " +
  "za ng ke gh ug tz zw zm mz bw na mu sn ci cm").split(" ");
const JK = /jung\s?kook|정국/i;

const kst = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
const db = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : { songs: {} };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const key = (t) => t.replace(/\s*[\(\[].*$/, "").trim().toLowerCase();

let HOSTS = ["rss.applemarketingtools.com", "rss.marketingtools.apple.com"];
async function get(cc, wait = 8000) {
  for (const host of HOSTS) {
    try {
      const r = await fetch(`https://${host}/api/v2/${cc}/music/most-played/100/songs.json`, { signal: AbortSignal.timeout(wait) });   // 응답이 없으면 건너뛰기
      if (r.ok) { HOSTS = [host]; return (await r.json()).feed?.results ?? []; }   // 되는 주소만 계속 써요
    } catch (e) { if (cc === CC[0]) console.log(`apple ${host} 실패: ${e.name} ${e.message}`); }
  }
  return null;
}

const T0 = Date.now();
const today = {};
let ok = 0;
const add = (cc, list) => {
  ok++;
  list.forEach((x, i) => {
    if (!JK.test(`${x.artistName} ${x.name}`)) return;
    const k = key(x.name);
    today[k] = today[k] || { title: x.name, ranks: {} };
    today[k].ranks[cc] = i + 1;
  });
};
// 6개 나라씩 동시에 읽어요. 실패한 나라는 2번 더 (기다리는 시간을 늘려서)
let todo = CC.slice();
for (const wait of [12000, 20000, 30000]) {
  const fail = [];
  for (let i = 0; i < todo.length; i += 6) {
    const part = todo.slice(i, i + 6);
    const res = await Promise.all(part.map((cc) => get(cc, wait)));
    res.forEach((list, j) => (list ? add(part[j], list) : fail.push(part[j])));
  }
  console.log(`apple ${wait / 1000}초 대기로 ${todo.length - fail.length}/${todo.length}개국 읽음 (${Math.round((Date.now() - T0) / 1000)}초)` + (fail.length ? ` · 실패: ${fail.join(" ")}` : ""));
  todo = fail;
  if (!todo.length || ok === 0) break;
}

// 애플 뮤직 미국 팝 장르 Top 200 (일간). 공개 목록 주소가 없어서 웹페이지 안의 데이터를 읽어요.
const GENRES = { "us-pop": "https://music.apple.com/us/new/top-charts/songs/?genreId=14" };
for (const [g, url] of Object.entries(GENRES)) {
  try {
    const html = await (await fetch(url, { headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en-US" }, signal: AbortSignal.timeout(20000) })).text();
    const m = html.match(/<script[^>]*id="serialized-server-data"[^>]*>([\s\S]*?)<\/script>/);
    const songs = [], seen = new Set();
    const walk = (o) => {
      if (!o || typeof o !== "object") return;
      if (typeof o.title === "string" && typeof o.artistName === "string") {
        const t = `${o.artistName} ${o.title}`;
        if (!seen.has(t)) { seen.add(t); songs.push(o); }
      }
      for (const v of Object.values(o)) walk(v);
    };
    if (m) walk(JSON.parse(m[1]));
    else console.log(`apple ${g}: 페이지 ${html.length}자, 데이터 못 찾음`);
    songs.forEach((x, i) => {
      if (!JK.test(`${x.artistName} ${x.title}`)) return;
      const k = key(x.title);
      today[k] = today[k] || { title: x.title, ranks: {} };
      today[k].ranks[g] = i + 1;
    });
    console.log(`apple ${g}: ${songs.length}곡 읽음`);
  } catch (e) { console.log(`apple ${g} 실패: ${e.message}`); }
}
const isCC = (c) => !c.includes("-");   // 1위·진입 나라 수에는 장르 차트를 빼요

console.log(`apple 나라 ${ok}/${CC.length} 읽음 · 정국 곡 ${Object.keys(today).length}개`);
if (ok < CC.length / 2) { console.log("apple 너무 많이 실패해서 저장 안 함"); process.exit(0); }

for (const [k, t] of Object.entries(today)) {
  const s = db.songs[k] || (db.songs[k] = { title: t.title, first: kst, peak: {}, best: null, no1Max: 0, entryMax: 0 });
  const r = t.ranks, ccs = Object.keys(r).filter(isCC);
  for (const cc of [...MAIN, ...Object.keys(GENRES)]) if (r[cc] && (!s.peak[cc] || r[cc] < s.peak[cc].rank)) s.peak[cc] = { rank: r[cc], date: kst };
  for (const cc of ccs) if (!s.best || r[cc] < s.best.rank) s.best = { rank: r[cc], cc, date: kst };
  const no1 = ccs.filter((cc) => r[cc] === 1).length;
  if (no1 > s.no1Max) { s.no1Max = no1; s.no1Date = kst; }
  if (ccs.length > s.entryMax) { s.entryMax = ccs.length; s.entryDate = kst; }
  s.hist = s.hist || {};
  s.hist[kst] = r;   // 날짜별 나라별 순위
  const ds = Object.keys(s.hist).sort();
  while (ds.length > 60) delete s.hist[ds.shift()];   // 최근 60일만 보관
  s.today = { date: kst, no1, entry: ccs.length, main: Object.fromEntries(MAIN.filter((c) => r[c]).map((c) => [c, r[c]])) };
}
for (const [k, s] of Object.entries(db.songs)) if (!today[k] && s.today && s.today.date !== kst) s.today = null;   // 오늘 차트에 없는 곡
db.date = kst;
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(db));
for (const [k, t] of Object.entries(today)) console.log(" ", t.title, "1위", Object.values(t.ranks).filter((x) => x === 1).length, "개국 · 진입", Object.keys(t.ranks).filter(isCC).length, "개국");
