const vm=require('vm'),fs=require('fs');
const src=['c2_story.js','c_data.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n').split('/* ===== 音')[0];
const c={ART:[],p(){return''},c(){return''},l(){return''},G:'',W:'',K:'',R:'',E:'',localStorage:{getItem(){return null},setItem(){}},console};
vm.createContext(c);
const D=vm.runInContext(src+';({SP,SK,EL,PERS,TR_,RELIC,TRO,QU,LAW})',c);
const o=[];
o.push('|名前|★|属性|性格|カード|得意技|','|---|---|---|---|---|---|');
D.SP.forEach(s=>o.push(`|${s.n}|${s.r}|${D.EL[s.e].n}|${D.PERS[s.per]}|${s.s.map(k=>D.SK[k[0]].n+k[1]).join('・')}・${D.SK['z'+s.e].n}${1+s.id%6}|${D.TR_[s.tr][0]}|`));
o.push('','TR');Object.values(D.TR_).forEach(t=>o.push(`|${t[0]}|${t[1]}|`));
o.push('','RELIC');D.RELIC.forEach(t=>o.push(`|${t[1]}|${t[2]}|`));
o.push('','TRO');D.TRO.forEach(t=>o.push(`|${t[1]}|${t[2]}|${t[4]}|`));
o.push('','QU');D.QU.forEach(t=>o.push(`|${t[1]}|${t[3]}|`));
console.log(o.join('\n'))
