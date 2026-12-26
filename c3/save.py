#!/usr/bin/env python3
"""Checks the numbers of a save before it is stored. python3 save.py SAVE.md party.json
SAVE.md = the text of the save, party.json = the same block that rpg.py gets with "set @party.json".
It changes nothing. It reads the lines by their words (guide: c3/README.md, "Checking a save") and says WRONG for every sum that does not add up,
and NOT CHECKED for every line it could not find, so nothing passes in silence. The last good save of this chat is kept beside it (save_last.json) to compare."""
import sys, os, re, json, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import rpg
LAST = os.environ.get('SAVE_LAST', 'save_last.json')
FIRST = ('Novice', 'Swordman', 'Mage', 'Archer', 'Acolyte', 'Merchant', 'Thief')
FREE = {'Charge Arrow', 'Arrow Crafting', 'First Aid', 'Play Dead', 'Teleport'}  # skills that cost no skill point
CLASS = {'Swordman': 'Sword Mastery|Increase HP Recovery|Bash|Provoke|Magnum Break|Endure|Guard Stance', 'Mage': 'Fire Bolt|Cold Bolt|Lightning Bolt|Soul Strike|Thunderstorm|Fire Wall|Frost Diver|Burn the Candle|Sight|Increase SP Recovery',
         'Archer': "Owl's Eye|Vulture's Eye|Improve Concentration|Double Strafe|Arrow Shower|Pinning Shot|Trail Sense", 'Acolyte': 'Heal|Blessing|Increase AGI|Cure|Divine Protection|Angelus|Ruwach|Teleport|Pneuma|Aqua Benedicta|Shared Burden|Holy Light|Warp Portal',
         'Merchant': 'Enlarge Weight Limit|Discount|Overcharge|Pushcart|Vending|Item Appraisal|Coin Toss|Mammonite', 'Thief': 'Double Attack|Improve Dodge|Steal|Hiding|Envenom|Light Step|Detoxify'}  # what costs skill points, to count those of a companion
I = lambda s: int(str(s).replace(',', ''))
N = r'(-?\d[\d,]*)'
gained = lambda L: 48 + sum(x // 5 + 3 for x in range(1, L))
paid = lambda st: sum((x - 1) // 10 + 2 for v in st for x in range(1, v))

def weights():
    """name -> weight, from the goods and gear lists of market.js. Empty when node is missing"""
    try: t = subprocess.run(['node', os.path.join(H, 'market.js'), 'dump'], capture_output=True, text=True, timeout=30).stdout
    except Exception: return {}
    W = {}; part = ''
    for l in t.splitlines():
        if l.startswith('#'): part = l; continue
        c = l.split('|')
        try:
            if part == '#goods': W[re.sub(r' \(.*', '', c[1])] = float(c[3])
            elif part == '#gear': W[re.sub(r' \[\d\]', '', c[1])] = float(c[3])
        except (IndexError, ValueError): pass
    return W

def items(s):
    """'White Potion 5, Fly Wing 1,200 (a note), 2 Red Cards' -> {name: count}"""
    s = re.sub(r'\([^()]*\)', '', s); s = re.sub(r'(\d),(\d{3})(?!\d)', r'\1\2', s); D = {}
    for x in re.split(r'[,.]\s*', s):
        q = re.fullmatch(r'\s*(.+?) (\d+)\s*', x) or None
        if q: D[q[1].strip()] = D.get(q[1].strip(), 0) + int(q[2]); continue
        q = re.fullmatch(r'\s*(\d+) (.+?)\s*', x)
        if q: D[q[2].strip()] = D.get(q[2].strip(), 0) + int(q[1])
    return D

def check(text, P, last=None, W=None):
    """returns (wrong, missing, notes, number of checks, what to remember)"""
    T = text.replace('**', ''); bad = []; miss = []; note = []; n = 0; hero = P['hero']; now = {}
    def same(what, a, b, more=''):
        nonlocal n; n += 1
        if a != b: bad.append(f'{what}: the save says {a:,}, it should be {b:,}{more}' if isinstance(a, (int, float)) and isinstance(b, (int, float)) else f'{what}: the save says {a}, it should be {b}{more}')
    def find(what, rx, t, must=1):
        q = re.search(rx, t)
        if not q and must: miss.append(what)
        return q
    line = lambda start: next((l for l in T.splitlines() if re.match(r'\s*-?\s*' + start, l)), '')
    def person(u, t, who, main):
        L, J = u['lv'], u['jlv']; rpg.auras([u]); x = rpg.derive(u)
        for k, lv, need, e in (('Base', L, 200 * L * L, 'exp'), ('Job', J, 150 * J * J, 'jexp')):
            q = find(f'{who}{k} Lv and EXP', rf'{k} Lv (\d+) \(EXP {N}(?: / {N})?\)', t)
            if q:
                same(f'{who}{k} Lv', int(q[1]), lv, ' (party.json)'); same(f'{who}{k} EXP', I(q[2]), int(u.get(e, 0)), ' (party.json)')
                if q[3]: same(f'{who}{k} EXP needed', I(q[3]), need)
                if I(q[2]) >= need: bad.append(f'{who}{k} EXP {q[2]} is enough for the next level ({need:,})')
        return x
    # ---- the hero
    x = person(hero, T, '', 1); st, bon = hero['st'], hero.get('bon', {}); free = None
    s = line('Stats:') or line('Stats'); q = re.findall(r'(STR|AGI|VIT|INT|DEX|LUK) (\d+) \+ (\d+) = (\d+)', s)
    if len(q) == 6:
        for k, a, b, c in q:
            same(f'{k}, the sum', int(c), int(a) + int(b)); same(f'{k}, own points', int(a), st[rpg.STAT.index(k)], ' (party.json)'); same(f'{k}, bonus', int(b), bon.get(k, 0), ' (party.json)')
    else: miss.append('the six stats, written as "STR 3 + 2 = 5"')
    q = find('unspent stat points', r'(\d+) stat points?\b', re.sub(r'.*?[Uu]nspent', '', s) if 'nspent' in s else (re.search(r'[Uu]nspent:?[^\n]*', T) or [''])[0])
    if q: free = int(q[1]); same('unspent stat points', free, gained(hero['lv']) - paid(st), f" (Lv {hero['lv']} gave {gained(hero['lv'])}, {paid(st)} are spent)")
    for k, rx in (('HP', rf'\bHP {N} / {N}'), ('SP', rf'\bSP {N} / {N}')):
        q = find(k + ' now / max', rx, T)
        if q:
            same('max ' + k, I(q[2]), x['mhp' if k == 'HP' else 'msp'])
            if I(q[1]) > I(q[2]): bad.append(f'{k} {q[1]} is more than the maximum')
    s = line('ATK')
    for k, rx, v in (('ATK', rf'\bATK {N}', x['atk']), ('MATK', rf'\bMATK {N}', x['matk']), ('Hit', rf'\bHit {N}', x['hit']), ('Flee', rf'\bFlee {N}', x['flee'])):
        q = find(k, rx, s)
        if q: same(k, I(q[1]), v)
    q = find('Crit', r'\bCrit ([\d.]+)', s)
    if q: same('Crit', float(q[1].rstrip('.')), x['crit'])
    for k, a, b in (('DEF', x['hd'], x['sd']), ('MDEF', x['hm'], x['sm'])):
        q = find(k, rf'\b{k} (\d+) \+ (\d+)', s)
        if q: same(k, f'{q[1]} + {q[2]}', f'{a} + {b}')
    # ---- gear, skills, arrows, weight: only when the text has them
    s = line('Weapon:')
    if s:
        d = 0
        for q in re.finditer(r'(?<!M)DEF (\d+)(?: \+1 per (\d+) base levels = (\d+))?', s):
            v = int(q[1])
            if q[2]: v += hero['lv'] // int(q[2]); same(f'gear that grows, DEF {q[1]} +1 per {q[2]} levels', int(q[3]), v)
            d += v
        same('DEF of the worn gear added up', hero.get('hdef', 0), d, ' (hdef in party.json)')
        q = re.search(r'ATK ([\d +]+) = (\d+)', s)
        if q: same('weapon ATK, the sum', int(q[2]), sum(map(int, re.findall(r'\d+', q[1])))); same('weapon ATK', int(q[2]), hero.get('watk', 0), ' (party.json)')
    else: note.append('no gear line ("Weapon: ...") in this text, so DEF was only compared with party.json')
    q = re.search(r'(\d+) skill points so far \((\d+) from job levels, (\d+) for deeds\)', T); s = line(re.escape(hero.get('job', '-')) + ':'); f = re.search(r'(\d+) skill points?\b(?! so far)', (re.search(r'[Uu]nspent:?[^\n]*', T) or [''])[0])
    if q:
        same('skill points, the sum', int(q[1]), int(q[2]) + int(q[3]))
        if hero.get('job') in FIRST[1:]: same('skill points from job levels', int(q[2]), hero['jlv'] - 1)
        else: note.append('second job: the skill points from job levels are not compared')
        sk = {re.sub(r'^.*[,:] ', '', a).strip(): int(b) for a, b in re.findall(r"([A-Z][\w' ]+?) Lv (\d+)", re.sub(r'\([^()]*\)', '', s))}
        if sk and f: same('skill points spent and left', sum(v for k, v in sk.items() if k not in FREE) + int(f[1]), int(q[1]), ' (all skill levels added up)')
    ar = {re.sub(r'^Arrow of | Arrow$', '', a[0]): a[1] for a in hero.get('ar', [])}; s = line('Arrows:')
    if s:
        t = items(re.sub(r'\. ATK.*', '', s.split(':', 1)[1])); now['arrows'] = t
        for k, v in ar.items(): same(f'arrows, {k}', t.get(k, 0), v, ' (party.json)')
        for k in t:
            if k not in ar: bad.append(f'arrows, {k}: in the save, but not in party.json')
    elif ar: miss.append('Arrows')
    q = find('carry weight', rf'Carry:? (?:about )?{N} / {N}', T); cap = sum(I(v) for v in re.findall(rf'\bcarry \+{N}', T))
    if q:
        if cap: same('the most that can be carried', I(q[2]), 2000 + 30 * x['s']['STR'] + cap, f' (2,000 + 30 a point of STR + {cap:,} from skills)')
        else: note.append('no "carry +N" in this text, so the most that can be carried was not compared')
        if I(q[1]) > I(q[2]): bad.append(f'carries {q[1]}, more than {q[2]}')
    for k, a in (('bag', 'Bag:'), ('storage', r'[\w ]*[Ss]torage[^:]*:')):
        s = line(a)
        if s: now[k] = items(s.split(':', 1)[1])
    if q and now.get('bag') and W:
        W = {**W, **{k.strip(): float(w) for k, w in re.findall(r'([A-Z][^,.()\d]*?) \d+ \(weight (\d+)\)', line('Bag:'))}}; known = {k: v for k, v in now['bag'].items() if k in W}; w = sum(W[k] * v for k, v in known.items())
        if w > I(q[1]) + 5: n += 1; bad.append(f'weight: the known things in the bag alone weigh {w:,.0f}, the save says {q[1]} in all')
        else: n += 1; note.append(f'the {len(known)} kinds in the bag whose weight is known weigh {w:,.0f} of {q[1]}; the rest is gear and ' + (', '.join(k for k in now['bag'] if k not in W) or 'nothing else'))
    # ---- money
    q = find('Zeny', rf'Zeny:? {N}z', T)
    if q:
        now['zeny'] = z = I(q[1]); b = line('Zeny book:')
        if b:
            t = re.sub(r'\([^()]*\)', '', b.split(':', 1)[1]).replace('\u2212', '-').replace('\u2013', '-'); a = re.match(rf'\s*{N}', t); e = re.search(rf'= {N}z?\s*\.?\s*$', t)
            if not a or not e: miss.append('Zeny book: it must begin with the old amount and end with "= new amount"')
            else:
                m = sum(I(v) if g == '+' else -I(v) for g, v in re.findall(r'(?<=[\s,;])([+-])(\d[\d,]*)', t[a.end():e.start()]))
                same('Zeny book, the sum', I(e[1]), I(a[1]) + m); same('Zeny and the end of the book', z, I(e[1]))
                if last and 'zeny' in last: same('Zeny book, the old amount', I(a[1]), last['zeny'], ' (the last save of this chat)')
        elif not last or last.get('zeny') != z: miss.append('Zeny book: 1,000 -200 (warp) +50 (loot) = 850')
    # ---- companions: only who stands in the text
    for u in P.get('party', []):
        s = line(r'(?:' + re.escape(u['n']) + r')\b'); w = u['n'] + ', '
        if not s: note.append(f"{u['n']} is not in this text"); continue
        x = person(u, s, w, 0); q = {k: int(v) for k, v in re.findall(r'\b(STR|AGI|VIT|INT|DEX|LUK) (\d+)', s.split('Max HP')[0])}
        for k, v in q.items(): same(w + k, v, u['st'][rpg.STAT.index(k)], ' (party.json)')
        q = find(w + 'unspent', r'unspent (\d+)', s)
        if q: same(w + 'unspent stat points', int(q[1]), gained(u['lv']) - paid(u['st']), f" (Lv {u['lv']} gave {gained(u['lv'])}, {paid(u['st'])} are spent)")
        q = find(w + 'Max HP', rf'Max HP {N}', s)
        if q: same(w + 'Max HP', I(q[1]), x['mhp'])
        if u.get('job') in CLASS:
            k = re.findall(r'(' + CLASS[u['job']] + r') Lv (\d+)', s); q = re.search(r'(\d+) skill points? (?:free|left|unspent)', s); a = sum(int(v) for v in dict(k).values()); f = int(q[1]) if q else 0
            if k: same(w + 'skill points spent and free', a + f, u['jlv'] - 1, f' ({a} in skills, {f} written as "N skill points free")')
    # ---- what may have been forgotten: points that could be spent, empty slots, money nobody wrote down, gear nobody looked at
    q = re.search(r'\bDay (\d+), (?:about )?\d', T) or re.search(r'\b[Dd]ay (\d+)', T); day = int(q[1]) if q else 0
    for u in P.get('party', []):
        s = line(r'(?:' + re.escape(u['n']) + r')\b'); L = []
        if not s: continue
        free = gained(u['lv']) - paid(u['st']); i = max(range(6), key=lambda i: u['st'][i]); up = list(u['st']); up[i] += 1; c = paid(up) - paid(u['st'])
        if free >= c: L.append(f'{free} stat points are free, {rpg.STAT[i]} {up[i]} costs only {c}')
        q = re.search(r'(\d+) skill points? (?:free|left|unspent)', s)
        if q and int(q[1]): L.append(f'{q[1]} skill points are free')
        if re.search(r'empty', s): L.append('a card slot is empty')
        if not re.search(r'[\d,]+z\b', s): L.append('no Zeny written')
        q = re.search(r'[Gg]ear looked at:? day (\d+)', s)
        if not q: L.append('no "gear looked at: day N"')
        elif day - int(q[1]) > 7: L.append(f'gear last looked at on day {q[1]}')
        if L: note.append(f"LOOK AT {u['n']}: " + '; '.join(L))
    # ---- against the last good save of this chat
    s = ' '.join(l for l in T.splitlines() if re.match(r'\s*-?\s*(?:[\d,]+ reached|Below|Kills)', l)); now['kills'] = {k: I(v) for k, v in re.findall(r"([A-Z][A-Za-z' ]+?) (\d[\d,]*\d|\d)(?=[ ,.(]|$)", re.sub(r'\([^()]*\)', '', s))}
    now['lv'] = [hero['lv'], hero['jlv'], int(hero.get('exp', 0)), int(hero.get('jexp', 0))]
    if last:
        for k, v in last.get('kills', {}).items():
            if k in now['kills'] and now['kills'][k] < v: bad.append(f"kills, {k}: {now['kills'][k]:,}, but the last save had {v:,}")
        a, b = last.get('lv', now['lv']), now['lv']
        if (b[0], b[2]) < (a[0], a[2]) or (b[1], b[3]) < (a[1], a[3]): bad.append(f'level or EXP went down: {a} -> {b} (only right after a death)')
        for k in ('bag', 'storage', 'arrows'):
            if k in now and k in last:
                c = [f'{i} {last[k].get(i, 0):,} -> {now[k].get(i, 0):,}' for i in sorted(set(last[k]) | set(now[k])) if last[k].get(i, 0) != now[k].get(i, 0)]
                if c: note.append(f'{k}, changed: ' + ', '.join(c))
    return bad, miss, note, n, now

def main(v):
    if len(v) < 2: print(__doc__); return 2
    text = open(v[0], encoding='utf8').read(); P = json.load(open(v[1], encoding='utf8'))
    last = json.load(open(LAST, encoding='utf8')) if os.path.exists(LAST) else None
    bad, miss, note, n, now = check(text, P, last, weights())
    for b in bad: print('WRONG  ' + b)
    for m in miss: print('NOT CHECKED, line not found  ' + m)
    for t in sorted(note, key=lambda t: not t.startswith('LOOK')): print('note  ' + t)
    print(f'{n} numbers compared: ' + (f'{len(bad)} WRONG' if bad else 'no mistake found') + (f', {len(miss)} NOT CHECKED' if miss else '') + ('' if bad or miss else '. ALL OK') + (f', {k} companions to look at' if (k := sum(t.startswith('LOOK') for t in note)) else ''))
    if not bad:
        with open(LAST, 'w', encoding='utf8') as f: json.dump({**(last or {}), **{k: w for k, w in now.items() if w}}, f, ensure_ascii=False)
    return 1 if bad else 2 if miss else 0
if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
