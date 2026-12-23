// 방탄소년단 포커스 곡 번호 찾기 (한 번만 돌리는 봇): 다섯 앱에서 곡을 검색해 번호를 data/bts-ids.json 에 적어요.
// 이미 찾은 번호는 다시 찾지 않아요. 못 찾은 것만 다시 하려면 Actions 에서 한 번 더 실행하면 돼요.
import fs from "fs";

const SONGS = ["Body to Body", "Hooligan", "2.0", "FYA", "Like Animals", "Aliens", "Merry Go Round", "Please", "One More Night", "Into the Sun", "they don’t know ‘bout us", "NORMAL (Explicit Ver.)", "NORMAL"];
// 번호를 이미 아는 곡: 봇이 제대로 찾는지 맞춰 보는 용도
const KNOWN = { "SWIM": { melon: "601555642", genie: "114356078", bugs: "6441889", flo: "580589356", vibe: "101782333" } };

const FILE = "data/bts-ids.json";
const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36" };
const ARTIST = /방탄소년단|\bBTS\b/i;
const text = (h) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|&apos;/g, "'").replace(/\s+/g, " ");
const norm = (t) => text(String(t || "")).toLowerCase().replace(/[^0-9a-z가-힣]/g, "");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, extra = {}) {
  const r = await fetch(url, { headers: { ...UA, ...extra }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error("응답 " + r.status);
  return r.text();
}
function walk(o, ok, out = []) {
  if (Array.isArray(o)) o.forEach((x) => walk(x, ok, out));
  else if (o && typeof o === "object") { if (ok(o)) out.push(o); Object.values(o).forEach((x) => walk(x, ok, out)); }
  return out;
}
// 표 한 줄에서: 제목이 똑같고(글자·숫자만 비교) 가수가 방탄소년단인 줄의 번호
function pick(html, splitter, idRe, title) {
  for (const row of html.split(splitter).slice(1)) {
    const id = (row.match(idRe) || []).slice(1).find(Boolean);
    if (!id || !ARTIST.test(text(row))) continue;
    const names = [...row.matchAll(/title="([^"]+)"/g)].map((m) => m[1].replace(/\s*(재생|상세정보 페이지 이동|듣기)$/, ""));
    for (const m of row.matchAll(/<a[^>]*>([\s\S]*?)<\/a>/g)) names.push(m[1].replace(/<span[\s\S]*?<\/span>/g, ""));
    if (names.some((n) => norm(n) === norm(title))) return id;
  }
  return "";
}

const FIND = {
  async melon(t, q) {
    const R = { Referer: "https://www.melon.com/" };
    const h = await get(`https://www.melon.com/search/song/index.htm?q=${q}&section=song`, R);
    const id = pick(h, /<tr[\s>]/i, /goSongDetail\(\s*'(\d+)'|data-song-no="(\d+)"/i, t);
    if (id) return id;
    const j = JSON.parse(await get(`https://www.melon.com/search/keyword/index.json?query=${encodeURIComponent(t)}`, R));
    const s = (j.SONGCONTENTS || []).find((x) => norm(x.SONGNAME) === norm(t) && ARTIST.test(x.ARTISTNAME));
    return s ? String(s.SONGID) : "";
  },
  async genie(t, q) { return pick(await get(`https://www.genie.co.kr/search/searchSong?query=${q}`), /<tr[^>]*class="list"/i, /songid="(\d+)"/i, t); },
  async bugs(t, q) {
    const H = { Referer: "https://music.bugs.co.kr/", "Accept-Language": "ko-KR,ko;q=0.9", Accept: "text/html,application/xhtml+xml" };
    return pick(await get(`https://music.bugs.co.kr/search/track?q=${q}`, H), /<tr[^>]*rowType="track"/i, /trackId="(\d+)"/i, t);
  },
  async flo(t, q) {
    const j = JSON.parse(await get(`https://www.music-flo.com/api/search/v2/search?searchType=TRACK&sortType=ACCURACY&size=50&page=1&keyword=${q}`,
      { Referer: "https://www.music-flo.com/", Accept: "application/json", "x-gm-app-name": "FLO_WEB", "x-gm-device-id": "web" }));
    const o = walk(j, (o) => o.id && o.name && (o.representationArtist || o.artistList))
      .find((o) => norm(o.name) === norm(t) && ARTIST.test(((o.representationArtist || {}).name || "") + " " + (o.artistList || []).map((a) => a.name).join(" ")));
    return o ? String(o.id) : "";
  },
  async vibe(t, q) {
    const j = JSON.parse(await get(`https://apis.naver.com/vibeWeb/musicapiweb/v3/search/track?query=${q}&start=1&display=50&sort=RELEVANCE`,
      { Referer: "https://vibe.naver.com/", Accept: "application/json" }));
    const o = walk(j, (o) => o.trackId && o.trackTitle)
      .find((o) => norm(o.trackTitle) === norm(t) && ARTIST.test((o.artists || []).map((a) => a.artistName).join(" ")));
    return o ? String(o.trackId) : "";
  }
};
const APPS = Object.keys(FIND);
const db = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
db.songs ??= {}; db.check = {};

for (const t of [...Object.keys(KNOWN), ...SONGS]) {
  const rec = KNOWN[t] ? {} : (db.songs[t] ??= {});
  for (const app of APPS) {
    if (rec[app]) continue;
    let err = "";
    const b = t.replace(/\s*\(.*$/, "");   // 검색은 괄호 앞 제목으로, 고를 때는 전체 제목으로
    for (const kw of [`방탄소년단 ${b}`, b, `방탄소년단 ${t}`]) {
      try { rec[app] = await FIND[app](t, encodeURIComponent(kw)); } catch (e) { err = e.message; }
      await wait(1200);
      if (rec[app]) break;
    }
    if (KNOWN[t]) db.check[app] = rec[app] === KNOWN[t][app] ? "맞음" : `다름 (찾은 값 ${rec[app] || "없음"}${err ? ", " + err : ""})`;
    if (!rec[app]) { delete rec[app]; if (err) console.log("  ", app, err); }
  }
  console.log(t, "→", APPS.map((a) => a + " " + (rec[a] || "못 찾음")).join(" · "));
}
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(db, null, 2) + "\n");
const miss = SONGS.flatMap((t) => APPS.filter((a) => !db.songs[t][a]).map((a) => `${t} (${a})`));
console.log("\n확인용 SWIM:", JSON.stringify(db.check));
console.log(miss.length ? `못 찾은 것 ${miss.length}개: ` + miss.join(", ") : "모두 찾았어요.");
