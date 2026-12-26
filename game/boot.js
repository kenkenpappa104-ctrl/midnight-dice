// 言語を決めて、ゲーム本体を差しこむ。英語のときは差し替え表（en/patch.json）を当ててから動かす
// 決める順：URLの ?lang=en → 前に選んだ言語 → 日本語
(()=>{const K='midnight-dice-lang',$=i=>document.getElementById(i),ok=v=>v==='en'||v==='ja';let u=null,l=null;
try{u=new URLSearchParams(location.search).get('lang')}catch(e){}
try{l=localStorage.getItem(K)}catch(e){}
if(!ok(l))l=(/^mdice-(en|ja)$/.exec(window.name)||[])[1];
if(ok(u)){l=u;try{localStorage.setItem(K,u)}catch(e){}}
let s=$('src').textContent;
if(l==='en'){const D=document;D.documentElement.lang='en';D.title='Midnight Dice';const w=D.querySelector('.load');if(w)w.lastChild.data='Preparing the night';
const o=[];let p=0;for(const[a,n,x]of JSON.parse($('en').textContent)){o.push(s.slice(p,p+a),x);p+=a+n}s=o.join('')+s.slice(p)}
$('src').remove();$('en').remove();const e=document.createElement('script');e.textContent=s;document.body.append(e)})();
