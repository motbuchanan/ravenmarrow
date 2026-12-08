# v3.6.2 Phase 2 check: call the Wild Hunt with a real tap, watch it at 4x (GIF), report saved as 'hunt', replay matches,
# coffers and the Night Raid clock untouched, Embers paid, Let it play out offers Watch, reports list it, night reports
# keep Watch, snow on the village and the Settings switch turns it off. 0 console errors.
import asyncio
from playwright.async_api import async_playwright
from PIL import Image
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
        await pg.evaluate("closeSheet(); S.vil.tower=2; S.vil.pits=1; S.army.garrison={type:'spear',n:4}; S.night.next=Date.now()+3*3600000; S.reports=[]; save(); toHub('village')"); await pg.wait_for_timeout(2500)
        await pg.screenshot(path=SH + 'y2-snow.png')
        # a night raid first, so we can check night reports keep Watch later
        await pg.evaluate("S.night.next=0; startNight(false)"); await pg.wait_for_timeout(600)
        await pg.wait_for_timeout(1500); await pg.evaluate("(()=>{const k=document.querySelector('#vision.on .iskip'); if(k) k.click(); return 0})()"); await pg.wait_for_timeout(800)
        await pg.evaluate("closeSheet(); S.night.next=Date.now()+3*3600000; save()")
        before = await pg.evaluate("JSON.stringify({i:S.idleAt, p:S.prod, n:S.night.next, e:S.yule.embers, s:S.silver})")
        await pg.evaluate("toHub('saga'); yuleScreen()"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=SH + 'y2-screen.png')
        await tap(pg, '#huntW')
        for _ in range(40):
            if await pg.evaluate("!!document.querySelector('#bhud [data-sp]')"): break
            await pg.wait_for_timeout(400)
        if not await pg.evaluate("!!document.querySelector('#bhud')"): fails.append('replay HUD missing')
        title = await pg.evaluate("(document.querySelector('#bhud b')||{}).textContent")
        if title != 'The Wild Hunt': fails.append('HUD title %r' % title)
        await pg.evaluate("document.querySelector('#bhud [data-sp=\"4\"]').click()")
        el = await pg.query_selector('#vmap'); frames = []
        for i in range(16):
            await el.screenshot(path='/tmp/h%02d.png' % i); frames.append(Image.open('/tmp/h%02d.png' % i).convert('P', palette=Image.ADAPTIVE)); await pg.wait_for_timeout(260)
            if i == 5: await el.screenshot(path=SH + 'y2-hunt.png')
        frames[0].save(SH + 'y2-hunt.gif', save_all=True, append_images=frames[1:], duration=220, loop=0)
        for _ in range(140):
            if await pg.evaluate("!!document.querySelector('.result')"): break
            await pg.wait_for_timeout(500)
        await pg.screenshot(path=SH + 'y2-result.png')
        rep = await pg.evaluate("(()=>{const r=S.reports[0];return {k:r.kind, e:r.embers, hash:r.result.hash, n:S.reports.length}})()")
        again = await pg.evaluate("BASE.simRaid(S.reports[0].recipe).result.hash")
        after = await pg.evaluate("JSON.stringify({i:S.idleAt, p:S.prod, n:S.night.next, e:S.yule.embers, s:S.silver})")
        print('hunt report', rep, 'replay', again)
        import json
        b, a = json.loads(before), json.loads(after)
        if rep['k'] != 'hunt': fails.append('report kind ' + str(rep['k']))
        if again != rep['hash']: fails.append('replay does not match')
        if a['i'] != b['i'] or a['p'] != b['p'] or a['s'] != b['s']: fails.append('coffers changed')
        if a['n'] != b['n']: fails.append('night clock moved')
        if a['e'] - b['e'] != rep['e'] or rep['e'] < 20: fails.append('Embers not paid right %s %s' % (a['e'] - b['e'], rep['e']))
        if await pg.evaluate("S.yule.raids") != 1: fails.append('raids count')
        # let it play out
        await pg.evaluate("closeSheet(); startHunt(false)"); await pg.wait_for_timeout(600)
        if not await pg.evaluate("!!document.querySelector('#rWatch')"): fails.append('no Watch on Let it play out')
        await pg.evaluate("closeSheet(); reportsSheet()"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=SH + 'y2-reports.png')
        cnt = await pg.evaluate("[document.querySelectorAll('[data-watch]').length, S.reports.length, document.querySelector('.sheet').textContent.includes('Wild Hunt')]")
        if cnt[0] != cnt[1] or not cnt[2]: fails.append('reports list %s' % cnt)
        # snow switch
        await pg.evaluate("closeSheet(); toHub('village')"); await pg.wait_for_timeout(1500)
        n1 = await pg.evaluate("villageScene().parts.some(p=>p.id==='snow')")
        await pg.evaluate("settingsSheet()"); await pg.wait_for_timeout(300)
        await tap(pg, '#tSnow'); await pg.wait_for_timeout(300)
        n2 = await pg.evaluate("[villageScene().parts.some(p=>p.id==='snow'), S.set.snow]")
        await pg.evaluate("closeSheet()"); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=SH + 'y2-nosnow.png')
        if not n1 or n2[0] or n2[1] is not False: fails.append('snow switch %s %s' % (n1, n2))
        # edit mode never shows snow parts
        await pg.evaluate("S.set.snow=true; vEdit={L:JSON.parse(JSON.stringify(S.layout)), mode:'move'}")
        if await pg.evaluate("villageScene().parts.some(p=>p.id==='snow')"): fails.append('snow in edit mode')
        await pg.evaluate("vEdit=null")
        if errs: fails.append('errors: ' + '; '.join(errs[:5]))
        await br.close()
    print('yule2:', 'FAIL ' + ' | '.join(fails) if fails else 'all passed')
asyncio.run(main())
