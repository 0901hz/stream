// 샤잠 Top 200 (나라별 + 글로벌, 일간)에서 정국 곡 순위를 모아 data/shazam.json에 쌓아요. 하루 2번 실행.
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

// 2) 차트 읽기 (애플 뮤직 형식, 페이지 넘김)
async function chart(cc, id) {
  const store = cc === "global" ? "us" : cc;
  let u = `https://www.shazam.com/services/amapi/v1/catalog/${store}/playlists/${id}/tracks?limit=100&l=en-US`, out = [];
  for (let i = 0; u && i < 3; i++) {
    const d = await json(u);
    (d.data || []).forEach((t) => { const a = t.attributes || {}; out.push({ title: a.name || "", artist: a.artistName || "" }); });
    u = d.next && out.length < 200 ? "https://www.shazam.com/services/amapi" + d.next + (d.next.includes("l=") ? "" : "&l=en-US") : "";
  }
  return out;
}

const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
const out = { songs: old.songs || {}, date: old.date || "", runs: (old.runs || []).slice(-20) };
let ok = 0, found = 0;
Object.values(out.songs).forEach((s) => { delete s.hist[DAY]; });   // 오늘 두 번째 실행이면 오늘 값은 새로 채워요
for (const [cc, id] of Object.entries(lists)) {
  try {
    const rows = await chart(cc, id);
    if (rows.length < 20) { console.log(cc, "줄 수 부족:", rows.length); continue; }
    ok++;
    rows.forEach((r, i) => {
      if (!JK.test(r.title + " " + r.artist)) return;
      const k = key(r.title), s = (out.songs[k] ||= { title: r.title, hist: {}, peak: {} });
      (s.hist[DAY] ||= {})[cc] = i + 1; found++;
      const p = s.peak[cc]; if (!p || i + 1 < p.rank) s.peak[cc] = { rank: i + 1, date: DAY };
      console.log("  ", cc, i + 1 + "위", r.title, "-", r.artist);
    });
  } catch (e) { console.log(cc, "실패:", e.message); }
  await wait(800);
}
console.log(`shazam ${ok}/${Object.keys(lists).length}개 읽음 · 정국 진입 ${found}건`);
if (ok < 5) { console.log("읽은 차트가 너무 적어서 저장 안 해요"); process.exit(0); }
out.date = DAY; out.runs.push({ at: AT, ok, found });
const lim = new Date(Date.now() + 9 * 36e5 - 90 * 864e5).toISOString().slice(0, 10);   // 90일 보관
Object.values(out.songs).forEach((s) => Object.keys(s.hist).forEach((d) => { if (d < lim) delete s.hist[d]; }));
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(out, null, 1) + "\n");
