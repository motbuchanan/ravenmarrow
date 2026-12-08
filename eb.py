import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await br.new_page()
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400)
    r=await pg.evaluate("""(()=>{let worse=0,gain=0,dup=0,ms=0;
      for(let t=0;t<40;t++){
        S.owned={sigrun:10+t%5,bjorn:12,aslaug:9,ylva:11,eirik:8}; S.squad=['sigrun','bjorn','aslaug']; S.vil.forge=3;
        S.gear={items:[],eq:{}}; for(let i=0;i<14+t%20;i++) S.gear.items.push(RM.makeItem(['weapon','armor','charm'][i%3],1+Math.floor(Math.random()*5),Math.random,Math.random()*3));
        // a random existing layout
        const ws=Object.keys(S.owned); S.gear.items.forEach(it=>{ if(Math.random()<.5){const w=ws[Math.floor(Math.random()*ws.length)]; S.gear.eq[w]=S.gear.eq[w]||{}; if(!S.gear.eq[w][it.slot]) S.gear.eq[w][it.slot]=it.id;} });
        const pw=()=>S.squad.reduce((a,id)=>a+gearScore(id,eqItems(id)),0), b=pw(); const t0=performance.now(); equipBest(); ms=Math.max(ms,performance.now()-t0); const a=pw();
        if(a+0.5<b) worse++; gain+=a-b;
        const ids=[];for(const w in S.gear.eq)for(const s in S.gear.eq[w])ids.push(S.gear.eq[w][s]); dup+=ids.length-new Set(ids).size;
      } return {worse,avgGain:Math.round(gain/40),dup,slowestMs:Math.round(ms)}})()""")
    print(r, 'errors', errs); await br.close()
asyncio.run(main())
