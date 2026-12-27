#!/usr/bin/env python3
"""Compares two versions of rpg.py with a real party: damage of a round, whole fights, a raid of ten, hunts.
python3 compare.py OLD/rpg.py NEW/rpg.py STATE.json FOLDER_WITH_MONSTER_ROWS   (foes.json, market.js, shop.js, lib.js beside each rpg.py)
STATE.json = {"hero": {...}, "party": [...]}: the hero shoots with "Double Strafe"; the first party member with r = support heals, the first one with "Bash" holds the boss."""
import sys, json, re, os, glob, shutil, subprocess, tempfile, importlib.util
if len(sys.argv) < 5: print(__doc__); sys.exit()
def load(p, nm): s = importlib.util.spec_from_file_location(nm, p); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
PO, PN = map(os.path.abspath, sys.argv[1:3]); old, new = load(PO, 'old'), load(PN, 'new'); S = json.load(open(sys.argv[3])); H = [S['hero']] + S['party']; rows = {}
for g in sorted(glob.glob(os.path.join(sys.argv[4], '*'))):
    if not re.search(r'LAND_|MONSTERS', g): continue
    for l in open(g, encoding='utf8'):
        c = [x.strip() for x in l.strip().strip('|').split('|')]
        if len(c) >= 10 and re.fullmatch(r'\d+', c[1]): rows[c[0].split(' (mini')[0].split(' (boss')[0]] = l.strip()
bash = next(u for u in H if 'Bash' in u.get('sk', {})); heal = next(u for u in H if u.get('r') == 'support'); bow2 = next((u for u in H[1:] if u.get('bow')), H[0])
def like(u, n, **k): u = old.clone(u); u.update(n=n, **k); u.pop('memory', None); u.pop('spark', None); return u
ten = [old.clone(u) for u in H] + [like(bash, 'Tank 1', lv=50), like(bash, 'Tank 2', lv=52), like(bow2, 'Bow 1'), like(bow2, 'Bow 2'), like(bow2, 'Bow 3'), like(heal, 'Healer 2', lv=50)]; TANK = ['Tank 1', 'Tank 2', bash['n']]
def dps(r, P, o, R0, N=60, group=1):
    """(damage, SP) a round against something that never dies"""
    t = sp = 0
    for _ in range(N):
        Q = [r.live(r.clone(P))]; Q[0].pop('memory', None); E = [r.mob({'row': rows['Minorous'], 'mv': []}) for _ in range(group)]
        for i, e in enumerate(E): e['x'].update(mhp=9 ** 9, atk=1); e['hp'] = 9 ** 9; e['step'] = 0; e['d'] = 15 + i % 3 if Q[0].get('bow') else 1
        r.fit(Q, E[0]); b = r.Battle(Q, E, None, 0); b.wide_ok = group > 1; s0 = Q[0]['sp'] = Q[0]['x']['msp']
        if R0 <= 6: Q[0]['x']['spr'] = 0
        for _ in range(R0): b.round({Q[0]['n']: o + '>' + E[0]['n']} if o else {})
        t += sum(9 ** 9 - e['hp'] for e in E) / R0; sp += (s0 - Q[0]['sp']) / R0
    return round(t / N), round(sp / N, 1)
def fight(r, n, P, N=30, boss=0, tank=(), plan=0, k=1, pots=6, mem=1, focus=0, cap=130):
    w = fa = rd = half = she = lo = 0
    for _ in range(N):
        Q = [r.live(r.clone(u)) for u in P]; big = {'asleep': 3, 'back': 50, 'away': {'every': 8, 'rd': 2}}
        E = [r.mob({'row': rows[n], **({'boss': 1} if boss else {}), **({'big': r.clone(big)} if plan else {})}) for _ in range(k)]
        for i, e in enumerate(E): e['d'] = 18 + i % 3; e['n'] += ' ' + 'ABCDEFGH'[i] if k > 1 else ''
        r.fit(Q, E[0]); b = r.Battle(Q, E, 18, 0); b.kite = 0 if boss else 1; b.wide_ok = k > 1 or boss; b.ready(); wh = [pots] * len(Q); ml = [1] * len(Q); down = set(); M = E[:k]
        for u in Q[1:] if boss else ():
            if u.get('bow') or u.get('r') == 'support': u['pos'] = -3 if u.get('r') == 'support' else 0
        while not b.over(1) and b.n < cap and any(e['hp'] > 0 for e in M):
            q = {}
            for i, u in enumerate(Q):
                if 0 < u['hp'] < u['x']['mhp'] * (.6 if boss else .5) and wh[i]: q[u['n']] = {'n': 'White Potion', 'hp': 325}; wh[i] -= 1
            T = next((t for t in tank if any(u['n'] == t and u['hp'] > 0 for u in Q)), None); act = {Q[0]['n']: ('Double Strafe>' if Q[0]['sp'] > 12 else 'shoot>') + M[0]['n']} if focus and M[0]['d'] < 28 else {}
            b.round(act, quick=q, over={e['n']: ({'t': T} if T else {}) for e in b.E}, spark=Q[0]['n'] if Q[0].get('spark', {'left': 1}).get('left', 0) <= 0 and (boss or b.n == 0) else None, memory=Q[0]['n'] if mem and 'memory' in Q[0] and b.n == (5 if boss else 2) else None)
            for i, u in enumerate(Q): ml[i] = min(ml[i], max(0, u['hp']) / u['x']['mhp'])
            down |= {u['n'] for u in Q if u['hp'] <= 0}
        w += all(e['hp'] <= 0 for e in M); fa += len(down); rd += b.n; half += sum(z <= .5 for z in ml); she += Q[0]['n'] in down; lo += ml[0]
    return f"won {100 * w / N:3.0f}%, hero falls {100 * she / N:3.0f}%, fallen {fa / N:3.1f}, under half {half / N:3.1f}, hero's lowest HP {100 * lo / N:3.0f}%, {rd / N:4.1f} rounds"
def hunt(p, n, P, N=4):
    ks = h = 0
    for _ in range(N):
        d = tempfile.mkdtemp(); [shutil.copy(f, d) for f in [p] + [os.path.join(os.path.dirname(p), x) for x in ('foes.json', 'market.js', 'shop.js', 'lib.js')] if os.path.exists(f)]; json.dump(S, open(d + '/state.json', 'w'))
        m = re.search(r'(\d+) kills, (\d+) an hour', subprocess.run([sys.executable, 'rpg.py', 'hunt', json.dumps({'mob': rows[n], 'h': 8, 'with': [u['n'] for u in P[1:]]})], cwd=d, capture_output=True, text=True).stdout); shutil.rmtree(d)
        if m: ks += int(m[1]); h += int(m[1]) / max(1, int(m[2]))
    return round(ks / h) if h else None
if __name__ == '__main__':
    for nm, u, o, g in (('hero, Double Strafe', H[0], 'Double Strafe', 1), ('hero, Arrow Shower on 6', H[0], 'Arrow Shower', 6), ('Bash', bash, 'Bash', 1)):
        print(f"{nm:26} 4 rounds (damage, SP): old {dps(old, u, o, 4, group=g)} new {dps(new, u, o, 4, group=g)}")
    for nm, u in (('hero', H[0]), ('Bash', bash), ('second bow', bow2)): print(f"{nm:26} alone, 60 rounds: old {dps(old, u, '', 60, 20)} new {dps(new, u, '', 60, 20)}")
    for n in ('Goblin Leader', 'Angeling', 'Deviling'):
        for lab, P in (('alone', H[:1]), ('party', H)): print(f'{n}, {lab}\n   old', fight(old, n, P, focus=1), '\n   new', fight(new, n, P, focus=1))
    for lab, a in (('ten, nobody holds it', (ten, 15, 1)), ('ten, held', (ten, 15, 1, TANK)), ('ten, held and the plan', (ten, 15, 1, TANK, 1)), ('party and the plan', (H, 15, 1, [bash['n']], 1))): print(f'Golden Thief Bug, {lab}\n   old', fight(old, 'Golden Thief Bug', *a), '\n   new', fight(new, 'Golden Thief Bug', *a))
    for n, P in (('Orc Warrior', H[:1]), ('Mummy', H[:1]), ('Requiem', H)): print(f'hunt {n}, {len(P)}: kills an hour old {hunt(PO, n, P)} new {hunt(PN, n, P)}')
