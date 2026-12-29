var C="pjm-57965de3fd";var SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x!=="pjm-cfg"}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
if(u.origin===location.origin){e.respondWith(caches.open(C).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(m){var n=fetch(r).then(function(x){if(x&&x.ok)c.put(r,x.clone());return x}).catch(function(){return m});return m||n})}))}
else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(x){if(x&&(x.ok||x.type==="opaque"))c.put(r,x.clone());return x})})}))}
});

function pjmFb(){return self.registration.showNotification("Aviso previo",{body:"Tenés una tarea próxima",tag:"fb",icon:"icon-192.png"})}
self.addEventListener("push",function(e){e.waitUntil(caches.open("pjm-cfg").then(function(c){return c.match("cfg")}).then(function(r){return r?r.json():null}).then(function(cfg){
if(!cfg)return pjmFb();
return fetch(cfg.w+"/pend?id="+encodeURIComponent(cfg.id)).then(function(r){return r.json()}).then(function(d){var n=(d&&d.n)||[];if(!n.length)return pjmFb();return Promise.all(n.map(function(x){return self.registration.showNotification(x.title,{body:x.body,tag:x.k,icon:"icon-192.png",badge:"icon-192.png"})}))}).catch(pjmFb)}).catch(pjmFb))});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){if(l.length)return l[0].focus();return self.clients.openWindow("./")}))});
