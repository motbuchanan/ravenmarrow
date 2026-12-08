import asyncio
from playwright.async_api import async_playwright
SAVE="save=()=>{}; localStorage.setItem('ravenmarrow.save',JSON.stringify({v:1,owned:{sigrun:8,bjorn:8,aslaug:8},squad:['sigrun','bjorn','aslaug'],vil:{hall:2,mead:1,mine:1,forge:1},silver:1200,iron:80,runes:12,cleared:[2,0,0,0,0],tut:{done:true,stage:99},seenVer:'1.9',set:{sfx:false,auto:false,speed:1,whisper:false}}))"
async def tapc(pg, sel):
    el=await pg.wait_for_selector(sel,state='visible'); await el.scroll_into_view_if_needed(); b=await el.bounding_box(); await pg.mouse.click(b['x']+b['width']/2,b['y']+b['height']/2); await pg.wait_for_timeout(350)
async def tip(pg): return await pg.evaluate("(document.querySelector('#tipcard')||{}).innerText||null")
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); ctx=await br.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=False)
    pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate(SAVE); await pg.reload(); await pg.wait_for_timeout(400); await pg.evaluate("(()=>{ if (typeof Intro !== 'undefined' && Intro.running()) document.querySelector('#iSkip').click(); return 0 })()"); await pg.wait_for_timeout(1200)
    await pg.evaluate("document.querySelector('#startBtn').click()"); await pg.wait_for_timeout(600); await pg.evaluate("closeSheet()")
    await tapc(pg,'#cur-iron'); print('IRON TAP:', (await tip(pg)).replace('\n',' | ')); await pg.screenshot(path='/tmp/h1.png')
    await tapc(pg,'.tab[data-tab="village"]'); print('closed by tap, village opened:', await tip(pg) is None, await pg.evaluate("TAB"))
    await tapc(pg,'#helpBtn'); print('help on:', await pg.evaluate("Help.isOn()"))
    await tapc(pg,'#vmap .bld[data-b="mine"]'); print('HELP MINE:', (await tip(pg)).replace('\n',' | ')[:160], '| sheet opened?', await pg.evaluate("document.querySelector('#veil').classList.contains('on')"))
    await pg.screenshot(path='/tmp/h2.png')
    await tapc(pg,'#tipcard'); await tapc(pg,'#coffers'); print('HELP COFFERS:', (await tip(pg))[:60])
    await tapc(pg,'#helpBtn'); print('help off:', not await pg.evaluate("Help.isOn()"), 'tip gone:', await tip(pg) is None)
    await tapc(pg,'#vmap .bld[data-b="mine"]'); print('normal tap opens sheet:', await pg.evaluate("document.querySelector('#veil').classList.contains('on')")); await pg.evaluate("closeSheet()")
    # battle
    await tapc(pg,'.tab[data-tab="saga"]'); await tapc(pg,'.node[data-r="0"][data-s="1"]'); await tapc(pg,'#fightBtn'); await pg.wait_for_timeout(2500)
    await pg.wait_for_selector('#skills .sk[data-sid]:not([disabled])',timeout=15000)
    await tapc(pg,'#helpB'); await tapc(pg,'#skills .sk[data-sid]:not([disabled])'); print('HELP SKILL:', (await tip(pg)).replace('\n',' | ')[:140], '| turn still waiting:', await pg.evaluate("!!document.querySelector('#skills .sk[data-sid]:not([disabled])')"))
    await tapc(pg,'.foe'); print('HELP FOE:', (await tip(pg)).replace('\n',' | ')[:140]); await pg.screenshot(path='/tmp/h3.png')
    await tapc(pg,'#helpB')
    el=await pg.query_selector('#party .card'); b=await el.bounding_box(); await pg.mouse.move(b['x']+20,b['y']+20); await pg.mouse.down(); await pg.wait_for_timeout(650); await pg.mouse.up(); await pg.wait_for_timeout(200)
    print('HOLD WARRIOR:', (await tip(pg) or 'NONE').replace('\n',' | ')[:140])
    await pg.mouse.click(5,400); await pg.wait_for_timeout(200)
    await tapc(pg,'#skills .sk[data-sid]:not([disabled])'); await pg.wait_for_timeout(600); print('normal skill tap acts (log moved):', await pg.evaluate("document.querySelector('#blog').innerText.length>0"))
    print('errors',errs); await br.close()
asyncio.run(main())
