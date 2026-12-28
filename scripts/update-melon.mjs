import fs from "fs";

const FILE = "data/melon.json";
const MATCH = /정국|jung\s?kook|jungkook/i;
// 가수 이름에 정국이 없는 참여곡: 곡 제목을 여기에 적으면 같이 기록해요 (대소문자 상관없음, 일부만 적어도 돼요)
const EXTRA = ["Love is Blind"];
const isJK = (c) => MATCH.test(c.artist ?? "") || MATCH.test(c.title ?? "") ||
  EXTRA.some((t) => String(c.title ?? "").toLowerCase().includes(t.toLowerCase()));
const KEEP_MS = 6 * 60 * 60 * 1000;
const HISTORY_HOURS = 24 * 14;
// 발매 후 같은 시간대 최고 순위. 발매(12.3) 때부터 2026-12-20 23시까지의 값이고, 그 뒤는 history 로 이어서 hourBest 에 적어요 (r 최고 · at 세운 때 · p 그 전 최고)
const BEST = { "604165914": { until: "2026-12-20 23", top: { "00": 9, "01": 11, "02": 11, "03": 11, "04": 11, "05": 11, "06": 11, "07": 11, "08": 9, "09": 8, "10": 9, "11": 9, "12": 9, "13": 9, "14": 9, "15": 9, "16": 10, "17": 10, "18": 10, "19": 10, "20": 9, "21": 9, "22": 8, "23": 7 } } };

async function getChart() {
  if (process.env.MELON_MOCK) return JSON.parse(fs.readFileSync(process.env.MELON_MOCK, "utf8"));
  const m = await import("melona");
  const MelonChart = m.MelonChart ?? m.default?.MelonChart;
  if (!MelonChart) throw new Error("melona 에서 MelonChart 를 못 찾았어요. 패키지 버전을 확인해 주세요.");
  const chart = new MelonChart({ timeout: 20000, retryOptions: { maxRetries: 3, baseDelay: 2000 } });
  return await chart.getChart();
}

const now = new Date();
const kst = new Date(now.getTime() + 9 * 3600 * 1000).toISOString().replace("T", " ").slice(0, 16);
const hourKey = kst.slice(0, 13);

const alive = setInterval(() => {}, 1000);   // 재시도를 기다리는 동안 꺼지지 않게
const list = await getChart();
if (!Array.isArray(list) || list.length < 50) {
  console.error("차트 응답이 이상해요 (곡 수:", Array.isArray(list) ? list.length : typeof list, ")");
  process.exit(1);
}

try {
  const dir = "data/melon100", f100 = `${dir}/${kst.slice(0, 10)}.json`;
  fs.mkdirSync(dir, { recursive: true });
  const day = fs.existsSync(f100) ? JSON.parse(fs.readFileSync(f100, "utf8")) : { songs: {}, hours: {} };
  day.hours[kst.slice(11, 13)] = list.map((c) => {
    const id = String(c.songNo);
    day.songs[id] = { t: c.title, a: c.artist, img: c.albumImg, ...(isJK(c) ? { j: 1 } : {}) };
    const lk = Number(c.likeCnt);
    return [id, c.rank, Number.isFinite(lk) ? lk : null];
  });
  fs.writeFileSync(f100, JSON.stringify(day));
} catch (e) {
  console.error("TOP100 전체 저장 실패 (나머지는 계속 저장해요):", e.message);
}

const prev = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : null;
const db = prev ?? { since: kst, checked: kst, checkedAt: now.toISOString(), songs: {} };
const before = JSON.stringify(db.songs);
db.charts ??= {};
const beforeCharts = JSON.stringify(db.charts);
for (const k of Object.keys(db.charts)) { if (k === "top") delete db.charts[k]; else delete db.charts[k].all; }

for (const s of Object.values(db.songs)) s.rank = null;

for (const c of list) {
  if (!isJK(c)) continue;
  const id = String(c.songNo);
  const s = db.songs[id] ?? { title: c.title, artist: c.artist, album: c.album, firstSeen: kst, peak: null };
  s.title = c.title; s.artist = c.artist; s.album = c.album; s.img = c.albumImg;
  s.likeCnt = c.likeCnt;
  // 좋아요 추이: 시간별(순위 기록과 같은 기간) + 날짜별 마지막 값(계속 보관)
  const lk = Number(c.likeCnt);
  if (Number.isFinite(lk) && lk > 0) {
    (s.likes ??= {})[hourKey] = lk;
    (s.likeDay ??= {})[kst.slice(0, 10)] = lk;
  }
  s.rank = c.rank;
  s.lastSeen = kst;
  if (!s.peak || c.rank < s.peak.rank) s.peak = { rank: c.rank, at: kst };
  (s.history ??= {})[hourKey] = c.rank;
  db.songs[id] = s;
}

for (const [id, b] of Object.entries(BEST)) {
  const s = db.songs[id];
  if (!s) continue;
  s.hourBest ??= Object.fromEntries(Object.entries(b.top).map(([h, r]) => [h, { r, at: b.until }]));
  s.bestUntil ??= b.until;
  for (const k of Object.keys(s.history ?? {}).sort()) {
    if (k <= s.bestUntil) continue;
    const r = s.history[k], h = k.slice(11), o = s.hourBest[h];
    if (r != null && (!o || r < o.r)) s.hourBest[h] = { r, at: k, ...(o ? { p: o.r } : {}) };
    s.bestUntil = k;
  }
}

for (const s of Object.values(db.songs)) {
  if (s.rank == null) (s.history ??= {})[hourKey] = null;
  const ks = Object.keys(s.history ?? {}).sort();
  for (const k of ks.slice(0, Math.max(0, ks.length - HISTORY_HOURS))) delete s.history[k];
  const lks = Object.keys(s.likes ?? {}).sort();
  for (const k of lks.slice(0, Math.max(0, lks.length - HISTORY_HOURS))) delete s.likes[k];
}

async function getDaily() {
  const res = await fetch("https://www.melon.com/chart/day/index.htm", {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36", "Accept-Language": "ko-KR,ko;q=0.9" },
  });
  if (!res.ok) throw new Error("일간 차트 응답 " + res.status);
  const html = await res.text();
  const rows = [];
  const re = /<tr[^>]*class="lst(?:50|100)"[^>]*data-song-no="(\d+)"[\s\S]*?<\/tr>/g;
  let m;
  while ((m = re.exec(html))) {
    const row = m[0];
    const rank = Number((row.match(/<span class="rank\s*">\s*(\d+)/) || [])[1]);
    const strip = (t) => (t || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    const title = strip((row.match(/class="ellipsis rank01">([\s\S]*?)<\/div>/) || [])[1]);
    const artist = strip((row.match(/class="ellipsis rank02">([\s\S]*?)<\/span>/) || [])[1]);
    if (rank) rows.push({ songNo: m[1], rank, title, artist });
  }
  return rows;
}

const kstHour = Number(kst.slice(11, 13));
const yday = new Date(now.getTime() + 9 * 3600 * 1000 - 24 * 3600 * 1000).toISOString().slice(0, 10);
if (kstHour >= 13 && db.dailyDate !== yday) {
  try {
    const daily = await getDaily();
    if (daily.length < 50) throw new Error("일간 곡 수가 이상해요: " + daily.length);
    const seen = new Set();
    for (const c of daily) {
      const id = String(c.songNo);
      if (!db.songs[id] && !isJK(c)) continue;
      const s = db.songs[id] ?? { title: c.title, artist: c.artist, firstSeen: kst, peak: null, rank: null };
      (s.daily ??= {})[yday] = c.rank;
      db.songs[id] = s; seen.add(id);
    }
    for (const [id, s] of Object.entries(db.songs)) if (!seen.has(id)) (s.daily ??= {})[yday] = null;
    db.dailyDate = yday;
    console.log("일간 저장:", yday, seen.size + "곡");
  } catch (e) {
    console.error("일간 차트 실패 (실시간은 계속 저장해요):", e.message);
  }
}

const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36", "Accept-Language": "ko-KR,ko;q=0.9" };
const strip = (t) => (t || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const CHARTS = {
  hot100: { url: "https://www.melon.com/chart/hot100/index.htm", keep: 1, daily: false },
  week:   { url: "https://www.melon.com/chart/week/index.htm",   keep: 12, daily: true },
  month:  { url: "https://www.melon.com/chart/month/index.htm",  keep: 12, daily: true },
  year:   { url: "https://www.melon.com/chart/age/index.htm?chartType=YE&chartGenre=KPOP", keep: 5, daily: true },
};

async function getPage(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error("응답 " + res.status);
  const html = await res.text();
  const rows = [];
  const re = /<tr[^>]*data-song-no="(\d+)"[^>]*>[\s\S]*?<\/tr>/g;
  let m;
  while ((m = re.exec(html))) {
    const row = m[0];
    const rank = Number((row.match(/<span class="rank\s*">\s*(\d+)/) || [])[1]);
    const title = strip((row.match(/class="ellipsis rank01">([\s\S]*?)<\/div>/) || [])[1]);
    const artist = strip((row.match(/class="ellipsis rank02">([\s\S]*?)<\/span>/) || [])[1]);
    const img = (row.match(/<img[^>]+src="([^"]+)"/) || [])[1] || "";
    if (rank) rows.push({ songNo: m[1], rank, title, artist, img });
  }
  return { rows, html, text: strip(html) };
}

function periodLabel(kind, text) {
  if (kind === "week") {
    const r = text.match(/(\d{4})\.(\d{2})\.(\d{2})\s*[~-]\s*(\d{4})\.(\d{2})\.(\d{2})/);
    if (r) return `${r[1]}-${r[2]}-${r[3]}~${r[4]}-${r[5]}-${r[6]}`;
  }
  if (kind === "month") {
    const d = new Date(now.getTime() + 9 * 3600 * 1000);
    d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() - 1);
    return d.toISOString().slice(0, 7);
  }
  if (kind === "year") return kst.slice(0, 4);
  return kst.slice(0, 10);
}

for (const [kind, cfg] of Object.entries(CHARTS)) {
  const c = db.charts[kind] ??= { periods: {} };
  if (cfg.daily && !(kstHour >= 13 && c.fetched !== kst.slice(0, 10))) continue;
  try {
    const { rows, html, text } = await getPage(cfg.url);
    if (rows.length < 50) throw new Error("곡 수가 이상해요: " + rows.length);
    const items = {};
    for (const r of rows) {
      if (!db.songs[r.songNo] && !isJK(r)) continue;
      items[r.songNo] = { rank: r.rank, title: r.title, artist: r.artist, img: r.img };
    }
    const label = cfg.daily ? periodLabel(kind, text) : "latest";
    if (JSON.stringify(c.periods[label]) !== JSON.stringify(items)) {
      c.periods[label] = items;
      c.at = kst;
    }
    if (cfg.daily) c.fetched = kst.slice(0, 10);
    if (kind === "hot100") {
      try {   // HOT100 전체 100곡도 시간마다 저장 (사이트 차트 › 멜론 › HOT100)
        const dir = "data/melon100/hot", f = `${dir}/${kst.slice(0, 10)}.json`;
        fs.mkdirSync(dir, { recursive: true });
        const un = (t) => t.replace(/&nbsp;/g, " ").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
        const day = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : { songs: {}, hours: {} };
        day.hours[kst.slice(11, 13)] = rows.map((r) => {
          const e = html.slice(html.indexOf(`data-song-no="${r.songNo}"`)), cell = (e.match(/class="ellipsis rank02">([\s\S]*?)<\/div>/) || [])[1] || "";
          const a = strip(cell.split(/<span/)[0]) || r.artist;   // 가수 이름이 두 번 적혀 있어서 앞쪽만
          day.songs[r.songNo] = { t: un(r.title), a: un(a), img: r.img.replace(/(\.jpg).*$/, "$1"), ...(isJK(r) ? { j: 1 } : {}) };
          return [r.songNo, r.rank, null];
        });
        fs.writeFileSync(f, JSON.stringify(day));
      } catch (e) { console.error("HOT100 전체 저장 실패 (나머지는 계속 저장해요):", e.message); }
      const hist = (c.history ??= {});
      for (const id of new Set([...Object.keys(hist), ...Object.keys(items)])) {
        const h = (hist[id] ??= {});
        h[hourKey] = items[id] ? items[id].rank : null;
        const hk = Object.keys(h).sort();
        for (const k of hk) { const p = (c.peaks ??= {})[id]; if (typeof h[k] === "number" && (!p || h[k] < p.rank)) c.peaks[id] = { rank: h[k], at: k + ":00" }; }
        for (const k of hk.slice(0, Math.max(0, hk.length - HISTORY_HOURS))) delete h[k];
      }
    }
    const ks = Object.keys(c.periods).sort();
    for (const k of ks.slice(0, Math.max(0, ks.length - cfg.keep))) delete c.periods[k];
    console.log(`${kind} 저장:`, label, Object.keys(items).length + "곡");
  } catch (e) {
    console.error(`${kind} 차트 실패 (나머지는 계속 저장해요):`, e.message);
  }
}

const changed = JSON.stringify(db.songs) !== before || JSON.stringify(db.charts) !== beforeCharts;
const stale = !prev?.checkedAt || now - new Date(prev.checkedAt) > KEEP_MS;
if (!changed && !stale) { console.log("바뀐 것 없음 — 저장 안 함"); process.exit(0); }

db.checked = kst; db.checkedAt = now.toISOString();
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(db, null, 1));
console.log(`저장: 정국 곡 ${Object.values(db.songs).filter((s) => s.rank).length}곡 차트인 / 기록 ${Object.keys(db.songs).length}곡`);
clearInterval(alive);
