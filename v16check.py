# v1.6 warband test: two phones share a fake Firestore (same API shape as NET.api)
import asyncio, json, time
from playwright.async_api import async_playwright
STORE = {}; CALLS = {'n':0}
def handle(src, op, path, data, uid):
    CALLS['n'] += 1
    if op == 'set':
        STORE[path] = {**STORE.get(path, {}), **data}; return None
    if op == 'del': STORE.pop(path, None); return None
    if op == 'list':
        pre = path + '/'
        return [dict(v, id=k[len(pre):]) for k, v in STORE.items() if k.startswith(pre) and '/' not in k[len(pre):]]
    if op == 'add':
        k = path + '/' + str(len(STORE)) + 'x'; STORE[k] = dict(data); return None
    if op == 'recent':
        pre = path + '/'
        r = [dict(v, id=k[len(pre):]) for k, v in STORE.items() if k.startswith(pre) and '/' not in k[len(pre):]]
        return sorted(r, key=lambda x: -x.get('at', 0))[:data]
MOCK = """(uid, fail) => { window.RM_NET_MOCK = {
  signIn: async () => { if (fail) throw new Error('offline'); return uid; },
  setDoc: (p, d) => window.mockCall('set', p, d, uid), delDoc: p => window.mockCall('del', p, null, uid),
  list: p => window.mockCall('list', p, null, uid), add: (p, d) => window.mockCall('add', p, d, uid),
  recent: (p, n) => window.mockCall('recent', p, n, uid) }; }"""
SAVE = """(n) => localStorage.setItem('ravenmarrow.save', JSON.stringify({v:1,owned:{sigrun:12,bjorn:12,aslaug:12},squad:['sigrun','bjorn','aslaug'],vil:{hall:3,mead:2,forge:2,barracks:2,camp:2,wall:2,tower:2,pits:1,lookout:1},army:{skirmish:{type:'spear',n:8},garrison:{type:'bow',n:6}},silver:9000,iron:900,runes:40,cleared:[5,2,0,0,0],idleAt:Date.now(),set:{sfx:false,music:false,auto:true,speed:3},tut:{done:true,stage:99},seenVer:'1.6',stats:{wins:20,losses:1,bosses:1,created:Date.now(),flawless:1,collects:2,ultKills:0},bossKills:[1,0,0,0,0],ach:{},daily:{last:'x',total:1}}))"""
async def tap(pg, sel):
    for _ in range(6):
        el = await pg.wait_for_selector(sel, state='visible', timeout=8000); await el.scroll_into_view_if_needed(); b = await el.bounding_box()
        if b: await pg.mouse.click(b['x']+b['width']/2, b['y']+b['height']/2); return
        await pg.wait_for_timeout(150)
async def waitveil(pg, maxs=200):
    for i in range(maxs*2):
        await pg.wait_for_timeout(500)
        if await pg.evaluate("document.querySelector('#veil').classList.contains('on')"): return True
    return False
async def phone(br, uid, fail=False):
    ctx = await br.new_context(viewport={'width':390,'height':844}, device_scale_factor=2)
    await ctx.expose_binding('mockCall', lambda src, op, path, data, u: handle(src, op, path, data, u))
    await ctx.add_init_script(f"({MOCK})('{uid}', {str(fail).lower()})")
    pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('dialog', lambda d: errs.append('DIALOG ' + d.message))
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate(f"({SAVE})(1)"); await pg.reload(); await pg.wait_for_timeout(400); await pg.evaluate("(()=>{ if (typeof Intro !== 'undefined' && Intro.running()) document.querySelector('#iSkip').click(); return 0 })()"); await pg.wait_for_timeout(1200)
    await tap(pg, '#startBtn'); await pg.wait_for_timeout(700); await pg.evaluate('closeSheet()')
    await pg.evaluate("toHub('raid')"); await pg.wait_for_timeout(400)
    return pg, errs
async def join(pg, name, code):
    await tap(pg, '#joinBtn'); await pg.fill('#jName', name); await pg.fill('#jCode', code); await tap(pg, '#jGo'); await pg.wait_for_timeout(900)
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        A, ea = await phone(br, 'uidA')
        await A.screenshot(path='shots/v16-war-solo.png')
        await tap(A, '#joinBtn'); await A.wait_for_timeout(300); await A.screenshot(path='shots/v16-join.png'); await A.evaluate('closeSheet()')
        await join(A, 'Ana', 'Raven 4!')
        print('A profile', await A.evaluate('JSON.stringify(S.profile)'), 'keys', sorted(STORE))
        await tap(A, '#bossBtn'); await waitveil(A); await A.screenshot(path='shots/v16-boss-result.png'); await tap(A, '#rDone'); await A.wait_for_timeout(800)
        print('A wb', await A.evaluate('JSON.stringify([S.wb.wk,S.wb.wkPts,S.wb.wkTries])'))
        B, eb = await phone(br, 'uidB')
        await join(B, 'Bo', 'raven4')
        # a cheater writes junk straight into the database
        STORE['groups/g_raven4/players/uidX'] = {'name':'<img src=x onerror=alert(1)>Evil', 'lineup':{'squad':[{'id':'bjorn','lv':9999,'relic':'nope'},{'id':'<script>','lv':5}],'garrison':{'type':'dragon','n':99999},'vil':{'wall':99,'tower':-5}}, 'power':'<b>9</b>', 'rating':1e12}
        STORE['groups/g_raven4/boss/' + await B.evaluate('weekId()') + '/hits/uidX'] = {'name':'<svg onload=alert(2)>', 'total':-50, 'best':'x'}
        await tap(B, '#wbRef'); await B.wait_for_timeout(1200)
        await B.screenshot(path='shots/v16-war-B.png', full_page=False)
        await B.evaluate("document.querySelector('#panel').scrollTop=9999"); await B.wait_for_timeout(200); await B.screenshot(path='shots/v16-war-B2.png')
        print('B board', await B.evaluate("[...document.querySelectorAll('.brow')].map(r=>r.innerText.replace(/\\n/g,' '))"))
        await tap(B, '#rivBtn'); await B.wait_for_timeout(400); await B.screenshot(path='shots/v16-rivals.png')
        print('rivals', await B.evaluate("[...document.querySelectorAll('.rival .bname')].map(x=>x.innerHTML)"))
        print('injected nodes', await B.evaluate("document.querySelectorAll('#veil img, #panel img, #veil svg[onload], #panel svg[onload]').length"))
        # raid Ana (first in list by rating may be the cheater; pick Ana)
        idx = await B.evaluate("[...document.querySelectorAll('.rival .bname')].findIndex(x=>x.textContent==='Ana')")
        await tap(B, f'.rgo[data-i="{idx}"]'); await B.wait_for_timeout(500); await tap(B, '#aQuick'); await B.wait_for_timeout(800)
        await waitveil(B); await B.screenshot(path='shots/v16-raid-result.png'); await tap(B, '#rDone'); await B.wait_for_timeout(800)
        print('B arena', await B.evaluate('JSON.stringify(S.arena)'))
        # cheater raid: fight the cleaned lineup to prove the engine accepts it
        await B.evaluate("NET.lastTry=0"); await tap(B, '#wbRef'); await B.wait_for_timeout(1000)
        await tap(B, '#rivBtn'); await B.wait_for_timeout(300)
        await B.screenshot(path='/tmp/dbg.png'); print('veil', await B.evaluate("document.querySelector('#veil').className"), await B.evaluate("document.querySelector('#rivBtn') && document.querySelector('#rivBtn').outerHTML"))
        idx = await B.evaluate("[...document.querySelectorAll('.rival .bname')].findIndex(x=>x.textContent.includes('img'))")
        print('cheater lineup', await B.evaluate(f"JSON.stringify(cleanLineup(Object.assign({{}}, NET.cache.players.find(p=>p.id==='uidX').lineup,{{name:'x'}})))"))
        await tap(B, f'.rgo[data-i="{idx}"]'); await B.wait_for_timeout(500); await tap(B, '#aQuick'); await waitveil(B); await tap(B, '#rDone'); await B.wait_for_timeout(600)
        await tap(A, '#wbRef'); await A.wait_for_timeout(1200)
        print('A feed', await A.evaluate("[...document.querySelectorAll('.fline')].map(r=>(r.classList.contains('me')?'[ME] ':'')+r.querySelector('span').textContent)"))
        await A.evaluate("document.querySelector('#panel').scrollTop=9999"); await A.wait_for_timeout(200); await A.screenshot(path='shots/v16-war-A-feed.png')
        # settings + leave
        await A.evaluate('settingsSheet()'); await A.wait_for_timeout(300)
        await A.evaluate("document.querySelector('#wbLeave').scrollIntoView()"); await A.screenshot(path='shots/v16-settings.png')
        await tap(A, '#wbLeave'); await tap(A, '#wbLeave'); await A.wait_for_timeout(500)
        print('A left', await A.evaluate('S.profile.group'), 'A doc gone', 'groups/g_raven4/players/uidA' not in STORE)
        # offline phone: no request storm
        C, ec = await phone(br, 'uidC', fail=True)
        await join(C, 'Cy', 'raven4')
        print('C join msg', await C.evaluate("document.querySelector('#jMsg') && document.querySelector('#jMsg').textContent"), 'group', await C.evaluate('S.profile.group'))
        await C.evaluate("closeSheet(); S.profile.group='raven4'; S.profile.name='Cy'; save(); toHub('raid')")
        n0 = CALLS['n']; await C.wait_for_timeout(4000)
        print('C state', await C.evaluate('NET.state'), 'band text', await C.evaluate("document.querySelector('.wband .lockmsg').textContent"))
        await tap(C, '#bossBtn'); await waitveil(C); await tap(C, '#rDone'); await C.wait_for_timeout(500)
        print('C wkPts', await C.evaluate('S.wb.wkPts'))
        print('errors', ea, eb, ec)
        await br.close()
if __name__ == "__main__": asyncio.run(main())
