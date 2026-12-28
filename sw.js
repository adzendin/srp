/* SURABAYA RUMAH PAHLAWAN - service worker penutup root v1.0.0
   PWA SRP dikorbankan demi Aplikasi Bantu. File ini menggantikan /sw.js lama,
   tugasnya hanya mencabut dirinya sendiri. Jangan didaftarkan dari halaman mana pun. */
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(event){
  event.waitUntil(
    self.registration.unregister().then(function(){
      return self.clients.matchAll({type:"window"});
    }).then(function(clients){
      clients.forEach(function(c){ c.navigate(c.url); });
    })
  );
});
