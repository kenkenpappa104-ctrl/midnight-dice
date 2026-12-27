/* ===== 絵の読み込み =====
   PIC[番号] は絵の場所。題字の絵を先に、残りは裏で順に読む。場面が変わるときは picWait で、その場面の絵がそろうのを待つ */
const picM=new Map(),picS={n:0,all:0,up:null,hold:0};
{const web=/^https?:$/.test(location.protocol)&&(/\.github\.io$/.test(location.hostname)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname));
for(const k in PIC)if(!/^blob:/.test(PIC[k])){const[p,v]=PIC[k].split('?');PIC[k]=new URL(web?p+'?'+v:p,document.baseURI).href}}
const picGet=(u,low)=>{let o=picM.get(u);if(o)return o.p;const im=new Image();if(low)im.fetchPriority='low';o={im,ok:0};picM.set(u,o);
 o.p=new Promise(done=>{let t=0;const go=()=>{im.src=u};im.onload=()=>{o.ok=1;picS.n++;if(picS.up)picS.up();done(1)};im.onerror=()=>{if(++t<4)setTimeout(()=>{im.removeAttribute('src');go()},400*2**t);else{picM.delete(u);done(0)}};go()});return o.p};
const picFirst=a=>a.forEach(k=>PIC[k]&&picGet(PIC[k]));
// root の中の絵で、まだ届いていないものを待つ。全部あれば null（待たない）
const picWait=(root,ms=8000)=>{const s=new Set();root.querySelectorAll('image').forEach(n=>s.add(n.getAttribute('href')));root.querySelectorAll('[style*="url("]').forEach(n=>{for(const m of n.getAttribute('style').matchAll(/url\(["']?([^"')]+)/g))s.add(m[1])});
 const a=[...s].filter(u=>/^(https?|file):/.test(u)&&!(picM.get(u)||{}).ok);if(!a.length)return null;picS.hold++;return Promise.race([Promise.all(a.map(u=>picGet(u))),new Promise(r=>setTimeout(r,ms))]).finally(()=>picS.hold--)};
// 残りを4本ずつ裏で読む（場面の絵を待っているあいだは休み、通信をゆずる）。終わったら、電波なしで遊べるように控えを頼む
const picAll=async first=>{const q=[...new Set([...first,...Object.keys(PIC)])].filter(k=>PIC[k]);picS.all=q.length;await Promise.all(Array.from({length:4},async()=>{while(q.length){while(picS.hold)await new Promise(r=>setTimeout(r,100));const k=q.shift();if(k)await picGet(PIC[k],1)}}));
 try{if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){const r=await navigator.serviceWorker.getRegistration();if(r){const w=(await navigator.serviceWorker.ready).active;w&&w.postMessage('art')}}}catch(e){}};
