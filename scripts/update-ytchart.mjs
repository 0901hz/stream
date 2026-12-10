// 유튜브 차트 "일간 인기곡"(나라별 + 글로벌)에서 정국 곡 순위를 모아 data/ytchart.json에 쌓아요. 하루 2번 실행.
// 유튜브 차트 사이트(charts.youtube.com)가 내부에서 쓰는 주소를 읽어요. 사이트가 바뀌면 고쳐야 할 수 있어요.
import fs from "fs";
const FILE = "data/ytchart.json";
const JK = /jung\s?kook|정국/i;
const CC = ["global", "kr", "us", "jp", "gb", "ca", "au", "nz", "ie", "de", "fr", "it", "es", "nl", "be", "at", "ch", "se", "no", "fi", "dk", "pl", "pt", "cz", "hu", "ro", "gr", "tr", "ru", "ua", "il", "sa", "ae", "eg", "ng", "ke", "za", "in", "pk", "id", "ph", "th", "vn", "my", "sg", "tw", "hk", "br", "mx", "ar", "cl", "co", "pe", "ec", "bo", "py", "uy", "cr", "gt", "hn", "sv", "ni", "pa", "do", "is", "ee", "lv", "lt", "rs", "sk", "si", "lu", "by"];
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const KST = new Date(Date.now() + 9 * 36e5).toISOString();
const key = (t) => String(t || "").toLowerCase().replace(/\s*[\(\[].*$/, "").replace(/\s+/g, " ").trim();

// 1) 차트 사이트에서 접속 정보(키·버전) 읽기
const home = await (await fetch("https://charts.youtube.com/charts/TopSongs/global/daily", { headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9" } })).text();
const API = (home.match(/"INNERTUBE_API_KEY"\s*:\s*"([^"]+)"/) || [])[1];
const VER = (home.match(/"INNERTUBE_CLIENT_VERSION"\s*:\s*"([^"]+)"/) || [])[1] || "2.0";
const CN = (home.match(/"INNERTUBE_CLIENT_NAME"\s*:\s*"([^"]+)"/) || [])[1] || "WEB_MUSIC_ANALYTICS";
console.log("접속 정보:", API ? "키 있음" : "키 없음", CN, VER, "· 페이지 길이", home.length);
// 요즘 유튜브는 키 없이도 받아 줘서, 키가 없으면 키 없이 요청해요

async function chart(cc) {
  const body = { context: { client: { clientName: CN, clientVersion: VER, hl: "en", gl: "US", theme: "MUSIC" }, capabilities: {}, request: { internalExperimentFlags: [] } },
    browseId: "FEmusic_analytics_charts_home", query: `perspective=CHART_DETAILS&chart_params_country_code=${cc}&chart_params_chart_type=TRACKS&chart_params_period_type=DAILY` };
  const r = await fetch(`https://charts.youtube.com/youtubei/v1/browse?alt=json${API ? "&key=" + API : ""}&prettyPrint=false`, { method: "POST", headers: { "user-agent": UA, "content-type": "application/json", "x-youtube-client-name": "31", "x-youtube-client-version": VER, origin: "https://charts.youtube.com", referer: "https://charts.youtube.com/" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error("HTTP " + r.status + " " + (await r.text()).slice(0, 150).replace(/\s+/g, " "));
  const d = await r.json(), rows = [], dates = [];
  const walk = (o) => {
    if (!o || typeof o !== "object") return;
    if (o.chartEntryMetadata && o.name) rows.push({ rank: +o.chartEntryMetadata.currentPosition, title: o.name, artist: (o.artists || []).map((a) => a.name).join(", ") });
    if (typeof o.endDate === "string") dates.push(o.endDate);
    for (const v of Object.values(o)) walk(v);
  };
  walk(d);
  if (!rows.length && cc === "global") console.log("응답 앞부분:", JSON.stringify(d).slice(0, 300));
  return { rows: rows.filter((x) => x.rank > 0), date: dates.sort().pop() || "" };
}

const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
const out = { songs: old.songs || {}, date: old.date || "", runs: (old.runs || []).slice(-20) };
let ok = 0, found = 0, cDate = "", seen = {};
for (const cc of CC) {
  try {
    const { rows, date } = await chart(cc);
    if (rows.length < 20) { console.log(cc, "줄 수 부족:", rows.length); if (!ok && CC.indexOf(cc) >= 2) { console.log("세 나라 연속 실패라 멈춰요"); break; } continue; }
    if (!ok) console.log("첫 차트", cc, rows.length + "줄 · 1위", rows[0].title, "· 차트 날짜", date || "(모름)");
    ok++;
    const day = date ? date.slice(0, 10) : KST.slice(0, 10);   // 차트에 적힌 날짜로 저장해요
    cDate = day > cDate ? day : cDate;
    rows.forEach((r) => {
      if (!JK.test(r.title + " " + r.artist)) return;
      const k = key(r.title), s = (out.songs[k] ||= { title: r.title, hist: {}, peak: {} });
      if (!seen[k + day]) { seen[k + day] = 1; s.hist[day] = {}; }   // 그 날짜는 이번 결과로 새로 채워요
      s.hist[day][cc] = r.rank; found++;
      const p = s.peak[cc]; if (!p || r.rank < p.rank) s.peak[cc] = { rank: r.rank, date: day };
      console.log("  ", cc, r.rank + "위", r.title, "-", r.artist);
    });
  } catch (e) { console.log(cc, "실패:", e.message); if (!ok && CC.indexOf(cc) >= 2) { console.log("세 나라 연속 실패라 멈춰요"); break; } }
  await wait(700);
}
console.log(`ytchart ${ok}/${CC.length}개 읽음 · 정국 진입 ${found}건 · 차트 날짜 ${cDate}`);
if (ok < 5) { console.log("읽은 차트가 너무 적어서 저장 안 해요"); process.exit(0); }
out.date = cDate; out.runs.push({ at: KST.slice(0, 16).replace("T", " "), ok, found });
const lim = new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10);   // 90일 보관
Object.values(out.songs).forEach((s) => Object.keys(s.hist).forEach((d) => { if (d < lim) delete s.hist[d]; }));
fs.mkdirSync("data", { recursive: true });
fs.writeFileSync(FILE, JSON.stringify(out, null, 1) + "\n");
