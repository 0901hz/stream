// 지니 실시간 TOP200 · 벅스 실시간 TOP100에서 정국 곡 순위를 가져와 data/genie.json, data/bugs.json 에 저장해요
// 가져오기에 실패하면 이전 파일을 그대로 둬요 (멜론 기록에는 영향 없어요)
import fs from "fs";

const MATCH = /정국|jung\s?kook|jungkook/i;
// 가수 이름에 정국이 없는 참여곡: 곡 제목을 여기에 적으면 같이 기록해요 (대소문자 상관없음, 일부만 적어도 돼요)
const EXTRA = ["Love is Blind"];
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const isJK = (r) => MATCH.test(r.title + " " + r.artist) || EXTRA.some((t) => r.title.toLowerCase().includes(t.toLowerCase()));
const txt = (s) => String(s || "").replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const kst = () => { const d = new Date(Date.now() + 9 * 3600e3); return d.toISOString().slice(0, 13).replace("T", " ") + ":00"; };

async function get(url, ref) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { "User-Agent": UA, Referer: ref, "Accept-Language": "ko-KR,ko;q=0.9" } });
    if (r.ok) return r.text();
    console.log("  ", r.status, url);
    if (r.status !== 429 && r.status < 500) throw new Error(String(r.status));
    await wait(4000 * (i + 1));
  }
  throw new Error("재시도 실패");
}
const img = (s) => { const m = s.match(/<img[^>]+src="([^"]+)"/i); return m ? (m[1].startsWith("//") ? "https:" + m[1] : m[1]) : ""; };

async function genie() {
  const rows = [];
  for (let pg = 1; pg <= 4; pg++) {
    const h = await get(`https://www.genie.co.kr/chart/top200?ditc=D&rtm=Y&pg=${pg}`, "https://www.genie.co.kr/chart/top200");
    h.split(/<tr class="list"/i).slice(1).forEach((s) => {
      const rk = s.match(/<td class="number">\s*(\d+)/i);
      const t = s.match(/class="title ellipsis"[^>]*>([\s\S]*?)<\/a>/i);
      const a = s.match(/class="artist ellipsis"[^>]*>([\s\S]*?)<\/a>/i);
      const al = s.match(/class="albumtitle ellipsis"[^>]*>([\s\S]*?)<\/a>/i);
      const id = s.match(/songid="(\d+)"/i);
      if (rk && t) rows.push({ id: id ? id[1] : "", rank: +rk[1], title: txt(t[1].replace(/<span class="icon[^>]*>[\s\S]*?<\/span>/gi, "")), artist: txt(a && a[1]), album: txt(al && al[1]), img: img(s) });
    });
    await wait(800);
  }
  return rows;
}

async function bugs() {
  const h = await get("https://music.bugs.co.kr/chart/track/realtime/total", "https://music.bugs.co.kr/chart");
  const rows = [];
  let parts = h.split(/<tr\s+rowType="track"/i).slice(1);
  if (!parts.length) parts = h.split(/<tr\b(?=[^>]*trackid=)/i).slice(1);   // 모양이 바뀌었을 때 대비
  if (!parts.length) {
    const i = h.search(/trackid|ranking|class="title"/i);
    console.log("  벅스 페이지 길이:", h.length, "/ <tr 개수:", (h.match(/<tr\b/gi) || []).length);
    console.log("  벅스 앞부분:", h.slice(0, 200).replace(/\s+/g, " "));
    if (i >= 0) console.log("  벅스 곡 근처:", h.slice(Math.max(0, i - 300), i + 300).replace(/\s+/g, " "));
  }
  parts.forEach((s) => {
    const rk = s.match(/class="ranking"[^>]*>\s*<strong>(\d+)<\/strong>/i);
    const t = s.match(/<p class="title"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
    const a = s.match(/<p class="artist"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
    const al = s.match(/<a[^>]*class="album"[^>]*>([\s\S]*?)<\/a>/i);
    const id = s.match(/trackId="(\d+)"/i);
    if (rk && t) rows.push({ id: id ? id[1] : "", rank: +rk[1], title: txt(t[1]), artist: txt(a && a[1]), album: txt(al && al[1]), img: img(s) });
  });
  return rows;
}

for (const [name, fn] of [["genie", genie], ["bugs", bugs]]) {
  const FILE = `data/${name}.json`;
  try {
    const rows = await fn();
    console.log(name, "차트 줄 수:", rows.length);
    if (rows.length < 50) { console.log(name, "줄 수가 너무 적어서 저장 안 해요"); continue; }
    const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : { songs: [] };
    const prev = {};
    (old.songs || []).forEach((s) => { prev[s.title] = s.rank; });
    const at = kst();
    const same = (old.songs || []).reduce((m, s) => (m[s.title] = s.prev, m), {});
    const songs = rows.filter(isJK).map((r) => {
      const p = !old.checked ? undefined : old.checked !== at ? (prev[r.title] ?? null) : same[r.title];
      return p === undefined ? r : { ...r, prev: p };    // prev: 1시간 전 순위 (null = 새로 진입)
    });
    songs.forEach((s) => console.log("  ", s.rank, s.title, "-", s.artist));
    const out = { checked: at, songs };
    if (JSON.stringify(out.songs) === JSON.stringify(old.songs) && old.checked === at) { console.log(name, "바뀐 것 없음"); continue; }
    fs.writeFileSync(FILE, JSON.stringify(out, null, 2) + "\n");
    console.log(name, "저장:", songs.length, "곡");
  } catch (e) {
    console.log(name, "실패:", e.message, "(이전 기록 유지)");
  }
}
