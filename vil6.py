# v3.4.1 check: an empty plot opens from its + badge, from its name, from the plot edge, with a wobbly finger;
# a real drag still pans and opens nothing; a built building still opens from its badge
import asyncio
from playwright.async_api import async_playwright
SH = '/home/claude/rm/shots/'
SAVE = open('/home/claude/rm/vil1.py').read().split('SAVE = """')[1].split('"""')[0]
async def main():
    fails = []
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        ctx = await br.new_context(viewport={'width':412,'height':915}, device_scale_factor=2, has_touch=True)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append('console:' + m.text) if m.type == 'error' else None)
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400)
        await pg.evaluate("localStorage.setItem('ravenmarrow.save', JSON.stringify(" + SAVE + "))")
        await pg.reload(); await pg.wait_for_timeout(800)
        await pg.evaluate("closeSheet(); S.vil.infirmary=0; save(); toHub('village')"); await pg.wait_for_timeout(1800)
        el = await pg.query_selector('#vmap')
        async def tap(sx, sy, wob=0):
            bb = await el.bounding_box(); x, y = bb['x'] + sx, bb['y'] + sy
            if wob:  # software WebGL makes each real mouse move take ~1 s, so the wobble is dispatched in one go, the way a phone sends it
                await pg.evaluate('''([x,y,w])=>{const c=document.querySelector('#vmap canvas'),f=(t,a,b)=>c.dispatchEvent(new PointerEvent(t,{pointerId:7,clientX:a,clientY:b,bubbles:true,pointerType:'touch',isPrimary:true}));
                 f('pointerdown',x,y);f('pointermove',x+w*.4,y+w*.2);f('pointermove',x+w,y+w*.6);f('pointermove',x-w*.5,y+w*.3);f('pointerup',x-w*.5,y+w*.3)}''', [x, y, wob])
                await pg.wait_for_timeout(500)
                t = await pg.evaluate("(()=>{const v=document.querySelector('#veil');return v.classList.contains('on')?(v.querySelector('h3')||{}).textContent:''})()")
                await pg.evaluate("closeSheet()"); await pg.wait_for_timeout(150); return t
            await pg.mouse.move(x, y); await pg.mouse.down()
            await pg.wait_for_timeout(90); await pg.mouse.up(); await pg.wait_for_timeout(500)
            t = await pg.evaluate("(()=>{const v=document.querySelector('#veil');return v.classList.contains('on')?(v.querySelector('h3')||{}).textContent:''})()")
            await pg.evaluate("closeSheet()"); await pg.wait_for_timeout(150); return t
        lab = await pg.evaluate("(()=>{const t=S.layout.items.find(i=>i.k==='infirmary');return [t.x,t.y]})()")
        x, y = lab
        badge = await pg.evaluate("VIL.project(%f,%f,.6)" % (x + 1.5, y + 1.5))
        res = {}
        res['badge'] = await tap(badge[0], badge[1] - 12)
        res['badge wobble 7px'] = await tap(badge[0], badge[1] - 12, 7)
        res['name'] = await tap(badge[0], badge[1] + 10)
        res['plot centre'] = await tap(*(await pg.evaluate("VIL.project(%f,%f,0)" % (x + 1.5, y + 1.5))))
        res['plot edge'] = await tap(*(await pg.evaluate("VIL.project(%f,%f,0)" % (x + 2.95, y + 1.5))))
        for k, v in res.items():
            print(k, '->', v)
            if v != 'Infirmary': fails.append('%s opened %r' % (k, v))
        v0 = await pg.evaluate("VIL.view()")
        bb = await el.bounding_box(); await pg.mouse.move(bb['x'] + 200, bb['y'] + 200); await pg.mouse.down(); await pg.mouse.move(bb['x'] + 150, bb['y'] + 160, steps=10); await pg.mouse.up(); await pg.wait_for_timeout(400)
        v1 = await pg.evaluate("VIL.view()"); op = await pg.evaluate("document.querySelector('#veil').classList.contains('on')")
        print('pan', v0, v1, 'sheet', op)
        if v0 == v1: fails.append('drag did not pan')
        if op: fails.append('drag opened a sheet')
        h = await pg.evaluate("(()=>{const t=S.layout.items.find(i=>i.k==='hall');return VIL.project(t.x+2,t.y+2,1.25)})()")
        t = await tap(h[0], h[1] - 12); print('hall badge ->', t)
        if "Jarl" not in (t or ''): fails.append('hall badge opened %r' % t)
        await el.screenshot(path=SH + 'v341-plot.png')
        print('ERRORS', errs)
        if errs: fails.append('errors')
        await br.close()
    print('FAILS', fails or 'none')
asyncio.run(main())
