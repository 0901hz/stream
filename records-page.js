(function () {
  var $ = function (id) { return document.getElementById(id); };
  var tabBox = $("recTabs"), subBox = $("recSubs"), home = $("recHome"), cat = $("recCat"), melon = $("recMelon"), back = $("recBack");
  if (!tabBox || typeof RECLIST === "undefined") return;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var FROM = { trophy: "award", magazine: "pick" };

  function dateKey(d) {
    var p = String(d).split("~"), s = p[p.length - 1].trim();
    if (p.length > 1) { var a = p[0].trim().split("."); s = a.length > 1 ? a[0] + "." + s : a[0].slice(0, 2) + s; }
    var n = s.split(".").map(Number);
    return (n[0] || 0) * 10000 + (n[1] || 0) * 100 + (n[2] || 0);
  }
  var derived = (typeof awards !== "undefined" ? awards : []).filter(function (w) { return FROM[w.type || "trophy"]; })
    .sort(function (a, b) { return dateKey(b.date) - dateKey(a.date); })
    .map(function (w) {
      var items = w.items.filter(function (t) { return t !== "…"; }).map(function (t) { return t.split("|"); });
      return { cat: FROM[w.type || "trophy"], sub: (w.type || "trophy") === "trophy" ? (w.area === "kr" ? "kr" : "global") : "", lead: w.date, title: w.title, note: [(w.org || w.mag) && w.title.indexOf(w.org || w.mag) === -1 ? (w.org || w.mag) : "", w.sub].filter(Boolean).join(" · "), items: items, date: "" };
    });
  var ALL = derived.concat(RECLIST);
  var hasMelon = typeof RECORDS !== "undefined";

  var LINKS = { spotify: "streams.html#spotify" };

  var SUBCOL = { spotify: "#0f9d8a", melon: "#1fa24f", apple: "#fa2d48" };

  function itemsOf(cid, sid) { return ALL.filter(function (r) { return r.cat === cid && (!sid || r.sub === sid); }); }

  var SP_ID = "6HaGTQPmzraVmaVxvz6EUc";
  var VER = /remix|instrumental|acapella|a cappella|sped up|slowed|\bmix\b|band ver|alternate|extended/i;
  var BILL = null, BILL_DATE = "";
  function eok(n) { return (Math.floor(n / 1e7) / 10).toFixed(1).replace(/\.0$/, "") + "억"; }
  function cleanTitle(t) { return String(t).replace(/\s*[\(\[][^\)\]]*[\)\]]/g, "").trim(); }
  fetch("data/streams.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (db) {
    var a = db[SP_ID]; if (!a) return;
    BILL_DATE = String(a.date || "").replace(/-/g, ".");
    BILL = Object.keys(a.songs).map(function (k) { return a.songs[k]; })
      .filter(function (s) { return s.streams >= 1e9 && !VER.test(s.title); })
      .sort(function (x, y) { return y.streams - x.streams; });
    buildHome(); render();
  }).catch(function () {});
  function billHtml() {
    if (!BILL) return '<p style="color:var(--muted)">스포티파이 기록을 불러오는 중이에요.</p>';
    return '<div class="ct-sum"><span>Billions Club <b>' + BILL.length + "</b>곡</span><span>" + esc(BILL_DATE) + " 기준</span></div>" +
      BILL.map(function (s) {
        return row({ value: eok(s.streams), title: cleanTitle(s.title), status: s.feature ? "참여" : "",
          note: "누적 " + Number(s.streams).toLocaleString("ko-KR") + "회" + (s.billion ? " · " + s.billion.replace(/-/g, ".") + " 10억 돌파" : ""), date: "" });
      }).join("") +
      '<p class="ct-foot">스포티파이에서 10억 회 이상 재생된 곡이에요 (Billions Club). 숫자는 하루에 한 번 자동으로 바뀌어요.</p>';
  }

  function musicSum() {
    var list = itemsOf("award", "music"), by = {};
    list.forEach(function (r) { var song = String(r.note || "").split(" · ").pop(); by[song] = (by[song] || 0) + 1; });
    var songs = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; });
    return '<div class="ct-sum"><span>총 <b>' + list.length + "</b>관왕</span>" +
      songs.map(function (s) { return "<span>" + esc(s) + " <b>" + by[s] + "</b>회</span>"; }).join("") + "</div>";
  }

  var HAS_CERT = typeof CERTS !== "undefined" && typeof CERT_ORGS !== "undefined";
  var GRADES = [["dia", "다이아몬드"], ["m2", "더블 밀리언"], ["x4", "4× 플래티넘"], ["x2", "더블 플래티넘"], ["pt", "플래티넘"], ["gd", "골드"], ["sv", "실버"]];
  function gradeRank(g) { for (var i = 0; i < GRADES.length; i++) if (GRADES[i][0] === g) return i; return GRADES.length; }
  function gradeName(g) { for (var i = 0; i < GRADES.length; i++) if (GRADES[i][0] === g) return GRADES[i][1]; return g; }
  var SHOW = 5;
  var certOpen = null, certAll = {};
  function certOrgs() {
    return CERT_ORGS.map(function (o) {

      var list = CERTS.filter(function (c) { return c.org === o[0]; })
        .sort(function (a, b) { return (gradeRank(a.grade) - gradeRank(b.grade)) || ((a.album ? 1 : 0) - (b.album ? 1 : 0)) || ((b.date ? dateKey(b.date) : -1) - (a.date ? dateKey(a.date) : -1)); });
      return { id: o[0], cc: o[1], name: o[2], body: o[3], list: list };
    }).filter(function (o) { return o.list.length; })
      .sort(function (a, b) { return b.list.length - a.list.length; });
  }
  function certHtml() {
    var orgs = certOrgs();
    if (certOpen === null && orgs.length) certOpen = orgs[0].id;
    var used = GRADES.filter(function (g) { return CERTS.some(function (c) { return c.grade === g[0]; }); });
    var top = used[0] ? used[0][1] : "-";
    var head = '<div class="ct-sum"><span>나라 <b>' + orgs.length + "</b></span><span>인증 <b>" + CERTS.length + "</b></span><span>최고 등급 <b>" + esc(top) + "</b></span>" +
      '<span class="ct-legend">' + used.map(function (g) { return '<span><i class="g-' + g[0] + '"></i>' + g[1] + "</span>"; }).join("") + "</span></div>";
    var cards = orgs.map(function (o) {
      var cnt = GRADES.map(function (g) { return [g, o.list.filter(function (c) { return c.grade === g[0]; }).length]; }).filter(function (x) { return x[1]; });
      var bar = cnt.map(function (x) { return '<i class="g-' + x[0][0] + '" style="width:' + (x[1] / o.list.length * 100).toFixed(1) + '%"></i>'; }).join("");
      var open = certOpen === o.id, all = certAll[o.id];
      var rows = (all ? o.list : o.list.slice(0, SHOW)).map(function (c, i, arr) {
        var same = i > 0 && arr[i - 1].grade === c.grade;
        var label = same ? "" : '<i class="g-' + esc(c.grade) + '"></i>' + esc(gradeName(c.grade));
        return '<div class="ct-row' + (same ? " same" : "") + '"><span class="ct-gr">' + label + "</span>" +
          "<div><h4>" + esc(c.title) + (c.album ? '<em class="al">앨범</em>' : "") + (c.elig ? '<em class="el">자격 획득</em>' : "") + "</h4>" + (c.note ? "<p>" + esc(c.note) + "</p>" : "") + "</div>" +
          '<span class="ct-dt">' + esc(c.date || "") + "</span></div>";
      }).join("");
      var more = (!all && o.list.length > SHOW) ? '<button type="button" class="ct-more" data-more="' + o.id + '">외 ' + (o.list.length - SHOW) + "건 더 보기 ⌄</button>" : "";
      return '<div class="ct' + (open ? " open" : "") + '">' +
        '<button type="button" class="ct-hd" data-org="' + o.id + '" aria-expanded="' + open + '"><span class="ct-cc">' + esc(o.cc) + "</span>" +
          '<span class="ct-nm"><b>' + esc(o.name) + " · " + esc(o.body) + "</b><small>" + cnt.map(function (x) { return x[0][1] + " " + x[1]; }).join(" · ") + '</small><span class="ct-bar">' + bar + "</span></span>" +
          '<span class="ct-n">' + o.list.length + "<small>건</small></span>" + '<span class="ct-ar" aria-hidden="true">' + (open ? "▲" : "▼") + "</span></button>" +
        (open ? '<div class="ct-body">' + rows + more + "</div>" : "") + "</div>";
    }).join("");
    return head + '<div class="ct-grid">' + cards + "</div>" +
      '<p class="ct-foot">"자격 획득"은 판매량 기준을 넘었지만 아직 정식 인증서가 나오기 전이에요.</p>';
  }
  cat.addEventListener("click", function (e) {
    var hd = e.target.closest("[data-org]"), mo = e.target.closest("[data-more]");
    if (hd) { certOpen = certOpen === hd.dataset.org ? "" : hd.dataset.org; cat.innerHTML = certHtml(); }
    else if (mo) { certAll[mo.dataset.more] = true; cat.innerHTML = certHtml(); }
  });
  function countOf(c, sid) {
    if (sid === "melon") return hasMelon ? RECORDS.charted.length : 0;
    if (c.id === "record" && sid === "spotify") return BILL ? BILL.length : 0;
    if (c.id === "cert") return HAS_CERT ? CERTS.length : 0;
    if (sid) return itemsOf(c.id, sid).length;
    return c.subs ? c.subs.reduce(function (n, s) { return n + countOf(c, s[0]); }, 0) : itemsOf(c.id).length;
  }
  var CATS = RECCATS.map(function (c) { return { id: c[0], name: c[1], desc: c[2] || "", subs: c[3] || null }; });

  tabBox.innerHTML = '<a href="#" data-id="" style="--c:#bdbdc4"><i></i><b>한눈에 보기</b><span>전체</span></a>' + CATS.map(function (c) {
    return '<a href="#' + c.id + '" data-id="' + c.id + '"><i></i><b>' + esc(c.name) + "</b><span>" + countOf(c) + "건</span></a>";
  }).join("");

  function plain(r) {
    var it = (r.items || []).map(function (p) { return p[0] + (p[1] ? " (" + p[1] + ")" : ""); }).join(" · ");
    return [r.note, it].filter(Boolean).join(" · ");
  }
  function previewOf(c) {
    var list = itemsOf(c.id).map(function (r) {
      return { t: r.title, s: r.lead ? r.lead + (plain(r) ? " · " + plain(r) : "") : (r.value ? r.value + (r.note ? " · " + r.note : "") : (r.note || "")) };
    });
    if (c.id === "cert" && HAS_CERT) {
      return CERTS.slice().sort(function (a, b) { return dateKey(b.date) - dateKey(a.date); }).slice(0, 3).map(function (x) {
        var o = CERT_ORGS.filter(function (g) { return g[0] === x.org; })[0] || [];
        return { t: x.title + (x.album ? " (앨범)" : ""), s: (x.date ? x.date + " · " : "") + (o[2] || "") + " " + (o[3] || "") + " " + gradeName(x.grade) + (x.elig ? " · 자격 획득" : "") };
      });
    }
    if (c.id === "chart" && hasMelon) {
      RECORDS.charted.slice(0, 3).forEach(function (m) {
        list.push({ t: "멜론 · " + m.title, s: "TOP100 최고 " + m.hot + "위" });
      });
    }
    return list.slice(0, 3);
  }
  function buildHome() {
  home.innerHTML = '<div class="rv-cards">' + CATS.map(function (c) {
    var pv = previewOf(c).map(function (p) {
      return "<li><b>" + esc(p.t) + "</b>" + (p.s ? "<span>" + esc(p.s) + "</span>" : "") + "</li>";
    }).join("");
    return '<article class="rv-card"><header><h2><a href="#' + c.id + '">' + esc(c.name) + '</a></h2><a class="rv-more" href="#' + c.id + '">자세히 ›</a></header>' +
      '<p class="rv-big">' + countOf(c) + '<small>건</small><span>' + esc(c.desc) + "</span></p><ul>" + pv + "</ul></article>";
  }).join("") + "</div>";
  }
  buildHome();

  function noteHtml(r) {
    var it = (r.items || []).map(function (p) { return esc(p[0]) + (p[1] ? '<em class="rl-badge' + (/대상|^(공동 ?)?\d+위$/.test(p[1]) ? " big" : "") + '">' + esc(p[1]) + "</em>" : ""); }).join(" · ");
    return [r.note ? esc(r.note) : "", it].filter(Boolean).join(" · ");
  }
  function row(r) {
    var lead = r.lead ? '<p class="rl-val sm">' + esc(r.lead) + "</p>" : '<p class="rl-val' + (r.value ? "" : " nil") + '">' + esc(r.value || "RECORD") + "</p>";
    return '<article class="rl-row">' + lead +
      '<div class="rl-main"><h3>' + esc(r.title) + (r.status ? "<em>" + esc(r.status) + "</em>" : "") + "</h3>" + (noteHtml(r) ? "<p>" + noteHtml(r) + "</p>" : "") + "</div>" +
      '<p class="rl-date">' + esc(r.date || "") + (r.src ? ' <a href="' + esc(r.src) + '" target="_blank" rel="noopener">출처</a>' : "") + "</p></article>";
  }

  var CNAME = { "us-pop":"미국 팝 장르",global:"글로벌",kr:"한국",us:"미국",jp:"일본",gb:"영국",ca:"캐나다",au:"호주",nz:"뉴질랜드",ie:"아일랜드",de:"독일",fr:"프랑스",it:"이탈리아",es:"스페인",nl:"네덜란드",be:"벨기에",at:"오스트리아",ch:"스위스",se:"스웨덴",no:"노르웨이",dk:"덴마크",fi:"핀란드",pl:"폴란드",pt:"포르투갈",gr:"그리스",cz:"체코",hu:"헝가리",ro:"루마니아",bg:"불가리아",hr:"크로아티아",si:"슬로베니아",sk:"슬로바키아",lt:"리투아니아",lv:"라트비아",ee:"에스토니아",lu:"룩셈부르크",mt:"몰타",cy:"키프로스",is:"아이슬란드",br:"브라질",mx:"멕시코",ar:"아르헨티나",cl:"칠레",co:"콜롬비아",pe:"페루",ec:"에콰도르",uy:"우루과이",py:"파라과이",bo:"볼리비아",cr:"코스타리카",pa:"파나마",gt:"과테말라",hn:"온두라스",sv:"엘살바도르",ni:"니카라과",do:"도미니카공화국",jm:"자메이카",tt:"트리니다드토바고",ve:"베네수엘라",tw:"대만",hk:"홍콩",mo:"마카오",sg:"싱가포르",my:"말레이시아",th:"태국",ph:"필리핀",id:"인도네시아",vn:"베트남",in:"인도",pk:"파키스탄",lk:"스리랑카",np:"네팔",bd:"방글라데시",mn:"몽골",kh:"캄보디아",la:"라오스",mm:"미얀마",bn:"브루나이",mv:"몰디브",kz:"카자흐스탄",uz:"우즈베키스탄",kg:"키르기스스탄",tj:"타지키스탄",tm:"투르크메니스탄",ae:"아랍에미리트",sa:"사우디아라비아",qa:"카타르",kw:"쿠웨이트",bh:"바레인",om:"오만",jo:"요르단",lb:"레바논",il:"이스라엘",eg:"이집트",ma:"모로코",tn:"튀니지",dz:"알제리",tr:"튀르키예",ru:"러시아",ua:"우크라이나",by:"벨라루스",am:"아르메니아",az:"아제르바이잔",ge:"조지아",md:"몰도바",za:"남아공",ng:"나이지리아",ke:"케냐",gh:"가나",ug:"우간다",tz:"탄자니아",zw:"짐바브웨",zm:"잠비아",mz:"모잠비크",bw:"보츠와나",na:"나미비아",mu:"모리셔스",sn:"세네갈",ci:"코트디부아르",cm:"카메룬" };
  function applePeaks() {   // data/apple.json: 애플 뮤직 나라별 일간 Top 100 (봇이 하루 한 번) → 곡마다 나라 × 날짜 순위표
    fetch("data/apple.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (db) {
      if (location.hash.indexOf("chart-apple") < 0) return;
      var list = Object.values(db.songs || {}).filter(function (x) { return x.hist; });
      if (!list.length) return;
      var MAIN = ["kr", "us", "jp", "gb", "us-pop"];
      var bc = function (r) { return r === 1 ? "#f5e84a" : r <= 3 ? "#f2b840" : r <= 10 ? "#e9cfa0" : r <= 20 ? "#e99a9a" : r <= 30 ? "#e3b07f" : r <= 40 ? "#a6c97a" : r <= 50 ? "#a9bde6" : "#5f86c9"; };
      var md = function (t) { return +t.slice(5, 7) + "/" + +t.slice(8, 10); };
      list.sort(function (x, y) { return (y.today && y.today.date === db.date ? y.today.entry : 0) - (x.today && x.today.date === db.date ? x.today.entry : 0) || y.entryMax - x.entryMax; });
      var html = list.map(function (x) {
        var ds = Object.keys(x.hist).sort().reverse().slice(0, 14), best = {};
        ds.forEach(function (d) { var r = x.hist[d]; Object.keys(r).forEach(function (c) { if (!best[c] || r[c] < best[c]) best[c] = r[c]; }); });
        var last = x.hist[ds[0]] || {};
        var ccs = Object.keys(best).sort(function (a, b) {
          var ma = MAIN.indexOf(a), mb = MAIN.indexOf(b);
          if (ma >= 0 || mb >= 0) return (ma < 0 ? 9 : ma) - (mb < 0 ? 9 : mb);
          return (last[a] || 999) - (last[b] || 999) || best[a] - best[b];
        });
        MAIN.forEach(function (c) { if (ccs.indexOf(c) < 0) ccs.splice(MAIN.indexOf(c), 0, c); });
        var ft = /(feat|with)[^)\]]*jung\s?kook/i.test(x.title);
        var head = "<tr><th>나라</th>" + ds.map(function (d) { return "<th>" + md(d) + "</th>"; }).join("") + "</tr>";
        var rows = ccs.map(function (c) {
          return '<tr' + (MAIN.indexOf(c) >= 0 ? ' class="main"' : "") + "><th>" + (CNAME[c] || c.toUpperCase()) + "</th>" + ds.map(function (d) {
            var v = x.hist[d][c];
            return v ? '<td style="background:' + bc(v) + (v > 50 ? ';color:#fff' : "") + '">' + v + "</td>" : "<td>–</td>";
          }).join("") + "</tr>";
        }).join("");
        var td = x.today && x.today.date === db.date ? x.today : null;
        return '<article class="ap-row"><div class="ap-hd"><h3>' + esc(x.title.replace(/\s*[\(\[].*$/, "")) + (ft ? "<em>참여곡</em>" : "") + "</h3><span>" +
          (td ? "오늘 1위 " + td.no1 + "개국 · 진입 " + td.entry + "개국" : "오늘 차트 밖") + "</span></div>" +
          '<div class="ap-scroll"><table class="ap-tb">' + head + rows + "</table></div></article>";
      }).join("");
      cat.innerHTML = '<p class="rl-src">애플 뮤직 나라별 일간 Top 100 · 최근 14일 · 한국·미국·일본·영국은 항상 위, 나머지는 최근 순위순 · 하루 한 번 자동 갱신</p>' + html;
    }).catch(function () {});
  }
  function spotifyPeaks() {
    var NM = [["KR", "한국"], ["US", "미국"], ["JP", "일본"], ["GB", "영국"]];
    var VER = /remix|instrumental|acapella|a cappella|sped up|slowed|\bmix\b|band ver|alternate|extended/i;
    fetch("data/streams.json").then(function (r) { return r.json(); }).then(function (db) {
      var a = db["6HaGTQPmzraVmaVxvz6EUc"]; if (!a) return;
      var g = function (x) { return ((x.peaks || {}).daily || {}).Global; };
      var key = function (t) { return String(t).replace(/\s*[\(\[].*$/, "").trim().toLowerCase(); };
      var ch = a.chart || {}, byKey = {};
      Object.keys(ch).forEach(function (tid) { var c = ch[tid]; if (!VER.test(c.title)) byKey[key(c.title)] = byKey[key(c.title)] || c; });
      var list = Object.values(a.songs).filter(function (x) { return g(x) && !VER.test(x.title); })
        .map(function (x) { return { title: x.title, ft: x.feature, d: x.peaks.daily, w: x.peaks.weekly || {}, c: byKey[key(x.title)] }; });
      Object.keys(byKey).forEach(function (k) {
        var c = byKey[k]; if (!c.Global || list.some(function (x) { return key(x.title) === k; })) return;
        var d = {}; ["Global", "KR", "US", "JP", "GB"].forEach(function (n) { if (c[n]) d[n] = c[n].peak.rank; });
        list.push({ title: c.title, ft: /(feat|with)[^)\]]*jung\s?kook/i.test(c.title), d: d, w: {}, c: c });
      });
      list.sort(function (x, y) { return x.d.Global - y.d.Global || ((y.c && y.c.Global && y.c.Global.days) || 0) - ((x.c && x.c.Global && x.c.Global.days) || 0); });
      var seen = {};
      list = list.filter(function (x) { var k = key(x.title); if (seen[k]) return false; seen[k] = 1; return true; });
      if (!list.length || location.hash.indexOf("chart-spotify") < 0 || cat.querySelector(".rl-src")) return;
      var man = function (n) { return n >= 1e4 ? Math.round(n / 1e4).toLocaleString() + "만" : Number(n).toLocaleString(); };
      var html = list.map(function (x) {
        var d = x.d, w = x.w, gc = x.c && x.c.Global;
        var rest = NM.filter(function (n) { return d[n[0]]; }).map(function (n) { return n[1] + " " + d[n[0]] + "위"; }).join(" · ");
        var wk = w.Global ? "글로벌 주간 " + w.Global + "위" : "";
        var ent = gc && gc.first ? '<span class="rl-ent">첫 진입 ' + gc.first.date.replace(/-/g, ".") + " · <b>" + gc.first.rank + "위</b> · " + man(gc.first.streams) + "회</span>" : "";
        return '<article class="rl-row"><p class="rl-val">' + d.Global + '위</p><div class="rl-main"><h3>Spotify 글로벌 일간 · ' + esc(x.title.replace(/\s*[\(\[].*$/, "")) + (x.ft ? "<em>참여곡</em>" : "") + "</h3>" +
          (ent ? "<p>" + ent + "</p>" : "") +
          (rest || wk ? "<p>" + [rest, wk].filter(Boolean).join(" · ") + "</p>" : "") + '</div><p class="rl-date">최고 순위' + (gc ? "<br>" + man(gc.peak.streams) + "회" : "") + "</p></article>";
      }).join("");
      var empty = cat.querySelector("p[style]");
      if (empty && /아직 등록된/.test(empty.textContent)) empty.remove();
      cat.insertAdjacentHTML("afterbegin", html + '<p class="rl-src">일간 차트 최고 순위·첫 진입 (주간은 글로벌만) · 스트림 수는 그날 차트 기준 · 하루 한 번 자동 갱신 · 출처 kworb.net</p>');
    }).catch(function () {});
  }

  function render() {
    var h = location.hash.replace("#", ""), parts = h.split("-"), cid = parts[0], sid = parts[1] || "";
    var c = CATS.filter(function (x) { return x.id === cid; })[0];
    if (!c) { cid = ""; sid = ""; }
    if (c && c.subs) {
      if (!c.subs.some(function (s) { return s[0] === sid; })) sid = c.subs[0][0];
    } else sid = "";
    var cur = cid ? cid + (sid ? "-" + sid : "") : "";

    tabBox.querySelectorAll("a").forEach(function (a) {
      if (a.dataset.id === cid) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    subBox.hidden = !(c && c.subs);
    if (c && c.subs) subBox.innerHTML = c.subs.map(function (s) {
      var dot = SUBCOL[s[0]] ? ' style="--c:' + SUBCOL[s[0]] + '"' : "";
      return '<a href="#' + c.id + "-" + s[0] + '"' + dot + (s[0] === sid ? ' aria-current="page"' : "") + "><i></i><b>" + esc(s[1]) + "</b><span>" + countOf(c, s[0]) + "건</span></a>";
    }).join("");

    $("recTitle").textContent = c ? c.name : "기록";
    $("recSub").textContent = c ? c.desc : "보고 싶은 분류를 골라 주세요.";
    document.title = (c ? c.name : "기록") + " - 정국 음원정보팀";
    home.hidden = !!c;
    back.hidden = !c;
    var isMelon = sid === "melon";
    melon.hidden = !(c && isMelon);
    cat.hidden = !(c && !isMelon);
    cat.classList.toggle("is-cert", !!(c && c.id === "cert"));
    if (c && c.id === "cert") cat.innerHTML = HAS_CERT ? certHtml() : '<p style="color:var(--muted)">아직 등록된 인증이 없어요.</p>';
    else if (c && c.id === "record" && sid === "spotify") cat.innerHTML = billHtml();
    else if (c && !isMelon) cat.innerHTML = (cid === "award" && sid === "music" ? musicSum() : "") + (itemsOf(cid, sid).map(row).join("") || '<p style="color:var(--muted)">아직 등록된 기록이 없어요.</p>');
    if (c && c.id === "chart" && sid === "spotify") spotifyPeaks();
    if (c && c.id === "chart" && sid === "apple") applePeaks();
    if (c && c.id === "chart" && LINKS[sid]) cat.innerHTML += '<a class="rl-go" href="' + LINKS[sid] + '">누적 스트리밍 보기 · 차트 페이지 ↗</a>';
  }
  window.addEventListener("hashchange", function () { render(); window.scrollTo(0, 0); });
  render();

  var rh = document.getElementById("recHi");
  if (rh && rh.children.length > 1) {
    var dots = document.createElement("div");
    dots.className = "lane-dots rh-dots";
    dots.innerHTML = new Array(rh.children.length + 1).join("<i></i>");
    rh.parentNode.insertBefore(dots, rh.nextSibling);
    var sync = function () {
      var max = rh.scrollWidth - rh.clientWidth, at = max > 0 ? Math.round(rh.scrollLeft / max * (rh.children.length - 1)) : 0;
      [].forEach.call(dots.children, function (d, j) { d.classList.toggle("on", j === at); });
      dots.hidden = rh.hidden;
    };
    rh.addEventListener("scroll", sync, { passive: true });
    new MutationObserver(sync).observe(rh, { attributes: true, attributeFilter: ["hidden"] });
    sync();
  }
})();
