import asyncio, time
from playwright.async_api import async_playwright
SAVE = """(away) => { localStorage.setItem('ravenmarrow.save', JSON.stringify({v:1,owned:{sigrun:20,bjorn:20,aslaug:20},squad:['sigrun','bjorn','aslaug'],vil:{hall:3,wall:2},cleared:[4,4,3,0,0],tut:{done:true,stage:99},seenVer:'1.8',set:{sfx:false,auto:false,speed:3},stats:{wins:30,losses:9,bosses:2,created:Date.now(),fled:9,fell:{bjorn:14}},whisper:{lastSeen:Date.now()-away*86400000}})); localStorage.removeItem('ravenmarrow.seen') }"""
async def page(br, away=0, init=''):
    ctx = await br.new_context(viewport={'width':390,'height':844}, device_scale_factor=2)
    if init: await ctx.add_init_script(init)
    pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate(f"save=()=>{{}}; ({SAVE})({away})"); await pg.reload(); await pg.wait_for_timeout(400); await pg.evaluate("(()=>{ if (typeof Intro !== 'undefined' && Intro.running()) document.querySelector('#iSkip').click(); return 0 })()"); await pg.wait_for_timeout(1200)
    if away: await pg.evaluate(f"localStorage.setItem('ravenmarrow.seen', String(Date.now()-{away}*86400000))")
    return pg, errs
async def wtext(pg, ms=3200):
    for _ in range(ms // 100):
        await pg.wait_for_timeout(100)
        if await pg.evaluate("document.querySelector('#whisper').classList.contains('on')"):
            await pg.wait_for_timeout(1100); return await pg.evaluate("document.querySelector('#whisper p').textContent.trim()")
    return None
async def main():
  async with async_playwright() as p:
    br = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    # 1 absence + claws
    pg, e1 = await page(br, away=3.2)
    await pg.evaluate("document.querySelector('#startBtn').click()")
    print('absence:', await wtext(pg)); await pg.screenshot(path='/tmp/wh1.png')
    await pg.wait_for_timeout(2500); await pg.evaluate("closeSheet(); go('village')"); await pg.wait_for_timeout(600); await pg.screenshot(path='/tmp/wh2.png')
    print('claw marks drawn:', await pg.evaluate("document.querySelectorAll('#vmap path[stroke=\"#8a0a1a\"]').length"))
    # 2 late night
    pg2, e2 = await page(br, init="Date.prototype.getHours=function(){return 2}; Date.prototype.getMinutes=function(){return 14}")
    await pg2.evaluate("document.querySelector('#startBtn').click()"); print('late night:', await wtext(pg2))
    # 3 battery
    pg3, e3 = await page(br, init="navigator.getBattery=()=>Promise.resolve({level:.07,charging:false})")
    await pg3.evaluate("document.querySelector('#startBtn').click()"); print('battery:', await wtext(pg3))
    # 4 Hel-Maiden fight: history line, mind reading, auto, left the app
    pg4, e4 = await page(br)
    await pg4.evaluate("document.querySelector('#startBtn').click()"); await pg4.wait_for_timeout(600); await pg4.evaluate("closeSheet(); S.whisper.moves={hexbolt:5}; go('saga')")
    await pg4.evaluate("document.querySelector('.node[data-r=\"2\"][data-s=\"3\"]').click()"); await pg4.wait_for_timeout(300)
    await pg4.evaluate("document.querySelector('#fightBtn').click()")
    print('fight start:', await wtext(pg4, 6000)); await pg4.screenshot(path='/tmp/wh3.png')
    print('boss reads minds:', await pg4.evaluate("B.all().some(u=>u.boss&&u.mindReader)"))
    hero = await pg4.evaluate("B.heroes.find(h=>h.skills.includes('hexbolt'))?.uid || null")
    await pg4.evaluate("(()=>{const u=B.heroes[0]; Whisper.beforeUse(u,'hexbolt',true); Whisper.beforeUse(u,'hexbolt',true); return 0})()")
    print('repeat move:', await wtext(pg4, 5000))
    await pg4.evaluate("(()=>{Whisper.beforeUse(B.heroes[0],'strike',false);return 0})()"); print('auto on:', await wtext(pg4, 6000))
    await pg4.evaluate("""(()=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'visible'});document.dispatchEvent(new Event('visibilitychange'));return 0})()""")
    print('left the app:', await wtext(pg4, 6000))
    await pg4.evaluate("window.dispatchEvent(Object.assign(new Event('deviceorientation'),{beta:-80}))"); await pg4.wait_for_timeout(1300)
    print('upside down msg:', await pg4.evaluate("document.querySelector('#flipmsg').classList.contains('on')")); await pg4.screenshot(path='/tmp/wh4.png')
    # 5 switched off
    pg5, e5 = await page(br, away=5)
    await pg5.evaluate("S.set.whisper=false; save(); document.querySelector('#startBtn').click()"); print('switched off shows:', await wtext(pg5, 3000))
    # 6 seer lie
    await pg.evaluate("Math.random=()=>0.1; closeSheet(); howSheet()"); await pg.wait_for_timeout(1700)
    print('seer:', await pg.evaluate("document.querySelector('#veil .howsheet h3').textContent"))
    print('errors', e1, e2, e3, e4, e5)
    await br.close()
asyncio.run(main())
