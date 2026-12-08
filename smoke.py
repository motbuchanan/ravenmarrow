import asyncio,sys
from playwright.async_api import async_playwright
SH='/home/claude/rm/shots/'
import os; os.makedirs(SH,exist_ok=True)
async def tap(pg,sel,timeout=8000):
    for _ in range(6):
        el=await pg.wait_for_selector(sel,state='visible',timeout=timeout)
        b=await el.bounding_box()
        if b: await pg.mouse.click(b['x']+b['width']/2,b['y']+b['height']/2); return
        await pg.wait_for_timeout(150)
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        ctx=await br.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=False)
        pg=await ctx.new_page()
        errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('console',lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(800); await pg.evaluate("(()=>{ if (typeof Intro !== 'undefined' && Intro.running()) document.querySelector('#iSkip').click(); return 0 })()"); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=SH+'01-title.png')
        await tap(pg,'#startBtn'); await pg.wait_for_timeout(900)
        await pg.screenshot(path=SH+'02-intro.png')
        await pg.wait_for_timeout(4800); await pg.screenshot(path=SH+'02b-story.png')
        await tap(pg,'#story .btn'); await pg.wait_for_timeout(900)
        await pg.screenshot(path=SH+'03-coach-node.png')
        await tap(pg,'.node[data-r="0"][data-s="0"]'); await pg.wait_for_timeout(600)
        await pg.screenshot(path=SH+'04-prepare.png')
        await tap(pg,'#fightBtn'); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=SH+'05-battle-coach.png')
        # loop through battle: handle coach / skill picks
        shots=0
        for i in range(400):
            await pg.wait_for_timeout(250)
            st=await pg.evaluate('''()=>({coach:document.querySelector('#coach').classList.contains('on'),next:!!document.querySelector('#cNext'),veil:document.querySelector('#veil').classList.contains('on'),screen:[...document.querySelectorAll('.screen.on')].map(s=>s.id).join(),skills:[...document.querySelectorAll('#skills .sk[data-sid]:not([disabled]):not(.wait)')].map(b=>b.dataset.sid),txt:(document.querySelector('#coach .tx')||{}).textContent||''})''')
            if st['coach']:
                if shots<6:
                    await pg.screenshot(path=SH+f'06-coach-{shots}.png'); shots+=1
                if st['next']:
                    await tap(pg,'#cNext'); continue
                # wait-for coach: tap the spotlighted target
                t=st['txt']
                try:
                    if 'first rune' in t: await tap(pg,'#skills .sk[data-sid]:nth-child(1)',timeout=3000)
                    elif 'middle rune' in t: await tap(pg,'#skills .sk[data-sid]:nth-child(2)',timeout=3000)
                    elif 'gold rune' in t: await tap(pg,'#skills .sk[data-sid]:nth-child(3)',timeout=3000)
                except Exception: continue  # the button is not ready yet; look again
                if 'rune' in t: continue
                elif 'Open your Warriors' in t: await tap(pg,'.tab[data-tab="warriors"]')
                elif 'Tap Bjorn' in t: await tap(pg,'.wcard[data-id="bjorn"]')
                elif 'evel him up' in t: await tap(pg,'#lvBtn')
                elif 'Now the Village' in t: await tap(pg,'.tab[data-tab="village"]')
                elif 'War:' in t: await tap(pg,'.tab[data-tab="raid"]')
                elif 'Back to the Saga' in t: await tap(pg,'.tab[data-tab="saga"]')
                else: print('unknown wait coach',t); break
                continue
            if st['veil'] and st['screen']=='battle':
                await pg.screenshot(path=SH+'07-result.png'); 
                await pg.wait_for_timeout(600); continue
            if st['screen']=='battle' and st['skills']:
                try: await tap(pg,'#skills .sk[data-sid]:not([disabled])',timeout=1500)
                except Exception: pass  # a coach tip can pop up between looking and tapping; loop again
                continue
            if st['screen']=='hub' and not st['coach']:
                done=await pg.evaluate('S.tut.done')
                if done: break
        await pg.screenshot(path=SH+'08-after-tut.png')
        print('tut done', await pg.evaluate('S.tut.done'), 'cleared', await pg.evaluate('S.cleared'), 'bjorn', await pg.evaluate('S.owned.bjorn'))
        # auto battle stage 2 at 3x
        await pg.evaluate('S.set.auto=true;S.set.speed=3;save()')
        await tap(pg,'.node[data-r="0"][data-s="1"]'); await pg.wait_for_timeout(400); await tap(pg,'#fightBtn')
        await pg.wait_for_timeout(2500); await pg.screenshot(path=SH+'09-auto-battle.png')
        for i in range(120):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("document.querySelector('#veil').classList.contains('on')"): break
        await pg.screenshot(path=SH+'10-auto-result.png')
        await tap(pg,'#rBack'); await pg.wait_for_timeout(500)
        # boss
        await pg.evaluate('S.cleared[0]=3;save();go("saga")')
        await tap(pg,'.node[data-r="0"][data-s="3"]'); await pg.wait_for_timeout(400); await tap(pg,'#fightBtn')
        await pg.wait_for_timeout(900); await pg.screenshot(path=SH+'11-boss-intro.png')
        await pg.wait_for_timeout(2600); await pg.screenshot(path=SH+'12-boss-fight.png')
        for i in range(200):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("document.querySelector('#veil').classList.contains('on')"): break
        await pg.screenshot(path=SH+'13-boss-result.png')
        await pg.evaluate('closeSheet();toHub("warriors")'); await pg.wait_for_timeout(400); await pg.screenshot(path=SH+'14-warriors.png')
        await tap(pg,'.wcard[data-id="ylva"]'); await pg.wait_for_timeout(400); await pg.screenshot(path=SH+'15-warrior-sheet.png')
        await pg.evaluate('closeSheet();S.idleAt=Date.now()-3*3600000;S.silver=5000;S.iron=500;save();go("village")'); await pg.wait_for_timeout(400); await pg.screenshot(path=SH+'16-village.png')
        await tap(pg,'#collect'); await tap(pg,'[data-b="forge"]'); await pg.wait_for_timeout(300)
        print('forge', await pg.evaluate('S.vil.forge'))
        await pg.evaluate('go("raid")'); await pg.wait_for_timeout(300); await pg.screenshot(path=SH+'17-raid.png')
        await tap(pg,'#raidBtn'); await pg.wait_for_timeout(1500)
        for i in range(200):
            await pg.wait_for_timeout(500)
            if await pg.evaluate("document.querySelector('#veil').classList.contains('on')"): break
        await pg.screenshot(path=SH+'18-raid-wave.png')
        await pg.evaluate('closeSheet();toHub("saga")')
        await tap(pg,'#gearBtn'); await pg.wait_for_timeout(300); await pg.screenshot(path=SH+'19-settings.png')
        await tap(pg,'#howBtn'); await pg.wait_for_timeout(300); await pg.screenshot(path=SH+'20-howto.png')
        # realm 4 scene
        await pg.evaluate('closeSheet();S.cleared=[4,4,4,0,0];CTX={type:"saga",r:3,s:3};runFight(heroesFor(),RM.encounter(3,3))'); await pg.wait_for_timeout(2800); await pg.screenshot(path=SH+'21-nidhogg.png')
        await pg.evaluate('FLEE=true'); await pg.wait_for_timeout(800)
        await pg.evaluate('CTX={type:"saga",r:4,s:3};runFight(heroesFor(),RM.encounter(4,3))'); await pg.wait_for_timeout(2800); await pg.screenshot(path=SH+'22-jorm.png')
        await pg.evaluate('FLEE=true'); await pg.wait_for_timeout(800)
        await pg.evaluate('CTX={type:"saga",r:1,s:1};runFight(heroesFor(),RM.encounter(1,1))'); await pg.wait_for_timeout(1500); await pg.screenshot(path=SH+'23-ironwood.png')
        await pg.evaluate('FLEE=true'); await pg.wait_for_timeout(800)
        await pg.evaluate('CTX={type:"saga",r:2,s:3};runFight(heroesFor(),RM.encounter(2,3))'); await pg.wait_for_timeout(2800); await pg.screenshot(path=SH+'24-helmaiden.png')
        print('ERRORS',errs)
        await br.close()
asyncio.run(main())
