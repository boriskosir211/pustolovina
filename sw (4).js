var C='pustolovina-v3';
var L='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
var FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',L+'leaflet.min.js',L+'leaflet.min.css',L+'images/marker-icon.png',L+'images/marker-icon-2x.png',L+'images/marker-shadow.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(FILES.map(function(u){return c.add(new Request(u,{cache:'reload'})).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 var same=u.origin===location.origin;
 if(!same&&u.href.indexOf(L)!==0)return;
 if(same){
  // aplikacija: prvo mreža (uvijek najnovije), a bez interneta spremljena kopija
  // slab signal: ako mreža ne odgovori za 4 s, otvori spremljenu kopiju
  var net=fetch(r,{cache:'no-cache'}).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res});
  var slow=new Promise(function(ok){setTimeout(function(){caches.match(r,{ignoreSearch:true}).then(function(h){if(h)ok(h)})},4000)});
  e.respondWith(Promise.race([net,slow]).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(h){return h||Response.error()})}));
 }else{
  e.respondWith(caches.match(r).then(function(hit){return hit||fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res})}));
 }});
