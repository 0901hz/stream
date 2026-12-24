/* 홈 화면에 "설치"가 뜨게 하고, 알림을 받아서 보여 주는 파일이에요.
   사이트 파일은 아무것도 저장하거나 바꾸지 않아서, 늘 하던 대로 새 파일을 받아요. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function () {});

// 알림이 오면 보여 주기
self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data.json(); } catch (er) {}
  e.waitUntil(self.registration.showNotification(d.title || "정국 음원정보팀", { body: d.body || "", icon: "icon-192.png", data: { url: d.url || "" } }));
});
// 알림을 누르면 그 페이지 열기 (우리 사이트 안에서만)
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var home = self.registration.scope, u = (e.notification.data || {}).url || "";
  if (u.indexOf(home) !== 0) u = home;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (l) {
    var w = l.filter(function (c) { return c.url.indexOf(home) === 0; })[0];
    if (!w) return self.clients.openWindow(u);
    // 열려 있는 창을 먼저 그 페이지로 옮기고 앞으로 꺼내요. 못 옮기면 새로 열어요
    return w.navigate(u).then(function (c) { if (!c) throw 0; return c.focus().catch(function () {}); }, function () { return self.clients.openWindow(u); }).catch(function () { return self.clients.openWindow(u); });
  }));
});
