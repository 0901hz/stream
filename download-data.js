/* ===== 멜론 다운로드 (melon-down.html) =====
   곡 목록은 albums-data.js 의 발매곡·참여곡이 자동으로 들어가요. 여기는 "더할 것"만 적어요.
   멜론 곡 번호와 커버는 봇(find-newsong)이 멜론에서 찾아 data/melon-ids.json 에 저장해요.

   DOWN_MULTI  true = 여러 곡을 골라 한 번에 다운 / false = 곡마다 바로 다운
   DOWN_IDS    봇이 못 찾거나 틀리게 찾은 곡의 번호를 직접 적어요 (여기가 우선이에요)
               "곡 제목": "멜론 곡 번호"  ← 제목은 albums-data.js 수록곡 이름과 똑같이
   DOWN_EXTRA  albums-data.js 에 없는 곡 (예: BTS 곡). title 제목 / album 작은 글씨 / melon 번호 / img 커버(선택) */
var DOWN_MULTI = false;

/* DOWN_ONLY  다운 페이지에 보일 곡과 순서 (수록곡 이름과 똑같이). 비워 두면 [] 발매곡·참여곡이 전부 보여요 */
var DOWN_ONLY = [
  "Love is Blind (Feat. 정국)",
  "Seven (feat. Latto)",
  "3D (feat. Jack Harlow)",
  "Standing Next to You"
];

var DOWN_IDS = {
  "Love is Blind (Feat. 정국)": "604165914",
  "Seven (feat. Latto)": "36617841",
  "Standing Next to You": "36936167",
  "3D (feat. Jack Harlow)": "36830723",
  "Yes or No": "36936168",
  "Hate You": "36936170",
  "Too Sad to Dance": "36936172",
  "Still With You": "36581408",
  "Please Don't Change (feat. DJ Snake)": "36936169",
  "Somebody": "36936171",
  "Closer to You (feat. Major Lazer)": "36936165",
  "Shot Glass of Tears": "36936173",
  "My You": "36581409",
  "Stay Alive (Prod. SUGA)": "34630759",
  "Never Let Go": "37609271"
};

/* DOWN_HIDE  albums-data.js 에 있지만 다운 목록에서 뺄 곡 (수록곡 이름과 똑같이) */
var DOWN_HIDE = ["Seven (feat. Latto) (Explicit Ver.)"];

var DOWN_EXTRA = [
  /* 예: { title: "곡 제목", album: "가수", melon: "12345678" }, */
];
