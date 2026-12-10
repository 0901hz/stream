// 샤잠 Top 200 (애플 뮤직 페이지에는 보통 앞 100곡만 나와요) (나라별 + 글로벌, 일간)에서 정국 곡 순위를 모아 data/shazam.json에 쌓아요. 하루 2번 실행.
import fs from "fs";
const FILE = "data/shazam.json";
const JK = /jung\s?kook|정국/i;
const H = { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36", accept: "application/json", referer: "https://www.shazam.com/charts/top-200/world" };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const DAY = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
const AT = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16).replace("T", " ");
const key = (t) => String(t || "").toLowerCase().replace(/\s*[\(\[].*$/, "").replace(/\s+/g, " ").trim();
async function json(u) { const r = await fetch(u, { headers: H }); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }

// 1) 나라 목록과 차트 id
const loc = await json("https://www.shazam.com/services/charts/locations");
console.log("locations 키:", Object.keys(loc).join(", "));
const lists = {};   // cc → listid
(loc.countries || []).forEach((c) => { if (c && c.id && c.listid) lists[String(c.id).toLowerCase()] = c.listid; });
const g = loc.global || {};
const gid = (g.top && g.top.listid) || g.listid || ((g.genres || []).find((x) => /^all|top/i.test(x.id || x.name || "")) || {}).listid;
if (gid) lists.global = gid;
console.log("차트", Object.keys(lists).length + "개", gid ? "(글로벌 포함)" : "(글로벌 id 못 찾음: " + JSON.stringify(g).slice(0, 200) + ")");

// 2) 차트 읽기: 샤잠 차트는 애플 뮤직 플레이리스트(pl.…)라서 애플 뮤직 페이지에서 읽어요 (애플 봇과 같은 방식, BUGS_PROXY 경유)
const PX = (process.env.BUGS_PROXY || "").replace(/\/$/, "");
async function page(url) {
  const go = PX ? `${PX}/?u=${encodeURIComponent(url)}` : url;
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(go, { headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "en-US,en;q=0.9" }, signal: AbortSignal.timeout(30000) });
      if (r.ok) return await r.text();
      console.log("HTTP", r.status, url);
    } catch (e) { console.log("실패", e.name, url); }
    await wait(1500);
  }
  return null;
}
function tracks(html) {
  const m = html && html.match(/<script[^>]*id="serialized-server-data"[^>]*>([\s\S]*?)<\/script>/);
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
      if (!seen.has(t)) { seen.add(t); out.push({ title: o.title, artist: a }); }
    }
    for (const v of Object.values(o)) walk(v);
  };
  try { walk(JSON.parse(m[1])); } catch (e) {}
  return out;
}
async function chart(cc, id) { return tracks(await page(`https://music.apple.com/${cc === "global" ? "us" : cc}/playlist/shazam/${id}`)); }

const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
const out = { songs: old.songs || {}, date: old.date || "", runs: (old.runs || []).slice(-20) };
let ok = 0, found = 0;
Object.values(out.songs).forEach((s) => { delete s.hist[DAY]; });   // 오늘 두 번째 실행이면 오늘 값은 새로 채워요
for (const [cc, id] of Object.entries(lists)) {
  try {
    const rows = await chart(cc, id);
    if (rows.length < 20) { console.log(cc, "줄 수 부족:", rows.length); if (ok === 0 && Object.keys(lists).indexOf(cc) >= 2) { console.log("세 나라 연속 실패라 멈춰요"); break; } continue; }
    if (ok === 0) console.log("첫 차트", cc, rows.length + "줄 · 1위", rows[0].title);
    ok++;
    rows.forEach((r, i) => {
      if (!JK.test(r.title + " " + r.artist)) return;
      const k = key(r.title), s = (out.songs[k] ||= { title: r.title, hist: {}, peak: {} });
      (s.hist[DAY] ||= {})[cc] = i + 1; found++;
      const p = s.peak[cc]; if (!p || i + 1 < p.rank) s.peak[cc] = { rank: i + 1, date: DAY };
      console.log("  ", cc, i + 1 + "위", r.title, "-", r.artist);
    });
  } catch (e) { console.log(cc, "실패:", e.message); if (ok === 0 && Object.keys(lists).indexOf(cc) >= 2) { console.log("세 나라 연속 실패라 멈춰요"); break; } }
  await wait(800);
}
console.log(`shazam ${ok}/${Object.keys(lists).length}개 읽음 · 정국 진입 ${found}건`);
if (ok < 5) { console.log("읽은 차트가 너무 적어서 저장 안 해요"); process.exit(0); }
out.date = DAY; out.runs.push({ at: AT, ok, found });
const lim = new Date(Date.now() + 9 * 36e5 - 90 * 864e5).toISOString().slice(0, 10);   // 90일 보관
Object.values(out.songs).forEach((s) => Object.keys(s.hist).forEach((d) => { if (d < lim) delete s.hist[d]; }));
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(out, null, 1) + "\n");
