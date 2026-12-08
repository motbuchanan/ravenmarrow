import asyncio
from playwright.async_api import async_playwright
SAVE="save=()=>{}; localStorage.setItem('ravenmarrow.save',JSON.stringify({v:1,owned:{sigrun:12,bjorn:12,aslaug:12,ylva:10},squad:['sigrun','bjorn','aslaug'],vil:{hall:4,mead:2,mine:2,forge:3,altar:2,camp:2,barracks:2},silver:60000,iron:6000,runes:200,cleared:[4,2,0,0,0],tut:{done:true,stage:99},seenVer:'2.0',set:{sfx:false,auto:true,speed:3,whisper:false},army:{skirmish:{type:'spear',n:8},garrison:{type:'bow',n:4}}}))"
async def tapc(pg, sel):
    el=await pg.wait_for_selector(sel,state='visible'); await el.scroll_into_view_if_needed(); b=await el.bounding_box(); await pg.mouse.click(b['x']+b['width']/2,b['y']+b['height']/2); await pg.wait_for_timeout(350)
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await br.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate(SAVE); await pg.reload(); await pg.wait_for_timeout(400); await pg.evaluate("(()=>{ if (typeof Intro !== 'undefined' && Intro.running()) document.querySelector('#iSkip').click(); return 0 })()"); await pg.wait_for_timeout(1200)
    await pg.evaluate("document.querySelector('#startBtn').click()"); await pg.wait_for_timeout(600); await pg.evaluate("closeSheet()")
    print('old save migrated, gear:', await pg.evaluate("JSON.stringify(S.gear)+' kit '+JSON.stringify(S.kit)"))
    await pg.evaluate("go('village'); buildingSheet('forge')"); await pg.wait_for_timeout(400); await pg.screenshot(path='/tmp/g1.png')
    await tapc(pg,'.craft[data-s="weapon"]'); await pg.wait_for_timeout(500); await pg.screenshot(path='/tmp/g2.png')
    print('crafted:', await pg.evaluate("document.querySelector('.reveal .big').textContent"))
    if await pg.query_selector('#cEq'): await tapc(pg,'#cEq')
    else: await tapc(pg,'#cKeep')
    for s in ['armor','weapon','armor']:
        await tapc(pg,f'.craft[data-s="{s}"]'); await tapc(pg,'#cKeep')
    await pg.evaluate("buildingSheet('altar')"); await pg.wait_for_timeout(300)
    for i in range(3): await tapc(pg,'.craft[data-s="charm"]'); await tapc(pg,'#cKeep')
    await pg.evaluate("buildingSheet('camp')"); await pg.wait_for_timeout(300); await tapc(pg,'.kitup[data-t="spear"]'); print('spear kit:', await pg.evaluate('S.kit.spear')); await pg.screenshot(path='/tmp/g3.png')
    print('items:', await pg.evaluate('S.gear.items.length'), 'resources left', await pg.evaluate('[S.silver,S.iron,S.runes].join(",")'))
    await pg.evaluate("closeSheet(); go('warriors')"); await pg.wait_for_timeout(300)
    p0=await pg.evaluate("myPower()"); await tapc(pg,'#bestBtn'); p1=await pg.evaluate("myPower()")
    print('equip best power', p0, '->', p1, '| eq:', await pg.evaluate("JSON.stringify(Object.fromEntries(Object.entries(S.gear.eq).map(([k,v])=>[k,Object.keys(v).length])))"))
    await pg.screenshot(path='/tmp/g4.png')
    await tapc(pg,'#armBtn'); await pg.wait_for_timeout(300); await pg.screenshot(path='/tmp/g5.png')
    await tapc(pg,'.igrid .itile'); await pg.wait_for_timeout(300); await pg.screenshot(path='/tmp/g6.png')
    plus0=await pg.evaluate("itemById(document.querySelector('.isheet')?null:null)")
    await tapc(pg,'#iUp'); print('upgraded title:', await pg.evaluate("document.querySelector('.isheet h3').textContent"))
    # give to another warrior
    await tapc(pg,'.iwho button:not(.on)'); print('given; worn by now:', await pg.evaluate("document.querySelector('.isheet .lockmsg').textContent"))
    await tapc(pg,'#iSell'); await tapc(pg,'#iSell'); print('sold, items now', await pg.evaluate('S.gear.items.length'))
    await pg.evaluate("closeSheet(); warriorSheet('bjorn')"); await pg.wait_for_timeout(300); await pg.evaluate("document.querySelector('.gearrow').scrollIntoView()"); await pg.screenshot(path='/tmp/g7.png')
    await tapc(pg,'.gslot[data-slot="charm"]'); await pg.wait_for_timeout(300); await pg.screenshot(path='/tmp/g8.png')
    # battle uses gear
    print('bjorn atk with/without gear:', await pg.evaluate("RM.makeHero('bjorn',12,S.vil,S.equip.bjorn,gfx('bjorn')).atk+' / '+RM.makeHero('bjorn',12,S.vil,S.equip.bjorn).atk"))
    print('arena lineup carries gear:', await pg.evaluate("JSON.stringify(cleanLineup(Object.assign(defenseLineup(),{name:'x'})).squad[0].gx)"))
    # boss drop
    await pg.evaluate("closeSheet(); go('saga')"); await tapc(pg,'.node[data-r="0"][data-s="3"]'); await tapc(pg,'#fightBtn')
    for i in range(240):
        await pg.wait_for_timeout(500)
        if await pg.evaluate("document.querySelector('#veil').classList.contains('on')"): break
    await pg.wait_for_timeout(500); print('boss loot item:', await pg.evaluate("(document.querySelector('.lootitem')||{}).innerText")); await pg.screenshot(path='/tmp/g9.png')
    print('errors',errs); await br.close()
asyncio.run(main())
