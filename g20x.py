import asyncio
from playwright.async_api import async_playwright
SAVE="save=()=>{}; localStorage.setItem('ravenmarrow.save',JSON.stringify({v:1,owned:{sigrun:12,bjorn:12,aslaug:12},squad:['sigrun','bjorn','aslaug'],vil:{hall:4,forge:3,altar:2,camp:1,barracks:2},silver:3000,iron:400,runes:40,cleared:[4,0,0,0,0],tut:{done:true,stage:99},seenVer:'2.0',set:{sfx:false,whisper:false},gear:{items:[{id:'bad1',slot:'weapon',kind:'axe',tier:3,r:9,fx:{atk:'NaN'}},{id:'bad2',slot:'wand',fx:{}},{id:'ok1',slot:'armor',kind:'mail',tier:2,r:1,plus:99,fx:{hp:0.13,def:0.07}}],eq:{nobody:{weapon:'ok1'},bjorn:{weapon:'ghost',armor:'ok1'}}}}))"
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await br.new_page(viewport={'width':320,'height':640})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate(SAVE); await pg.reload(); await pg.wait_for_timeout(400)
    await pg.evaluate("document.querySelector('#startBtn').click()"); await pg.wait_for_timeout(500); await pg.evaluate("closeSheet()")
    print('corrupt items kept:', await pg.evaluate("S.gear.items.map(i=>i.id).join(',')"))
    print('bjorn stats finite:', await pg.evaluate("(()=>{const h=RM.makeHero('bjorn',12,S.vil,null,gfx('bjorn'));return [h.atk,h.max,h.def].every(isFinite)+' '+h.atk+' '+h.max})()"))
    print('power finite:', await pg.evaluate("isFinite(myPower())"))
    # double tap craft with money for only one
    await pg.evaluate("S.silver=1700; S.iron=200; go('village'); buildingSheet('forge')"); await pg.wait_for_timeout(300)
    n0=await pg.evaluate("S.gear.items.length")
    await pg.evaluate("const b=document.querySelector('.craft[data-s=weapon]'); b.click(); b.click();")
    await pg.wait_for_timeout(300); print('double-tap craft made', await pg.evaluate("S.gear.items.length")-n0, 'silver', await pg.evaluate("S.silver"))
    await pg.evaluate("closeSheet()")
    # sell equipped item -> eq cleaned
    await pg.evaluate("equipItem('ok1','bjorn'); itemSheet('ok1')"); await pg.wait_for_timeout(200)
    await pg.evaluate("const s=document.querySelector('#iSell'); s.click(); s.click(); s.click()"); await pg.wait_for_timeout(300)
    print('sold worn item; eq still points at it:', await pg.evaluate("JSON.stringify(S.gear.eq).includes('ok1')"), '| items:', await pg.evaluate("S.gear.items.map(i=>i.id).join(',')"))
    # equip best: no item on two warriors
    await pg.evaluate("S.silver=1e6;S.iron=1e5;S.runes=1e4; for(let i=0;i<20;i++) addItem(RM.makeItem(['weapon','armor','charm'][i%3],3,Math.random,0)); equipBest()")
    print('equip best duplicates:', await pg.evaluate("(()=>{const ids=[];for(const w in S.gear.eq)for(const s in S.gear.eq[w])ids.push(S.gear.eq[w][s]);return ids.length-new Set(ids).size})()"))
    # upgrade cap and kit cap
    await pg.evaluate("const it=S.gear.items[0]; it.plus=10; itemSheet(it.id)"); await pg.wait_for_timeout(200)
    print('upgrade at +10 offered:', await pg.evaluate("!!document.querySelector('#iUp')"))
    await pg.evaluate("closeSheet(); S.kit.spear=1; buildingSheet('camp')"); await pg.wait_for_timeout(200)
    print('kit above camp level offered:', await pg.evaluate("!!document.querySelector('.kitup[data-t=spear]')"))
    # armory cap
    await pg.evaluate("closeSheet(); while(S.gear.items.length<80) S.gear.items.push(RM.makeItem('charm',1,Math.random,0)); window.__s=S.silver; addItem(RM.makeItem('weapon',2,Math.random,0))")
    print('drop at cap -> sold, items', await pg.evaluate("S.gear.items.length"), 'silver gained', await pg.evaluate("S.silver-__s"))
    # arena junk gx
    print('junk gx clamped:', await pg.evaluate("JSON.stringify(cleanLineup({squad:[{id:'bjorn',lv:5,gx:{atk:99,crit:'x',hp:-4,evil:1}}],vil:{}}).squad[0].gx)"))
    print('lineupFoes ok:', await pg.evaluate("lineupFoes(cleanLineup({squad:[{id:'bjorn',lv:5,gx:{atk:99}}],garrison:{type:'bow',n:3,kit:99},vil:{camp:1}})).length"))
    # sheets at 320
    await pg.evaluate("armorySheet()"); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/x1.png')
    await pg.evaluate("itemSheet(S.gear.items[0].id, armorySheet)"); await pg.wait_for_timeout(200); await pg.screenshot(path='/tmp/x2.png')
    print('errors', errs); await br.close()
asyncio.run(main())
