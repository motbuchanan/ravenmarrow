# Phase 2 check: villagers walk and work, guards patrol, troops drill, upgrade raises the building, night torches,
# reduced motion stands everyone still. Day and night screenshots and a GIF.
import asyncio, sys
from playwright.async_api import async_playwright
from PIL import Image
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
        await pg.evaluate("save=()=>{}; localStorage.setItem('ravenmarrow.save', JSON.stringify(" + SAVE + "))")
        await pg.reload(); await pg.wait_for_timeout(800)
        await pg.evaluate("closeSheet(); S.vil.hall=5; for (const k of ['forge','altar','mead','mine','lookout','camp','infirmary','barracks','wall','tower','pits']) S.vil[k]=Math.max(S.vil[k]||0,3); S.army={skirmish:{type:'spear',n:8},garrison:{type:'bow',n:4}}; toHub('village')")
        await pg.wait_for_timeout(1500)
        await pg.evaluate("VIL.setHour(13); renderVillage()"); await pg.wait_for_timeout(4000)
        st = await pg.evaluate("VIL.stats()"); print('day', st)
        exp = await pg.evaluate("villagerCount()")
        if st['actors'] < exp: fails.append('too few actors %s < %s' % (st['actors'], exp))
        if st['moving'] < 3: fails.append('villagers not walking')
        await pg.wait_for_timeout(6000); st2 = await pg.evaluate("VIL.stats()"); print('later', st2)
        if st2['working'] < 1: fails.append('nobody working')
        el = await pg.query_selector('#vmap')
        await el.screenshot(path=SH + 'v31-day.png')
        await pg.evaluate("VIL.view({tx:15,ty:14,zoom:5})"); await pg.wait_for_timeout(500); await el.screenshot(path=SH + 'v31-day-close.png')
        # GIF of life at the forge and hall
        frames = []
        for i in range(14):
            await el.screenshot(path='/tmp/g%02d.png' % i); frames.append(Image.open('/tmp/g%02d.png' % i).convert('P', palette=Image.ADAPTIVE)); await pg.wait_for_timeout(180)
        frames[0].save(SH + 'v31-life.gif', save_all=True, append_images=frames[1:], duration=160, loop=0)
        # upgrade: the mead hall is raised and ends at the new level
        el = await pg.query_selector('#vmap'); await pg.evaluate("VIL.view({tx:10,ty:10,zoom:4.6}); S.silver=9e9; S.iron=9e9; S.runes=9e9; buildingSheet('mead')"); await pg.wait_for_timeout(300)
        lv0 = await pg.evaluate("S.vil.mead")
        await pg.evaluate("document.querySelector('#bUp').click()"); await pg.wait_for_timeout(500)
        await pg.evaluate("closeSheet()"); el = await pg.query_selector('#vmap')
        bframes = []
        for i in range(10):
            await pg.wait_for_timeout(250); await el.screenshot(path='/tmp/b%02d.png' % i); bframes.append(Image.open('/tmp/b%02d.png' % i).convert('P', palette=Image.ADAPTIVE))
        bframes[0].save(SH + 'v31-raise.gif', save_all=True, append_images=bframes[1:], duration=300, loop=0)
        for _ in range(40):
            b = await pg.evaluate("VIL.stats().building")
            if b is None: break
            await pg.wait_for_timeout(300)
        lv1 = await pg.evaluate("S.vil.mead"); done = await pg.evaluate("VIL.stats().building")
        print('raise', lv0, '->', lv1, 'anim', done)
        if lv1 != lv0 + 1 or done is not None: fails.append('raise did not finish at new level')
        # night: fewer out, torches carried
        await pg.evaluate("VIL.setHour(23); renderVillage(); VIL.fit()"); await pg.wait_for_timeout(3000)
        sn = await pg.evaluate("VIL.stats()"); print('night', sn)
        if sn['actors'] >= st2['actors']: fails.append('night did not thin the crowd')
        el = await pg.query_selector('#vmap'); await el.screenshot(path=SH + 'v31-night.png')
        await pg.evaluate("VIL.view({tx:14,ty:15,zoom:5})"); await pg.wait_for_timeout(600); await el.screenshot(path=SH + 'v31-night-close.png')
        # reduced motion: everyone stands at their post, nothing walks
        await pg.evaluate("S.set.fx=false; VIL.setHour(13); renderVillage()"); await pg.wait_for_timeout(2500)
        sr = await pg.evaluate("VIL.stats()"); print('still', sr)
        if sr['moving'] > 0: fails.append('figures walk with FX off')
        bad = [e for e in errs if 'favicon' not in e]
        if bad: fails.append('errors: ' + str(bad[:5]))
        await br.close()
    print('FAILS', fails if fails else 'none'); sys.exit(1 if fails else 0)
asyncio.run(main())
