import fs from "fs";
import * as cheerio from "cheerio";

const ARTISTS = {
  "6HaGTQPmzraVmaVxvz6EUc": "Jung Kook",
};
const FILE = "data/streams.json";
const num = (s) => Number(s.replace(/[^\d]/g, ""));

const db = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};

for (const [id, name] of Object.entries(ARTISTS)) {
  const res = await fetch(`https://kworb.net/spotify/artist/${id}_songs.html`, {
       headers: { "User-Agent": "my-archive-bot (personal fan site, once a day)" },
  });
  if (!res.ok) { console.error(id, res.status); continue; }
  const $ = cheerio.load(await res.text());

  const m = $.text().match(/Last updated:\s*(\d{4})\/(\d{2})\/(\d{2})/);
  if (!m) { console.error("업데이트 날짜 못 찾음", id); continue; }
  const date = `${m[1]}-${m[2]}-${m[3]}`;

  const songs = {};
  $("table tr").each((_, tr) => {
    const a = $(tr).find('a[href*="open.spotify.com/track/"]').first();
    if (!a.length) return;
    const tds = $(tr).find("td");
    const trackId = a.attr("href").split("/track/")[1];
    songs[trackId] = {
      title: a.text().trim(),
      feature: $(tds[0]).text().trim().startsWith("*"),
      streams: num($(tds[1]).text()),
      daily: num($(tds[2]).text()),
    };
  });

  if (!Object.keys(songs).length) { console.error("곡 0개", id); continue; }

  const PEAK = ["Global", "KR", "US", "JP", "GB"];
  const VER = /remix|instrumental|acapella|a cappella|sped up|slowed|\bmix\b|band ver|alternate|extended/i;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const UA = { headers: { "User-Agent": "my-archive-bot (personal fan site, once a day)" } };
  const day = (t) => { const m = String(t).match(/(\d{4})\/(\d{2})\/(\d{2})/); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; };
  const prevChart = db[id]?.chart ?? {};
  const chart = {};
  const ps = (t) => { const m = String(t).match(/(\d+)\s*\(([\d,]+)\)/); return m ? { rank: +m[1], streams: num(m[2]) } : null; };
  try {
    const r0 = await fetch(`https://kworb.net/spotify/artist/${id}.html`, UA);
    const charted = new Map();
    if (r0.ok) {
      const $a = cheerio.load(await r0.text());
      $a('a[href*="/track/"]').each((_, el) => { const t = $a(el).attr("href").split("/track/")[1].replace(".html", ""); if (!charted.has(t)) charted.set(t, $a(el).text().trim()); });
    }
    for (const [tid, tname] of charted) {
      const title = songs[tid]?.title || tname;
      if (!title || VER.test(title)) continue;
      await sleep(1000);
      const r = await fetch(`https://kworb.net/spotify/track/${tid}.html`, UA);
      if (!r.ok) continue;
      const $t = cheerio.load(await r.text());
      const peaks = {}, hist = {};
      $t("table").each((_, tb) => {
        const rows = $t(tb).find("tr");
        const head = rows.first().find("th, td").map((_, c) => $t(c).text().trim()).get();
        const ds = [];
        rows.slice(1).each((_, tr) => { const f = $t(tr).find("td").first().text().trim(); if (!isNaN(day(f)) && ds.length < 2) ds.push(day(f)); });
        if (ds.length && !(ds.length === 2 && Math.abs(ds[1] - ds[0]) >= 6 * 864e5)) {
          rows.slice(1).each((_, tr) => {
            const cells = $t(tr).find("td"), d = cells.first().text().trim();
            if (isNaN(day(d))) return;
            const k = d.replace(/\//g, "-");
            head.forEach((code, i) => { if (!i || !code) return; const v = ps($t(cells[i]).text()); if (v) (hist[k] = hist[k] || {})[code] = v.rank; });
          });
        }
        if (!head.includes("Global")) return;
        let peakRow = null; const dates = [];
        rows.slice(1).each((_, tr) => {
          const first = $t(tr).find("td").first().text().trim();
          if (first === "Peak") peakRow = $t(tr).find("td").map((_, c) => $t(c).text().trim()).get();
          else if (!isNaN(day(first)) && dates.length < 2) dates.push(day(first));
        });
        if (!peakRow) return;
        const isDaily = !(dates.length === 2 && Math.abs(dates[1] - dates[0]) >= 6 * 864e5);
        if (isDaily) {
          const c = {};
          for (const code of PEAK) {
            const i = head.indexOf(code); if (i < 0) continue;
            let first = null, days = 0;
            rows.slice(1).each((_, tr) => {
              const cells = $t(tr).find("td"), d = cells.first().text().trim();
              if (isNaN(day(d))) return;
              const v = ps($t(cells[i]).text());
              if (v) { days++; first = { date: d.replace(/\//g, "-"), ...v }; }
            });
            const pk = ps(peakRow[i]);
            if (pk) c[code] = first ? { first, peak: pk, days } : { peak: pk };
          }
          if (Object.keys(c).length) chart[tid] = { title, ...c };
        }
        const kind = dates.length === 2 && Math.abs(dates[1] - dates[0]) >= 6 * 864e5 ? "weekly" : "daily";
        const pk = {};
        for (const code of PEAK) {
          const i = head.indexOf(code);
          const n = i >= 0 ? parseInt(String(peakRow[i]).replace(/[^\d].*$/, ""), 10) : NaN;
          if (n > 0) pk[code] = n;
        }
        if (Object.keys(pk).length) peaks[kind] = pk;
      });
      if (songs[tid] && Object.keys(peaks).length) songs[tid].peaks = peaks;
      if (chart[tid]) { const h60 = {}; Object.keys(hist).sort().reverse().slice(0, 500).forEach((k) => { h60[k] = hist[k]; }); chart[tid].hist = h60; }
    }
  } catch (e) { console.error("최고 순위 못 읽음", e.message); }

  const prev = db[id]?.songs ?? {};
  for (const [tid, s] of Object.entries(songs)) {
    s.history = { ...(prev[tid]?.history ?? {}), [date]: s.streams };

    const p = prev[tid];
    if (p?.billion) s.billion = p.billion;
    else if (p && p.streams < 1e9 && s.streams >= 1e9) s.billion = date;
  }
  for (const [tid, c] of Object.entries(chart)) {
    const p = prevChart[tid]; if (!p) continue;
    const hist = { ...(p.hist || {}), ...(c.hist || {}) }, hk = Object.keys(hist).sort().reverse().slice(0, 500);
    c.hist = Object.fromEntries(hk.map((k) => [k, hist[k]]));
    for (const code of Object.keys(p)) {
      if (["title", "hist"].includes(code)) continue;
      const o = p[code], n = c[code];
      if (!n) { c[code] = o; continue; }
      if (o.first && (!n.first || o.first.date < n.first.date)) n.first = o.first;
      if (o.peak && (!n.peak || o.peak.rank < n.peak.rank)) n.peak = o.peak;
      const cnt = hk.filter((k) => hist[k] && hist[k][code] != null).length;
      n.days = Math.max(cnt, o.days || 0, n.days || 0);
    }
  }
  for (const [tid, c] of Object.entries(prevChart)) if (!chart[tid]) chart[tid] = c;
  for (const [tid, c] of Object.entries(chart)) {
    const bk = (t) => String(t || "").toLowerCase().replace(/\s*[\(\[].*$/, "").trim();
    const sg = songs[tid] || Object.values(songs).find((x) => bk(x.title) === bk(c.title));
    const h = sg?.history, old = h && Object.keys(h).sort()[0] <= "2026-11-23";
    if (old) for (const code of Object.keys(c)) if (!["title", "hist"].includes(code)) { delete c[code].first; delete c[code].days; }
  }
  db[id] = { name, date, songs, chart };
}

fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(db, null, 1));
