self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{
 let data={title:'SusuBox',body:'New notification'};
 try{data=e.data.json()}catch(err){data.body=e.data?e.data.text():data.body}
 e.waitUntil(self.registration.showNotification(data.title,{body:data.body}));
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil(clients.openWindow('https://markoragh.github.io/susubox/'));
});
