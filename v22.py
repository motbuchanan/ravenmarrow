import asyncio
from playwright.async_api import async_playwright
SAVE="save=()=>{}; localStorage.setItem('ravenmarrow.save',JSON.stringify({v:1,owned:{sigrun:15,bjorn:15,aslaug:15},squad:['sigrun','bjorn','aslaug'],vil:{hall:3,wall:2,tower:2},cleared:[4,1,0,0,0],tut:{done:true,stage:99},seenVer:'2.2',set:{introSeen:true,sfx:false,auto:true,speed:3,whisper:false},night:{next:0,wins:0,losses:0},army:{garrison:{type:'bow',n:6},skirmish:{type:'spear',n:0}}}))"
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await br.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate(SAVE); await pg.reload(); await pg.wait_for_timeout(2500)
    await pg.screenshot(path='/tmp/v1.png')
    await pg.click('#introTitle'); await pg.wait_for_timeout(1500); print('title link plays intro:', await pg.evaluate('Intro.running()'))
    await pg.click('#iSkip'); await pg.wait_for_timeout(1500); await pg.click('#startBtn'); await pg.wait_for_timeout(600); await pg.evaluate('closeSheet()')
    await pg.evaluate("journalSheet('visions')"); await pg.wait_for_timeout(500); await pg.screenshot(path='/tmp/v2.png')
    print('gallery unlocked:', await pg.evaluate("[...document.querySelectorAll('.vtile:not(.locked)')].map(t=>t.dataset.v)"))
    await pg.evaluate("closeSheet(); go('village')"); await pg.wait_for_timeout(300)
    await pg.evaluate("startNight()"); 
    for i in range(240):
      await pg.wait_for_timeout(500)
      if await pg.evaluate("!!document.querySelector('#vision.on')"): break
    await pg.wait_for_timeout(2600); await pg.screenshot(path='/tmp/v3.png')
    print('hold vision showing:', await pg.evaluate("(document.querySelector('#vision .ivn')||{}).textContent"), '| result underneath:', await pg.evaluate("document.querySelector('#veil').classList.contains('on')"))
    await pg.click('#vision'); await pg.wait_for_timeout(1200); print('closed by tap:', not await pg.evaluate("!!document.querySelector('#vision.on')"))
    # missing image: trigger fall, nothing shows, but it is recorded and gallery says not painted
    await pg.evaluate("closeSheet(); Vision.trigger('fall')"); await pg.wait_for_timeout(1500)
    print('missing image skipped:', not await pg.evaluate("!!document.querySelector('#vision.on')"), 'recorded:', await pg.evaluate("!!S.visions.fall"))
    await pg.evaluate("journalSheet('visions')"); await pg.wait_for_timeout(800); await pg.screenshot(path='/tmp/v4.png')
    print('not painted shown:', await pg.evaluate("document.querySelectorAll('.vimg.none').length"))
    print('errors', errs); await br.close()
asyncio.run(main())
