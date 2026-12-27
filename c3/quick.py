#!/usr/bin/env python3
"""Saves typing: takes the numbers of a campaign out of its own files. It reads only, and never writes into them.
python3 quick.py load [DIR]                 party.json from the block in the files, rpg.py filled with it, and the save checked
python3 quick.py hunt [DIR] [option=value]  the finished call of the map window: where to hunt, best money first
python3 quick.py top [DIR] [option=value]   the best 3 for EXP from the town where she is, really tested, in seconds: with=all or with=Name,Name (else alone)  sort=e (or z, l = money)  n=3  h=8 (2 with friends)  far=1 (all towns)  also=Marduk,Requiem (kinds that are not on the map yet)  from=save (not the running state.json)
Options of hunt: at=harbor (without it: the town in the line of the save that says where she is)  sort=l (l money + luck, z sure money, e EXP)  until='until evening'  pick=1 (only the choice of prey where she is)  pin=HASH  delta=FILE (a newer save text; its numbers go first)
DIR = the folder and beginning of the file names, normally /mnt/project/claude_ . Guide: c3/README.md, "Less typing"."""
import sys, os, re, json, glob, io, copy, time, contextlib, subprocess, multiprocessing
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import rpg, save
WARP = {'prontera': {'geffen': 800, 'payon': 800, 'morroc': 1200, 'aldebaran': 1000}, 'payon': {'prontera': 800, 'geffen': 900}, 'morroc': {'prontera': 1200}, 'geffen': {'prontera': 800, 'payon': 900}, 'aldebaran': {'prontera': 1000}}  # price from where to where
here = lambda l: next((t for t in ('lutie', 'morroc', 'payon', 'geffen', 'alberta', 'izlude', 'aldebaran', 'prontera') if t in l.lower()), 'prontera')  # the town named in the line that says where she is
read = lambda d, n: open(d + n + '.md', encoding='utf8').read()
waiting = lambda d: 'Merge due: no' not in read(d, 'SAVE_DELTA').replace('**', '')  # a save that is not merged yet

def party(d):
    q = next((q for n in ('STATE', 'REF_WIDGETS_HUNT') if os.path.exists(d + n + '.md') for q in [re.search(r'```json\n(\{"new":\s*1.*?)\n```', read(d, n), re.S)] if q), None)
    if not q: raise ValueError('no block {"new":1,...} in STATE')
    return json.loads(q[1])

def load(d):
    P = party(d); json.dump(P, open('party.json', 'w', encoding='utf8'), ensure_ascii=False)
    rpg.main(['set', '@party.json'])
    bad, miss, note, n, now = save.check(read(d, 'CAMPAIGN'), P, None, save.weights())
    miss = [m for m in miss if not m.startswith('Zeny book')]
    for b in bad: print('WRONG  ' + b)
    for m in miss: print('NOT CHECKED  ' + m)
    print(f'save: {n} numbers compared, ' + (f'{len(bad)} WRONG' if bad else 'no mistake found') + (f', {len(miss)} NOT CHECKED' if miss else ''))
    if waiting(d): print('A SAVE IS WAITING in SAVE_DELTA: this check of the main file is from before it')
    elif not bad: json.dump({k: w for k, w in now.items() if w}, open(save.LAST, 'w', encoding='utf8'), ensure_ascii=False)

def skills(u):
    """rows for the map: single attacks, area attacks. What gear adds to one skill is counted in"""
    a = []; w = []
    for n, k in u.get('sk', {}).items():
        if 'p' not in k or k.get('el') or k.get('mag'): continue
        p = int(k['p'] * (100 + u.get('add', {}).get('Skill ' + n, 0)) / 100 + .5)
        if k.get('area'): w.append([n, p, k.get('n', 1), k['c']] + ([k['ar']] if k.get('ar') else []))
        else:
            x = {q: k[q] for q in ('acts', 'hx', 'top', 'ex') if q in k}; a.append([n, p, k.get('n', 1), k['c']] + ([x] if x else []))
    return a, w

def versus(u):  # more damage in percent, for the map: `More X`, and what counts for every shot (Dmg%)
    q = u.get('add', {}); v = {k[5:]: x for k, x in q.items() if k.startswith('More ')}
    if q.get('Dmg%'): v['ranged'] = round(((100 + v.get('ranged', 0)) * (100 + q['Dmg%']) / 100 - 100), 1)
    return v

def hunt(d, o):
    P = party(d); T = read(d, 'CAMPAIGN').replace('**', '')
    N = open(o['delta'], encoding='utf8').read().replace('**', '') if o.get('delta') else read(d, 'SAVE_DELTA').replace('**', '') if waiting(d) else ''
    first = lambda *rx: next((q[1] for r in rx for t in (N, T) for q in [re.search(r, t)] if q), None)
    h = P['hero']; rpg.auras([h]); x = rpg.derive(h); a, w = skills(h); at = o.get('at') or here(first(r'(Day \d+, (?:about )?\d[^\n]*)', r'([Dd]ay \d+[^\n]*)') or '')
    kc = dict(save.check(T, P)[4]['kills']); kc.update(save.check(N, P)[4]['kills'] if N else {})
    me = dict(atk=x['atk'], hit=x['hit'], aps=round(x['aps'] + x['more'] / 100, 2), ksp=h.get('ksp', 0), vs=versus(h), sk=a, spr=x['spr'], wsk=w)
    pa = []
    for u in P.get('party', []):
        rpg.auras([u]); y = rpg.derive(u); r = dict(n=u['n'], lv=u['lv'], r=u.get('r', 'fighter'))
        if r['r'] == 'support':
            b = {k: v for s in u.get('sk', {}).values() for k, v in (s.get('v') or {}).items()}
            r['up'] = {k: v for k, v in dict(atk=b.get('DEX', 0) + b.get('STR', 0) // 5, hit=b.get('DEX', 0), wk=b.get('Walk', 0)).items() if v}
        else:
            s, z = skills(u); r.update(atk=y['atk'], hit=y['hit'], aps=round(y['aps'] + y['more'] / 100, 2), sk=s, spr=y['spr']); r.update({'vs': versus(u)} if versus(u) else {}); r.update({'wsk': z} if z else {})
        pa.append(r)
    wings = sum(int(q) for l in T.splitlines() if re.match(r'\s*-\s*(Bag|[\w ]*[Ss]torage[^:]*):', l) for q in re.findall(r'(?<!Giant )(?<!Infinite )\bFly Wing (\d+)', l)); keep = re.search(r'Stock \+ store.*?Fly Wing (\d+)', T)
    jp = [['Fly Wing', dict(z=60, have=max(0, wings - (int(keep[1]) if keep else 0)))]] + ([['Teleport', {'sp': 10}]] if re.search(r'\bTeleport Lv \d', T) else [])
    D = dict(day=int(first(r'Day (\d+), (?:about )?\d', r'[Dd]ay (\d+)') or 1), at=at, lv=h['lv'], gm=save.I(first(r'Zeny:? ([\d,]+)z') or 0), hu=o.get('until', 'until evening'), tab='hunt', far=1, srt=o.get('sort', 'l'), me=me, ar=h.get('ar', []), jp=jp,
             kc={k: v for k, v in kc.items() if v >= 5}, pa=pa, t=[{'id': at}] + [dict(id=k, wp=v) for k, v in WARP.get(at, {}).items()])
    if o.get('pick'): D['pick'] = 1; [D.pop(k) for k in ('tab', 'far', 'srt')]; D['t'] = [{'id': at}]
    if N: print('note: a newer save text was found. Its Zeny and kills are used; level, arrows and gear come from the block, so check them', file=sys.stderr)
    j = re.sub(r'"([A-Za-z]\w*)":', r'\1:', json.dumps(D, ensure_ascii=False, separators=(',', ':'))); u = f"https://cdn.jsdelivr.net/gh/PureSorawit/LD_Proj@{o['pin']}/c3/"
    print(f'<div id="mp"></div><script src="{u}lib.js"></script><script src="{u}map.js"></script><script>(function r(n){{if(window.MP)MP({j});else if(n<100)setTimeout(()=>r(n+1),50);else document.getElementById(\'mp\').textContent=\'Widget did not load\'}})(0)</script>')

def js(code):  # what a piece of JavaScript gives, as data
    return json.loads(subprocess.run(['node', '-e', code], capture_output=True, text=True, timeout=30, check=True).stdout)
def rows(d):  # monster -> its table row; the files of the lands go before the list of met ones
    R = {}
    for f in sorted(glob.glob(d + 'LAND_*.md')) + [d + 'REF_MONSTERS.md']:
        for l in open(f, encoding='utf8'):
            c = [x.strip() for x in l.strip().strip('|').split('|')]
            if l.startswith('|') and len(c) >= 10 and re.fullmatch(r'\d+', c[1]) and re.search(r'\d', c[2]): R.setdefault(re.sub(r'\s*(★|\([^)]*\))', '', c[0]).strip(), l.strip()); R.setdefault(c[0].replace('★', '').strip(), l.strip())
    return R
def quiet(f, *a):  # runs f and returns what it printed
    o = io.StringIO()
    with contextlib.redirect_stdout(o): f(*a)
    return o.getvalue()

def crew(P, w): return copy.deepcopy(dict(P, party=[u for u in P.get('party', []) if u['n'] in w]))
def quiver(S, m):  # the arrows that hurt this kind most go first; types with only a few left stay out
    h = S['hero']; ar = [a for a in h.get('ar', []) if a[1] >= 200]
    if ar: b = rpg.Battle([rpg.live(h)], [rpg.clone(m)]); v = lambda a: b.raw(b.A[0], b.E[0], 100, a); h['ar'] = sorted(ar, key=lambda a: (-round(v(a) / max(map(v, ar)) * 20), -a[1]))
def guess(a):  # one kind, quickly: kills an hour, danger, EXP an hour
    P, w, row, x = a; rpg.R.seed(); S = crew(P, w); U = [S['hero']] + S['party']; rpg.auras(U); rpg.SEEN.clear(); m = rpg.mob(dict(row=row, **x)); quiver(S, m); Q = [rpg.live(u) for u in U]
    F = [u for u in Q if u.get('r') != 'support']; H = [u for u in Q if u.get('r') == 'support']; k = 0; g = 0
    for u in F:  # spread out: everybody hunts alone
        o = rpg.styles([u] + H, m)[0]; k += o[1]; g = max(g, o[2])
    k = min(k, rpg.limit(m)); return m['n'], k, g, k * m['exp'][0] * rpg.gapf(S['hero']['lv'], m['lv']) * rpg.party_share(Q)
def trial(a):  # one kind for real, h hours
    P, w, row, x, h, jump = a; rpg.R.seed(); S = crew(P, w); rpg.auras([S['hero']] + S['party']); rpg.SEEN.clear(); quiver(S, rpg.mob(dict(row=row, **x))); J = dict(mob=dict(row=row, **x), h=h, enc=0, stoprare=0, card=1, **({'with': w} if w else {}), **({'jump': {'sp': jump}} if jump else {}))
    t = quiet(rpg.hunt, S, J); q = re.search(r'^HR\((.*)\)$', t, re.M)
    if not q: return None
    r = json.loads(q[1]); c = {k: v for k, v, _ in r['cards']}; z = re.search(r'STOP: (.*?) after .*? \| (\d+) kills, (\d+) an hour.*lowest HP (.*)', t); y = re.search(r'STYLE [^:]*: ([^|]*?) \|', t)
    return dict(b=rpg_int(c['Base EXP']), j=rpg_int(c['Job EXP']), k=int(z[2]), kh=int(z[3]), low=z[4], how='Teleport, one by one' if jump else (y[1] if y else 'one by one'), stop='' if z[1] == 'time is over' else z[1], ar=[f'{n} {a - e:,} used, {e:,} left' for n, a, e, *_ in r['res'] if 'Arrow' in n])
rpg_int = lambda s: int(s.replace(',', ''))

def top(d, o):
    """the best places from the town where she is: a quick look at all, then a real test for the best ones"""
    t0 = time.time(); P = party(d); T = read(d, 'CAMPAIGN').replace('**', ''); N = read(d, 'SAVE_DELTA').replace('**', '') if waiting(d) else ''
    if os.path.exists(rpg.FILE) and o.get('from') != 'save':  # the running game goes before the last save
        S = json.load(open(rpg.FILE, encoding='utf8'))
        if S.get('hero', {}).get('n') == P['hero']['n'] and (S['hero']['lv'], S['hero']['exp']) >= (P['hero']['lv'], P['hero']['exp']): P = dict(P, hero=S['hero'], party=S.get('party', []))
    w = o.get('with', ''); w = [u['n'] for u in P.get('party', [])] if w == 'all' else [x for x in w.split(',') if x]; h = float(o.get('h', 8 if not w else 2)); n = int(o.get('n', 3))
    first = lambda *rx: next((q[1] for r in rx for t in (N, T) for q in [re.search(r, t)] if q), None)
    at = o.get('at') or here(first(r'(Day \d+, [^\n]*)', r'([Dd]ay \d+[^\n]*)') or '')
    M = js('let R;const MP=x=>{R=x};' + re.search(r'```js\n(MP\(\{.*?\}\))\n```', read(d, 'JOURNAL'), re.S)[1] + ';console.log(JSON.stringify(R.t))')
    try: L = js('global.window={};' + open(os.path.join(H, 'lib.js'), encoding='utf8').read() + ';console.log(JSON.stringify(window.C3.mo))')
    except Exception: L = {}
    kc = dict(save.check(T, P)[4]['kills']); kc.update(save.check(N, P)[4]['kills'] if N else {}); R = rows(d); C = []; no = []
    for t in M:
        if t['id'] != at and not o.get('far'): continue
        for p in t.get('p', []):
            for m in (p[3] if len(p) > 3 and p[3] else []):
                far = p[6] if len(p) > 6 else 0
                if len(m) > 2 and m[2] == 2 or far >= 1 and not o.get('far'): continue
                if m[0] not in R: no.append(m[0]); continue
                C.append((m[0], p[0] + (f", {t['n']}" if o.get('far') else '') + (' (half a day away)' if far else ''), p[4] if len(p) > 4 else '', dict(k=kc.get(m[0], 0), **({'sc': 1} if len(m) > 2 and m[2] == 1 else {}))))
    for m in [x for x in o.get('also', '').split(',') if x]: C.append((m, 'asked for', '', dict(k=kc.get(m, 0))))
    # one row for each kind: the best place of it (open before closed, many before few)
    B = {}
    for c in sorted(C, key=lambda c: (bool(c[2]), 'sc' in c[3])): B.setdefault(c[0], c)
    worth = lambda k: (lambda m: m['exp'][0] * rpg.gapf(P['hero']['lv'], m['lv']) + (3 * z(k) if money else 0))(rpg.mob(dict(row=R[k])))  # far too low ones are not even looked at
    tp = next((int(q[1]) for q in [re.search(r'\bTeleport Lv \d[^\n]*?(\d+) SP', T)] if q), 0) if not w else 0; z = lambda k: L.get(k, {}).get('z', 0) + (L.get(k, {}).get('zl', 0) if o.get('sort') == 'l' else 0); money = o.get('sort') in ('z', 'l')
    B = {k: B[k] for k in sorted(B, key=lambda k: -worth(k)) if worth(k) > 0}; E = [k for k in B if B[k][1] == 'asked for']; E = [k for k in B if k not in E][:max(1, n + (3 if not w else 1) - len(E))] + E; E += [k for k in B if k not in E and L.get(k, {}).get('g', 0) >= 6][:2]; low = [k for k in B if k not in E]; B = {k: B[k] for k in E}
    with multiprocessing.get_context('fork').Pool(os.cpu_count() or 2) as pool:
        G = dict(zip(B, pool.map(guess, [(P, w, R[k], B[k][3]) for k in B], chunksize=1)))
        ok = sorted([k for k in B if G[k][2] < 3], key=lambda k: -(G[k][1] * z(k) if money else G[k][3])); E = ok[:n]
        jobs = [(k, j) for k in E for j in ([0, tp] if tp else [0])]; X = pool.map(trial, [(P, w, R[k], B[k][3], h, j) for k, j in jobs], chunksize=1)
    best = {}
    early = {}
    for (k, j), x in zip(jobs, X):
        if x and x['stop']: early[k] = f"{x['how']} ended early in this test: {x['stop']}"
        if x and (k not in best or x['b'] > best[k]['b']): best[k] = x
    print(f"{P['hero']['n']} Lv {P['hero']['lv']}/{P['hero']['jlv']}, " + (('with ' + ', '.join(w)) if w else 'alone') + f", {h:g} hours, from {at}. One real test each, so about 5% up or down")
    for i, k in enumerate(sorted(best, key=lambda k: -(best[k]['k'] * z(k) if money else best[k]['b'])), 1):
        x = best[k]; print(f"{i}. {k}, {B[k][1]}" + (f" [CLOSED: {B[k][2]}]" if B[k][2] else '') + f" | base EXP {x['b']:,}, job EXP {x['j']:,} | {x['kh']} an hour, {x['how']} | lowest HP {x['low']}" + (f" | loot about {x['k'] * z(k):,.0f}z" if z(k) else '') + (' | ' + '; '.join(x['ar']) if x['ar'] else '') + (f" | ENDS EARLY: {x['stop']}" if x['stop'] else f' | {early[k]}' if k in early else ''))
    if len(ok) > n: print('less: ' + ', '.join(f"{k} ({G[k][3] * h:,.0f} base EXP, a guess)" for k in ok[n:]))
    if low: print('not looked at (little EXP): ' + ', '.join(low))
    bad = [k for k in B if G[k][2] == 3]
    if bad: print('too strong now: ' + ', '.join(bad))
    if no: print('no table row found: ' + ', '.join(sorted(set(no))))
    print(f'{time.time() - t0:.1f} seconds')

if __name__ == '__main__':
    v = sys.argv[1:]; o = dict(a.split('=', 1) for a in v[1:] if '=' in a); d = next((a for a in v[1:] if '=' not in a), '/mnt/project/claude_')
    if v[:1] == ['load']: load(d)
    elif v[:1] == ['top']: top(d, o)
    elif v[:1] == ['hunt']:
        if not o.get('pin'): o['pin'] = (re.search(r'Pinned commit: (\w{7,})', read(d, 'WIDGETS')) or [0, 'HASH'])[1]
        hunt(d, o)
    else: print(__doc__); sys.exit(2)
