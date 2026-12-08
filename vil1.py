# Phase 1 check: a 2.2-era save migrates into a layout, the iso village draws, every building is tappable,
# levels and coffers survive, context loss recovers, no console errors. Screenshots at Hall 1, 3, 5 and night.
import asyncio, json, sys
from playwright.async_api import async_playwright
SH = '/home/claude/rm/shots/'
SAVE = """{v:1,owned:{sigrun:8,bjorn:8,aslaug:8,ulfhild:6},squad:['sigrun','bjorn','aslaug'],vil:{hall:3,forge:2,altar:3,barracks:1,mead:2,mine:1,lookout:3,camp:1,infirmary:0,wall:2,tower:1,pits:0},silver:99000,iron:9900,runes:40,cleared:[5,5,2,0,0],raid:{best:2,runs:1,clears:0},idleAt:Date.now()-5*3600000,set:{sfx:false,music:false,auto:true,speed:3,introSeen:true,fx:true},tut:{done:true,stage:99},seenVer:'3.0',stats:{wins:20,losses:1,bosses:1,created:Date.now(),flawless:1,collects:2,ultKills:0},bossKills:[1,1,0,0,0],ach:{first:1},daily:{last:'',total:1},relics:{crown:1},equip:{sigrun:'crown'},army:{skirmish:{type:'spear',n:4},garrison:{type:'spear',n:3}}}"""
async def skip(pg):
    await pg.evaluate("(()=>{ if (typeof Intro !== 'undefined' && Intro.running()) document.querySelector('#iSkip').click(); return 0 })()")
async def main():
    fails = []
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await br.new_page(viewport={'width':390,'height':844}, device_scale_factor=2)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append('console:' + m.text) if m.type == 'error' else None)
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400); await skip(pg)
        await pg.evaluate("save=()=>{}; localStorage.setItem('ravenmarrow.save', JSON.stringify(" + SAVE + "))")
        await pg.reload(); await pg.wait_for_timeout(500); await skip(pg); await pg.wait_for_timeout(500)
        before = await pg.evaluate("JSON.stringify({vil:S.vil, silver:S.silver, iron:S.iron, army:S.army})")
        await pg.evaluate("document.querySelector('#startBtn') && document.querySelector('#startBtn').click()"); await pg.wait_for_timeout(900)
        await pg.evaluate("closeSheet(); toHub('village')"); await pg.wait_for_timeout(2500)
        info = await pg.evaluate("({iso:!!document.querySelector('#vmap.iso canvas'), svg:!!document.querySelector('#vmap svg'), stats:window.VIL&&VIL.stats(), items:S.layout.items.length, walls:S.layout.items.filter(i=>i.k==='wall').length})")
        print('village', info)
        if not info['iso']: fails.append('iso canvas missing')
        after = await pg.evaluate("JSON.stringify({vil:S.vil, silver:S.silver, iron:S.iron, army:S.army})")
        if json.loads(before) != json.loads(after): fails.append('save changed by migrate: ' + before + ' vs ' + after)
        # every building tappable: project its footprint centre and tap it
        ids = await pg.evaluate("RM.BUILDINGS.map(b=>b.id).filter(k=>k!=='wall')")
        box = await (await pg.query_selector('#vmap')).bounding_box()
        missed = []
        for k in ids:
            await pg.evaluate("VIL.fit()"); await pg.wait_for_timeout(120)
            xy = await pg.evaluate("(()=>{const it=S.layout.items.find(i=>i.k==='" + k + "'),f=BASE.fpOf(RM.BDEFS,it.k);return VIL.project(it.x+f[0]/2,it.y+f[1]/2,0.3)})()")
            await pg.mouse.click(box['x'] + xy[0], box['y'] + xy[1]); await pg.wait_for_timeout(350)
            title = await pg.evaluate("(document.querySelector('.bsheet h3')||{}).textContent||''")
            name = await pg.evaluate("RM.BUILDINGS.find(b=>b.id==='" + k + "').name")
            if title != name: missed.append((k, title))
            await pg.evaluate("closeSheet()"); await pg.wait_for_timeout(200)
        if missed: fails.append('taps missed: ' + str(missed))
        await pg.evaluate("VIL.fit()")
        for hall, tag in [(1, 'h1'), (3, 'h3'), (5, 'h5')]:
            await pg.evaluate("""(()=>{ const L=%d; for (const b of RM.BUILDINGS) S.vil[b.id]= b.id==='hall'?L:Math.min(L, (b.id.length%%3)+L-1); VIL.setHour(13); renderVillage(); })()""" % hall)
            await pg.wait_for_timeout(1800); el = await pg.query_selector('#vmap'); await el.screenshot(path=SH + 'v30-' + tag + '-day.png')
        await pg.evaluate("VIL.setHour(23)"); await pg.wait_for_timeout(900)
        el = await pg.query_selector('#vmap'); await el.screenshot(path=SH + 'v30-h5-night.png')
        await pg.evaluate("VIL.view({tx:13,ty:16,zoom:5.5})"); await pg.wait_for_timeout(700); await el.screenshot(path=SH + 'v30-h5-night-close.png')
        await pg.evaluate("VIL.setHour(17.6); VIL.view({tx:14,ty:14,zoom:6})"); await pg.wait_for_timeout(700); await el.screenshot(path=SH + 'v30-h5-dusk-close.png')
        await pg.screenshot(path=SH + 'v30-full.png')
        # pan by dragging: the camera moves, nothing opens
        v0 = await pg.evaluate("VIL.view()")
        await pg.mouse.move(box['x'] + 200, box['y'] + 200); await pg.mouse.down(); await pg.mouse.move(box['x'] + 120, box['y'] + 150, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(300)
        v1 = await pg.evaluate("VIL.view()"); opened = await pg.evaluate("!!document.querySelector('.bsheet')")
        if v0 == v1 or opened: fails.append('drag did not pan cleanly %s %s %s' % (v0, v1, opened))
        # fps
        await pg.wait_for_timeout(2500); fps = await pg.evaluate("VIL.stats()"); print('stats', fps)
        # context loss and recovery
        lost = await pg.evaluate("VIL.loseContext()"); await pg.wait_for_timeout(1500)
        st = await pg.evaluate("VIL.stats()"); print('after loss', lost, st)
        if st['lost']: fails.append('context did not recover')
        await el.screenshot(path=SH + 'v30-after-restore.png')
        # leaving the tab stops the loop; coming back remounts
        await pg.evaluate("toHub('saga')"); await pg.wait_for_timeout(400); await pg.evaluate("toHub('village')"); await pg.wait_for_timeout(1200)
        if not await pg.evaluate("!!document.querySelector('#vmap.iso canvas')"): fails.append('remount failed')
        # reduced motion / fx off still draws
        await pg.evaluate("S.set.fx=false; renderVillage()"); await pg.wait_for_timeout(800)
        if not await pg.evaluate("!!document.querySelector('#vmap.iso canvas')"): fails.append('fx off broke village')
        bad = [e for e in errs if 'favicon' not in e]
        if bad: fails.append('errors: ' + str(bad[:5]))
        await br.close()
    print('FAILS', fails if fails else 'none')
    sys.exit(1 if fails else 0)
asyncio.run(main())
