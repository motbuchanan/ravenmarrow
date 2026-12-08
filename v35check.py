# v3.5 Arena on real villages: two phones and a cheater share a fake Firestore.
# Pass: A's layout travels; the cheater's layout is clamped; B's raid on A lands on A as a red report whose result matches B's;
# a giant recipe goes out result-only; junk and oversized recipes in the feed are dropped or clamped; a rival with no layout
# gets a starter village; the practice spar fights your own layout; replays draw the village they were fought on.
import asyncio, json
from playwright.async_api import async_playwright
import v16check as V
STORE = V.STORE
async def main():
    fails = []
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        A, ea = await V.phone(br, 'uidA'); await V.join(A, 'Ana', 'raven4')
        # Ana moves her Hall-side mine and saves: the layout is published
        await A.evaluate("""(()=>{const L={v:1,items:S.layout.items.map(i=>({...i}))};const i=L.items.findIndex(t=>t.k==='mine');for(let y=5;y<21;y++)for(let x=5;x<21;x++){if(BASE.fits(L,{k:'mine',x,y},RM.BDEFS,i)){L.items[i].x=x;L.items[i].y=y;S.layout=L;save();return}}})()""")
        await A.evaluate("netPublish()"); await A.wait_for_timeout(600)
        doc = STORE.get('groups/g_raven4/players/uidA', {})
        lay = doc.get('layout', ''); print('A layout chars', len(lay), lay[:60])
        if not lay or len(lay) > 1500: fails.append('layout not published compactly')
        ok = await A.evaluate("(()=>{const L=unpackLayout(%s);return JSON.stringify(L)===JSON.stringify(S.layout.items.map(i=>({k:i.k,x:i.x,y:i.y})))})()" % json.dumps(lay))
        if not ok: fails.append('layout does not round-trip')
        B, eb = await V.phone(br, 'uidB'); await V.join(B, 'Bo', 'raven4')
        # the cheater: ten towers, 300 walls, a second Hall, strays off the map, junk tokens
        junk = ','.join(['h12.12', 'h3.3'] + ['t%d.%d' % (2 + i * 2, 2) for i in range(10)] + ['w%d.%d' % (i % 28, 26 + i // 28) for i in range(300)] + ['z1.1', 'w99.99', '<b>', 'p20.20'])
        STORE['groups/g_raven4/players/uidX'] = {'name':'Evil', 'lineup':{'squad':[{'id':'bjorn','lv':10}], 'garrison':{'type':'spear','n':3}, 'vil':{'hall':1,'tower':1,'wall':1,'pits':1}}, 'layout':junk, 'power':10, 'rating':5000, 'at':9e12}
        await V.tap(B, '#wbRef'); await B.wait_for_timeout(1200)
        cl = await B.evaluate("(()=>{const p=NET.cache.players.find(p=>p.id==='uidX'),L=cleanLineup(Object.assign({},p.lineup,{name:'x'})),c=cleanLayout(p.layout,L.vil),n={};c.L.items.forEach(i=>n[i.k]=(n[i.k]||0)+1);return {starter:c.starter,n,valid:BASE.validLayout(c.L,RM.BDEFS,layoutMaxFor(L.vil),layoutNeed(),'hall').ok}})()")
        print('cheater layout', cl)
        if cl['n'].get('tower', 0) > 1 or cl['n'].get('wall', 0) > 80 or cl['n'].get('hall', 0) != 1 or not cl['valid']: fails.append('cheater layout not clamped: %s' % cl)
        # B raids Ana and lets it play out
        await V.tap(B, '#rivBtn'); await B.wait_for_timeout(400)
        idx = await B.evaluate("[...document.querySelectorAll('.rival .bname')].findIndex(x=>x.textContent==='Ana')")
        await V.tap(B, f'.rgo[data-i="{idx}"]'); await B.wait_for_timeout(400)
        txt = await B.inner_text('#veil'); print('arena sheet:', txt.replace('\n', ' | ')[:200])
        if 'layout they built' not in txt: fails.append('Ana layout not used')
        await V.tap(B, '#aQuick'); await B.wait_for_timeout(1200)
        res = await B.inner_text('#veil'); print('B result:', res.replace('\n', ' | ')[:160])
        brep = await B.evaluate("(()=>{const r=S.reports[0];return {kind:r.kind,hash:r.result.hash,win:r.result.win,items:r.recipe.items.length,mine:r.recipe.items.find(i=>i.k==='mine')}})()")
        amine = await A.evaluate("(()=>{const t=S.layout.items.find(i=>i.k==='mine');return [t.x,t.y]})()")
        print('B report', brep, 'A mine', amine)
        if brep['kind'] != 'attack': fails.append('no attack report')
        if [brep['mine']['x'], brep['mine']['y']] != amine: fails.append('raid not fought on Ana layout')
        await V.tap(B, '#rDone'); await B.wait_for_timeout(500)
        feed = [v for k, v in STORE.items() if '/feed/' in k and v.get('target') == 'uidA']
        print('feed to A', len(feed), 'rec chars', len(feed[-1].get('rec', '')) if feed else 0)
        if not feed or not feed[-1].get('rec') or len(feed[-1]['rec']) > 6000: fails.append('feed entry missing recipe')
        # giant recipe: the sender drops it to result-only
        big = await B.evaluate("(()=>{const R=JSON.parse(JSON.stringify(S.reports[0].recipe));R.attackers=Array(80).fill(R.attackers[0]);return packRecipe(R)})()")
        if big is not None: fails.append('giant recipe was not dropped')
        # junk in the feed aimed at Ana
        good = feed[-1]['rec']; o = json.loads(good)
        huge = dict(o); huge['a'] = [dict(o['a'][0], hp=1e12, atk=1e12, speed=99, look='x_h_bogus')] + [dict(o['a'][0], hp=1e12, atk=1e12, speed=99)] * 20
        old = dict(o, s=99)
        STORE['groups/g_raven4/feed/j1'] = {'uid':'uidX', 'name':'<img src=x>Evil', 'text':'x', 'target':'uidA', 'at':1e12, 'rec':'y' * 7000}
        STORE['groups/g_raven4/feed/j2'] = {'uid':'uidX', 'name':'Evil', 'text':'x', 'target':'uidA', 'at':1e12 + 1, 'rec':json.dumps(huge)}
        STORE['groups/g_raven4/feed/j3'] = {'uid':'uidX', 'name':'Evil', 'text':'x', 'target':'uidA', 'at':1e12 + 2, 'rec':json.dumps(old)}
        STORE['groups/g_raven4/feed/j4'] = {'uid':'uidX', 'name':'Evil', 'text':'x', 'target':'uidA', 'at':1e12 + 3, 'rec':'{not json'}
        await A.evaluate("NET.lastTry=0"); await V.tap(A, '#wbRef'); await A.wait_for_timeout(1500)
        ar = await A.evaluate("(S.reports||[]).filter(r=>r.kind==='arena').map(r=>({by:r.by,hash:r.result.hash,att:r.recipe.attackers.length,maxhp:Math.max(...r.recipe.attackers.map(a=>a.hp)),maxsp:Math.max(...r.recipe.attackers.map(a=>a.speed))}))")
        print('A arena reports', ar)
        fromB = [r for r in ar if r['by'].startswith('Bo')]
        if not fromB or fromB[0]['hash'] != brep['hash']: fails.append('A did not get a matching report from B')
        ev = [r for r in ar if r['by'].startswith('Evil')]
        if len(ev) != 1 or ev[0]['att'] > 12 or ev[0]['maxhp'] > 2e6 or ev[0]['maxsp'] > 3: fails.append('junk recipes not dropped or clamped: %s' % ev)
        if any('<' in r['by'] for r in ar): fails.append('unescaped name')
        # no double import on the next refresh
        await A.evaluate("NET.lastTry=0"); await V.tap(A, '#wbRef'); await A.wait_for_timeout(1200)
        n2 = await A.evaluate("(S.reports||[]).filter(r=>r.kind==='arena').length")
        if n2 != len(ar): fails.append('reports imported twice')
        # the red card and its replay on Ana's village
        await A.evaluate("toHub('village')"); await A.wait_for_timeout(1500); await A.evaluate("reportsSheet()"); await A.wait_for_timeout(400)
        await A.screenshot(path='shots/v35-reports.png')
        reds = await A.evaluate("document.querySelectorAll('.repcard.arena').length"); print('red cards', reds)
        if reds < 1: fails.append('no red report card')
        i = await A.evaluate("(S.reports||[]).findIndex(r=>r.kind==='arena'&&r.by.startsWith('Bo'))")
        await A.evaluate(f"document.querySelector('[data-watch=\"{i}\"]').click()"); await A.wait_for_timeout(4000)
        hud = await A.evaluate("document.querySelector('#bhud b') && document.querySelector('#bhud b').textContent"); print('hud', hud)
        if not hud or 'Bo' not in hud: fails.append('replay HUD missing')
        await A.screenshot(path='shots/v35-replay.png')
        await A.evaluate("VIL.battleSkip()"); await A.wait_for_timeout(800); await A.evaluate("closeSheet()")
        # a rival who never laid out a village gets a starter one
        STORE['groups/g_raven4/players/uidA'].pop('layout', None)
        await B.evaluate("NET.lastTry=0"); await V.tap(B, '#wbRef'); await B.wait_for_timeout(1200)
        await V.tap(B, '#rivBtn'); await B.wait_for_timeout(400)
        idx = await B.evaluate("[...document.querySelectorAll('.rival .bname')].findIndex(x=>x.textContent==='Ana')")
        await V.tap(B, f'.rgo[data-i="{idx}"]'); await B.wait_for_timeout(400)
        if 'starter layout' not in await B.inner_text('#veil'): fails.append('no-layout rival did not get a starter village')
        await B.evaluate("closeSheet()")
        # practice spar on your own village, watched then skipped
        await B.evaluate("toHub('raid')"); await B.wait_for_timeout(500); r0 = await B.evaluate("S.arena.rating")
        await V.tap(B, '#sparBtn'); await B.wait_for_timeout(3500)
        hud = await B.evaluate("document.querySelector('#bhud b') && document.querySelector('#bhud b').textContent"); print('spar hud', hud)
        await B.evaluate("VIL.battleSkip()"); await B.wait_for_timeout(800)
        sp = await B.evaluate("(()=>{const r=S.reports[0];return {kind:r.kind,same:JSON.stringify(r.recipe.items.map(i=>[i.k,i.x,i.y]))===JSON.stringify(S.layout.items.map(i=>[i.k,i.x,i.y]))}})()")
        print('spar', sp, 'rating', r0, await B.evaluate("S.arena.rating"))
        if sp['kind'] != 'spar' or not sp['same']: fails.append('spar not on own layout')
        if r0 != await B.evaluate("S.arena.rating"): fails.append('spar changed rating')
        if not await B.evaluate("document.querySelector('#veil').classList.contains('on')"): fails.append('no spar result')
        print('errors', ea, eb)
        if ea or eb: fails.append('page errors')
        await br.close()
    print('FAILS', fails or 'none')
asyncio.run(main())
