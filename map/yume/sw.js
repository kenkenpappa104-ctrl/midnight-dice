// ユメモンは /yumemon/ に引っこした。前の場所の控え係は、自分をやめるだけ（控えは新しい場所と名まえが共通なので、消さない）
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
