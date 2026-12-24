const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all(['iPhone SE','Pixel 7','iPhone 14'].map(async d=>{const g=await (await b.newContext(devices[d])).newPage();g.on('pageerror',e=>console.log(d,'ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(500);
let miss={},n=0,t0=Date.now(),seen=new Set(),ov=0;while(Date.now()-t0<48000){const q=await g.evaluate(()=>{if(S.spd===1)S.spd=1.8;if(document.documentElement.scrollWidth>innerWidth)return{bad:1};
 if(locked||$('#wipe').style.pointerEvents==='auto')return null;let e,k;
 if(modal.classList.contains('on')){const o=[...modal.querySelectorAll('[data-a=ans]:not(:disabled)')];e=/闇市/.test(modal.innerText)?o.at(-1):o[0];k='modal'}
 else if($('.title')&&$('.title').dataset.a){e=$('.title');k='title'}
 else if(B){if(B.busy||!$('.endt'))return null;const i=B.sel>=0?B.sel:B.h.findIndex(q=>cost(q)<=B.en);if(S.run.g>=100){e=$('.ult');k='ult'}else if(i>=0){e=$(`.hand .gc[data-u="${B.h[i].u}"]`);k=B.sel>=0?'play':'select'}else{e=$('.endt');k='endt'}}
 else if($('.menu')){e=$('.menu .main');k='main'}else if($('.stg')){e=$('.stg');k='stg'}
 else if($('[data-a=fk]')){e=$('[data-a=fk]');k='fork'}
 else if($('.dock')&&!busy){const s=$('.dock .gc.on');e=s||(Math.random()<.4?$('.dock .gc'):$('.roll'));k=s?'mv2':e.className}
 if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect(),x=r.left+(k==='play'||k==='select'?14:r.width/2),y=r.top+r.height*.6,h=document.elementFromPoint(x,y);return{x,y,k,hit:!!h&&e.contains(h)}});
 if(q&&q.bad){ov++;break}if(q){seen.add(q.k);if(!q.hit)miss[q.k]=(miss[q.k]||0)+1;await g.touchscreen.tap(q.x,q.y);n++}await g.waitForTimeout(q&&q.k==='select'?190:240)}
 console.log(d,n,JSON.stringify(miss),[...seen].join(),'overflow',ov,await g.evaluate(()=>JSON.stringify({pos:S.run&&S.run.pos,clear:S.clear,st:S.st,audio:AC&&AC.state,step})));await g.screenshot({path:'r'+d[0]+d.length+'.png'})}));await b.close()})()
