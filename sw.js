var C='pustolovina-v1';
var L='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
var FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',L+'leaflet.min.js',L+'leaflet.min.css',L+'images/marker-icon.png',L+'images/marker-icon-2x.png',L+'images/marker-shadow.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(FILES.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 if(u.origin!==location.origin&&u.href.indexOf(L)!==0)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(hit){
  var net=fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res}).catch(function(){return hit});
  return hit||net}))});
