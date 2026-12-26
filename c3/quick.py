#!/usr/bin/env python3
"""Saves typing: takes the numbers of a campaign out of its own files. It reads only, and never writes into them.
python3 quick.py load [DIR]                 party.json from the block in the files, rpg.py filled with it, and the save checked
python3 quick.py hunt [DIR] [option=value]  the finished call of the map window: where to hunt, best money first
Options of hunt: at=harbor (without it: the town in the line of the save that says where she is)  sort=l (l money + luck, z sure money, e EXP)  until='until evening'  pin=HASH  delta=FILE (a newer save text; its numbers go first)
DIR = the folder and beginning of the file names, normally /mnt/project/claude_ . Guide: c3/README.md, "Less typing"."""
import sys, os, re, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import rpg, save
WARP = {'prontera': {'geffen': 800, 'payon': 800, 'morroc': 1200}, 'payon': {'prontera': 800, 'geffen': 900}, 'morroc': {'prontera': 1200}, 'geffen': {'prontera': 800, 'payon': 900}}  # price from where to where
here = lambda l: next((t for t in ('morroc', 'payon', 'geffen', 'alberta', 'izlude', 'aldebaran', 'prontera') if t in l.lower()), 'prontera')  # the town named in the line that says where she is
read = lambda d, n: open(d + n + '.md', encoding='utf8').read()
waiting = lambda d: 'Merge due: no' not in read(d, 'SAVE_DELTA').replace('**', '')  # a save that is not merged yet

def party(d):
    q = re.search(r'```json\n(\{"new":\s*1.*?)\n```', read(d, 'REF_WIDGETS_HUNT'), re.S)
    if not q: raise ValueError('no block {"new":1,...} in REF_WIDGETS_HUNT')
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

def hunt(d, o):
    P = party(d); T = read(d, 'CAMPAIGN').replace('**', '')
    N = open(o['delta'], encoding='utf8').read().replace('**', '') if o.get('delta') else read(d, 'SAVE_DELTA').replace('**', '') if waiting(d) else ''
    first = lambda *rx: next((q[1] for r in rx for t in (N, T) for q in [re.search(r, t)] if q), None)
    h = P['hero']; rpg.auras([h]); x = rpg.derive(h); a, w = skills(h); at = o.get('at') or here(first(r'(Day \d+, about[^\n]*)', r'([Dd]ay \d+[^\n]*)') or '')
    kc = dict(save.check(T, P)[4]['kills']); kc.update(save.check(N, P)[4]['kills'] if N else {})
    me = dict(atk=x['atk'], hit=x['hit'], aps=round(x['aps'] + x['more'] / 100, 2), ksp=h.get('ksp', 0), vs={k[5:]: v for k, v in h.get('add', {}).items() if k.startswith('More ')}, sk=a, spr=x['spr'], wsk=w)
    pa = []
    for u in P.get('party', []):
        rpg.auras([u]); y = rpg.derive(u); r = dict(n=u['n'], lv=u['lv'], r=u.get('r', 'fighter'))
        if r['r'] == 'support':
            b = {k: v for s in u.get('sk', {}).values() for k, v in (s.get('v') or {}).items()}
            r['up'] = {k: v for k, v in dict(atk=b.get('DEX', 0) + b.get('STR', 0) // 5, hit=b.get('DEX', 0), wk=b.get('Walk', 0)).items() if v}
        else:
            s, z = skills(u); r.update(atk=y['atk'], hit=y['hit'], aps=round(y['aps'] + y['more'] / 100, 2), sk=s, spr=y['spr']); r.update({'wsk': z} if z else {})
        pa.append(r)
    wings = sum(int(q) for l in T.splitlines() if re.match(r'\s*-\s*(Bag|[\w ]*[Ss]torage[^:]*):', l) for q in re.findall(r'(?<!Giant )(?<!Infinite )\bFly Wing (\d+)', l)); keep = re.search(r'Stock \+ store.*?Fly Wing (\d+)', T)
    jp = [['Fly Wing', dict(z=60, have=max(0, wings - (int(keep[1]) if keep else 0)))]] + ([['Teleport', {'sp': 10}]] if re.search(r'\bTeleport Lv \d', T) else [])
    D = dict(day=int(first(r'Day (\d+), about', r'[Dd]ay (\d+)') or 1), at=at, lv=h['lv'], gm=save.I(first(r'Zeny:? ([\d,]+)z') or 0), hu=o.get('until', 'until evening'), tab='hunt', far=1, srt=o.get('sort', 'l'), me=me, ar=h.get('ar', []), jp=jp,
             kc={k: v for k, v in kc.items() if v >= 5}, pa=pa, t=[{'id': at}] + [dict(id=k, wp=v) for k, v in WARP.get(at, {}).items()])
    if N: print('note: a newer save text was found. Its Zeny and kills are used; level, arrows and gear come from the block, so check them', file=sys.stderr)
    j = re.sub(r'"([A-Za-z]\w*)":', r'\1:', json.dumps(D, ensure_ascii=False, separators=(',', ':'))); u = f"https://cdn.jsdelivr.net/gh/PureSorawit/LD_Proj@{o['pin']}/c3/"
    print(f'<div id="mp"></div><script src="{u}lib.js"></script><script src="{u}map.js"></script><script>(function r(n){{if(window.MP)MP({j});else if(n<100)setTimeout(()=>r(n+1),50);else document.getElementById(\'mp\').textContent=\'Widget did not load\'}})(0)</script>')

if __name__ == '__main__':
    v = sys.argv[1:]; o = dict(a.split('=', 1) for a in v[1:] if '=' in a); d = next((a for a in v[1:] if '=' not in a), '/mnt/project/claude_')
    if v[:1] == ['load']: load(d)
    elif v[:1] == ['hunt']:
        if not o.get('pin'): o['pin'] = (re.search(r'Pinned commit: (\w{7,})', read(d, 'WIDGETS')) or [0, 'HASH'])[1]
        hunt(d, o)
    else: print(__doc__); sys.exit(2)
