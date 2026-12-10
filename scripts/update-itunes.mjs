// 아이튠즈 나라별 Top Songs(판매 순위, 수시 갱신)에서 정국 곡 순위를 매시 모아 data/itunes.json에 쌓아요. 화면에는 아직 안 보여요 (모으기만).
import fs from "fs";
const FILE = "data/itunes.json";
const JK = /jung\s?kook|정국/i;
const CC = ["us", "gb", "ca", "au", "nz", "ie", "jp", "tw", "hk", "sg", "my", "ph", "id", "th", "vn", "in", "de", "fr", "it", "es", "nl", "be", "at", "ch", "se", "no", "fi", "dk", "pl", "pt", "tr", "br", "mx", "ar", "cl", "co", "pe", "sa", "ae", "eg", "za"];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const HK = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 13).replace("T", " ");   // 한국 시간 "YYYY-MM-DD HH"
const key = (t) => String(t || "").toLowerCase().replace(/\s*[\(\[].*$/, "").replace(/\s+/g, " ").trim();

const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
const out = { songs: old.songs || {}, checked: old.checked || "" };
Object.values(out.songs).forEach((s) => { delete s.hist[HK]; });
let ok = 0, found = 0;
for (const cc of CC) {
  try {
    const r = await fetch(`https://itunes.apple.com/${cc}/rss/topsongs/limit=200/json`, { headers: { "user-agent": "Mozilla/5.0" } });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const e = ((await r.json()).feed || {}).entry || [];
    if (e.length < 20) { console.log(cc, "줄 수 부족:", e.length); continue; }
    ok++;
    e.forEach((x, i) => {
      const t = (x["im:name"] || {}).label || "", a = (x["im:artist"] || {}).label || "";
      if (!JK.test(t + " " + a)) return;
      const s = (out.songs[key(t)] ||= { title: t, hist: {}, peak: {} });
      (s.hist[HK] ||= {})[cc] = i + 1; found++;
      const p = s.peak[cc]; if (!p || i + 1 < p.rank) s.peak[cc] = { rank: i + 1, at: HK };
      console.log("  ", cc, i + 1 + "위", t, "-", a);
    });
  } catch (err) { console.log(cc, "실패:", err.message); }
  await wait(400);
}
console.log(`itunes ${ok}/${CC.length}개 읽음 · 정국 진입 ${found}건`);
if (ok < 5) { console.log("읽은 나라가 너무 적어서 저장 안 해요"); process.exit(0); }
out.checked = HK;
const lim = new Date(Date.now() + 9 * 36e5 - 60 * 864e5).toISOString().slice(0, 10);   // 60일 보관
Object.values(out.songs).forEach((s) => Object.keys(s.hist).forEach((h) => { if (h < lim) delete s.hist[h]; }));
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(out) + "\n");
