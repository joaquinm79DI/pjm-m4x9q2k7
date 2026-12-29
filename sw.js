var C="pjm-b4057d3fb1-b";var SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","badge-96.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x!=="pjm-cfg"}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);
if(u.origin===location.origin){e.respondWith(caches.open(C).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(m){var n=fetch(r).then(function(x){if(x&&x.ok)c.put(r,x.clone());return x}).catch(function(){return m});return m||n})}))}
else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(C).then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(x){if(x&&(x.ok||x.type==="opaque"))c.put(r,x.clone());return x})})}))}
});

function pjmFb(){return self.registration.showNotification("Aviso previo",{body:"Tenés una tarea próxima",tag:"fb",icon:"icon-192.png"})}
function pjmAct(k){return /^[AZ]/.test(k||"")?[{action:"done",title:"Hecho"},{action:"snz",title:"Posponer 10 min"}]:[]}
self.addEventListener("push",function(e){e.waitUntil(caches.open("pjm-cfg").then(function(c){return c.match("cfg")}).then(function(r){return r?r.json():null}).then(function(cfg){
if(!cfg)return pjmFb();
return fetch(cfg.w+"/pend?id="+encodeURIComponent(cfg.id)).then(function(r){return r.json()}).then(function(d){var n=(d&&d.n)||[];if(!n.length)return pjmFb();return Promise.all(n.map(function(x){return self.registration.showNotification(x.title,{body:x.body,tag:x.k,icon:"icon-192.png",badge:"badge-96.png",actions:pjmAct(x.k),data:{k:x.k}})}))}).catch(pjmFb)}).catch(pjmFb))});
self.addEventListener("notificationclick",function(e){var n=e.notification,k=(n.data&&n.data.k)||"",a=e.action;n.close();
if(a&&/^[AZ]/.test(k)){var id=k.slice(1,k.lastIndexOf(":"));
e.waitUntil(caches.open("pjm-cfg").then(function(c){return c.match("cfg")}).then(function(r){return r.json()}).then(function(cfg){return fetch(cfg.gs+"?action=pushact&token="+encodeURIComponent(cfg.tk)+"&tid="+encodeURIComponent(id)+"&a="+a).then(function(r){return r.json()})}).then(function(j){if(!j||!j.ok)throw 0;return self.registration.showNotification(a==="done"?"Hecho ✓":"Pospuesto 10 min",{body:n.body,tag:"r"+k,icon:"icon-192.png"}).then(function(){return new Promise(function(z){setTimeout(z,2500)})}).then(function(){return self.registration.getNotifications({tag:"r"+k}).then(function(l){l.forEach(function(x){x.close()})})})}).catch(function(){return self.registration.showNotification("No se pudo",{body:"Probá de nuevo desde la app",tag:"e"+k,icon:"icon-192.png"})}));return}
e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){if(l.length)return l[0].focus();return self.clients.openWindow("./")}))});
