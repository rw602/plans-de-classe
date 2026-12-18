// Ancienne app Points : elle fait désormais partie de la Trousse à outils (dossier parent).
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(self.registration.unregister())});
