// 애플 뮤직 "오늘의 TOP 100" 나라별 플레이리스트(일간)에서 정국 곡 순위를 모아 data/apple.json에 쌓아요. 하루 한 번 실행.
// 애플은 깃허브에서 느리고 자주 막혀서 Cloudflare Worker(BUGS_PROXY)를 거쳐 읽어요.
import fs from "node:fs";

const FILE = "data/apple.json";
const PX = (process.env.BUGS_PROXY || "").replace(/\/$/, "");
const GENRES = { "us-pop": "https://music.apple.com/us/new/top-charts/songs/?genreId=14" };   // 미국 팝 장르 Top 200
const MAIN = ["kr", "us", "jp", "gb"];
const CC = "kr us jp gb ag ai al ao ar am at au az bb bh by be bz bj bm bt bo ba bw br vg bn bg bf kh cm ca cv ky td cl cn co cd cg cr ci hr cy cz dk dm do ec eg sv ee sz fj fi fr ga gm ge de gh gr gd gt gw gy hn hk hu is in id iq ie il it jm jo kz ke xk kw kg la lv lb lr ly lt lu mo mg mw my mv ml mt mr mu mx fm md mn me ms ma mz mm na np nl nz ni ne ng mk no om pa pg py pe ph pl pt qa ro ru rw kn lc vc sa sn rs sc sl sg sk si sb za es lk sr se ch tw tj tz th to tt tn tr tm tc ug ua ae uy uz vu ve vn ye zm zw".split(" ");   // 애플 뮤직 서비스 나라
const JK = /jung\s?kook|정국/i;

// 애플 차트는 한국 시간 오후 5시쯤 바뀌어서, 오후 5시 전에는 전날 차트로 봐요
const kst = new Date(Date.now() + 9 * 36e5 - 17 * 36e5).toISOString().slice(0, 10);
const at = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16).replace("T", " ");
let db = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : { songs: {} };
if (db.source !== "apple-playlist-2") db = { songs: {} };   // 예전(kworb) 기록은 기준이 달라서 새로 시작
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const key = (t) => t.replace(/\s*[\(\[].*$/, "").trim().toLowerCase();
const isCC = (c) => !c.includes("-") && c !== "global";   // 1위·진입 나라 수에는 글로벌·장르 차트를 빼요

async function page(url) {
  const go = PX ? `${PX}/?u=${encodeURIComponent(url)}` : url;
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(go, { headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "ko-KR,ko;q=0.9" }, signal: AbortSignal.timeout(30000) });
      if (r.ok) return await r.text();
      console.log(`apple ${r.status} ${url}`);
    } catch (e) { console.log(`apple 실패 ${e.name} ${url}`); }
    await sleep(2000);
  }
  return null;
}

// 페이지 안 데이터(serialized-server-data)에서 곡 목록을 순서대로 꺼내요
function tracks(html) {
  const m = html.match(/<script[^>]*id="serialized-server-data"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return [];
  const out = [], seen = new Set();
  const artistOf = (o) => typeof o.artistName === "string" ? o.artistName
    : Array.isArray(o.subtitleLinks) ? o.subtitleLinks.map((x) => x && x.title).filter(Boolean).join(", ") : null;
  const walk = (o) => {
    if (!o || typeof o !== "object") return;
    const a = typeof o.title === "string" && artistOf(o);
    if (a && (o.duration || o.trackNumber || o.artistName || (o.contentDescriptor && /song/i.test(o.contentDescriptor.kind || "")))) {
      const cd = o.contentDescriptor || {}, ids = cd.identifiers || {};
      const t = `${a}|${o.title}|${o.id || cd.identifier || ids.storeAdamID || ids.catalogId || ""}`;   // 같은 곡 다른 버전은 따로 세요
      if (!seen.has(t)) { seen.add(t); out.push({ name: o.title, artistName: a }); }
    }
    for (const v of Object.values(o)) walk(v);
  };
  try { walk(JSON.parse(m[1])); } catch (e) {}
  return out;
}

// 1) 나라별 Top 100 플레이리스트 주소 찾기
//    나라별 Top Charts 페이지에는 "Top 100: 글로벌" 다음에 그 나라 Top 100이 나와요. 주소는 잘 안 바뀌어서 30일마다 다시 찾아요.
const PL = /https:\/\/music\.apple\.com\/[a-z]{2}\/playlist\/([^"'\s<>]*top-100[^"'\s<>]*)\/(pl\.[0-9a-f]{32})/g;
const GLOBAL = "pl.d25f5d1181894928af76c85c967f8f31";
const old = db.plDate && (Date.parse(kst) - Date.parse(db.plDate)) / 864e5 < 30;
if (!old || Object.keys(db.pl || {}).length < 40 || db.plCC !== CC.length) {
  const found = {};
  for (let i = 0; i < CC.length; i += 4) {
    const part = CC.slice(i, i + 4);
    const res = await Promise.all(part.map((cc) => page(`https://music.apple.com/${cc}/new/top-charts`)));
    res.forEach((html, j) => {
      if (!html) return;
      let x; PL.lastIndex = 0;
      while ((x = PL.exec(html))) if (x[2] !== GLOBAL && !/global/i.test(x[1])) { found[part[j]] = `https://music.apple.com/${part[j]}/playlist/${x[1]}/${x[2]}`; break; }
    });
    await sleep(300);
  }
  // 자기 나라 Top 100이 없는 나라는 다른 나라 차트가 잡힐 수 있어서, 여러 나라에 겹치는 주소는 빼요
  const KNOWN = { "pl.606afcbb70264d2eb2b51d8dbcfa6a12": "us", "pl.c2273b7e89b44121b3093f67228918e7": "gb" }, cnt = {};
  Object.values(found).forEach((u) => { const id = u.slice(-35); cnt[id] = (cnt[id] || 0) + 1; });
  for (const [cc, u] of Object.entries(found)) { const id = u.slice(-35); if ((KNOWN[id] && KNOWN[id] !== cc) || (!KNOWN[id] && cnt[id] > 1)) delete found[cc]; }
  if (Object.keys(found).length >= 40) { db.pl = found; db.plDate = kst; db.plCC = CC.length; }
  console.log(`apple 나라별 플레이리스트 ${Object.keys(found).length}개 찾음 (새로 찾기)`);
}
// 1-2) 애플의 "각 나라 Top 100" 목록 페이지를 통째로 읽어서, 위에서 못 찾은 나라를 채워요 (30일마다 + 처음 한 번)
if (!old || db.plList !== 3) {
  // 페이지가 한 번에 49개까지만 줘서, 언어가 다른 여러 나라 페이지를 읽어요 (언어마다 가나다·ABC 정렬이 달라 다른 나라가 보여요)
  const SRC = ["us?l=en", "kr", "jp", "tw", "hk", "ua?l=uk", "gr?l=el", "il?l=he", "th", "ae?l=ar", "fr?l=fr", "de?l=de", "es?l=es", "br?l=pt-BR", "se?l=sv", "pl?l=pl", "tr?l=tr", "vn?l=vi", "id?l=id", "nl?l=nl"];
  const pages = [];
  for (let i = 0; i < SRC.length; i += 4) {
    const part = SRC.slice(i, i + 4);
    (await Promise.all(part.map((x) => { const [sf, q] = x.split("?"); return page(`https://music.apple.com/${sf}/new/top-charts/daily-global-top-charts${q ? "?" + q : ""}`); }))).forEach((h) => { if (h) pages.push(h); });
    await sleep(300);
  }
  const html = pages.join("\n");
  if (html) {
    const LANGS = ["en", "de", "fr", "es", "pt", "it", "nl", "sv", "da", "nb", "fi", "pl", "cs", "sk", "hu", "ro", "bg", "el", "tr", "ru", "uk", "hr", "sl", "et", "lv", "lt", "ko", "ja", "zh-Hant", "zh-Hant-HK", "zh", "he", "th", "ar", "vi", "id"];
    const slug = (t) => String(t).toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    const plain = (t) => slug(t).normalize("NFD").replace(/\p{M}/gu, "");
    const NAME = { usa: "us", uk: "gb", korea: "kr", "south-korea": "kr", uae: "ae", "united-arab-emirates": "ae", turkey: "tr", "hong-kong": "hk", macau: "mo", macao: "mo",
      taiwan: "tw", china: "cn", russia: "ru", vietnam: "vn", laos: "la", "ivory-coast": "ci", "bosnia-and-herzegovina": "ba", "st-kitts-and-nevis": "kn", "st-lucia": "lc",
      "st-vincent-and-the-grenadines": "vc", "turks-and-caicos": "tc", "turks-and-caicos-islands": "tc", "antigua-and-barbuda": "ag", "british-virgin-islands": "vg", micronesia: "fm",
      "cape-verde": "cv", "republic-of-the-congo": "cg", "democratic-republic-of-the-congo": "cd", gambia: "gm", bahamas: "bs", "trinidad-and-tobago": "tt" };
    const ALL = "ae ag ai am ao ar at au az ba bb be bf bg bh bj bm bn bo br bs bt bw by bz ca cd cg ch ci cl cm co cr cv cy cz de dk dm do dz ec ee eg es fi fj fm fr ga gb gd ge gh gm gr gt gw gy hk hn hr hu id ie il in iq is it jm jo jp ke kg kh kn kr kw ky kz la lb lc lk lr lt lu lv ly ma md me mg mk ml mm mn mo mr ms mt mu mv mw mx my mz na ne ng ni nl no np nr nz om pa pe pg ph pk pl pt pw py qa ro rs rw sa sb sc se sg si sk sl sn sr sv sz tc td th tj tm tn to tr tt tz ua ug us uy uz vc ve vg vn vu xk ye za zm zw".split(" ");
    for (const lg of LANGS) { let dn; try { dn = new Intl.DisplayNames([lg], { type: "region" }); } catch (e) { continue; }
      for (const cc of ALL) { try { const n = dn.of(cc.toUpperCase()); if (n) { NAME[slug(n)] ??= cc; NAME[plain(n)] ??= cc; } } catch (e) {} } }
    let x, add = [], miss = []; PL.lastIndex = 0;
    const seen = new Set();
    while ((x = PL.exec(html))) {
      if (x[2] === GLOBAL || seen.has(x[2])) continue; seen.add(x[2]);
      let nm = decodeURIComponent(x[1]).replace(/^.*?top-100-?/i, "");
      const cc = NAME[slug(nm)] || NAME[plain(nm)];
      if (!cc) { miss.push(nm); continue; }
      if (!(db.pl || {})[cc]) { (db.pl ||= {})[cc] = `https://music.apple.com/${["ru", "cn", "tw"].includes(cc) ? "us" : cc}/playlist/${x[1]}/${x[2]}`; add.push(cc); }   // 러시아·중국·대만은 웹 페이지가 안 열려서 미국 주소로 읽어요
    }
    db.plList = 3;
    console.log(`apple 목록 페이지에서 ${seen.size}개 봄 · 새로 더한 나라 ${add.length}개: ${add.join(" ")}` + (miss.length ? ` · 이름 못 맞춘 것: ${miss.join(", ")}` : ""));
  } else console.log("apple 목록 페이지를 못 읽었어요");
}
for (const cc of ["ru", "cn", "tw"]) if (db.pl && db.pl[cc]) db.pl[cc] = db.pl[cc].replace(`music.apple.com/${cc}/`, "music.apple.com/us/");
// 주요 나라는 주소를 직접 적어 둬요 (찾기가 실패해도 빠지지 않게)
db.pl = Object.assign({
  kr: "https://music.apple.com/kr/playlist/top-100-korea/pl.d3d10c32fbc540b38e266367dc8cb00c",
  us: "https://music.apple.com/us/playlist/top-100-usa/pl.606afcbb70264d2eb2b51d8dbcfa6a12",
  jp: "https://music.apple.com/jp/playlist/top-100-japan/pl.043a2c9876114d95a4659988497567be",
  gb: "https://music.apple.com/gb/playlist/top-100-uk/pl.c2273b7e89b44121b3093f67228918e7",
  de: "https://music.apple.com/de/playlist/top-100-deutschland/pl.c10a2c113db14685a0b09fa5834d8e8b",
}, db.pl || {});
const lists = { global: `https://music.apple.com/kr/playlist/top-100-global/${GLOBAL}`, ...(db.pl || {}) };
if (Object.keys(lists).length < 10) { console.log("apple 플레이리스트를 못 찾아서 그만해요"); process.exit(0); }
Object.assign(lists, GENRES);

// 2) 플레이리스트마다 1~100위 읽기
const today = {};
let ok = 0;
const sig = {};   // 실행마다 비교할 값: 주요 차트 1~5위
for (const [code, url] of Object.entries(lists)) {
  const html = await page(url);
  const list = html ? tracks(html).slice(0, code in GENRES ? 200 : 100) : [];
  if (MAIN.includes(code) || code === "global" || code in GENRES || !list.length) console.log(`apple ${code}: ${list.length}곡` + (list.length ? ` · 1위 ${list[0].artistName} - ${list[0].name}` : html ? ` (페이지 ${html.length}자, 곡 못 찾음)` : ""));
  if (list.length) ok++;
  if (["global", "kr", "us", "jp"].includes(code)) sig[code] = list.slice(0, 5).map((x) => x.name).join(" / ");
  list.forEach((x, i) => {
    if (!JK.test(`${x.artistName} ${x.name}`)) return;
    const k = key(x.name);
    today[k] = today[k] || { title: x.name, ranks: {} };
    today[k].ranks[code] = i + 1;
  });
  await sleep(500);
}
console.log(`apple ${ok}/${Object.keys(lists).length}개 읽음 · 정국 곡 ${Object.keys(today).length}개`);
if (ok < Object.keys(lists).length / 2) { console.log("apple 너무 많이 실패해서 저장 안 함"); process.exit(0); }

// 3) 기록 쌓기
for (const [k, t] of Object.entries(today)) {
  const s = db.songs[k] || (db.songs[k] = { title: t.title, first: kst, peak: {}, best: null, no1Max: 0, entryMax: 0 });
  const r = t.ranks, ccs = Object.keys(r).filter(isCC);
  for (const cc of Object.keys(r)) if (!s.peak[cc] || r[cc] < s.peak[cc].rank) s.peak[cc] = { rank: r[cc], date: kst };
  for (const cc of ccs) if (!s.best || r[cc] < s.best.rank) s.best = { rank: r[cc], cc, date: kst };
  const no1 = ccs.filter((cc) => r[cc] === 1).length;
  if (no1 > s.no1Max) { s.no1Max = no1; s.no1Date = kst; }
  if (ccs.length > s.entryMax) { s.entryMax = ccs.length; s.entryDate = kst; }
  s.hist = s.hist || {};
  s.hist[kst] = r;
  const ds = Object.keys(s.hist).sort();
  while (ds.length > 60) delete s.hist[ds.shift()];
  s.today = { date: kst, no1, entry: ccs.length, main: Object.fromEntries(MAIN.filter((c) => r[c]).map((c) => [c, r[c]])) };
}
for (const [k, s] of Object.entries(db.songs)) if (!today[k] && s.today && s.today.date !== kst) s.today = null;
// 실행 기록: 이전 실행과 1~5위가 같은지 비교해서, 하루 중 언제 바뀌는지 확인해요
db.runs = db.runs || [];
const prev = db.runs[db.runs.length - 1];
const changed = prev ? Object.keys(sig).filter((c) => prev.sig && prev.sig[c] !== sig[c]) : [];
db.runs.push({ at, day: kst, sig, changed, jk: Object.fromEntries(Object.entries(today).map(([k, t]) => [k, t.ranks.kr || null])) });
db.runs = db.runs.slice(-40);
console.log(`apple 이전 실행(${prev ? prev.at : "없음"})과 비교: ${!prev ? "첫 기록" : changed.length ? "바뀜 → " + changed.join(", ") : "그대로"}`);
// 4) 도시별 Top 25 (애플 City Charts, 100여 개 도시). 나라 차트와 따로 db.city 에 쌓아요.
//    목록 페이지가 한 번에 49개쯤만 주고 나라마다 자기 도시를 먼저 보여 줘서, 여러 나라·언어 페이지를 읽어 모아요 (30일마다 + 처음 한 번)
try {
  const C = db.city || (db.city = { list: {}, songs: {} });
  const cOld = C.date && (Date.parse(kst) - Date.parse(C.date)) / 864e5 < 30;
  if (!cOld || Object.keys(C.list).length < 80) {
    const SRC = [...CC.filter((c) => !["ru", "cn", "tw"].includes(c)), "us?l=es", "ca?l=fr", "ch?l=de", "be?l=nl", "in?l=hi"];
    const CPL = /\/playlist\/([^"'\s<>\/?]+)\/(pl\.[0-9a-f]{32})/g, got = {};
    for (let i = 0; i < SRC.length; i += 4) {
      const part = SRC.slice(i, i + 4);
      (await Promise.all(part.map((x) => { const [sf, q] = x.split("?"); return page(`https://music.apple.com/${sf}/new/top-charts/city-charts${q ? "?" + q : ""}`); }))).forEach((h) => {
        if (!h) return; let x; CPL.lastIndex = 0;
        while ((x = CPL.exec(h))) { let sl = x[1]; try { sl = decodeURIComponent(sl); } catch (e) {} if (/25/.test(sl)) got[x[2]] = got[x[2]] || sl; }
      });
      await sleep(300);
    }
    for (const id of Object.keys(got)) if (!C.list[id]) C.list[id] = { name: "" };
    if (Object.keys(got).length >= 80) C.date = kst;
    console.log(`apple 도시 차트 ${Object.keys(got).length}개 찾음 (저장된 도시 ${Object.keys(C.list).length}개)`);
  }
  // 도시마다 1~25위 읽기. 한국 스토어 주소로 열어서 도시 이름을 한국어로 받아요
  const cToday = {}; let cOk = 0, cSig = "";
  const ids = Object.keys(C.list);
  for (let i = 0; i < ids.length; i += 3) {
    const part = ids.slice(i, i + 3);
    const res = await Promise.all(part.map((id) => page(`https://music.apple.com/kr/playlist/top-25/${id}`)));
    res.forEach((html, j) => {
      const id = part[j];
      if (!html) return;
      const t = (html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/) || html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
      const nm = t.replace(/&amp;/g, "&").replace(/^[\s\u200e]*/, "").replace(/^.*?TOP\s*25\s*[:：]\s*/i, "").split(/\s+[-–|]\s+/)[0].trim();   // "오늘의 TOP 25: 도쿄 - 플레이리스트 - Apple Music" → 도쿄
      if (nm) C.list[id].name = nm;
      const list = tracks(html).slice(0, 25);
      if (!list.length) return;
      cOk++;
      if (/서울|seoul/i.test(nm)) cSig = list.slice(0, 5).map((x) => x.name).join(" / ");
      list.forEach((x, r) => {
        if (!JK.test(`${x.artistName} ${x.name}`)) return;
        const k = key(x.name);
        (cToday[k] ||= { title: x.name, ranks: {} }).ranks[id] = r + 1;
      });
    });
    await sleep(400);
  }
  console.log(`apple 도시 ${cOk}/${ids.length}개 읽음 · 정국 곡 ${Object.keys(cToday).length}개` + (cSig ? ` · 서울 1~5위 ${cSig}` : ""));
  if (cOk >= ids.length / 2) {
    for (const [k, t] of Object.entries(cToday)) {
      const s = C.songs[k] || (C.songs[k] = { title: t.title, first: kst, peak: {}, best: null, no1Max: 0, entryMax: 0 });
      const r = t.ranks, cs = Object.keys(r);
      for (const id of cs) if (!s.peak[id] || r[id] < s.peak[id].rank) s.peak[id] = { rank: r[id], date: kst };
      for (const id of cs) if (!s.best || r[id] < s.best.rank) s.best = { rank: r[id], city: id, date: kst };
      const no1 = cs.filter((id) => r[id] === 1).length;
      if (no1 > s.no1Max) { s.no1Max = no1; s.no1Date = kst; }
      if (cs.length > s.entryMax) { s.entryMax = cs.length; s.entryDate = kst; }
      s.hist = s.hist || {}; s.hist[kst] = r;
      const ds = Object.keys(s.hist).sort(); while (ds.length > 60) delete s.hist[ds.shift()];
      s.today = { date: kst, no1, entry: cs.length };
      console.log("  도시", t.title, cs.map((id) => `${C.list[id].name || id} ${r[id]}`).join(", "));
    }
    for (const [k, s] of Object.entries(C.songs)) if (!cToday[k] && s.today && s.today.date !== kst) s.today = null;
    C.day = kst;
    if (db.runs.length) db.runs[db.runs.length - 1].seoul = cSig;   // 서울 1~5위도 남겨서 도시 차트가 언제 바뀌는지 봐요
  } else console.log("apple 도시 차트를 너무 많이 못 읽어서 저장 안 함");
} catch (e) { console.log("apple 도시 차트 오류", e && e.message); }
db.date = kst;
db.source = "apple-playlist-2";
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(db));
for (const t of Object.values(today)) console.log(" ", t.title, JSON.stringify(t.ranks));
