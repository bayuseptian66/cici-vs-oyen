const C='cici-oyen-v3';
const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "aduh_cici.mp3", "aduh_oyen.mp3", "drum_kena.mp3", "kecewa_cici.mp3", "kecewa_oyen.mp3", "lempar_whoosh.mp3", "meleset_jatuh.mp3", "menang_fanfare.mp3", "musik_latar.mp3", "sorak_heboh.mp3", "sorak_kecewa.mp3", "sorak_senang.mp3", "tawa_cici_besar.mp3", "tawa_cici_kecil.mp3", "tawa_oyen_besar.mp3", "tawa_oyen_kecil.mp3"];
const CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>c.add(new Request(CDN,{mode:'no-cors'})).catch(()=>{}))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const html=e.request.mode==='navigate'||e.request.url.endsWith('.html');
  if(html){e.respondWith(fetch(e.request,{cache:'no-store'}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})))});
