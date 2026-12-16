/* ===== 멜론 구매 링크 (melon-down.html 에서 써요) =====
   링크가 바뀌면 이 파일만 고치면 돼요.
   {ID}  곡 번호가 들어가는 자리 (contsId, byContsId 두 곳)
   {PAY} 금액이 들어가는 자리 (개별곡만, 700원 × 곡 수)
   ※ 따옴표와 줄 끝 쌍반점(;)을 지우면 고장 나요. */

// 개별곡 다운 (MP3, 여러 곡은 쉼표로 이어요)
var MELON_LINK = 'melonapp://webview?url=https://m2.melon.com/buy/contents/purchase.htm%3FcontsId%3D{ID}%26byContsId%3D{ID}%26bySclasCode%3DFG1102%26prodSclasCode%3DFG1102%26byCodecTypeCode%3DAG0113%26price%3D700%26contsType%3D3C0001%26paramsName%3DcontsId%26tab%3DBUYSONG%26menuId%3D1000000386%26paymtAmt%3D{PAY}%26prodId%3D%26retUrl%3D%26buyActUrl%3D%2Fcommerce%2Fm%2Fchannel%2Fcontents%2Fmobileapp%2Fandroidchannel_downloadProc.htm%26viewType%3D%26isNineteenContentExcept%3DN%26pocId%3DAS20%26memberKey=1';

// FLAC 16bit (1,000원)
var MELON_FLAC = 'melonapp://webview?url=https%3A%2F%2Fm2.melon.com%2Fbuy%2Fcontents%2Fpurchase.htm%3FcontsId%3D{ID}%26byContsId%3D{ID}%26bySclasCode%3DFG1106%26prodSclasCode%3DFG1106%26byCodecTypeCode%3DAG0113%26price%3D1000%26contsType%3D3C0001%26paramsName%3DcontsId%26tab%3DBUYFLACSONG%26menuId%3D1000002721%26paymtAmt%3D1000%26prodId%3D%26retUrl%3D%26buyActUrl%3D%2Fcommerce%2Fm%2Fchannel%2Fcontents%2Fmobileapp%2Fandroidchannel_downloadProc.htm%26viewType%3D%26isNineteenContentExcept%3DN%26pocId%3DAS20%26memberKey%3D1';

// FLAC 24bit (1,800원)
var MELON_FLAC24 = 'melonapp://webview?url=https%3A%2F%2Fm2.melon.com%2Fbuy%2Fcontents%2Fpurchase.htm%3FparamsName%3DcontsId%26contsId%3D{ID}%26byContsId%3D{ID}%26bySclasCode%3DFG1108%26prodSclasCode%3DFG1108%26byCodecTypeCode%3DAG0142%26price%3D1000%26contsType%3D3C0001%26tab%3DBUYFLACSONG%26menuId%3D28010101%26paymtAmt%3D1800%26downType%3D%26prodId%3D%26retUrl%3D%26buyActUrl%3D%2Fcommerce%2Fm%2Fchannel%2Fcontents%2Fmobileapp%2Fandroidchannel_downloadProc.htm%26viewType%3D%26isNineteenContentExcept%3DN%26pocId%3DAS20%26memberKey%3D1';
