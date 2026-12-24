/* 홈 화면에 "설치"가 뜨게 하는 파일이에요 (오래된 안드로이드 크롬은 이 파일이 있어야 설치로 받아 줘요).
   아무것도 저장하거나 바꾸지 않아서, 사이트는 늘 하던 대로 새 파일을 받아요. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () {});
