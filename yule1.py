# v3.6 Phase 1 check: Yule card on the Saga, real taps into the Long Night, win a hunt on auto, Embers paid and saved,
# a 3.5 save (no yule field) migrates clean, bosses render. Screenshots at 390 and 320 wide.
import asyncio
from playwright.async_api import async_playwright
SH = '/home/claude/rm/shots/'
SAVE = open('/home/claude/rm/vil1.py').read().split('SAVE = """')[1].split('"""')[0]
async def tap(pg, sel, timeout=8000):
    el = await pg.wait_for_selector(sel, state='visible', timeout=timeout); b = await el.bounding_box()
    await pg.mouse.click(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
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
        await pg.reload(); await pg.wait_for_timeout(900)
        y = await pg.evaluate("JSON.stringify(S.yule)+'|'+S.set.snow+'|'+S.gear.items.length+'|'+S.silver")
        print('migrated', y)
        if not y.startswith('{"embers":0,"won":0'): fails.append('3.5 save did not get S.yule')
        await pg.evaluate("closeSheet(); toHub('saga')"); await pg.wait_for_timeout(500)
        if not await pg.evaluate("!!document.querySelector('#yuleCard')"): fails.append('no Yule card on Saga')
        await pg.screenshot(path=SH + 'y1-saga.png')
        await tap(pg, '#yuleCard'); await pg.wait_for_timeout(500)
        if not await pg.evaluate("!!document.querySelector('.ysheet .node[data-leg=\"0\"][data-s=\"0\"]')"): fails.append('Long Night screen did not open')
        await pg.screenshot(path=SH + 'y1-screen.png')
        await tap(pg, '.ysheet .node[data-leg="0"][data-s="0"]'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=SH + 'y1-prepare.png')
        await tap(pg, '#fightBtn'); await pg.wait_for_timeout(1500)
        await pg.screenshot(path=SH + 'y1-battle.png')
        for _ in range(240):
            if await pg.evaluate("!!document.querySelector('.result')"): break
            await pg.wait_for_timeout(500)
        st = await pg.evaluate("({e:S.yule.embers, w:S.yule.won, h:S.yule.hunts, txt:(document.querySelector('.result .big')||{}).textContent})")
        print('after hunt 1', st)
        await pg.screenshot(path=SH + 'y1-result.png')
        if st['txt'] != 'Victory' or st['e'] != 30 or st['w'] != 1: fails.append('hunt 1 did not pay 30 Embers / won=1: %s' % st)
        # Back goes to the Long Night
        await tap(pg, '#rBack'); await pg.wait_for_timeout(500)
        if not await pg.evaluate("!!document.querySelector('.ysheet')"): fails.append('Back did not reopen the Long Night')
        # replay pays a third
        await pg.evaluate("closeSheet(); startYule(0,0)")
        for _ in range(240):
            if await pg.evaluate("!!document.querySelector('.result')"): break
            await pg.wait_for_timeout(500)
        e2 = await pg.evaluate("S.yule.embers")
        if e2 != 40: fails.append('replay should pay 10, total 40, got %s' % e2)
        # persists across reload
        await pg.reload(); await pg.wait_for_timeout(900)
        if await pg.evaluate("S.yule.embers") != 40: fails.append('Embers lost on reload')
        # boss art in battle for each leg
        for leg in range(3):
            await pg.evaluate("closeSheet(); S.yule.won=%d; save(); startYule(%d,3)" % (leg * 4 + 3, leg)); await pg.wait_for_timeout(1400)
            await pg.screenshot(path=SH + 'y1-boss%d.png' % leg)
            await pg.evaluate("FLEE=true"); await pg.wait_for_timeout(1500)
        # card after the Yule Cat
        await pg.evaluate("closeSheet(); S.yule.won=12; save(); toHub('saga')"); await pg.wait_for_timeout(400)
        await pg.set_viewport_size({'width':320,'height':700}); await pg.wait_for_timeout(400)
        await pg.screenshot(path=SH + 'y1-saga-320.png')
        over = await pg.evaluate("document.documentElement.scrollWidth > innerWidth || [...document.querySelectorAll('#yuleCard *')].some(e=>e.getBoundingClientRect().right > innerWidth + 1)")
        if over: fails.append('Yule card spills at 320 px')
        await pg.evaluate("yuleScreen()"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=SH + 'y1-screen-320.png')
        over2 = await pg.evaluate("[...document.querySelectorAll('.ysheet *')].some(e=>e.getBoundingClientRect().right > innerWidth + 1)")
        if over2: fails.append('Long Night sheet spills at 320 px')
        if errs: fails.append('errors: ' + '; '.join(errs[:5]))
        await br.close()
    print('yule1:', 'FAIL ' + ' | '.join(fails) if fails else 'all passed')
asyncio.run(main())
