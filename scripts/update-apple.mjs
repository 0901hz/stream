import fs from "node:fs";

const FILE = "data/apple.json";
const PX = (process.env.BUGS_PROXY || "").replace(/\/$/, "");
const GENRES = { "us-pop": "https://music.apple.com/us/new/top-charts/songs/?genreId=14" };
const MAIN = ["kr", "us", "jp", "gb"];
const CC = "kr us jp gb ag ai al ao ar am at au az bb bh by be bz bj bm bt bo ba bw br vg bn bg bf kh cm ca cv ky td cl cn co cd cg cr ci hr cy cz dk dm do ec eg sv ee sz fj fi fr ga gm ge de gh gr gd gt gw gy hn hk hu is in id iq ie il it jm jo kz ke xk kw kg la lv lb lr ly lt lu mo mg mw my mv ml mt mr mu mx fm md mn me ms ma mz mm na np nl nz ni ne ng mk no om pa pg py pe ph pl pt qa ro ru rw kn lc vc sa sn rs sc sl sg sk si sb za es lk sr se ch tw tj tz th to tt tn tr tm tc ug ua ae uy uz vu ve vn ye zm zw".split(" ");
const JK = /jung\s?kook|정국/i;

const kst = new Date(Date.now() + 9 * 36e5 - 17 * 36e5).toISOString().slice(0, 10);
const at = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16).replace("T", " ");
let db = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : { songs: {} };
if (db.source !== "apple-playlist-2") db = { songs: {} };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const key = (t) => t.replace(/\s*[\(\[].*$/, "").trim().toLowerCase();
const isCC = (c) => !c.includes("-") && c !== "global";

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
      const t = `${a}|${o.title}|${o.id || cd.identifier || ids.storeAdamID || ids.catalogId || ""}`;
      if (!seen.has(t)) { seen.add(t); out.push({ name: o.title, artistName: a }); }
    }
    for (const v of Object.values(o)) walk(v);
  };
  try { walk(JSON.parse(m[1])); } catch (e) {}
  return out;
}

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
  const KNOWN = { "pl.606afcbb70264d2eb2b51d8dbcfa6a12": "us", "pl.c2273b7e89b44121b3093f67228918e7": "gb" }, cnt = {};
  Object.values(found).forEach((u) => { const id = u.slice(-35); cnt[id] = (cnt[id] || 0) + 1; });
  for (const [cc, u] of Object.entries(found)) { const id = u.slice(-35); if ((KNOWN[id] && KNOWN[id] !== cc) || (!KNOWN[id] && cnt[id] > 1)) delete found[cc]; }
  if (Object.keys(found).length >= 40) { db.pl = found; db.plDate = kst; db.plCC = CC.length; }
  console.log(`apple 나라별 플레이리스트 ${Object.keys(found).length}개 찾음 (새로 찾기)`);
}
if (!old || db.plList !== 3) {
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
      if (!(db.pl || {})[cc]) { (db.pl ||= {})[cc] = `https://music.apple.com/${["ru", "cn", "tw"].includes(cc) ? "us" : cc}/playlist/${x[1]}/${x[2]}`; add.push(cc); }
    }
    db.plList = 3;
    console.log(`apple 목록 페이지에서 ${seen.size}개 봄 · 새로 더한 나라 ${add.length}개: ${add.join(" ")}` + (miss.length ? ` · 이름 못 맞춘 것: ${miss.join(", ")}` : ""));
  } else console.log("apple 목록 페이지를 못 읽었어요");
}
for (const cc of ["ru", "cn", "tw"]) if (db.pl && db.pl[cc]) db.pl[cc] = db.pl[cc].replace(`music.apple.com/${cc}/`, "music.apple.com/us/");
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

const today = {};
let ok = 0;
const sig = {};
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
db.runs = db.runs || [];
const prev = db.runs[db.runs.length - 1];
const changed = prev ? Object.keys(sig).filter((c) => prev.sig && prev.sig[c] !== sig[c]) : [];
db.runs.push({ at, day: kst, sig, changed, jk: Object.fromEntries(Object.entries(today).map(([k, t]) => [k, t.ranks.kr || null])) });
db.runs = db.runs.slice(-40);
console.log(`apple 이전 실행(${prev ? prev.at : "없음"})과 비교: ${!prev ? "첫 기록" : changed.length ? "바뀜 → " + changed.join(", ") : "그대로"}`);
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
  const cToday = {}; let cOk = 0, cSig = "";
  const ids = Object.keys(C.list);
  for (let i = 0; i < ids.length; i += 3) {
    const part = ids.slice(i, i + 3);
    const res = await Promise.all(part.map((id) => page(`https://music.apple.com/kr/playlist/top-25/${id}`)));
    res.forEach((html, j) => {
      const id = part[j];
      if (!html) return;
      const t = (html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/) || html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
      const nm = t.replace(/&amp;/g, "&").replace(/^[\s\u200e]*/, "").replace(/^.*?TOP\s*25\s*[:：]\s*/i, "").split(/\s+[-–|]\s+/)[0].trim();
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
    if (db.runs.length) db.runs[db.runs.length - 1].seoul = cSig;
  } else console.log("apple 도시 차트를 너무 많이 못 읽어서 저장 안 함");
} catch (e) { console.log("apple 도시 차트 오류", e && e.message); }
db.date = kst;
db.source = "apple-playlist-2";
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(db));
for (const t of Object.values(today)) console.log(" ", t.title, JSON.stringify(t.ranks));
