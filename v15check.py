import asyncio
from playwright.async_api import async_playwright
async def tap(pg,sel):
    el=await pg.wait_for_selector(sel,state='visible',timeout=8000); await el.evaluate('e=>e.scrollIntoView({block:"center"})'); await pg.wait_for_timeout(150); b=await el.bounding_box(); await pg.mouse.click(b['x']+b['width']/2,b['y']+b['height']/2)
async def waitveil(pg,maxs=120):
    for i in range(maxs*2):
        await pg.wait_for_timeout(500)
        if await pg.evaluate("document.querySelector('#veil').classList.contains('on')"): return True
    return False
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await br.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(300); await pg.evaluate("(()=>{ if (typeof Intro !== 'undefined' && Intro.running()) document.querySelector('#iSkip').click(); return 0 })()"); await pg.wait_for_timeout(1200)
        # a 1.4-era save
        await pg.evaluate("""localStorage.setItem('ravenmarrow.save', JSON.stringify({v:1,owned:{sigrun:8,bjorn:8,aslaug:8,ulfhild:6},squad:['sigrun','bjorn','aslaug'],vil:{forge:2,altar:1,barracks:1,mead:2},silver:9000,iron:900,runes:40,cleared:[4,2,0,0,0],raid:{best:2,runs:1,clears:0},idleAt:Date.now()-5*3600000,set:{sfx:true,music:false,auto:true,speed:3},tut:{done:true,stage:99},seenVer:'1.4',stats:{wins:20,losses:1,bosses:1,created:Date.now(),flawless:1,collects:2,ultKills:0},bossKills:[1,0,0,0,0],ach:{first:1},daily:{last:'',total:1},relics:{crown:1},equip:{sigrun:'crown'}}))""")
        await pg.reload(); await pg.wait_for_timeout(300); await pg.evaluate("(()=>{ if (typeof Intro !== 'undefined' && Intro.running()) document.querySelector('#iSkip').click(); return 0 })()"); await pg.wait_for_timeout(1200)
        await tap(pg,'#startBtn'); await pg.wait_for_timeout(900); await pg.evaluate('closeSheet()')
        print('migrated vil', await pg.evaluate('JSON.stringify(S.vil)'), 'army', await pg.evaluate('JSON.stringify(S.army)'))
        await tap(pg,'.tab[data-tab="village"]'); await pg.wait_for_timeout(500); await pg.screenshot(path='shots/v15-village.png')
        await pg.evaluate("window.scrollTo(0,0)"); await pg.evaluate("document.querySelector('#panel').scrollTop=500"); await pg.wait_for_timeout(200); await pg.screenshot(path='shots/v15-village2.png')
        await pg.evaluate("document.querySelector('#panel').scrollTop=0")
        await pg.evaluate("buildingSheet('tower')"); await pg.wait_for_timeout(400); await pg.screenshot(path='shots/v15-bsheet-tower.png')
        await pg.evaluate('closeSheet()'); await pg.evaluate("buildingSheet('hall')"); await pg.wait_for_timeout(300); await tap(pg,'#bUp'); await pg.wait_for_timeout(400); await pg.screenshot(path='shots/v15-hallup.png')
        print('hall', await pg.evaluate('S.vil.hall'))
        await pg.evaluate('closeSheet()'); await pg.evaluate("buildingSheet('tower')"); await pg.wait_for_timeout(300); await tap(pg,'#bUp'); await pg.wait_for_timeout(300)
        await pg.evaluate('closeSheet()'); await pg.evaluate("buildingSheet('camp')"); await pg.wait_for_timeout(300); await tap(pg,'#bUp'); await pg.wait_for_timeout(300)
        await pg.evaluate('closeSheet()'); await tap(pg,'#armyCard'); await pg.wait_for_timeout(300)
        await tap(pg,'[data-tr="skirmish"][data-k="5"]'); await pg.wait_for_timeout(200); await tap(pg,'[data-tr="skirmish"][data-k="5"]'); await pg.wait_for_timeout(200)
        await tap(pg,'.tcard[data-w="garrison"][data-t="bow"]'); await pg.wait_for_timeout(200)
        await tap(pg,'[data-tr="garrison"][data-k="1"]'); await pg.wait_for_timeout(200); await tap(pg,'[data-tr="garrison"][data-k="1"]'); await pg.wait_for_timeout(300)
        await pg.screenshot(path='shots/v15-army.png')
        print('army', await pg.evaluate('JSON.stringify(S.army)'), 'cap', await pg.evaluate('RM.campCap(S.vil.camp)'))
        await pg.evaluate('closeSheet()'); await pg.wait_for_timeout(200); await pg.screenshot(path='shots/v15-village3.png')
        # night raid
        await tap(pg,'#nightCard'); await pg.wait_for_timeout(300); await pg.screenshot(path='shots/v15-night-sheet.png'); await tap(pg,'#defend')
        await pg.wait_for_timeout(2500); await pg.screenshot(path='shots/v15-night-fight.png')
        await waitveil(pg); await pg.screenshot(path='shots/v15-night-result.png')
        print('night', await pg.evaluate('JSON.stringify(S.night)'), 'garrison', await pg.evaluate('JSON.stringify(S.army.garrison)'))
        await pg.wait_for_timeout(600); await pg.evaluate("(()=>{const b=document.querySelector('#vision.on .iskip'); if(b) b.click()})()"); await pg.wait_for_timeout(1200); await tap(pg,'#rDone'); await pg.wait_for_timeout(300)
        # saga with band
        await pg.screenshot(path='/tmp/v15dbg.png'); print('vision on', await pg.evaluate("!!document.querySelector('#vision.on')"), 'sheet', await pg.evaluate("!!document.querySelector('.sheet.on, #sheet.on')")); await pg.evaluate("toHub('saga')"); await pg.wait_for_timeout(400); await pg.screenshot(path='/tmp/v15dbg2.png'); await tap(pg,'.node[data-r="1"][data-s="2"]'); await pg.wait_for_timeout(300); await tap(pg,'#fightBtn'); await pg.wait_for_timeout(2500); await pg.screenshot(path='shots/v15-saga-band.png')
        await waitveil(pg); await pg.screenshot(path='shots/v15-saga-result.png'); await pg.evaluate('closeSheet()')
        # war tab
        await pg.evaluate("toHub('raid')"); await pg.wait_for_timeout(400); await pg.screenshot(path='shots/v15-war.png')
        await tap(pg,'#bossBtn'); await pg.wait_for_timeout(3000); await pg.screenshot(path='shots/v15-boss.png')
        await waitveil(pg); await pg.screenshot(path='shots/v15-boss-result.png'); await tap(pg,'#rDone'); await pg.wait_for_timeout(300)
        await tap(pg,'#sparBtn'); await pg.wait_for_timeout(2500); await pg.screenshot(path='shots/v15-arena.png')
        await waitveil(pg,200); await pg.screenshot(path='shots/v15-arena-result.png')
        print('wb', await pg.evaluate('JSON.stringify(S.wb)'), 'arena', await pg.evaluate('JSON.stringify(S.arena)'))
        print('errors', errs)
        await br.close()
asyncio.run(main())
