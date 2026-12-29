self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(self.registration.showNotification(d.titre||'Nouvelle réponse',{body:d.corps||'',data:d.url}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=String(e.notification.data||'');
 e.waitUntil(clients.openWindow(u.startsWith(self.registration.scope)?u:self.registration.scope))});
