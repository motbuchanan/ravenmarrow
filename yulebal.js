const RM=require('./engine.js');
function fight(squad,lv,vil,foes){const b=new RM.Battle(squad.map(id=>RM.makeHero(id,lv,vil)),foes);let n=0;while(!b.result()&&n<900){const u=b.next();const st=b.startTurn(u);if(st.stunned||!u.alive){n++;continue}if(u.side==='hero'){const a=b.auto(u);b.use(u,a.sid,a.tuid)}else b.foeAct(u);n++}return b.result()==='win'}
const sq=['sigrun','bjorn','aslaug'];
const rate=(lv,vil,mk)=>{let w=0;for(let i=0;i<60;i++) if(fight(sq,lv,vil,mk()))w++;return Math.round(w/60*100)};
const K=JSON.parse(process.argv[2]||'[1,1.08,1.16]');
for(let r=0;r<5;r++){
 const v=Math.min(5,r+1),vil={hall:v,forge:v,altar:v,barracks:v,mead:v};
 let lv=1; while(lv<60 && rate(lv,vil,()=>RM.encounter(r,1))<70) lv+=1;
 const sagaBoss=rate(lv,vil,()=>RM.encounter(r,3));
 const out=[0,1,2].map(leg=>{ const L=RM.YULE.legs[leg]; const old=L.k; L.k=K[leg]; const a=rate(lv,vil,()=>RM.yuleEncounter(leg,1,r)), b=rate(lv,vil,()=>RM.yuleEncounter(leg,3,r)); L.k=old; return `leg${leg+1} fight ${a}% boss ${b}%`; });
 console.log(`realm ${r}: lv ${lv} | saga boss ${sagaBoss}% | `+out.join(' | '));
}
