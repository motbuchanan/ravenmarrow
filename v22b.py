import asyncio
from playwright.async_api import async_playwright
SAVE="save=()=>{}; localStorage.setItem('ravenmarrow.save',JSON.stringify({v:1,owned:{sigrun:5},squad:['sigrun'],cleared:[1,0,0,0,0],tut:{done:true,stage:99},seenVer:'2.2',set:{introSeen:true,sfx:false,whisper:false},visions:{fall:'u',hold:'u'}}))"
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await br.new_page(viewport={'width':390,'height':844})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate(SAVE); await pg.reload(); await pg.wait_for_timeout(2200)
    await pg.click('#startBtn'); await pg.wait_for_timeout(3500)
    print('pending hold plays after upload:', await pg.evaluate("(document.querySelector('#vision .ivn')||{}).textContent"))
    await pg.click('#vision'); await pg.wait_for_timeout(1000)
    print('fall still unpainted, stays u:', await pg.evaluate("S.visions.fall"), '| hold marked played:', await pg.evaluate("typeof S.visions.hold"))
    # queue three, double-tap close each time
    await pg.evaluate("window.__shown=[]; new MutationObserver(()=>{const t=(document.querySelector('#vision .ivn')||{}).textContent; if(t && __shown[__shown.length-1]!==t) __shown.push(t)}).observe(document.querySelector('#vision')||document.body,{childList:true,subtree:true}); Vision.trigger('boss0'); Vision.trigger('legend'); Vision.trigger('wipe');")
    for k in range(3):
      await pg.wait_for_timeout(900)
      await pg.mouse.click(200,400); await pg.wait_for_timeout(150); await pg.mouse.click(200,400)
    await pg.wait_for_timeout(1500)
    print('queue shown in order:', await pg.evaluate('__shown'), '| idle at end:', not await pg.evaluate("!!document.querySelector('#vision.on')"))
    print('errors', errs); await br.close()
asyncio.run(main())
