# Phase 4 check: a Night Raid is fought on the layout. Watch it at 4x to the end, the replay result matches the report,
# Let it play out shows the result with a Watch button, Skip works, an 11th report drops the oldest, an old-rules
# report hides Watch. Mid-replay screenshot and a GIF.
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
        await pg.evaluate("localStorage.setItem('ravenmarrow.save', JSON.stringify(" + SAVE + "))")
        await pg.reload(); await pg.wait_for_timeout(800)
        await pg.evaluate("closeSheet(); S.vil.hall=3; S.vil.tower=2; S.vil.pits=2; S.vil.wall=2; S.vil.camp=2; S.army.garrison={type:'spear',n:6}; S.night.next=0; save(); toHub('village')"); await pg.wait_for_timeout(1800)
        # 1. watch it
        await pg.evaluate("nightSheet()"); await pg.wait_for_timeout(300)
        await pg.click('#defend'); await pg.wait_for_timeout(2500)
        if not await pg.evaluate("!!document.querySelector('#bhud')"): fails.append('replay HUD missing')
        el = await pg.query_selector('#vmap')
        frames = []
        await pg.evaluate("document.querySelector('#bhud [data-sp=\"4\"]').click()")
        for i in range(16):
            await el.screenshot(path='/tmp/r%02d.png' % i); frames.append(Image.open('/tmp/r%02d.png' % i).convert('P', palette=Image.ADAPTIVE)); await pg.wait_for_timeout(250)
            if i == 6: await el.screenshot(path=SH + 'v33-raid.png')
        frames[0].save(SH + 'v33-raid.gif', save_all=True, append_images=frames[1:], duration=220, loop=0)
        # let it run to the end (4x), cap the wait
        for _ in range(120):
            if not await pg.evaluate("!!window.VIL && !!VIL.battleInfo()"): break
            await pg.wait_for_timeout(500)
        res = await pg.evaluate("!!document.querySelector('.result')")
        print('result sheet after watch', res)
        if not res: fails.append('no result after the replay ended')
        rep = await pg.evaluate("(()=>{const r=S.reports[0];return {n:S.reports.length, win:r.result.win, pct:r.result.pct, hash:r.result.hash}})()")
        again = await pg.evaluate("BASE.simRaid(S.reports[0].recipe).result.hash")
        print('report', rep, 'replay hash', again)
        if again != rep['hash']: fails.append('replay does not match report')
        await pg.evaluate("closeSheet()")
        # 2. let it play out, then Skip a replay from the result card
        await pg.evaluate("S.night.next=0; nightSheet()"); await pg.wait_for_timeout(300)
        await pg.click('#defendQ'); await pg.wait_for_timeout(800)
        if not await pg.evaluate("!!document.querySelector('#rWatch')"): fails.append('no Watch button after Let it play out')
        await pg.click('#rWatch'); await pg.wait_for_timeout(2000)
        await pg.evaluate("document.querySelector('#bhSkip').click()"); await pg.wait_for_timeout(800)
        if await pg.evaluate("!!document.querySelector('#bhud') || !!(window.VIL && VIL.battleInfo())"): fails.append('Skip did not end the replay')
        # 3. reports cap at 10, newest first
        await pg.evaluate("for (let i=0;i<10;i++){ S.night.next=0; const R=nightRecipe(); settleNight(R, BASE.simRaid(R).result); }"); await pg.wait_for_timeout(200)
        n = await pg.evaluate("S.reports.length")
        if n != 10: fails.append('reports not capped at 10 (%s)' % n)
        # 4. old rules: no Watch button
        await pg.evaluate("S.reports[0].recipe.simVer=0; reportsSheet()"); await pg.wait_for_timeout(300)
        first = await pg.evaluate("document.querySelectorAll('.repcard')[0].innerHTML")
        if 'older rules' not in first or 'data-watch' in first: fails.append('old-rules report still offers Watch')
        await pg.screenshot(path=SH + 'v33-reports.png')
        await pg.evaluate("closeSheet()")
        # 5. after a raid the village is whole again and villagers are back
        await pg.evaluate("toHub('village')"); await pg.wait_for_timeout(1500)
        st = await pg.evaluate("VIL.stats()")
        if st['actors'] < 3: fails.append('villagers did not come back')
        bad = [e for e in errs if 'favicon' not in e]
        if bad: fails.append('errors: ' + str(bad[:5]))
        await br.close()
    print('FAILS', fails if fails else 'none'); sys.exit(1 if fails else 0)
asyncio.run(main())
