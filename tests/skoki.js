const fs=require('fs');const src=fs.readFileSync(__dirname+'/../www/index.html','utf8').split('/*SIM-START')[1].split('/*SIM-END*/')[0].replace(/^.*\n/,'');
const {WORLDS,newJump,step,DT}=new Function(src+';return{WORLDS,newJump,step,DT}')();
function play(w,seed,o){const S=newJump(w,seed);let n=0,prep=false,b=[];
 while(S.ph!=='done'&&S.ph!=='slide'&&n++<6000){let inp={down:true,aim:20};
  if(S.ph==='run'){const left=(w.L-S.d)/S.v;inp.down=left>-(o.off)}
  else if(S.ph==='air'){ if(!S.jumped)inp.down=S.t-S.te<o.off;
   else{const ga=S.al-S.th;const tgt=o.mode==='hold'?20:o.mode==='none'?null:30-ga+(o.err||0)*Math.sin(S.t*2.5);
    b.push(tgt);const d=b[Math.max(0,b.length-1-Math.round((o.lag||0)*120))];
    const hi=S.h.y(S.x)-S.y,cl=S.vy-S.h.slope(S.x)*S.vx;const tt=hi/Math.max(.5,cl);
    if(S.x>20&&tt<o.pre)prep=true; inp={down:!prep&&tgt!==null,aim:d,land:prep}}}
  step(S,inp)} return S}
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
for(const w of WORLDS){console.log(w.name,'K',w.K);
 for(const [n,o] of Object.entries({perfect:{off:0,pre:.3},good:{off:-.05,pre:.35,err:7,lag:.15},mid:{off:-.12,pre:.4,err:14,lag:.25},lateTO:{off:.15,pre:.35,err:7,lag:.15},hold20:{off:0,pre:.3,mode:'hold'},noland:{off:0,pre:-1}})){
  const R=[];for(let s=1;s<=60;s++)R.push(play(w,s*7919,o));const c={};R.forEach(r=>c[r.out]=(c[r.out]||0)+1);
  console.log(' ',n.padEnd(8),'d',avg(R.map(r=>r.dist)).toFixed(1),Math.min(...R.map(r=>r.dist)),Math.max(...R.map(r=>r.dist)),'pts',avg(R.map(r=>r.pts)).toFixed(0),'t',avg(R.map(r=>r.t-r.te)).toFixed(1),'run',R[0].te.toFixed(1),'vn',avg(R.map(r=>r.vn)).toFixed(1),JSON.stringify(c))}}
// Zabezpieczenie: automat musi lądować telemarkiem na każdej skoczni.
for(const w of WORLDS){const o={off:0,pre:.3};let ok=0;for(let s=1;s<=30;s++)if(play(w,s*7919,o).out==='telemark')ok++;if(ok<27){console.error('BŁĄD',w.name,ok+'/30');process.exit(1)}}
console.log('OK: wszystkie skocznie da się czysto przeskoczyć');
