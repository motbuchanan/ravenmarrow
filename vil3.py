# Phase 3 check: edit mode. Drag a building to a free spot (it saves and survives a reload), drag onto a taken spot
# (it snaps back), pan outside edit mode (layout unchanged), draw and erase walls, wall in the Hall (Done refused),
# place an extra tower from the tray, Cancel throws changes away. Before and after screenshots.
import asyncio, sys, json
from playwright.async_api import async_playwright
SH = '/home/claude/rm/shots/'
SAVE = open('/home/claude/rm/vil1.py').read().split('SAVE = """')[1].split('"""')[0]
async def main():
    fails = []
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg = await br.new_page(viewport={'width':390,'height':844}, device_scale_factor=2)
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append('console:' + m.text) if m.type == 'error' else None)
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400)
        await pg.evaluate("localStorage.setItem('ravenmarrow.save', JSON.stringify(" + SAVE + "))")
        await pg.reload(); await pg.wait_for_timeout(800)
        await pg.evaluate("closeSheet(); S.vil.hall=5; S.vil.tower=3; S.vil.pits=2; S.vil.wall=3; save(); toHub('village')"); await pg.wait_for_timeout(1800)
        el = await pg.query_selector('#vmap'); await el.screenshot(path=SH + 'v32-before.png')
        L0 = await pg.evaluate("JSON.stringify(S.layout)")
        box = lambda: el.bounding_box()
        # pan outside edit mode never moves buildings
        b = await box(); await pg.mouse.move(b['x']+190, b['y']+170); await pg.mouse.down(); await pg.mouse.move(b['x']+120, b['y']+120, steps=8); await pg.mouse.up()
        await pg.wait_for_timeout(300)
        if await pg.evaluate("JSON.stringify(S.layout)") != L0: fails.append('pan moved the layout')
        await pg.evaluate("VIL.fit()")
        # edit mode
        await pg.click('#vEditBtn'); await pg.wait_for_timeout(1200); el = await pg.query_selector('#vmap')
        if not await pg.evaluate("!!vEdit && document.querySelector('#vmap').classList.contains('editing')"): fails.append('edit mode did not open')
        await pg.evaluate("VIL.view({tx:14,ty:14,zoom:9})"); await pg.wait_for_timeout(300)
        async def drag(k, nx, ny):
            it = await pg.evaluate("(()=>{const i=vEdit.L.items.findIndex(t=>t.k==='%s');const t=vEdit.L.items[i],f=BASE.fpOf(RM.BDEFS,t.k);return [i,t.x,t.y,f[0],f[1]]})()" % k)
            i, x, y, fw, fh = it
            a = await pg.evaluate("VIL.project(%f,%f,0)" % (x + fw/2, y + fh/2))
            c = await pg.evaluate("VIL.project(%f,%f,0)" % (nx + fw/2, ny + fh/2))
            bb = await box()
            await pg.mouse.move(bb['x']+a[0], bb['y']+a[1]); await pg.mouse.down(); await pg.wait_for_timeout(80)
            await pg.mouse.move(bb['x']+c[0], bb['y']+c[1], steps=12); await pg.wait_for_timeout(150)
            ds = await pg.evaluate("VIL.dragState()")
            await pg.mouse.up(); await pg.wait_for_timeout(500)
            return i, ds
        # 1. the infirmary to an open spot inside the walls: (16, 5) to (18, 7) holds nothing in the starter
        tgt = await pg.evaluate("(()=>{const i=vEdit.L.items.findIndex(t=>t.k==='infirmary');for(let y=5;y<21;y++)for(let x=5;x<21;x++){if(Math.abs(x-vEdit.L.items[i].x)<4&&Math.abs(y-vEdit.L.items[i].y)<4)continue;if(editHandlers.canPlace(i,x,y))return [x,y]}})()")
        print('target', tgt)
        i, ds = await drag('infirmary', tgt[0], tgt[1])
        pos = await pg.evaluate("[vEdit.L.items[%d].x, vEdit.L.items[%d].y]" % (i, i)); print('moved infirmary', pos, ds)
        if pos != tgt: fails.append('drag to open spot failed: %s %s' % (pos, ds))
        # 2. onto the Hall: refused, snaps back
        i2, ds2 = await drag('mine', 12, 12)
        pos2 = await pg.evaluate("[vEdit.L.items[%d].x, vEdit.L.items[%d].y]" % (i2, i2)); print('mine onto hall', pos2, ds2)
        if pos2 != [18, 18] or (ds2 and ds2['ok']): fails.append('overlap drop was not refused: %s %s' % (pos2, ds2))
        # 3. tray: an extra tower (Hall 5, tower built: 3 allowed)
        await pg.evaluate("document.querySelector('.vtray[data-add=tower]').click()"); await pg.wait_for_timeout(300)
        nt = await pg.evaluate("vEdit.L.items.filter(i=>i.k==='tower').length"); print('towers', nt)
        if nt != 2: fails.append('tray did not add a tower')
        # 4. draw walls: close the gate (13,23),(14,23) then Done must refuse
        await pg.click('.vmodes button[data-m=paint]'); await pg.wait_for_timeout(200)
        for tx in (13, 14):
            a = await pg.evaluate("VIL.project(%f,%f,0)" % (tx + .5, 23.5)); bb = await box()
            await pg.mouse.move(bb['x']+a[0], bb['y']+a[1]); await pg.mouse.down(); await pg.mouse.up(); await pg.wait_for_timeout(250)
        walls = await pg.evaluate("vEdit.L.items.filter(i=>i.k==='wall').length"); print('walls after paint', walls)
        if walls != 76: fails.append('paint did not add 2 walls (%s)' % walls)
        await pg.click('#vDone'); await pg.wait_for_timeout(400)
        if not await pg.evaluate("!!vEdit"): fails.append('sealed layout was accepted')
        await el.screenshot(path=SH + 'v32-editing.png')
        # 5. erase one gate wall, Done accepts
        await pg.click('.vmodes button[data-m=erase]'); await pg.wait_for_timeout(200)
        a = await pg.evaluate("VIL.project(13.5,23.5,0)"); bb = await box()
        await pg.mouse.move(bb['x']+a[0], bb['y']+a[1]); await pg.mouse.down(); await pg.mouse.up(); await pg.wait_for_timeout(300)
        await pg.click('#vDone'); await pg.wait_for_timeout(1200)
        if await pg.evaluate("!!vEdit"): fails.append('valid layout refused')
        saved = await pg.evaluate("(()=>{const t=S.layout.items.find(i=>i.k==='infirmary');return [t.x,t.y,S.layout.items.filter(i=>i.k==='tower').length]})()")
        print('saved', saved)
        if saved != tgt + [2]: fails.append('layout not saved: %s' % saved)
        # survives a reload
        await pg.reload(); await pg.wait_for_timeout(800); await pg.evaluate("closeSheet(); toHub('village')"); await pg.wait_for_timeout(1800)
        again = await pg.evaluate("(()=>{const t=S.layout.items.find(i=>i.k==='infirmary');return [t.x,t.y]})()")
        if again != tgt: fails.append('layout lost on reload: %s' % again)
        el = await pg.query_selector('#vmap'); await pg.evaluate("VIL.fit()"); await pg.wait_for_timeout(600); await el.screenshot(path=SH + 'v32-after.png')
        # Cancel throws changes away
        await pg.click('#vEditBtn'); await pg.wait_for_timeout(800)
        await pg.evaluate("vEdit.L.items.find(i=>i.k==='infirmary').x=1; document.querySelector('#vCancel').click()"); await pg.wait_for_timeout(600)
        if await pg.evaluate("S.layout.items.find(i=>i.k==='infirmary').x") != tgt[0]: fails.append('cancel kept changes')
        # leaving the tab mid-edit drops the edit
        await pg.click('#vEditBtn'); await pg.wait_for_timeout(500); await pg.evaluate("toHub('saga')"); await pg.wait_for_timeout(300)
        if await pg.evaluate("!!vEdit"): fails.append('edit survived leaving the tab')
        bad = [e for e in errs if 'favicon' not in e]
        if bad: fails.append('errors: ' + str(bad[:5]))
        await br.close()
    print('FAILS', fails if fails else 'none'); sys.exit(1 if fails else 0)
asyncio.run(main())
