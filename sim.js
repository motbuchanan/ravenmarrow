const RM=require('./engine.js');
function fight(squad,lv,vil,foes){const b=new RM.Battle(squad.map(id=>RM.makeHero(id,lv[id],vil)),foes);let n=0;while(!b.result()&&n<600){const u=b.next();const st=b.startTurn(u);if(st.stunned||!u.alive){n++;continue}if(u.side==='hero'){const a=b.auto(u);b.use(u,a.sid,a.tuid)}else b.foeAct(u);n++}return {r:b.result()||'lose',rounds:b.round}}
function run(seed){
 const st={roster:['sigrun','bjorn','aslaug'],lv:{sigrun:1,bjorn:1,aslaug:1},vil:{forge:0,altar:0,barracks:0,mead:0},silver:0,iron:0,runes:0,r:0,s:0};
 let fights=0,log=[];const order=['ulfhild','grimwald','ylva','ragna','eirik'];
 while(st.r<5&&fights<4000){
  // spend
  let spent=true;while(spent){spent=false;
   const nx=order.find(id=>!st.roster.includes(id));if(nx){const c=RM.WARRIORS.find(w=>w.id===nx).cost;if(st.runes>=c){st.runes-=c;st.roster.push(nx);st.lv[nx]=Math.max(1,Math.min(...Object.values(st.lv))-2);spent=true}}
   const cap=RM.levelCap(st.vil.barracks);
   const squad=pickSquad(st);
   const low=squad.slice().sort((a,b)=>st.lv[a]-st.lv[b])[0];
   if(st.lv[low]<cap&&st.silver>=RM.levelCost(st.lv[low])){st.silver-=RM.levelCost(st.lv[low]);st.lv[low]++;spent=true;continue}
   for(const b of ['barracks','forge','mead','altar']){const l=st.vil[b];if(l<5){const c=RM.buildCost(l);if(st.silver>=c.silver&&st.iron>=c.iron&&(b!=='barracks'||st.lv[low]>=cap)){st.silver-=c.silver;st.iron-=c.iron;st.vil[b]++;spent=true;break}}}
  }
  const squad=pickSquad(st);
  const res=fight(squad,st.lv,st.vil,RM.encounter(st.r,st.s));fights++;
  if(res.r==='win'){const L=RM.loot(st.r,st.s);st.silver+=L.silver;st.iron+=L.iron;st.runes+=L.runes;st.s++;if(st.s>=RM.STAGES){log.push(`realm${st.r+1} cleared at fight ${fights} lv ${squad.map(i=>st.lv[i]).join('/')} vil ${JSON.stringify(st.vil)} roster ${st.roster.length}`);st.r++;st.s=0}}
  else{ // grind previous stage
   const pr=st.s>0?st.r:Math.max(0,st.r-1),ps=st.s>0?st.s-1:(st.r>0?2:0);
   const g=fight(squad,st.lv,st.vil,RM.encounter(pr,ps));fights++;if(g.r==='win'){const L=RM.loot(pr,ps);st.silver+=L.silver;st.iron+=L.iron;st.runes+=L.runes}
  }
 }
 return {fights,log};
}
function pickSquad(st){return st.roster.slice().sort((a,b)=>RM.power(b,st.lv[b],st.vil)-RM.power(a,st.lv[a],st.vil)).slice(0,3).sort((a,b)=>(a==='aslaug'?-1:0))}
for(let i=0;i<3;i++){const r=run();console.log('total fights',r.fights);r.log.forEach(l=>console.log(' ',l))}
// starter win rate realm1
let w=0;for(let i=0;i<200;i++){if(fight(['sigrun','bjorn','aslaug'],{sigrun:1,bjorn:1,aslaug:1},{},RM.encounter(0,0)).r==='win')w++}console.log('R1S1 lv1 winrate',w/200);
w=0;for(let i=0;i<200;i++){if(fight(['sigrun','bjorn','aslaug'],{sigrun:1,bjorn:1,aslaug:1},{},RM.encounter(0,3)).r==='win')w++}console.log('R1 boss lv1 winrate',w/200);
w=0;for(let i=0;i<200;i++){if(fight(['sigrun','bjorn','aslaug'],{sigrun:3,bjorn:3,aslaug:3},{},RM.encounter(0,3)).r==='win')w++}console.log('R1 boss lv3 winrate',w/200);
