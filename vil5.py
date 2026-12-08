# v3.4 check: tap-to-know in edit mode (info strip, live while dragging, walls, empty ground), tower rings,
# normal taps still open the building sheet, closer zoom, close-up shots of villagers and a raid
import asyncio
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
        await pg.evaluate("closeSheet(); S.vil.hall=5; S.vil.tower=3; S.vil.pits=2; S.vil.wall=3; S.vil.lookout=2; save(); toHub('village')"); await pg.wait_for_timeout(1800)
        bld = await pg.evaluate("document.querySelector('meta[name=build]').content")
        if not bld.startswith('3.'): fails.append('build meta ' + bld)
        await pg.click('#vEditBtn'); await pg.wait_for_timeout(1200)
        await pg.evaluate("VIL.view({tx:14,ty:14,zoom:9})"); await pg.wait_for_timeout(300)
        el = await pg.query_selector('#vmap')
        hint = await pg.inner_text('#vinfo'); print('hint:', hint)
        if 'Tap a building' not in hint: fails.append('no hint before a tap')
        async def tap_at(x, y):
            a = await pg.evaluate("VIL.project(%f,%f,0)" % (x, y)); bb = await el.bounding_box()
            await pg.mouse.move(bb['x']+a[0], bb['y']+a[1]); await pg.mouse.down(); await pg.wait_for_timeout(60); await pg.mouse.up(); await pg.wait_for_timeout(350)
        async def tap_item(k):
            # a visible spot on that kind of building that the pick ray really lands on
            t = await pg.evaluate("""(()=>{const c=document.querySelector('#vmap canvas').getBoundingClientRect();for(const t of vEdit.L.items){if(t.k!=='%s')continue;const f=BASE.fpOf(RM.BDEFS,t.k);
             for(const z of [.3,.1,.6]){const a=VIL.project(t.x+f[0]/2,t.y+f[1]/2,z);if(a[0]>10&&a[1]>10&&a[0]<c.width-10&&a[1]<c.height-10&&VIL.pick(a[0],a[1])==='%s')return a}}return null})()""" % (k, k))
            if not t: fails.append('no visible ' + k); return ''
            bb = await el.bounding_box(); await pg.mouse.move(bb['x']+t[0], bb['y']+t[1]); await pg.mouse.down(); await pg.wait_for_timeout(60); await pg.mouse.up(); await pg.wait_for_timeout(350)
            return await pg.inner_text('#vinfo')
        L0 = await pg.evaluate("JSON.stringify(vEdit.L)")
        t = await tap_item('tower'); print('tower:', t)
        if 'Archer Tower' not in t or 'Covers' not in t: fails.append('tower info missing: ' + t)
        if await pg.evaluate("JSON.stringify(vEdit.L)") != L0: fails.append('a tap moved a building')
        await el.screenshot(path=SH + 'v34-tower-ring.png')
        t = await tap_item('hall'); print('hall:', t)
        if "Jarl's Hall" not in t or 'coffers' not in t: fails.append('hall info missing: ' + t)
        if 'tower' not in t.lower(): fails.append('hall shows no tower coverage')
        if not any(w in t for w in ('step','straight','barely')): fails.append('hall shows no wall line')
        t = await tap_item('wall'); print('wall:', t)
        if 'Palisade piece' not in t: fails.append('wall tap did not explain: ' + t)
        sheet = await pg.evaluate("document.querySelector('#veil').classList.contains('on')")
        if sheet: fails.append('edit-mode tap opened a sheet')
        await pg.evaluate('VIL.fit()'); await pg.wait_for_timeout(300)
        t = await tap_item('pits'); print('pits:', t)
        if 'Spike Pits' not in t: fails.append('pits info missing')
        # empty ground clears it
        empty = await pg.evaluate("(()=>{const c=document.querySelector('#vmap canvas').getBoundingClientRect();for(let y=6;y<24;y++)for(let x=6;x<24;x++){const a=VIL.project(x+.5,y+.5,0);if(BASE.fits(vEdit.L,{k:'wall',x,y},RM.BDEFS)&&a[0]>10&&a[1]>10&&a[0]<c.width-10&&a[1]<c.height-10&&!VIL.pick(a[0],a[1]))return a}})()")
        bb = await el.bounding_box(); await pg.mouse.move(bb['x']+empty[0], bb['y']+empty[1]); await pg.mouse.down(); await pg.wait_for_timeout(60); await pg.mouse.up(); await pg.wait_for_timeout(700)
        t = await pg.inner_text('#vinfo')
        if 'Tap a building' not in t: fails.append('empty tap did not clear: ' + t)
        # live while dragging: drag the mine toward the far corner and read mid-drag
        it = await pg.evaluate("(()=>{const i=vEdit.L.items.findIndex(t=>t.k==='mine');const t=vEdit.L.items[i];return [i,t.x,t.y]})()")
        i, x, y = it
        a = await pg.evaluate("VIL.project(%f,%f,0)" % (x+1.5, y+1.5)); c = await pg.evaluate("VIL.project(%f,%f,0)" % (24.5, 24.5)); bb = await el.bounding_box()
        await pg.mouse.move(bb['x']+a[0], bb['y']+a[1]); await pg.mouse.down(); await pg.wait_for_timeout(80)
        before = await pg.inner_text('#vinfo')
        await pg.mouse.move(bb['x']+c[0], bb['y']+c[1], steps=14); await pg.wait_for_timeout(200)
        mid = await pg.inner_text('#vinfo'); ds = await pg.evaluate("VIL.dragState()")
        await el.screenshot(path=SH + 'v34-dragging.png')
        await pg.mouse.up(); await pg.wait_for_timeout(500)
        after = await pg.inner_text('#vinfo')
        print('before:', before.replace('\n',' | ')); print('mid:', mid.replace('\n',' | '), ds); print('after:', after.replace('\n',' | '))
        if 'Iron Mine' not in mid: fails.append('no info while dragging')
        if mid == before: fails.append('info did not change while dragging')
        # cancel, then a normal tap still opens the building sheet
        await pg.click('#vCancel'); await pg.wait_for_timeout(1000); el = await pg.query_selector('#vmap')
        await pg.evaluate("VIL.view({tx:14,ty:14,zoom:9})"); await pg.wait_for_timeout(300)
        h = await pg.evaluate("(()=>{const t=S.layout.items.find(i=>i.k==='hall');return [t.x+2,t.y+2]})()")
        a = await pg.evaluate("VIL.project(%f,%f,1.2)" % tuple(h)); bb = await el.bounding_box()
        await pg.mouse.click(bb['x']+a[0], bb['y']+a[1]); await pg.wait_for_timeout(600)
        if not await pg.evaluate("document.querySelector('#veil').classList.contains('on')"): fails.append('normal tap no longer opens the sheet')
        await pg.evaluate("closeSheet()"); await pg.wait_for_timeout(200)
        # closer zoom allowed
        z = await pg.evaluate("VIL.view({zoom:1})"); print('min zoom', z)
        if abs(z['zoom'] - 2.4) > 1e-6: fails.append('zoom floor is %s' % z['zoom'])
        # close-up of villagers working
        sp = await pg.evaluate("(()=>{const t=S.layout.items.find(i=>i.k==='forge');return [t.x+2,t.y+1.7]})()")
        await pg.evaluate("VIL.setHour(13); VIL.view({tx:%f,ty:%f,zoom:2.6})" % tuple(sp)); await pg.wait_for_timeout(2500)
        await el.screenshot(path=SH + 'v34-closeup-forge.png')
        hp = await pg.evaluate("(()=>{const t=S.layout.items.find(i=>i.k==='hall');return [t.x+2,t.y+4.3]})()")
        await pg.evaluate("VIL.view({tx:%f,ty:%f,zoom:2.6})" % tuple(hp)); await pg.wait_for_timeout(2500)
        await el.screenshot(path=SH + 'v34-closeup-hall.png')
        n = await pg.evaluate("[ART.figure('h_axe',0,'idle').length, ART.figure('r_draugr',0,'walk').length, ART.figure('r_dragon',2,'work').length]"); print('boxes per figure', n)
        # reviewer fixes: erase after a pick clears it, tray add picks the new piece, Done stays on screen at 320px
        await pg.set_viewport_size({'width':320,'height':640}); await pg.evaluate("toHub('village')"); await pg.wait_for_timeout(1500)
        await pg.click('#vEditBtn'); await pg.wait_for_timeout(1200); el = await pg.query_selector('#vmap')
        await pg.evaluate("document.querySelector('.vtray[data-add=tower]').click()"); await pg.wait_for_timeout(400)
        t = await pg.inner_text('#vinfo')
        if 'Archer Tower' not in t: fails.append('tray add did not pick the tower: ' + t)
        await pg.evaluate("editHandlers.select(vEdit.L.items.length-1, vEdit.L.items[vEdit.L.items.length-1].x, vEdit.L.items[vEdit.L.items.length-1].y)")
        w = await pg.evaluate("(()=>{const w=vEdit.L.items.find(i=>i.k==='wall');return [w.x,w.y]})()")
        await pg.evaluate("editHandlers.erase(%d,%d)" % tuple(w)); await pg.wait_for_timeout(300)
        t = await pg.inner_text('#vinfo')
        if 'Tap a building' not in t: fails.append('pick survived an erase: ' + t)
        await pg.evaluate("editHandlers.select(vEdit.L.items.findIndex(i=>i.k==='hall'),12,12)"); await pg.wait_for_timeout(300)
        geo = await pg.evaluate("(()=>{const d=document.querySelector('#vDone').getBoundingClientRect(),n=document.querySelector('nav, #nav, .nav, .tabs');return [d.bottom, n?n.getBoundingClientRect().top:640]})()")
        print('320 done bottom / nav top', geo)
        if geo[0] > geo[1]: fails.append('Done hidden at 320px')
        await pg.screenshot(path=SH + 'v34-320-edit.png')
        print('ERRORS', errs)
        if errs: fails.append('errors')
        await br.close()
    print('FAILS', fails or 'none')
asyncio.run(main())
