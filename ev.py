import asyncio
from playwright.async_api import async_playwright
IDS=['hold','fall','wipe','boss0','boss1','boss2','boss3','boss4','warband','hall','legend']
SAVE="save=()=>{}; localStorage.setItem('ravenmarrow.save',JSON.stringify({v:1,owned:{sigrun:5},squad:['sigrun'],cleared:[1,0,0,0,0],tut:{done:true,stage:99},seenVer:'2.2',set:{introSeen:true,sfx:false,whisper:false}}))"
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await br.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate(SAVE); await pg.reload(); await pg.wait_for_timeout(1500)
    await pg.click('#startBtn'); await pg.wait_for_timeout(800); await pg.evaluate("closeSheet()")
    played=[]
    for i,v in enumerate(IDS):
      await pg.evaluate(f"Vision.play('{v}')"); await pg.wait_for_timeout(2600)
      on=await pg.evaluate("!!document.querySelector('#vision.on')")
      played.append((v,on))
      if on: await pg.screenshot(path=f'/tmp/ev{i}.png'); await pg.evaluate("document.querySelector('#vision .iskip').click()"); await pg.wait_for_timeout(1000)
    print(played)
    for v in IDS: await pg.evaluate(f"S.visions['{v}']=Date.now()")
    await pg.evaluate("journalSheet('visions')"); await pg.wait_for_timeout(1200); await pg.screenshot(path='/tmp/evg.png', full_page=False)
    print('errors',errs); await br.close()
asyncio.run(main())
