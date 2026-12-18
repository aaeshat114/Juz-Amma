/* Juz Amma Quiz service worker.
   - App files and the Quran text: network first, cached copy when offline (so updates arrive when you're online).
   - Audio: cached the first time each ayah is played, then works offline.
   - Google Fonts: cached after the first online visit.
   Bump VERSION if you ever want to force a full cache reset. */
const VERSION='v1';
const APP=`app-${VERSION}`,AUDIO=`audio-${VERSION}`,FONTS=`fonts-${VERSION}`;
const SHELL=['./','index.html','manifest.webmanifest','quran-uthmani.txt','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];

self.addEventListener('install',e=>{
 e.waitUntil(caches.open(APP).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});

self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>![APP,AUDIO,FONTS].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});

/* Serve a cached full response, honouring Range requests (needed for audio seeking, especially on iOS) */
async function ranged(req,full){
 const h=req.headers.get('range');
 if(!h)return full;
 const m=/bytes=(\d*)-(\d*)/.exec(h);if(!m)return full;
 const buf=await full.arrayBuffer(),n=buf.byteLength;
 let a=m[1]===''?Math.max(0,n-+m[2]):+m[1],b=m[1]===''||m[2]===''?n-1:Math.min(+m[2],n-1);
 if(a>b||a>=n)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${n}`}});
 return new Response(buf.slice(a,b+1),{status:206,statusText:'Partial Content',headers:{
  'Content-Type':full.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(b-a+1),'Content-Range':`bytes ${a}-${b}/${n}`,'Accept-Ranges':'bytes'}})}

async function audio(req){
 const c=await caches.open(AUDIO),url=req.url.split('#')[0];
 let hit=await c.match(url);
 if(!hit){
  try{const r=await fetch(url);if(!r.ok)return fetch(req);c.put(url,r.clone());hit=r}
  catch(e){return fetch(req)}}
 return ranged(req,hit.clone())}

async function netFirst(req){
 const c=await caches.open(APP);
 try{const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r}
 catch(e){const hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;
  if(req.mode==='navigate'){const i=await c.match('index.html')||await c.match('./');if(i)return i}
  throw e}}

async function swr(req){
 const c=await caches.open(FONTS),hit=await c.match(req);
 const net=fetch(req).then(r=>{if(r.ok||r.type==='opaque')c.put(req,r.clone());return r}).catch(()=>hit);
 return hit||net}

self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const u=new URL(req.url);
 if(u.origin===location.origin){
  if(/\.mp3$/i.test(u.pathname))return e.respondWith(audio(req));
  return e.respondWith(netFirst(req))}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')return e.respondWith(swr(req))});
