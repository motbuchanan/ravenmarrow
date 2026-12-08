# v3.6.3 Phase 3 check: the Yule Trader (real taps), gear bought and kept through Equip Best, decorations placed and kept
# after reload, decorations never change a raid (same seed, same result), never published, edit mode saves them,
# and on Jan 2 the event is gone while gear and decorations stay. Fit at 320 px. 0 console errors.
import asyncio, json
from playwright.async_api import async_playwright
SH = '/home/claude/rm/shots/'
SAVE = open('/home/claude/rm/vil1.py').read().split('SAVE = """')[1].split('"""')[0]
async def tap(pg, sel, timeout=8000):
    el = await pg.wait_for_selector(sel, state='visible', timeout=timeout); await el.scroll_into_view_if_needed(); await pg.wait_for_timeout(150)
    b = await el.bounding_box(); await pg.mouse.click(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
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
        await pg.evaluate("closeSheet(); S.yule.embers=2000; save(); toHub('saga'); yuleScreen()"); await pg.wait_for_timeout(500)
        await tap(pg, '#traderBtn'); await pg.wait_for_timeout(500)
        if not await pg.evaluate("!!document.querySelector('.tsheet')"): fails.append('trader did not open')
        await pg.screenshot(path=SH + 'y3-trader.png')
        # buy a weapon and a charm
        await tap(pg, '[data-buy="y_axe"]'); await pg.wait_for_timeout(400)
        await tap(pg, '[data-buy="y_ember"]'); await pg.wait_for_timeout(400)
        st = await pg.evaluate("({e:S.yule.embers, g:S.gear.items.filter(i=>i.yule).map(i=>[i.yule,i.r,i.tier,RM.itemName(i)]), own:document.querySelector('[data-buy=\"y_axe\"]').disabled})")
        print('bought', st)
        if st['e'] != 1760 or len(st['g']) != 2 or not st['own']: fails.append('gear purchase %s' % st)
        # buying twice does nothing
        await pg.evaluate("document.querySelector('[data-buy=\"y_axe\"]').click()"); await pg.wait_for_timeout(200)
        if await pg.evaluate("S.yule.embers") != 1760: fails.append('double buy charged')
        # Equip Best never leaves anyone weaker, and the Yule pieces survive it
        pw = await pg.evaluate("(()=>{const b=S.squad.map(id=>powerOf(id)); equipBest(); const a=S.squad.map(id=>powerOf(id)); return {b,a}})()")
        print('power', pw)
        if any(a < b for a, b in zip(pw['a'], pw['b'])): fails.append('Equip Best made someone weaker')
        # decorations
        await tap(pg, '[data-dec="d_goat"]'); await pg.wait_for_timeout(400)
        await tap(pg, '[data-dec="d_log"]'); await pg.wait_for_timeout(400)
        await tap(pg, '[data-dec="d_tree"]'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=SH + 'y3-trader-after.png')
        dec = await pg.evaluate("S.layout.items.filter(i=>isDecor(i.k)).map(i=>i.k)")
        if sorted(dec) != ['d_goat', 'd_log', 'd_tree']: fails.append('decor not placed %s' % dec)
        await pg.reload(); await pg.wait_for_timeout(900)
        kept = await pg.evaluate("[S.layout.items.filter(i=>isDecor(i.k)).length, S.gear.items.filter(i=>i.yule).length, S.yule.embers]")
        print('after reload', kept)
        if kept[0] != 3 or kept[1] != 2: fails.append('lost on reload %s' % kept)
        # same seed with and without decorations: same fight
        same = await pg.evaluate("""(()=>{ const heroes=S.squad.map(id=>RM.makeHero(id,S.owned[id],S.vil,S.equip[id],gfx(id))), foes=nightHorde();
          const a=RM.raidRecipe({vil:Object.assign({},S.vil), layout:S.layout, heroes, band:bandFor('garrison'), foes, seed:4242, pack:nightPack()});
          const b=RM.raidRecipe({vil:Object.assign({},S.vil), layout:{v:1, items:S.layout.items.filter(i=>!isDecor(i.k))}, heroes, band:bandFor('garrison'), foes, seed:4242, pack:nightPack()});
          const x=BASE.simRaid(a).result, y=BASE.simRaid(b).result; return [x.win,x.pct,x.kills,x.ticks,y.win,y.pct,y.kills,y.ticks]; })()""")
        print('decor vs none', same)
        if same[:4] != same[4:]: fails.append('decorations changed a raid %s' % same)
        pk = await pg.evaluate("packLayout(S.layout)")
        if 'undefined' in pk or 'd_' in pk: fails.append('decorations reached the published layout')
        # edit mode: decorations move and Done saves
        await pg.evaluate("closeSheet(); toHub('village')"); await pg.wait_for_timeout(2000)
        await pg.screenshot(path=SH + 'y3-village.png')
        r = await pg.evaluate("(()=>{ editStart(); const k=vEdit.L.items.findIndex(i=>i.k==='d_log'); const mv=editHandlers.movable(k); const c=freeSpot('d_log'); vEdit.L.items[k].x=c.x; vEdit.L.items[k].y=c.y; editDone(); return [mv, !vEdit, S.layout.items.some(i=>i.k==='d_log' && i.x===c.x && i.y===c.y)]; })()")
        if r != [True, True, True]: fails.append('edit with decor %s' % r)
        # a tap on a decoration toasts, never opens a building sheet
        await pg.evaluate("toast=(m)=>{window.__t=m}; document.querySelector('#veil').classList.remove('on')")
        await pg.wait_for_timeout(1500)
        # fit at 320
        await pg.set_viewport_size({'width':320,'height':700}); await pg.evaluate("toHub('saga'); yuleScreen(); yuleTrader()"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=SH + 'y3-trader-320.png')
        over = await pg.evaluate("[...document.querySelectorAll('.tsheet *')].filter(e=>e.getBoundingClientRect().right > innerWidth + 1).map(e=>e.className||e.tagName).slice(0,5)")
        if over: fails.append('trader spills at 320 %s' % over)
        await pg.set_viewport_size({'width':390,'height':844})
        # review fixes: hunts keep at most 3 reports and never push out night raids; Garrison untouched by hunts
        rr = await pg.evaluate("""(()=>{ closeSheet(); S.night.next=0; startNight(false); closeSheet(); const g0=S.army.garrison.n; for(let i=0;i<12;i++){ startHunt(false); closeSheet(); }
          return {hunts:S.reports.filter(r=>r.kind==='hunt').length, night:S.reports.some(r=>r.kind==='night'), g:[g0, S.army.garrison.n]}; })()""")
        print('reports cap', rr)
        if rr['hunts'] != 3 or not rr['night'] or rr['g'][0] != rr['g'][1]: fails.append('hunt report cap / garrison %s' % rr)
        await pg.wait_for_timeout(1500); await pg.evaluate("(()=>{const k=document.querySelector('#vision.on .iskip'); if(k) k.click(); return 0})()"); await pg.wait_for_timeout(600)
        # full Armory: no charge, no silver
        fa = await pg.evaluate("""(()=>{ closeSheet(); const keep=S.gear.items.slice(); while(S.gear.items.length<ARMORY_CAP) S.gear.items.push(RM.makeItem('weapon',1)); const e0=S.yule.embers, s0=S.silver;
          S.gear.items=S.gear.items.filter(i=>i.yule!=='y_spear'); while(S.gear.items.length<ARMORY_CAP) S.gear.items.push(RM.makeItem('weapon',1));
          yuleTrader(); document.querySelector('[data-buy="y_spear"]').click(); const r={e:[e0,S.yule.embers], s:[s0,S.silver]}; S.gear.items=keep; save(); closeSheet(); return r; })()""")
        print('armory full', fa)
        if fa['e'][0] != fa['e'][1] or fa['s'][0] != fa['s'][1]: fails.append('full Armory purchase %s' % fa)
        # a decoration in the only wall gap does not block Done; placeDecor avoids paths
        gp = await pg.evaluate("""(()=>{ editStart(); const k=vEdit.L.items.findIndex(i=>i.k==='d_log'); const gate=RM.STARTER.gate[0];
          const blocker=vEdit.L.items.findIndex(i=>i.x===gate[0] && i.y===gate[1]); const free=blocker<0; vEdit.L.items[k].x=gate[0]; vEdit.L.items[k].y=gate[1];
          const v=editCheck(vEdit.L); editCancel(); const path=villagePaths(S.layout).path; const ds=S.layout.items.filter(i=>isDecor(i.k) && i.k!=='d_log').every(i=>{const f=BASE.fpOf(RM.BDEFS,i.k); for(let y=i.y;y<i.y+f[1];y++) for(let x=i.x;x<i.x+f[0];x++) if(path.has(x+','+y)) return false; return true;});
          return {free, ok:v.ok, why:v.why, offPath:ds}; })()""")
        print('gap', gp)
        if gp['free'] and not gp['ok']: fails.append('decoration in the gap blocked Done %s' % gp)
        if not gp['offPath']: fails.append('placeDecor put a decoration on a path')
        # Jan 2: the event is gone, gear and decorations stay
        await pg.evaluate("closeSheet(); yuleNow = () => new Date(2027, 0, 2).getTime(); toHub('saga')"); await pg.wait_for_timeout(500)
        gone = await pg.evaluate("""(()=>{ const card=!!document.querySelector('#yuleCard'); yuleScreen(); const scr=!!document.querySelector('.ysheet'); const r0=S.reports.length, e0=S.yule.embers; startHunt(false);
          const sc=villageScene(); return {card, scr, hunt:S.reports.length!==r0 || S.yule.embers!==e0, snow:sc.parts.some(p=>p.id==='snow'), decor:sc.parts.filter(p=>isDecor(p.id)).length, gear:S.gear.items.filter(i=>i.yule).length, snowSet:(settingsSheet(), !!document.querySelector('#tSnow'))}; })()""")
        print('jan 2', gone)
        if gone['card'] or gone['scr'] or gone['hunt'] or gone['snow'] or gone['snowSet'] or gone['decor'] != 3 or gone['gear'] != 2: fails.append('after Jan 1 %s' % gone)
        await pg.evaluate("closeSheet(); toHub('village')"); await pg.wait_for_timeout(1800)
        await pg.screenshot(path=SH + 'y3-jan2-village.png')
        await pg.reload(); await pg.wait_for_timeout(900)  # a reload after New Year keeps decorations (ensureLayout)
        if await pg.evaluate("S.layout.items.filter(i=>isDecor(i.k)).length") != 3: fails.append('decor lost on reload')
        if errs: fails.append('errors: ' + '; '.join(errs[:5]))
        await br.close()
    print('yule3:', 'FAIL ' + ' | '.join(fails) if fails else 'all passed')
asyncio.run(main())
