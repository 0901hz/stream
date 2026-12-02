// 신곡 번호 찾기 봇: 멜론·지니·벅스에서 신곡을 검색해 곡 번호를 data/newsong.json 에 적어요.
// 사이트 원클릭 화면(guide-data.js)의 {멜론} {지니} {벅스} 자리에 이 번호가 자동으로 들어가요.
// 이미 찾은 앱은 다시 찾지 않아요. 번호가 틀렸으면 data/newsong.json 에서 직접 고치면 그대로 둬요.
import fs from "fs";

const KEYWORD = "Love is Blind";                       // 검색어 (제목이 바뀌면 여기만 고치세요)
const TITLE = /love\s*is\s*blind/i;                    // 제목에 들어가야 하는 글자
const ARTIST = /정국|jung\s?kook/i;                    // 제목이나 가수에 들어가야 하는 이름
const SKIP = /inst\b|instrumental|sped\s*up|slowed|acapella/i;   // 이런 버전은 건너뛰어요

const FILE = "data/newsong.json";
const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36" };
const q = encodeURIComponent(KEYWORD);
const text = (h) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/\s+/g, " ");
const good = (t) => TITLE.test(t) && ARTIST.test(t) && !SKIP.test(t);

async function get(url, extra = {}) {
  const r = await fetch(url, { headers: { ...UA, ...extra } });
  if (!r.ok) throw new Error(url + " → " + r.status);
  return r.text();
}
// 검색 결과 HTML 을 줄(row) 단위로 나눠서, 조건에 맞는 첫 줄의 번호를 꺼내요
function pick(html, splitter, idRe) {
  const rows = html.split(splitter).slice(1);
  console.log("  검색 결과 줄 수:", rows.length, "/ 페이지 길이:", html.length);
  if (rows[0]) console.log("  첫 줄:", text(rows[0]).slice(0, 150));
  for (const row of rows) {
    const m = row.match(idRe) || [];
    const id = m.slice(1).find(Boolean);
    if (id && good(text(row))) return id;
  }
  return "";
}

const FIND = {
  async melon() {
    try {   // 1) 자동완성 JSON
      const j = JSON.parse(await get(`https://www.melon.com/search/keyword/index.json?query=${q}`, { Referer: "https://www.melon.com/" }));
      const hit = (j.SONGCONTENTS || []).find((s) => good(`${s.SONGNAME} ${s.ARTISTNAME}`));
      if (hit) return String(hit.SONGID);
    } catch (e) { console.log("멜론 JSON 실패:", e.message); }
    // 2) 곡 검색 페이지
    const h = await get(`https://www.melon.com/search/song/index.htm?q=${q}&section=song`, { Referer: "https://www.melon.com/" });
    return pick(h, /<tr[\s>]/i, /goSongDetail\(\s*'(\d+)'|data-song-no="(\d+)"|value="(\d{5,})"/i);
  },
  async genie() {
    const h = await get(`https://www.genie.co.kr/search/searchSong?query=${q}`);
    return pick(h, /<tr[^>]*class="list"/i, /songid="(\d+)"/i);
  },
  async bugs() {
    const H = { Referer: "https://music.bugs.co.kr/", "Accept-Language": "ko-KR,ko;q=0.9", Accept: "text/html,application/xhtml+xml" };
    try {   // 1) PC 검색 페이지
      const h = await get(`https://music.bugs.co.kr/search/track?q=${q}`, H);
      const id = pick(h, /<tr[^>]*rowType="track"/i, /trackId="(\d+)"/i);
      if (id) return id;
    } catch (e) { console.log("  벅스 PC 실패:", e.message); }
    await new Promise((r) => setTimeout(r, 5000));
    // 2) 모바일 검색 페이지 (PC 가 막혔을 때)
    const h = await get(`https://m.bugs.co.kr/search/track?q=${q}`, H);
    return pick(h, /<li[\s>]/i, /trackId="(\d+)"|data-trackid="(\d+)"|\/track\/(\d+)/i);
  }
};

const db = JSON.parse(fs.readFileSync(FILE, "utf8"));
db.found ??= {};
const kst = new Date(Date.now() + 9 * 3600e3).toISOString().replace("T", " ").slice(0, 16);
let changed = false;

for (const app of ["melon", "genie", "bugs"]) {
  if (db[app]) { console.log(app, "이미 있음:", db[app]); continue; }
  try {
    const id = await FIND[app]();
    if (id) { db[app] = id; db.found[app] = kst; changed = true; console.log(app, "찾음:", id); }
    else console.log(app, "아직 없음");
  } catch (e) { console.log(app, "오류:", e.message); }
}

if (changed) fs.writeFileSync(FILE, JSON.stringify(db, null, 2) + "\n");

/* ===== 다운 페이지용: 발매곡·참여곡 멜론 번호와 커버 찾기 → data/melon-ids.json =====
   albums-data.js 수록곡과 download-data.js 의 곡을 멜론에서 찾아요. 한 번 찾은 곡은 다시 찾지 않아요. */
try { await findAll(); } catch (e) { console.log("다운 목록 오류:", e.message); }

async function findAll() {
  const vm = await import("vm");
  const ctx = {};
  vm.runInNewContext(fs.readFileSync("albums-data.js", "utf8") + ";" + fs.readFileSync("download-data.js", "utf8") +
    ";this.A=ALBUMS;this.I=DOWN_IDS;this.X=DOWN_EXTRA;", ctx);
  const IDF = "data/melon-ids.json";
  const store = fs.existsSync(IDF) ? JSON.parse(fs.readFileSync(IDF, "utf8")) : { songs: {} };
  const before = JSON.stringify(store);
  const norm = (t) => String(t || "").toLowerCase().replace(/[^0-9a-z가-힣]/g, "");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const list = [];
  for (const a of ctx.A) for (const t of a.tracks || []) list.push({ title: typeof t === "string" ? t : t.t, who: a.kind === "feature" ? a.artist : "", img: a.image || "" });
  for (const x of ctx.X) list.push({ title: x.title, id: x.melon, img: x.img || "" });

  for (const s of list) {
    const rec = store.songs[s.title] ?? {};
    let id = ctx.I[s.title] || s.id || rec.id;
    if (!id) {
      id = await searchSong(s.title, s.who).catch((e) => { console.log("  검색 실패:", s.title, e.message); return ""; });
      if (id) { rec.id = id; console.log("다운 목록 찾음:", s.title, id); } else console.log("다운 목록 아직 없음:", s.title);
      await wait(700);
    }
    if (id && !s.img && !rec.img) {
      const img = await coverOf(id).catch(() => "");
      if (img) { rec.img = img; console.log("커버 찾음:", s.title); }
      await wait(700);
    }
    if (Object.keys(rec).length) store.songs[s.title] = rec;
  }
  if (JSON.stringify(store) !== before) fs.writeFileSync(IDF, JSON.stringify(store, null, 2) + "\n");

  async function searchSong(title, who) {
    const base = title.replace(/\s*[\(\[].*$/, "").trim();
    const explicit = /explicit/i.test(title);
    const nameRe = who ? new RegExp(who.split(/[·,&]/)[0].trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") : null;
    const ok = (name, artist) => {
      const n = norm(name);
      if (!n.startsWith(norm(base)) || /explicit/i.test(name) !== explicit || SKIP.test(name) || /remix|ver\.|version/i.test(name.replace(/explicit ver\./i, ""))) return false;
      return ARTIST.test(name + " " + artist) || (nameRe && nameRe.test(artist));
    };
    const j = JSON.parse(await get(`https://www.melon.com/search/keyword/index.json?query=${encodeURIComponent(base)}`, { Referer: "https://www.melon.com/" }));
    const hits = (j.SONGCONTENTS || []).filter((x) => ok(x.SONGNAME, x.ARTISTNAME));
    const exact = hits.find((x) => norm(x.SONGNAME) === norm(title)) || hits[0];
    if (exact) return String(exact.SONGID);
    const h = await get(`https://www.melon.com/search/song/index.htm?q=${encodeURIComponent(base)}&section=song`, { Referer: "https://www.melon.com/" });
    for (const row of h.split(/<tr[\s>]/i).slice(1)) {
      const m = row.match(/goSongDetail\(\s*'(\d+)'|data-song-no="(\d+)"/i) || [];
      const rid = m.slice(1).find(Boolean);
      const tx = text(row);
      if (rid && tx.toLowerCase().includes(base.toLowerCase()) && ok(base + (/explicit/i.test(tx) ? " explicit" : ""), tx)) return rid;
    }
    return "";
  }
  async function coverOf(id) {
    const h = await get(`https://www.melon.com/song/detail.htm?songId=${id}`, { Referer: "https://www.melon.com/" });
    const m = h.match(/property="og:image"\s+content="([^"]+)"/i) || h.match(/(https:\/\/cdnimg\.melon\.co\.kr\/cm2?\/album\/images\/[^"'\s?]+\.jpg)/i);
    return m ? m[1].split("?")[0] : "";
  }
}
console.log(["melon", "genie", "bugs"].every((a) => db[a]) ? "세 앱 모두 찾았어요." : "아직 못 찾은 앱이 있어요.");
