// תוכנת הניהול עברה ל-tiktin-office: העובד הישן מוחק את המטמון ומבטל את עצמו
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('office-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
