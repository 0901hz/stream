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
  const px = process.env.BUGS_PROXY;   // 벅스가 깃허브 서버를 막아서 Cloudflare Worker를 거쳐 가져와요
  const go = px && url.includes("bugs.co.kr") ? px.replace(/\/$/, "") + "/?u=" + encodeURIComponent(url) : url;
  for (let i = 0; i < 2; i++) {
    const r = await fetch(go, { headers: { "User-Agent": UA, Referer: ref, "Accept-Language": "ko-KR,ko;q=0.9" } });
    if (r.ok) return r.text();
    console.log("  ", r.status, url);
    if (r.status !== 429 && r.status < 500) throw new Error(String(r.status));
    await wait(4000 * (i + 1));
  }
  throw new Error("재시도 실패");
}
const img = (s) => { const m = s.match(/<img[^>]+src="([^"]+)"/i); return m ? (m[1].startsWith("//") ? "https:" + m[1] : m[1]) : ""; };

// 차트 페이지에 적힌 "2026.12.08 21:00" 을 읽어서 몇 시 차트인지 알아내요 (정각 직후엔 아직 이전 시간 차트일 수 있어요)
function pageHour(h) {
  // 화면 위쪽 큰 시각은 "2026.12.08 <em>22:00</em>" 처럼 시간이 <em> 안에 있어요 (지니는 <time> 안)
  // 다른 곳에 있는 "2026.12.08 21:00" 같은 글자는 집계 시각이라 쓰지 않아요
  const m = String(h).match(/(20\d\d)\.(\d\d)\.(\d\d)\s*<(em|time)[^>]*>\s*(\d\d):00/i);
  if (m) console.log("   기준 시각 원문:", JSON.stringify(m[0]));
  return m ? `${m[1]}-${m[2]}-${m[3]} ${m[5]}` : "";
}

async function genie(hr, day) {
  if (hr) return [];   // 지니는 지난 시간 실시간 차트를 주지 않아요 (시간을 넣으면 일간 차트가 와요)
  const rows = [];
  for (let pg = 1; pg <= 4; pg++) {
    const q = day ? `ymd=${day.replace(/-/g, "")}&rtm=N` : hr ? `ymd=${hr.slice(0, 10).replace(/-/g, "")}&hh=${hr.slice(11, 13)}&rtm=N` : "rtm=Y";
    const h = await get(`https://www.genie.co.kr/chart/top200?ditc=D&${q}&pg=${pg}`, "https://www.genie.co.kr/chart/top200");
    if (pg === 1 && !day && !hr) rows.basis = pageHour(h);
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

async function bugs(hr, day) {
  // 지금 차트도 "오늘 이번 시간"을 콕 집어서 요청해요 (주소만 열면 중간에서 예전 시간 페이지를 줄 때가 있어요)
  const at = hr || (!day ? new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 13).replace("T", " ") : "");
  const q = at ? `?chartdate=${at.slice(0, 10).replace(/-/g, "")}&charthour=${at.slice(11, 13)}` : "";
  const h = day ? await get(`https://music.bugs.co.kr/chart/track/day/total?chartdate=${day.replace(/-/g, "")}`, "https://music.bugs.co.kr/chart")
    : await get("https://music.bugs.co.kr/chart/track/realtime/total" + q + (q ? "&" : "?") + "_t=" + Date.now(), "https://music.bugs.co.kr/chart");   // _t: 중간(Worker)에서 예전 페이지를 다시 주지 않게
  const rows = [];
  if (!hr && !day) rows.basis = pageHour(h);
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

// FLO 차트(1시간마다 갱신): 공개 데이터라 순서가 곧 순위예요
async function flo(hr, day) {
  if (hr || day) return [];   // 지난 시간·일간은 없어요
  const j = JSON.parse(await get("https://api.music-flo.com/display/v1/browser/chart/1/track/list?size=100", "https://www.music-flo.com/"));
  // 플로는 정각보다 늦게 갱신돼요. "24시간 집계 (21시 기준)" 에서 몇 시 차트인지 읽어요
  const bh = String((j.data && j.data.basedOnUpdate) || "").match(/(\d{1,2})\s*시\s*기준/);   // "24시간"의 24 말고 "21시 기준"의 21
  const rows = ((j.data && j.data.trackList) || []).map((t, i) => ({
    id: String(t.id || ""), rank: i + 1, title: t.name || "",
    artist: (t.artistList || []).map((a) => a.name).join(", ") || (t.representationArtist || {}).name || "",
    album: (t.album || {}).title || "", img: (((t.album || {}).imgList || [])[0] || {}).url || "",
  }));
  if (bh) rows.basisHour = bh[1].padStart(2, "0");
  return rows;
}

// 지난 시간 채우기: Actions 실행 때 "지난 시간" 칸에 19 또는 18,19 처럼 적으면 오늘 그 시간 순위를 가져와요
const NOW = kst().slice(0, 13);
const BACK = (process.env.BACKFILL || "").split(",").map((x) => x.trim()).filter(Boolean)
  .map((x) => (/^\d{1,2}$/.test(x) ? NOW.slice(0, 11) + x.padStart(2, "0") : x)).filter((x) => /^\d{4}-\d\d-\d\d \d\d$/.test(x) && x < NOW);
const KEEP = 14 * 24;
const DAILY_FROM = "2026-12-03";   // 일간 기록을 채우기 시작할 날 (발매일)
function prevHour(hk) { const d = new Date(hk.replace(" ", "T") + ":00:00Z"); d.setUTCHours(d.getUTCHours() - 1); return d.toISOString().slice(0, 13).replace("T", " "); }

for (const [name, fn] of [["genie", genie], ["bugs", bugs], ["flo", flo]]) {
  const NOH = (hk) => { const h = +hk.slice(11, 13); return h >= 2 && h <= 6; };   // 벅스는 2~6시 실시간 차트가 없어요
  if (name === "bugs" && NOH(NOW) && !BACK.length) { console.log("벅스는 2~6시 실시간 차트가 없어요 (건너뜀)"); continue; }
  const FILE = `data/${name}.json`;
  const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : { songs: [] };
  const out = { checked: old.checked || "", songs: old.songs || [], hours: old.hours || [], history: old.history || {}, daily: old.daily || {} };
  if (old.checked && !out.hours.includes(old.checked.slice(0, 13))) out.hours.push(old.checked.slice(0, 13));
  (old.songs || []).forEach((s) => { if (old.checked) (out.history[s.title] ||= {})[old.checked.slice(0, 13)] = s.rank; });
  const keep = (hk, rows) => { if (!out.hours.includes(hk)) out.hours.push(hk); rows.forEach((r) => { (out.history[r.title] ||= {})[hk] = r.rank; }); };
  try {
    for (const hk of BACK) {
      if (name === "bugs" && NOH(hk)) { console.log("벅스", hk + "시는 실시간 차트가 없어요"); continue; }
      try {
        const rows = await fn(hk);
        console.log(name, hk + "시 줄 수:", rows.length);
        if (rows.length >= 50) { const jk = rows.filter(isJK); keep(hk, jk); jk.forEach((s) => console.log("  ", hk, s.rank, s.title)); }
      } catch (e) { console.log(name, hk + "시 실패:", e.message); }
      await wait(1500);
    }
    // 빠진 시간 자동 채우기 (지니·벅스): 발매 후 최근 14일 중 비어 있는 시간을 한 번에 최대 3개씩 가져와요 (같은 시간은 3번까지만 시도)
    out.miss = old.miss || {};
    if (name === "bugs") {   // 벅스 2~6시는 실시간 차트가 없어서 예전에 잘못 들어간 값을 지워요
      out.hours = out.hours.filter((x) => !NOH(x)); Object.values(out.history).forEach((h) => { Object.keys(h).forEach((x) => { if (NOH(x)) delete h[x]; }); });
      Object.keys(out.miss).forEach((x) => { if (NOH(x)) delete out.miss[x]; });
    }
    if (name === "genie") {   // 빈 칸 채우기 때 잘못 들어간 지니 값(일간 순위) 고치기
      out.hours = out.hours.filter((x) => x !== "2026-12-03 18"); Object.values(out.history).forEach((h) => { delete h["2026-12-03 18"]; });
      // 12/5 1~4시: 지니 새벽 점검으로 스트리밍이 멈춰서 봇이 못 가져온 시간이에요. 채워 넣었던 값을 지우고 비워 둬요
      const GAP = ["01", "02", "03", "04"].map((x) => "2026-12-05 " + x);
      out.hours = out.hours.filter((x) => !GAP.includes(x)); Object.values(out.history).forEach((h) => { GAP.forEach((x) => { delete h[x]; }); });
    }
    if (name === "bugs" && !BACK.length) {   // 지난 시간을 주는 곳은 벅스뿐이에요
      const gaps = [];
      for (let i = KEEP; i >= 1; i--) {
        const d = new Date(NOW.replace(" ", "T") + ":00:00Z"); d.setUTCHours(d.getUTCHours() - i);
        const hk = d.toISOString().slice(0, 13).replace("T", " ");
        if (hk >= DAILY_FROM + " 18" && !NOH(hk) && !out.hours.includes(hk) && (out.miss[hk] || 0) < 3) gaps.push(hk);
      }
      if (gaps.length) console.log(name, "빈 시간", gaps.length + "개 남음");
      for (const hk of gaps.slice(-3)) {   // 최근 빈 시간부터
        let ok = false;
        try {
          const rows = await fn(hk);
          console.log(name, hk + "시 빈 칸 채우기 줄 수:", rows.length);
          if (rows.length >= 50) { keep(hk, rows.filter(isJK)); ok = true; delete out.miss[hk]; }
        } catch (e) { console.log(name, hk + "시 빈 칸 채우기 실패:", e.message); }
        if (!ok) out.miss[hk] = (out.miss[hk] || 0) + 1;
        await wait(1500);
      }
    }
    // 일간 차트: 발매일부터 어제까지 비어 있는 날을 하루에 최대 3일씩 채워요 (한 번 저장한 날은 다시 안 가져와요)
    const yday = new Date(Date.now() + 9 * 36e5 - 36 * 36e5).toISOString().slice(0, 10);   // 다음 날 낮 12시가 지난 날만 (일간 차트가 확실히 나온 뒤)
    const need = [];
    for (let d = new Date(DAILY_FROM + "T00:00:00Z"); d.toISOString().slice(0, 10) <= yday; d.setUTCDate(d.getUTCDate() + 1)) {
      const k = d.toISOString().slice(0, 10);
      if (!out.daily[k]) need.push(k);
    }
    for (const day of name === "flo" ? [] : need.slice(0, 3)) {
      try {
        const rows = await fn(null, day);
        console.log(name, day, "일간 줄 수:", rows.length);
        if (rows.length >= 50) { out.daily[day] = Object.fromEntries(rows.filter(isJK).map((r) => [r.title, r.rank])); console.log("  ", JSON.stringify(out.daily[day])); }
      } catch (e) { console.log(name, day, "일간 실패:", e.message); }
      await wait(1500);
    }
    const dk = Object.keys(out.daily).sort();
    while (dk.length > 60) delete out.daily[dk.shift()];   // 최근 60일만 보관

    let rows = [], skip = false;
    out.basis = old.basis || "";
    const done = out.basis === NOW;   // 차트에 적힌 시각이 이번 시간일 때만 끝난 걸로 봐요 (예전 기록엔 basis 가 없어서 한 번은 다시 받아요)
    if (done && !BACK.length) { console.log(name, "이번 시간은 이미 저장했어요 (요청 안 함)"); skip = true; }   // 한 시간에 한 번만 요청해서 차단을 줄여요
    if (!skip) try { rows = await fn(); } catch (e) { console.log(name, "지금 차트 실패:", e.message); }
    if (!skip) console.log(name, "차트 줄 수:", rows.length);
    if (rows.length >= 50 && rows.basisHour && !rows.basis) {   // 플로는 "21시 기준" 처럼 시만 알려 줘요
      let hk = NOW.slice(0, 11) + rows.basisHour;
      if (hk > NOW) hk = prevHour(NOW.slice(0, 11) + "00").slice(0, 11) + rows.basisHour;   // 자정 넘어 전날 23시 기준인 경우
      rows.basis = hk;
    }
    if (rows.basis && rows.basis !== NOW && rows.basis !== prevHour(NOW)) { console.log(name, "차트 시각을 알 수 없어요:", rows.basis); rows.basis = ""; }   // 지니 새벽 동결 등은 예전처럼 저장
    if (rows.length >= 50 && rows.basis) {
      // 차트에 적힌 기준 시각으로 저장해요 (아직 이번 시간 차트가 안 나왔으면 이전 시간으로 저장하고 다음 실행 때 다시 받아요)
      const hk = rows.basis;
      console.log(name, "차트 기준 시각:", hk + "시", hk === NOW ? "" : "(아직 이번 시간 갱신 전)");
      out.basis = hk;
      out.checked = hk + ":00";
      out.songs = rows.filter(isJK);
      keep(hk, out.songs);
    } else if (rows.length >= 50) {
      out.basis = NOW;
      out.checked = kst();
      out.songs = rows.filter(isJK);
      keep(NOW, out.songs);
    } else if (!skip) console.log(name, "지금 차트는 이전 기록 유지");
    const cur = (out.checked || "").slice(0, 13), ph = cur && prevHour(cur);
    out.songs = out.songs.map((r) => {
      const { prev, ...x } = r;
      if (!ph || !out.hours.includes(ph)) return x;            // 1시간 전 기록이 없으면 변동 표시 안 해요
      const p = (out.history[r.title] || {})[ph];
      return { ...x, prev: p == null ? null : p };             // prev: 1시간 전 순위 (null = 새로 진입)
    });
    out.hours = out.hours.sort().slice(-KEEP);
    const first = out.hours[0] || "";
    Object.keys(out.history).forEach((k) => { Object.keys(out.history[k]).forEach((h) => { if (h < first) delete out.history[k][h]; }); if (!Object.keys(out.history[k]).length) delete out.history[k]; });
    out.songs.forEach((s) => console.log("  ", s.rank, s.title, "-", s.artist, "prev:", s.prev));
    const txtOut = JSON.stringify(out, null, 2) + "\n";
    if (fs.existsSync(FILE) && fs.readFileSync(FILE, "utf8") === txtOut) { console.log(name, "바뀐 것 없음"); continue; }
    fs.writeFileSync(FILE, txtOut);
    console.log(name, "저장:", out.songs.length, "곡");
  } catch (e) {
    console.log(name, "실패:", e.message, "(이전 기록 유지)");
  }
}
