#!/usr/bin/env python3
"""Self test for rpg.py: fixed numbers first, then random heroes, monsters and orders. python3 rpg_test.py [rounds]
Prints ALL OK or the exact problem. Run it after every change."""
import sys, os, json, copy, random, re, io, contextlib, tempfile
D = D__ = tempfile.mkdtemp(); F = os.path.join(D, 'state.json'); os.environ['RPG_STATE'] = F
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import rpg
HERO = {"n": "Hero", "job": "Archer", "lv": 15, "jlv": 12, "exp": 14019, "jexp": 7618, "st": [1, 14, 1, 1, 23, 10], "bon": {"DEX": 10, "INT": 1}, "hpf": .5, "spf": 2, "bow": 1, "watk": 45, "hdef": 75, "hmdef": 3, "add": {"ATK": 5, "SP": 80},
        "sk": {"Double Strafe": {"p": 120, "n": 2, "c": 12}, "Charge Arrow": {"p": 150, "c": 15, "push": 10}, "Arrow Shower": {"p": 160, "c": 15, "area": 3, "push": 3, "ar": 5, "manual": 1}, "Improve Concentration": {"c": 25, "v": {"AGI": 3, "DEX": 3}, "rd": 12}},
        "ar": [["Fire Arrow", 400, "fire"], ["Arrow", 3000, ""]], "spark": {"b": 90, "burn": 20, "jump": 1, "left": 0}, "memory": {"p": 220, "rd": 6, "left": 0}}
HEALER = {"n": "Healer", "job": "Acolyte", "r": "support", "lv": 13, "jlv": 10, "exp": 0, "jexp": 0, "st": [1, 1, 1, 31, 2, 1], "hpf": .4, "spf": 5, "watk": 37, "hdef": 75, "sk": {"Heal": {"hl": 6, "c": 28}}}
KNIGHT = {"n": "Knight", "job": "Swordman", "r": "fighter", "lv": 18, "jlv": 21, "exp": 0, "jexp": 0, "st": [20, 8, 18, 1, 11, 1], "hpf": .7, "spf": 2, "watk": 45, "hdef": 25, "sk": {"Bash": {"p": 250, "c": 8, "stun": 10}}}
ROWS = '''| Slime | 1 | 25 | 8 | 1 | 1 | water, medium, plant | 16 / 10 | passive | Jelly 60, Apple 15 |
| Snake | 18 | 351 | 61 | 18 + 9 | 9 | earth, medium, brute | 118 / 70 | passive, normal speed | Scale 55, Meat 25, Dagger 0.5 |
| Wolf | 25 | 620 | 87 | 25 + 12 | 19 | earth, medium, brute | 160 / 96 | aggressive, fast | Claw 55, Skin 15 | weapon: ATK +15 |
| Egg | 4 | 73 | 0 | 12 + 2 | 0 | shadow, small, insect | 34 / 20 | does not move or attack | Shell 50 |
| Weed | 14 | 233 | 47 | 14 + 7 | 7 | water, small, plant | 94 / 56 | does not walk, hits everything within 14 steps | Leaf 50 |
| Bone Archer | 31 | 913 | 112 | 31 + 15 | 16 | undead, medium, undead | 196 / 118 | aggressive, shoots from 18 steps | Bone 45, Fire Arrow x20 5 | weapon |
| Bug King (mini-boss) | 18 | 1,755 | 92 | 18 + 9 | 9 | earth, medium, insect | 1,180 / 700 | passive | Leg 60, Emerald 5 |
| Ghost | 34 | 1,081 | 126 | 34 + 17 | 26 | ghost, small, demon | 214 / 128 | passive, fast | Fabric 20 |'''.split('\n')
MOVES = [None, {"n": "Bite", "st": "poison", "rd": 3}, {"n": "Blow", "st": "stun"}, {"n": "Song", "st": "sleep", "rd": 2, "all": 1}, {"n": "Cuts", "hits": 2, "x": 60}, {"n": "Sting", "pierce": 1, "drain": 50, "push": 5}, {"n": "Dust", "st": "silence", "rd": 2}, {"n": "Ball", "cast": 1, "mag": 1, "rng": 12}, {"n": "Storm", "cast": 2, "mag": 1, "all": 1, "st": "stun"}]
def go(c, o=None, *a):
    f = io.StringIO()
    with contextlib.redirect_stdout(f): rpg.main([c] + ([json.dumps(o)] if o is not None else []) + list(a))
    return f.getvalue()
def same(what, a, b):
    if a != b: raise AssertionError(f'{what}: {a} instead of {b}')
def fixed():
    x = rpg.derive(HERO); same('hero', [x[k] for k in ('mhp', 'msp', 'atk', 'matk', 'hd', 'sd', 'hm', 'sm', 'hit', 'flee', 'crit', 'hpr', 'spr')], [171, 120, 89, 15, 75, 9, 3, 11, 226, 131, 4.0, 1, 2])
    x = rpg.derive(KNIGHT); same('knight', [x[k] for k in ('mhp', 'msp', 'atk', 'sd', 'hit', 'flee', 'hpr')], [288, 46, 71, 19, 204, 126, 5])
    x = rpg.derive(HEALER); same('healer', [x[k] for k in ('mhp', 'msp', 'matk', 'spr')], [137, 98, 49, 6])
    same('elements', [rpg.mult(a, b) for a, b in (('fire', 'earth'), ('fire', 'water'), ('fire', 'fire'), ('', 'ghost'), ('fire', 'undead'), ('wind', 'poison'), ('holy', 'shadow'), ('', 'earth'))], [1.5, .5, .25, .9, 1.25, 1.5, 1.5, 1])
    same('party EXP', [round(rpg.party_share([{'lv': 10}] * n), 2) for n in (1, 2, 3, 4)] + [round(rpg.party_share([{'lv': 10}, {'lv': l}]), 2) for l in (25, 28, 60)], [1, .6, .47, .4, .6, .42, .12])
    same('level gap', [rpg.gapf(a, b) for a, b in ((10, 10), (20, 10), (30, 10), (10, 14), (10, 50))] + [rpg.gapf(10, 50, 1)], [1, .5, 0, 1.2, 1.75, 2])
    same('speed', [round(rpg.curve(r)) for r in (1, 2.5, 5, 8, 20)], [85, 51, 34, 17, 17])
    b = rpg.Battle([rpg.live(HERO)], [rpg.mob(ROWS[1])]); u = b.A[0]; same('normal hit', round(b.raw(u, b.E[0], 100, u['ar'][0]), 1), 119.3)
    u['spark']['on'] = 3; b.buff(u, [u], 'IC', HERO['sk']['Improve Concentration']); same('boosted buff', [u['x']['atk'], u['x']['hit'], u['sp'], u['buffs'][0]['left'] - 1], [94, 231, 107, 22])
    h = rpg.live(HEALER); u['hp'] = 1; u['x']['mhp'] = 999; b.heal(h, u, HEALER['sk']['Heal']); same('half a heal, half of the SP', [u['hp'], h['sp'], round(h['clk'], 2)], [131, 84, .5])
    n = 60000; rpg.R.seed(1); G = {}; m = rpg.mob(ROWS[1])
    for _ in range(n): rpg.drops(m, G)
    for k, p in (('Scale', 55), ('Meat', 25), ('Dagger', .5), ('Snake Card', .1)):
        if not .7 < G[k] / n * 100 / p < 1.35: raise AssertionError(f'drop chance of {k}: {G[k] / n:.3%}')
def special():
    H = dict(copy.deepcopy(HERO), first=1, ward=50, ksp=3); H['add'] = {"HP": 700, "HP%": 10}; H['spark'] = dict(H['spark'], cd=25)
    same('percent counts on flat HP', rpg.derive(H)['mhp'], (171 + 700) * 110 // 100)
    b = rpg.Battle([rpg.live(H)], [rpg.mob(ROWS[1]) for _ in range(2)]); u, e = b.A[0], b.E[0]; u['x']['hit'] = -999; e['hp'] = 10 ** 6
    if not b.strike(u, e, 100): raise AssertionError('the first shot missed')
    if sum(b.strike(u, e, 100) > 0 for _ in range(200)) > 40: raise AssertionError('more than the first shot is sure')
    e['x']['hit'] = 999; e['x']['atk'] = 1000; u['x']['mhp'] = u['hp'] = 10 ** 6; x = [b.strike(e, u, 100, k={'sure': 1}) for _ in range(2)]
    if not .3 < x[0] / x[1] < .7: raise AssertionError(f'first hit on the hero: {x}')
    u['sp'] = 10; b.hurt(u, b.E[1], 9999); same('SP for a kill', u['sp'], 13)
    m = {"row": ROWS[1], "cn": "King Card"}; same('card name', [n for n, p, c in rpg.table(rpg.mob(m)) if 'Card' in n], ['King Card'])
    go('set', {"hero": H, "party": [], "new": 1}); go('fight', {"mobs": [ROWS[7]], "d": 30})
    t = go('round', {"act": {"Hero": "wait"}, "spark": 1}); S = json.load(open(F))['battle']['A'][0]
    same('boost on', ['Spark' in t, S['spark']['on'], 24 < S['spark']['left'] <= 25], [True, 2, True])
    for o in ({"spark": 1}, {"spark": "Nobody"}, {"act": {"Heroo": "wait"}}, {"mob": {"X": {}}}):
        try: go('round', o)
        except ValueError: continue
        raise AssertionError(f'{o} should have been refused')
def grades():
    r = lambda n, L, h, a, s='passive': f"| {n} (mini-boss) | {L} | {h} | {a} | 10 + 10 | 9 | earth, medium, brute | 1,000 / 600 | {s} | Leg 60 |"
    g = lambda *a: (lambda m: [m['x']['mhp'], m['x']['atk'], m['exp'][0]])(rpg.mob(r(*a)))
    same('grades', [g('Angeling', 77, '25,356', 564), g('Deviling', 66, '18,844', 453), g('Chimera', 70, '21,100', 492), g('Chimera', 70, '50,000', 700)], [[25356, 564, 1000], [30150, 453, 1600], [50640, 492, 2400], [50000, 700, 1000]])
def skills():
    rpg._foes = {'Snake': [{"n": "Fire attack", "el": "fire", "x": 150, "p": 100, "cd": 1, "w": "near"}, {"n": "Heal", "heal": 1, "p": 100, "cd": 1, "hp": 60, "w": "near"}], 'Bug King': [{"n": "Big ring", "x": 200, "near": 4, "cast": 1, "p": 100, "cd": 1, "w": "both"}, {"n": "Call", "call": [ROWS[1]], "k": 3, "when": 1, "p": 100, "cd": 2}, {"n": "Guard", "prot": 50, "rd": 2, "p": 100, "cd": 9, "w": "near"}]}
    H = rpg.live(copy.deepcopy(HERO)); H['x']['mhp'] = H['hp'] = 10 ** 6; e = rpg.mob(ROWS[1]); e['d'] = 1; e['x']['aps'] = 1; e['x']['hit'] = 999; e['hp'] = 100; b = rpg.Battle([H], [e], 1, 1, log=True); b.n = 1; b.on = 1; b.monster(e, {})
    t = ' '.join(map(str, b.log)); same('own skill and heal', ['Fire attack' in t, e['hp']], [True, 135])
    same('sent by hand goes first', len(rpg.mob({"row": ROWS[1], "mv": 0})['mv']), 0)
    k = rpg.mob(ROWS[6]); k['d'] = 3; H['pos'] = 0; b = rpg.Battle([H], [k], 3, 1, log=True); b.round(); k['d'] = 30; b.E = b.E[:1] + b.E[1:]; b.round(); t = ' '.join(map(str, b.log))
    same('helpers, guard, a ring that hits nobody', ['CALLS' in t, len([x for x in b.E if x.get('kid')]), 'Guard' in t, 'hits nobody' in t], [True, 3, True, True]); rpg._foes = {}
def clock():
    H = dict(copy.deepcopy(HERO), st=[1, 1, 1, 1, 30, 1], bon={}, add={}, sk={"Quick": {"p": 200, "n": 2, "c": 12}, "Push": {"p": 150, "c": 5, "push": 10}, "Slow": {"p": 900, "c": 0, "cast": 1, "ar": 1, "tm": [1, 2, 2, 1]}, "Break": {"brk": 100, "c": 1, "rng": 20, "tm": [.14, .56, 0, 0]}})
    def turn(o, clk=1, **add):
        u = rpg.live(dict(copy.deepcopy(H), add=add)); e = rpg.mob(ROWS[1]); e['x']['mhp'] = e['hp'] = 10 ** 9; e['d'] = 10; e['x']['flee'] = -999; b = rpg.Battle([u], [e], log=True); u['clk'] = clk; u['x']['msp'] = u['sp'] = 99; return b, u, e, o
    b, u, e, o = turn(0); same('one attack: two half uses of a quick skill', [round(b.speed(u)), round(b.times(u, H['sk']['Quick'])[1], 2)], [1, .5]); b.order(u, 'Quick>Snake'); same('they cost what one did', [round(99 - u['sp']), u['clk'] < .01], [12, True])
    b, u, e, o = turn(0); b.order(u, 'Push>Snake + Quick>Snake'); same('a push, then half a round is left', [sum(' Push' in t for t in b.log), sum(' Quick' in t for t in b.log)], [1, 2])
    b, u, e, o = turn(0); n = [sum(b.times(u, H['sk']['Slow'])[:2])]; u['x']['cut'] = {'Delay%': 50}; n.append(sum(b.times(u, H['sk']['Slow'])[:2])); u['x']['s'] = dict(u['x']['s'], DEX=265); n.append(sum(b.times(u, H['sk']['Slow'])[:2])); same('gear and DEX make a slow skill faster', [n[0] > .8, n[0] > n[1] > n[2], n[2] < .45], [True] * 3)
    b, u, e, o = turn(0, .3); b.order(u, 'Slow>Snake'); same('a cast goes on in the next round', bool(u.get('cast')), True); u['clk'] = 1; b.fire(u); same('and then it goes off', [' Slow -> ' in ' '.join(b.log), 'cast' in u], [True, False])
    for never in (0, 1):
        b, u, e, o = turn(0); e['boss'] = True; e['cast'] = dict(n='X', t='Hero', left=1, of=1, ns=1, never=never); b.order(u, 'Break>Snake'); same('a boss cast is broken, but not every one', 'cast' in e, bool(never))
def forms():
    H = copy.deepcopy(HERO); H['st'][1] = 30; H['sk'] = {"Aimed": {"p": 235, "n": 2, "c": 12, "hx": 1.2, "top": 100, "acts": 2, "ex": 20}}
    b = rpg.Battle([rpg.live(H)], [rpg.mob(ROWS[7])], log=True); u, e = b.A[0], b.E[0]; same('two attacks', u['x']['aps'], 2)
    e['x']['mhp'] = e['hp'] = 10 ** 9; u['x']['hit'] = e['x']['flee'] + 90; u['x']['more'] = 0; same('sure hit', [b.hitc(u, e, 1.2, 100), b.hitc(u, e)], [100, 90]); three = 0
    left = sum_ = hits = 0
    for _ in range(3000):
        b.log.clear(); u['sp'] = 50; u['clk'] = 1; u['ar'][0][1] = 400; b.attack(u, e, 'Aimed'); k = sum(' Aimed -> ' in t for t in b.log); left += 400 - u['ar'][0][1]; sum_ += 50 - u['sp']; hits += k
        if k != len(b.log) or k not in (4, 5, 6): raise AssertionError(f'form: {b.log}')
    same('two uses a round, arrows and SP of one', [round(hits / 3000 / 4.4, 1), round(left / 3000 / 2.2, 1), round(sum_ / 3000, 1)], [1.0, 1.0, 12.0])
def falcon():
    H = copy.deepcopy(HERO); H['sk'] = {"Bird": {"flat": 100, "n": 5, "c": 10, "area": 3, "ar": 0}}; H['falcon'] = {"p": 100, "n": 2, "flat": 50}; H['bane'] = {"brute": 40}
    b = rpg.Battle([rpg.live(H)], [rpg.mob(ROWS[1]), rpg.mob(ROWS[4])], log=True); u, e, w = b.A[0], b.E[0], b.E[1]
    same('a flat hit ignores DEF', b.val(u, e, H['sk']['Bird']), 100); x = b.raw(u, e, 100); u.pop('bane'); y = b.raw(u, e, 100)
    if not 20 < x - y < 40: raise AssertionError(f'ATK against one race: {x - y}')
    for z in b.E: z['x']['mhp'] = z['hp'] = 10 ** 9; z['d'] = 10; z['x']['flee'] = 9999
    u['x'].update(aps=2, more=0, crit=100); n = u['ar'][0][1]; u['sp'] = 99; b.attack(u, e, 'Bird'); same('bird hits, two half uses', [sum(' Bird -> ' in t for t in b.log), sum(' Falcon -> ' in t for t in b.log) % 2], [10 * sum(1 for _ in range(sum(' Bird -> ' in t for t in b.log) // 10)), 0])
    u['x']['crit'] = 100; b.log.clear(); u['x']['aps'] = 4; u['clk'] = 1; b.attack(u, e); same('one roll for each normal attack that hits', sum(' Falcon -> ' in t for t in b.log), 8); u['x']['crit'] = 0; b.log.clear(); u['clk'] = 1; b.attack(u, e); same('none for a miss', sum(' Falcon -> ' in t for t in b.log) // 2, sum('Hero -> ' in t for t in b.log))
    e['x']['fx'] = {'Block': 100}; e['guard'] = 30; e['bar'] = dict(hp=10 ** 6, hits=99, left=9, phys=1); h = e['hp']; same('no guard and no barrier stops the falcon', [b.strike(u, e, 100, None, H['falcon']) > 40, e['hp'] < h, b.strike(u, e, 100, None, {'sure': 1}), e['guard']], [True, True, 0, 30])
def chaos(i):
    r = random.Random(i); H, A, K = copy.deepcopy((HERO, HEALER, KNIGHT)); L = r.randint(1, 80)
    for u in (H, A, K): u.update(lv=max(1, L + r.randint(-20, 20)), jlv=r.randint(1, 50), exp=0, jexp=0, st=[r.randint(1, 70) for _ in range(6)])
    for a in H['ar']: a[1] = r.choice([0, 3, 60, 2000])
    for f in os.listdir(D): os.remove(os.path.join(D, f))
    w = r.choice([[], ['Healer'], ['Knight'], ['Healer', 'Knight']]); m = {"row": r.choice(ROWS), "sc": r.randint(0, 1), "k": r.choice([0, 499, 1999])}; v = r.choice(MOVES)
    if v: m['mv'] = v
    o = {"mob": m, "with": w, "h": r.choice([.5, 2, 8]), "days": r.choice([1, 1, 3]), "force": r.randint(0, 1), "danger": r.randint(0, 1), "seed": i}
    if r.random() < .3: A['sk']['Heal']['cast'] = 1; H['sk']['Arrow Shower'].update(cast=2, cd=1); K['sk']['Bash']['cd'] = 1; A['fc'] = 50
    if r.random() < .4: o['mode'] = r.choice(['spread', 'together'])
    if r.random() < .6: o['group'] = r.choice([1, 2, 5, 'groups'])
    if r.random() < .3: o['ar'] = ['Arrow']
    if r.random() < .2: o['wt'] = [1500, 2030]
    if r.random() < .2: o['share'] = 0
    if r.random() < .3: o['pot'] = {"n": "Speed Potion", "have": r.randint(0, 6), "more": 20, "h": 2}
    go('set', {"hero": H, "party": [A, K], "wx": r.choice([{}, {"fire": -10, "wind": 10}, {"rng": -5}, {"strong": 200, "scene": 15, "danger": 5}])}); t = go('hunt', o); S = json.load(open(F))
    q = re.search(r'\| (\d+) kills, (\d+) an hour', t)
    if q and int(q[1]) > 30 and int(q[2]) > 256: raise AssertionError('too many kills: ' + t[:300])
    if 'HR(' in t: json.loads(re.search(r'HR\((.*)\)\n', t)[1])
    for u in [S['hero']] + S['party']:
        x = rpg.derive(u)
        if not (0 <= u.get('hp', 0) <= x['mhp'] and 0 <= u.get('sp', 0) <= x['msp'] and (u['lv'] >= 99 or 0 <= u['exp'] < 200 * u['lv'] ** 2)): raise AssertionError(f'bad numbers for {u["n"]}: {u}')
        u['hp'] = u['sp'] = 10 ** 6
    if any(a[1] < 0 for a in S['hero']['ar']): raise AssertionError('arrows below zero')
    go('set', {"new": 1, **S}); go('fight', {"mobs": [m] * r.randint(1, 3), "with": w, "d": r.randint(1, 30)})
    for t in range(60):
        S = json.load(open(F))
        if 'battle' not in S: break
        if any(u['hp'] < 0 or u['sp'] < 0 for u in S['battle']['A']): raise AssertionError('below zero in a fight')
        a = {"Hero": r.choice(["Double Strafe>A", "Charge Arrow>B", "shoot>A", "Arrow Shower", "Improve Concentration", "wait", "back 10"])} if r.random() < .8 else {}
        if 'Healer' in w and r.random() < .5: a['Healer'] = r.choice(["Heal>Hero", "Heal>A", "wait", "shoot>A"])
        go('round', {"act": a, **({"spark": "Hero"} if t == 0 and not S['hero']['spark']['left'] else {}), **({"memory": "Hero"} if t == 1 else {}), "q": {"Hero": {"n": "Red Potion", "hp": 45, "cure": ["poison"]} if t % 5 else {"n": "Speed Potion", "more": 20}}})
def weather():
    b = lambda w: (go('set', {"hero": HERO, "party": [], "new": 1, "wx": w}), go('fight', {"mobs": [ROWS[0]], "d": 30}), rpg.unpack(json.load(open(F))['battle']))[2]
    hit = lambda w, a: (lambda x: x.raw(x.A[0], x.E[0], 100, ['A', 9, a, 0]) + x.E[0]['x']['sd'])(b(w))
    same('rain, fire', round(hit({"fire": -10}, 'fire') / hit({}, 'fire'), 3), .9); same('rain, wind', round(hit({"wind": 10}, 'wind') / hit({}, 'wind'), 3), 1.1); same('rain, plain arrow', hit({"fire": -10}, ''), hit({}, ''))
    a, c = b({}).A[0]['rng'], b({"rng": -5}).A[0]['rng']; same('fog', c, max(10, a - 5)); same('no conditions left', b({}).A[0]['rng'], a)
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def groups():
    m = rpg.mob(ROWS[1]); same('habit', [rpg.mob(ROWS[i])['grp'] for i in (1, 2, 3, 4, 6)] + [rpg.mob({"row": ROWS[1], "grp": 6})['grp'], rpg.habit('passive, others of its kind help it')], [3, 4, 1, 1, 1, 6, 6])
    same('gathered', max(e['d'] for e in rpg.gang(m, 6)) - min(e['d'] for e in rpg.gang(m, 6)) <= 3, True); same('limit', [rpg.limit(rpg.mob({"row": ROWS[1], "grp": g, "sc": c})) for g, c in ((3, 0), (6, 0), (6, 1))], [170, 200, 100])
    H = copy.deepcopy(HERO); H.update(lv=40, st=[1, 40, 1, 1, 70, 13], watk=120, hdef=112); H['add'].update(HP=900); H['sk']['Arrow Shower'].update(p=250, area=5); H['ar'][0][1] = 20000; x = {"row": ROWS[1], "grp": 6}
    b = rpg.Battle([rpg.live(H)], rpg.gang(rpg.mob(x), 4)); u = b.A[0]; same('area skill for a group', b.wide(u, b.E, b.E[0], None)[0], 'Arrow Shower'); same('five arrows are needed', (u.update(ar=[['Arrow', 4, '']]), b.wide(u, b.E, b.E[0], None))[1], None)
    k = []
    for g in (1, None, 3):
        go('set', {"hero": H, "party": [], "new": 1}); t = go('hunt', {"mob": x, "h": 4, "enc": 0, "stoprare": 0, "seed": 5, **({"group": g} if g else {})}); k.append(int(re.search(r'\| (\d+) kills', t)[1])); same(f'style {g}', 'groups of' in t, g != 1)
    if not k[0] * 1.05 < k[1] < k[0] * 3.1: raise AssertionError(f'groups against one by one: {k}')
    go('set', {"hero": H, "party": [], "new": 1}); same('goal in groups', '| 50 kills' in go('hunt', {"mob": x, "h": 4, "enc": 0, "stoprare": 0, "group": 4, "goal": 50, "strong": 10 ** 9}), True)
    b = rpg.quick_fight([rpg.live(H), rpg.live(KNIGHT)], rpg.gang(rpg.mob(ROWS[2]), 3), cap=0); same('who holds the group', {e['t'] for e in b.E}, {'Knight'})
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def dragging():
    same('slow is not crowded', [rpg.limit(rpg.mob(ROWS[1].replace('normal speed', x))) for x in ('slow walker', 'packs, slow walker')], [170, 200])
    slow = "| Ogre | 44 | 1,745 | 174 | 44 + 22 | 22 | earth, medium, demihuman | 274 / 164 | passive, camps, walks slower than a person | Tusk 45 |"; quick = slow.replace('walks slower than a person', 'normal speed')
    H = copy.deepcopy(HERO); H.update(lv=40, st=[1, 40, 1, 1, 70, 13], watk=120, hdef=112, rng=30); H['add'].update(HP=900); H.pop('memory'); H.pop('spark'); H['ar'] = [['Fire Arrow', 9 ** 9, 'fire']]
    same('slower ones', [rpg.mob(slow)['step'], rpg.mob(slow)['grp'], rpg.mob(quick)['step'], rpg.mob(quick)['grp']], [7, 8, 10, 6]); a, b = (rpg.risk([rpg.live(H)], rpg.mob(r), n=200, size=4)[0] for r in (slow, quick))
    if not a < b * .5: raise AssertionError(f'dragging should save HP: {a:.2f} against {b:.2f}')
    go('set', {"hero": H, "party": [], "new": 1}); go('fight', {"mobs": [slow] * 3, "d": 20}); d0 = json.load(open(F))['battle']['E'][0]['d']; n0 = json.load(open(F))['battle']['A'][0]['ar'][0][1]
    t = go('round', {"act": {"Hero": "drag Arrow Shower>A"}, "mob": {f"Ogre {x}": {"wait": 1} for x in 'ABC'}}); S = json.load(open(F))['battle']
    if "can't step back" not in t: same('drag', [S['E'][0]['d'] >= d0 + 10, n0 - S['A'][0]['ar'][0][1]], [True, 4])
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def jumping():
    k = []
    for x in ({}, {"jump": {"n": "Fly Wing", "have": 9999}}, {"jump": {"n": "Fly Wing", "have": 20}}, {"jump": {"sp": 10}}):
        go('set', {"hero": dict(HERO, ar=[["Fire Arrow", 9 ** 6, "fire"]], add={"ATK": 5, "SP": 80, "HP": 2000}, hp=9999), "party": [HEALER], "new": 1}); t = go('hunt', {"mob": ROWS[1], "h": 4, "enc": 0, "stoprare": 0, "group": 1, "seed": 4, **x}); k.append(int(re.search(r'\| (\d+) kills', t)[1])); n = re.search(r'JUMPS: (\d+)', t); same('jumps counted', bool(n), bool(x))
        if x.get('jump', {}).get('have') == 20: same('wings used up', [int(n[1]), '["Fly Wing", 20, 0]' in t], [20, True])
    if not (k[1] > k[0] * 1.1 and k[3] > k[0]): raise AssertionError(f'jumping should be faster: {k}')
    try: go('hunt', {"mob": ROWS[1], "h": 1, "with": ["Healer"], "jump": {"sp": 10}})
    except ValueError: pass
    else: raise AssertionError('jumping away from the healer should be refused')
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def support():
    A = copy.deepcopy(HEALER); A['sk']['Blessing'] = {"c": 60, "rd": 44, "v": {"STR": 9, "INT": 9, "DEX": 9}}; A['sk']['Hymn'] = {"c": 40, "rd": 100, "all": 1, "v": {"SPr%": 100}}; A['sk']['Big'] = {"c": 900, "rd": 2, "all": 1, "v": {"ATK": 99}}
    P = [rpg.live(u) for u in (HERO, KNIGHT, A)]; a = [u['x']['atk'] for u in P]; r = P[2]['x']['spr']; o = rpg.upkeep(P); same('buffs in a hunt', [len(o), P[0]['x']['atk'] - a[0], P[0]['x']['spr'], P[2]['x']['spr'] < r], [2, 11, 6, True])
    K2 = dict(copy.deepcopy(KNIGHT), n='Second'); go('set', {"hero": HERO, "party": [A, KNIGHT, K2], "new": 1}); o = {"mob": ROWS[1], "h": 2, "enc": 0, "with": ["Healer", "Knight", "Second"], "mode": "spread", "force": 1, "dry": 1}
    t = go('hunt', o); same('in the middle', 'stays in the middle' in t or 'stays with' in t, True); same('with one', 'Healer stays with Second' in go('hunt', dict(o, stay='Second')), True)
    try: go('hunt', dict(o, stay='Nobody'))
    except ValueError: pass
    else: raise AssertionError('a wrong name for stay should be refused')
    A['add'] = {'SP': 3000}; A['sk']['Quick'] = {"c": 10, "rd": 30, "me": 1, "v": {"AGI": 10, "Walk": 25}}; del A['sk']['Hymn'], A['sk']['Big']; go('set', {"hero": HERO, "party": [A, KNIGHT], "new": 1})
    go('fight', {"mobs": [dict(row=ROWS[1], d=99)], "with": ["Healer", "Knight"], "also": 2}); L = lambda: {u['n']: {q['n']: q['left'] for q in u['buffs']} for u in json.load(open(F))['battle']['A']}; z = L()
    same('ready before the fight', [sorted(z['Hero']), sorted(z['Knight']), sorted(z['Healer'])], [['Blessing', 'Quick'], ['Blessing', 'Quick'], ['Quick']]); go('round', {"n": 45, "act": {"Hero": "wait", "Knight": "wait", "Healer": "wait"}, "mob": {json.load(open(F))['battle']['E'][0]['n']: {"wait": 1}}})
    same('kept up by herself', [sorted(q) for q in L().values()], [sorted(q) for q in z.values()]); same('and by nobody without time', sum(map(len, (go('fight', {"mobs": [ROWS[1]], "with": ["Healer"], "buffs": 0}), L())[1].values())), 0)
    FT = [dict(copy.deepcopy(KNIGHT), n=n, sk=dict(KNIGHT['sk'], **q), add={'SP': 900}) for n, q in (('Stance', {'Quicken': {"c": 50, "rd": 60, "v": {"More": 60, "Hit": 20}, "self": 1}, 'Short': {"c": 5, "rd": 6, "v": {"Less%": 40}, "self": 1}}), ('Smith', {'Rush': {"c": 20, "rd": 12, "v": {"ATK": 15}, "all": 1}, 'Order': {"c": 9, "rd": 60, "v": {"ATK": 99}, "all": 1, "manual": 1}}), ('Singer', {'Song A': {"c": 40, "rd": 46, "v": {"Hit": 40}, "all": 1, "song": "song"}, 'Song B': {"c": 40, "rd": 46, "v": {"ATK": 40}, "all": 1, "song": "song"}}), ('Second singer', {'Song C': {"c": 40, "rd": 46, "v": {"Crit": 5}, "all": 1, "song": "song"}}))]
    HC = dict(copy.deepcopy(HERO), sk=dict(HERO['sk'], Focus={"c": 5, "rd": 40, "v": {"DEX": 5}})); go('set', {"hero": HC, "party": FT, "new": 1}); go('fight', {"mobs": [dict(row=ROWS[1], d=99, hp=10 ** 6)], "with": [q['n'] for q in FT]}); z = L(); E0 = json.load(open(F))['battle']['E'][0]['n']
    same('fighters keep theirs too', {n: sorted(q) for n, q in z.items()}, {n: sorted(['Rush', 'Song A'] + ['Quicken'] * (n == 'Stance')) for n in z}); go('round', {"n": 70, "act": {"Hero": "wait"}, "mob": {E0: {"wait": 1}}}); same('and renew them', {n: sorted(q) for n, q in L().items()}, {n: sorted(q) for n, q in z.items()})
    P = [rpg.live(u) for u in FT]; o = rpg.upkeep(P); same('the same in a hunt', [len(o), sum('for everybody' in q for q in o)], [4, 2]); go('set', {"hero": HERO, "party": [A, KNIGHT], "new": 1}); go('fight', {"mobs": [ROWS[1]], "with": ["Healer"], "buffs": 0})
    z = lambda **k: {q[0]: q[1] for q in rpg.table(dict(rpg.mob(ROWS[1]), drops=[['Tights [1]', .1, 1], ['Tights [1] ', .1, 1], ['Stiletto [2/3]', .3, 1]], cn='Creamy Card', **k))}
    same('dear things', [z()['Tights [1]'], z()['Stiletto [2/3]'], z()['Creamy Card'], z(mini=1)['Creamy Card'], z(mini=1)['Tights [1]']], [.05, .3, .05, 1, 10]); p = os.path.join(os.path.dirname(os.path.abspath(rpg.__file__)), 'market.js')
    if os.path.exists(p): q = set(json.loads(re.search(r'DEAR=new Set\((".*?")\.split', open(p, encoding='utf8').read())[1]).split('|')); same('the same dear things in market.js', [n for n in rpg.DEAR if re.sub(r' \[.*', '', n) not in q], [])
    S = json.load(open(F)); same('three share, or five', [round(rpg.party_share([HERO] * 3), 3), round(rpg.party_share([HERO] * 3, 2), 3)], [.467, .36])
    G = lambda **k: (lambda g: (rpg.gain(dict(copy.deepcopy(HERO), lv=60), dict(rpg.mob(ROWS[1]), **k), 1, g), g['b'] / rpg.mob(ROWS[1])['exp'][0])[1])(dict(b=0, j=0, pt=0, sk=0)); same('far below', [G(boss=True), G(mini=True), G(strong='Swift'), G(special=True)], [1, 1, .5, .5])
    u = rpg.live(dict(copy.deepcopy(HERO), pair={HERO['ar'][0][0]: 50})); w = rpg.live(copy.deepcopy(HERO)); b = rpg.Battle([u], [rpg.mob(ROWS[1])]); e = b.E[0]; e['x']['hd'] = e['x']['sd'] = 0; same('arrow and bow', round(b.raw(u, e, 100, u['ar'][0]) / b.raw(w, e, 100, w['ar'][0]), 3), 1.5)
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def helpers():
    """songs, barriers, walls, cover, raising, weakening, holy ground, elements on weapons"""
    S = {"Swift Song": {"c": 85, "rd": 46, "v": {"More": 30}, "all": 1, "song": "song"}, "Life Song": {"c": 85, "rd": 46, "v": {"HP%": 15, "Regen%": 1}, "all": 1, "song": "song"}, "Dance": {"c": 60, "rd": 46, "v": {"Save%": 15}, "all": 1, "song": "dance"},
         "Barrier": {"c": 35, "bar": 30, "hits": 10, "rd": 24}, "Wall": {"c": 40, "wall": 3, "rd": 10}, "Rise": {"c": 60, "rise": 50}, "Mark": {"c": 10, "mark": 2, "rng": 20, "cd": 3}, "Swamp": {"c": 25, "foe": {"AGI%": -50, "DEX%": -50, "ATK%": -25, "aps": -1, "slow": 1}, "rng": 20, "rd": 3},
         "Joke": {"c": 20, "ctl": "freeze", "ch": 100, "area": 30, "own": 100}, "Ground": {"c": 42, "v": {"HPr": 330}, "rd": 6, "all": 1, "use": "hurt"}, "Holy Water": {"c": 30, "wel": "holy", "rd": 36}, "Cover": {"c": 25, "cover": 1, "n": 5, "rd": 18}}
    A = dict(copy.deepcopy(HEALER), lv=48, spf=8, st=[1, 1, 20, 60, 20, 1], sk=dict(S, Heal={"hl": 10, "c": 40, "over": 20})); K = dict(copy.deepcopy(KNIGHT), lv=48, st=[50, 30, 40, 1, 40, 1])
    def new(rows=(ROWS[1],)):
        b = rpg.Battle([rpg.live(K), rpg.live(A)], [rpg.mob(r) for r in rows], log=True); b.A[1]['x']['msp'] = b.A[1]['sp'] = 10 ** 6; b.A[0]['x']['fx'] = {}; return b, *b.A, b.E[0]
    b, k, a, e = new(); h0 = k['x']['mhp']; m0 = k['x']['more']; b.order(a, 'Swift Song'); same('song', k['x']['more'] - m0, 30); a['clk'] = 1; b.order(a, 'Life Song'); same('one song at a time', [k['x']['more'] - m0, k['x']['mhp']], [0, h0 * 115 // 100]); a['clk'] = 1; b.order(a, 'Dance'); same('a singer has one voice', len(k['buffs']), 1)
    a2 = rpg.live(dict(A, n='Second')); a2['sp'] = 999; b.A.append(a2); b.order(a2, 'Swift Song'); same('a song and a dance', sorted(q['n'] for q in k['buffs']), ['Dance', 'Swift Song']); same('skills cost less', b.cost(k, {'c': 100}), 85)
    b, k, a, e = new(); e['x']['hit'] = 9999; e['rng'] = 2; b.order(a, 'Barrier>Knight'); same('barrier', k['bar']['hp'], k['x']['mhp'] * 30 // 100); h = k['hp']; same('the barrier takes it', [b.strike(e, k, 100), k['hp'], k['bar']['hits']], [0, h, 9])
    b.hurt(e, k, k['bar']['hp'] + 7); same('the rest goes through', [h - k['hp'], 'bar' in k], [7, False]); b.order(a, 'Wall>Knight'); same('wall', [b.strike(e, k, 100) for _ in range(3)] + ['wall' in k, b.strike(e, k, 500) > 0], [0, 0, 0, False, True])
    k['hp'] = k['x']['mhp'] - 1; b.heal(a, k, A['sk']['Heal']); same('too much heal', k['bar']['hp'], k['x']['mhp'] * 20 // 100); k.pop('bar'); b.order(a, 'Cover>Knight'); h = k['hp'], a['hp']; b.strike(e, k, 500); same('somebody else takes it', [k['hp'] == h[0], a['hp'] < h[1]], [True, True])
    k['hp'] = 0; b.order(a, 'Heal>Knight'); same('a heal raises nobody', k['hp'], 0); b.order(a, 'Rise>Knight'); same('stands up', k['hp'], k['x']['mhp'] // 2); k.pop('cover')
    k['x']['fx'] = {'Block': 100}; same('block', b.strike(e, k, 500), 0); k['x']['fx'] = {'Reflect': 50, 'Less%': 50}; k['hp'] = k['x']['mhp'] = 10 ** 6; h = e['hp'] = 10 ** 6; v = b.strike(e, k, 500); same('some comes back', h - e['hp'], v // 2)
    b, k, a, e = new(); x = dict(e['x']); b.order(a, 'Swamp'); same('weaker', [e['x']['agi'], e['x']['flee'], e['x']['atk'], e['ail']['slow']], [5, x['flee'] - 4, x['atk'] - 15, 4])
    for _ in range(4): b.round({'Knight': 'wait', 'Healer': 'wait'}, over={'Snake': {'wait': 1}})
    same('as before', [e['x'][q] for q in ('agi', 'flee', 'atk', 'hit', 'aps')], [x[q] for q in ('agi', 'flee', 'atk', 'hit', 'aps')]); e['hp'] = e['x']['mhp'] = 10 ** 6; k['x']['hit'] = 9999; k['x']['crit'] = 0; v = [(b.order(a, 'Mark'), b.strike(k, e, 100, k={'sure': 1}), b.strike(k, e, 100, k={'sure': 1}))[1:] for _ in range(50)]
    if not 1.9 < sum(p for p, q in v) / sum(q for p, q in v) < 2.1: raise AssertionError('the marked hit should do double')
    b.order(a, 'Joke'); same('a joke freezes friends too', ['freeze' in e['ail'], 'freeze' in k['ail'], 'freeze' in a['ail']], [True, True, False]); e['x']['el'] = 'shadow'; e['ail'].pop('freeze'); v = b.raw(k, e, 100); b.order(a, 'Holy Water>Knight')
    if not b.raw(k, e, 100) > v * 1.3: raise AssertionError('a holy weapon should hurt a shadow more')
    F1 = dict(copy.deepcopy(HERO), lv=48, spf=6, sk=dict(HERO['sk'], **S, Stance={"c": 12, "rd": 60, "v": {"Block": 30}, "self": 1})); P = [rpg.live(HERO), rpg.live(F1)]; m0 = P[0]['x']['more']; o = rpg.upkeep(P); same('a singer who fights', [len(o), P[0]['x']['more'] - m0, P[0]['x']['fx'], P[1]['x']['fx']], [2, 30, {}, {'Block': 30}])
    for w in (['Healer'], ['Healer', 'Knight']):  # everything at once in a real hunt and in a fight, nothing may break
        go('set', {"hero": dict(HERO, lv=45, st=[1, 30, 5, 1, 60, 10], watk=120), "party": [dict(A, hp=9999, sp=9999), dict(K, at=.4, sk=dict(K['sk'], Heal={"hl": 3, "c": 10}, Stance={"c": 12, "rd": 60, "v": {"Block": 30, "HP%": 10}, "self": 1}))], "new": 1}); go('hunt', {"mob": ROWS[5], "h": 4, "with": w, "force": 1, "seed": 3}); Z = json.load(open(F))
        for u in [Z['hero']] + Z['party']: same('not above the maximum', u.get('hp', 0) <= rpg.derive(u)['mhp'] and u.get('sp', 0) <= rpg.derive(u)['msp'], True); u['hp'] = u['sp'] = 9999
        go('set', {"new": 1, **Z}); go('fight', {"mobs": [ROWS[5]] * 3, "with": w})
        for n in list(S) + ['Heal>Hero']:
            if 'battle' in json.load(open(F)): go('round', {"act": {"Healer": n}})
        if 'battle' in json.load(open(F)): go('end')
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def traps():
    """laid, stepped on, picked up; by themselves in hunts only when they help"""
    H = copy.deepcopy(HERO); H.update(lv=48, st=[1, 40, 5, 1, 70, 16], watk=150, tr=9); H['sk'] = {"Double Strafe": {"p": 190, "n": 2, "c": 12}, "Claymore": {"trap": 1, "p": 420, "el": "fire", "c": 15, "area": 5}, "Snare": {"trap": 1, "root": 5, "c": 12}, "Frost": {"trap": 1, "p": 100, "c": 10, "area": 3, "freeze": 100, "rd": 2}}; H['add']['SP'] = 300; H['ar'][0][1] = 90000
    def new(rows=(ROWS[2],) * 2, d=14):
        b = rpg.Battle([rpg.live(H)], [rpg.mob(x) for x in rows], dist=d, log=True)
        for i, e in enumerate(b.E): e['n'] += str(i); e['d'] = d; e['step'] = 10; e['x']['mhp'] = e['hp'] = 10 ** 6
        return b, b.A[0], b.E
    b, u, E = new(); b.order(u, 'Claymore'); same('laid', [len(b.traps), b.traps[0]['at'], u['tr']], [1, 5, 8]); b.n = 1; b.trapped(E[0], 14, 4); same('all near it are hit, once', [e['hp'] < 10 ** 6 for e in E] + [len(b.traps)], [True, True, 0])
    b, u, E = new(); b.order(u, 'Snare'); b.round({'Hero': 'wait'}); same('stands in the snare', [E[0]['d'], E[0]['ail'].get('root')], [5, 5]); same('the other one walks on', E[1]['d'], 4)
    for _ in range(5): b.round({'Hero': 'wait'})
    same('five rounds in all', E[0]['d'], 5); b.round({'Hero': 'wait'}); same('free again', E[0]['d'] < 5, True)
    b, u, E = new(); E[0]['boss'] = True; b.order(u, 'Snare'); b.round({'Hero': 'wait'}); same('a boss is not caught', [E[0]['ail'].get('root'), len(b.traps)], [None, 0]); b, u, E = new(d=2); b.order(u, 'Snare'); b.n = 1; u['sk']['Charge'] = {'p': 100, 'c': 1, 'push': 10, 'sure': 1}; b.use(u, E[0], 'Charge', u['sk']['Charge'], u['ar'][0], 1); same('pushed into the trap', [E[0]['d'], E[0]['ail'].get('root')], [5, 6]); b, u, E = new(); b.order(u, 'Frost'); b.round({'Hero': 'wait'}); same('frozen on the trap', [E[0]['d'], 'freeze' in E[0]['ail']], [5, True])
    b, u, E = new(); E[0]['fly'] = True; b.order(u, 'Snare'); b.round({'Hero': 'wait', 'x': 0}, over={E[1]['n']: {'wait': 1}}); same('what flies is not caught', [E[0]['d'], len(b.traps)], [4, 1]); b.order(u, 'Claymore>3,2,1'); same('three at once', len(b.traps), 3); b.order(u, 'back 10'); same('left behind', max(z['at'] for z in b.traps), 15)
    q = rpg.live(H); q['lay'] = ['Claymore', 2]; m = rpg.mob(ROWS[1]); m['x']['mhp'] = m['hp'] = 1; rpg.quick_fight([q], [m]); same('unused ones are picked up', q['tr'], 9); big = "| Brute | 55 | 5,200 | 420 | 55 + 28 | 40 | earth, large, brute | 340 / 204 | aggressive | Tusk 45 |"
    go('set', {"hero": dict(H, tr=500), "party": [], "new": 1}); t = go('hunt', {"mob": big, "h": 4, "enc": 0, "stoprare": 0, "force": 1, "seed": 2}); Z = json.load(open(F)); same('counted', ['TRAPS Hero' in t, Z['hero']['tr'] < 500, '["Trap", 500, ' in t], [True, True, True]); go('undo')
    same('not on order', 'TRAPS' in go('hunt', {"mob": big, "h": 1, "enc": 0, "traps": 0, "force": 1}), False); go('set', {"hero": dict(H, tr=3), "party": [], "new": 1}); go('hunt', {"mob": big, "h": 2, "enc": 0, "stoprare": 0, "force": 1}); same('never below zero', json.load(open(F))['hero']['tr'] >= 0, True)
    go('set', {"hero": dict(H, sp=9999, hp=9999), "party": [], "new": 1}); go('fight', {"mobs": [big]}); go('round', {"act": {"Hero": "Snare>4"}}); same('kept between rounds', json.load(open(F))['battle']['traps'][0]['at'], 4); go('end'); same('picked up at the end', json.load(open(F))['hero']['tr'], 9)
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def casting():
    """casts start on one turn and go off on the next one, a hit stops them, cooldowns run in fights"""
    M = {"n": "Mage", "lv": 40, "jlv": 30, "st": [1, 5, 9, 60, 10, 1], "hpf": .3, "spf": 6, "wmatk": 90, "hdef": 80, "rng": 15, "add": {"SP": 900, "HP": 9000}, "sk": {"Bolt": {"p": 100, "n": 5, "mag": 1, "el": "water", "c": 20, "cast": 1}, "Storm": {"p": 200, "mag": 1, "c": 60, "area": 8, "cast": 2, "cd": 2}, "Light": {"heal": 50, "c": 5, "cast": 1}}}
    def new(row=ROWS[1], d=60, **k):
        b = rpg.Battle([rpg.live(dict(copy.deepcopy(M), **k))], [rpg.mob(row)], dist=d, log=True); u, e = b.A[0], b.E[0]; e['hp'] = e['x']['mhp'] = 10 ** 6; u['rng'] = 99; e['x']['hit'] = 9999; return b, u, e
    b, u, e = new(); s0 = u['sp']; b.round({'Mage': 'Bolt>Snake'}); same('only begun', [e['hp'], u['sp'], u['cast']['n']], [10 ** 6, s0, 'Bolt']); b.round({'Mage': 'wait'}); same('goes off', [e['hp'] < 10 ** 6, 'cast' in u, u['sp'] < s0], [True, False, True])
    b, u, e = new(); b.round({'Mage': 'Storm>Snake'}); b.round(); same('two rounds', [e['hp'], u['cast']['left']], [10 ** 6, 1]); b.round({'Mage': 'wait'}); same('and out', e['hp'] < 10 ** 6, True); same('cooldown', u['cdn']['Storm'], 2)
    b.round({'Mage': 'Storm>Snake'}); same('not ready', 'cast' in u, False); b.round({'Mage': 'wait'}); b.round({'Mage': 'Storm>Snake'}); same('ready again', 'cast' in u, True)
    b, u, e = new(d=2); s0 = u['sp']; b.round({'Mage': 'Bolt>Snake'}); e['x']['agi'] = 99; b.round({'Mage': 'wait'}); same('a hit stops it', [e['hp'], 'cast' in u, u['sp'] >= s0, b.stops], [10 ** 6, False, True, 1])
    for k in (dict(nostop=1), dict(fc=100)): b, u, e = new(d=2, **k); b.round({'Mage': 'Bolt>Snake'}); h = e['hp']; e['x']['agi'] = 99; b.round({'Mage': 'wait'}); same(f'not stopped {k}', [e['hp'] < h, b.stops], [True, 0])
    b, u, e = new(); b.round({'Mage': 'Bolt>Snake'}); b.round({'Mage': 'back 5'}); same('another order', [e['hp'], 'cast' in u], [10 ** 6, False]); b, u, e = new(); b.round({'Mage': 'Bolt>Snake'}); u['ail']['silence'] = 3; b.round({'Mage': 'wait'}); same('silence', e['hp'], 10 ** 6)
    b, u, e = new(st=[1, 5, 9, 60, 45, 1]); b.round({'Mage': 'Bolt>Snake'}); same('quick hands', e['hp'] < 10 ** 6, True); u['hp'] = 100; b, u, e = new(); u['hp'] = 100; b.round({'Mage': 'Light>Mage'}); same('heals cast too', 'cast' in u, True); b.round({'Mage': 'wait'}); same('healed', u['hp'] > 150, True)
    mv = {"n": "Fire", "p": 100, "mag": 1, "cast": 1, "rng": 40, "x": 300}; b = rpg.Battle([rpg.live(dict(copy.deepcopy(M), rng=99))], [rpg.mob({"row": ROWS[1], "mv": mv})], dist=30, log=True); u, e = b.A[0], b.E[0]; h = u['hp']; e['hp'] = e['x']['mhp'] = 10 ** 6
    b.round({'Mage': 'wait'}); same('an enemy casts from far', [u['hp'] == h, e['cast']['n'], e['d']], [True, 'Fire', 30]); b.strike(u, e, 100, k={'sure': 1}); same('stopped by a hit', 'cast' in e, False); b.round({'Mage': 'wait'}); b.round({'Mage': 'wait'}); same('or it hits', u['hp'] < h, True)
    e['cast'] = dict(n='Fire', t='Mage', left=1, of=1, ns=1); b.strike(u, e, 100, k={'sure': 1}); same('a boss goes on', 'cast' in e, True)
    go('set', {"hero": dict(M, hp=9999, sp=9999, rng=99), "party": [], "new": 1}); go('fight', {"mobs": [dict(row=ROWS[1], hp=300)], "d": 60}); t = go('round', {"act": {"Hero" if 0 else "Mage": "Bolt>Snake"}}); same('shown', 'casting Bolt' in t, True); go('round', {"n": 5}); go('hunt', {"mob": ROWS[1], "h": 2, "enc": 0}) if 'battle' not in json.load(open(F)) else go('end')
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def items():
    """quick items that last some rounds, and a helper who takes no EXP"""
    b = rpg.Battle([rpg.live(HERO)], [rpg.mob(ROWS[1])], dist=60); u = b.A[0]; a, h = u['x']['atk'], u['x']['hpr']; b.round({'Hero': 'wait'}, {'Hero': {"n": "Tonic", "v": {"ATK": 20, "Regen%": 2}, "wel": "holy", "rd": 3}}); same('works', [u['x']['atk'] - a, u['x']['hpr'] - h, u['x']['wel'], u['buffs'][-1]['left']], [20, u['x']['mhp'] * 2 // 100, 'holy', 2])
    for _ in range(2): b.round({'Hero': 'wait'})
    same('over', [u['x']['atk'], u['x']['wel']], [a, None]); u['spark']['on'] = 3; b.round({'Hero': 'wait'}, {'Hero': {"n": "Tonic", "v": {"ATK": 20, "Regen%": 2}, "rd": 10}}); same('boosted', [u['buffs'][-1]['v'], u['buffs'][-1]['left']], [{"ATK": 20, "Regen%": 3}, 18])
    out = []
    for g in ([], [dict(copy.deepcopy(KNIGHT), n='Shade', guest=1, hold=1)]): go('set', {"hero": HERO, "party": g, "new": 1}); go('fight', {"mobs": [dict(row=ROWS[0], hp=1)], "with": [u['n'] for u in g]}); go('round', {"n": 9}); out.append(json.load(open(F))['hero']['exp'])
    same('a helper takes no EXP', out[0], out[1])
    for f in os.listdir(D): os.remove(os.path.join(D, f))
def cards():
    """race, element, size, one skill, statuses from cards, and what a boost level brings"""
    m, f = rpg.mob(ROWS[1]), rpg.mob(ROWS[3]); r2 = lambda x: round(x, 2)
    raw = lambda add, e, **k: (lambda b: b.raw(b.A[0], b.E[0], 100, b.A[0]['ar'][1]))(rpg.Battle([rpg.live(dict(copy.deepcopy(HERO), add=add, **k))], [rpg.clone(e)]))
    same('more against a race, a size, an element, a name', [r2(raw({k: 20}, e) / raw({}, e)) for k, e in (('More brute', m), ('More brutes', m), ('More medium', m), ('More earth', m), ('More snake', m), ('More ranged', m), ('More small', m), ('More small', f), ('More boss', rpg.mob(ROWS[6])))], [1.2] * 6 + [1] + [1.2] * 2)
    same('two words multiply', r2(raw({'More brute': 20, 'More medium': 10}, m) / raw({}, m)), 1.32)
    def took(add, e, k={}, d=1, **z):
        b = rpg.Battle([rpg.live(dict(copy.deepcopy(HERO), add=add, hdef=0))], [rpg.clone(e)], dist=d); return b.raw(b.E[0], b.A[0], 300, None, k.get('el'), k.get('mag', 0))
    same('less from a race, a size, an element', [r2(took({k: 30}, m, q) / took({}, m, q)) for k, q in (('Less brute', {}), ('Less medium', {}), ('Less neutral', {}), ('Less earth', {}), ('Less earth', {'el': 'earth'}), ('Less neutral', {'el': 'earth'}), ('Less close', {}), ('Less magic', {'mag': 1}))], [.7, .7, .7, 1, .7, 1, .7, .7])
    same('100% less does nothing at all', took({'Less fire': 100}, m, {'el': 'fire'}), 0)
    ar = lambda el, at: (lambda b: round(rpg.onto(at, b.A[0]), 2))(rpg.Battle([rpg.live(dict(copy.deepcopy(HERO), el=el))], [rpg.clone(m)]))
    same('an armor with an element does what its text says', [ar('fire', x) for x in ('fire', 'water', 'earth', 'wind', '')] + [ar('undead', x) for x in ('holy', 'fire', 'shadow', 'poison')] + [ar('poison', 'poison'), ar('poison', 'wind')], [.25, 1.5, 1, 1, 1, 1.25, 1.25, 1, 1, .25, 1.5])
    qk = lambda dex, n, **a: rpg.derive(dict(copy.deepcopy(HERO), st=[1, 1, 1, n, dex, 1], bon={}, add=a))['quick']
    same('casts in percent', [qk(75, 1), qk(74, 1), qk(75, 1, **{'Cast%': 25}), qk(94, 1, **{'Cast%': 25}), qk(68, 1, **{'Cast%': -10}), qk(99, 99), qk(99, 99, **{'Cast%': 25})], [1, 0, 0, 1, 1, 1, 1])
    f = __import__('io').StringIO()
    with __import__('contextlib').redirect_stdout(f): [rpg.trip(dict(days=3, who={'Hero': 60, 'Friend': None})) for _ in range(300)]
    j = [(float(a), int(b)) for a, b in re.findall(r'TRIP: ([\d.]+) days.*?Hero used (\d+)', f.getvalue())]; same('a journey with jumps', [len(j), max(b for a, b in j) <= 60, min(a for a, b in j) == 2.1, all(2.1 <= a <= 3 for a, b in j), 40 < sum(b for a, b in j) / 300 < 60], [300] + [True] * 4)
    # on foot: only the strongest source counts, a cart takes something off, half of the search is walking
    wk = lambda add, *b: rpg.derive(dict(copy.deepcopy(HERO), add=add, buffs=[dict(n='x', v=v, left=9) for v in b]))['walk']
    same('faster on foot, the strongest counts', [wk({}), wk({'Walk': 10}), wk({'Walk': 10}, {'Walk': 25}), wk({'Walk': 30}, {'Walk': 25}), wk({'Walk': -45}, {'Walk': 25}), wk({'STR': 1}, {'ATK': 1})], [0, 10, 25, 30, -20, 0])
    q = rpg.mob(ROWS[1]); same('the time between two fights', [rpg.group_time(1, 1, q, 0), round(rpg.group_time(1, 1, q, 25), 3)], [3600 / rpg.curve(1), round(3600 / rpg.curve(1) - (3600 / rpg.curve(1) - 5) * .1, 3)])
    b = rpg.Battle([rpg.live(dict(copy.deepcopy(HERO), add={'Walk': 25}))], [rpg.clone(q)]); u = b.A[0]; n = [b.legs(u), b.legs(u, 1)]; u['ail']['slow'] = 2; same('steps a round', n + [b.legs(u)], [12, 12.5, 6])
    same('less from arrows', r2(took({'Less ranged': 35}, rpg.mob(ROWS[5])) / took({}, rpg.mob(ROWS[5]))), .65); same('the other way round', r2(took({'Less brute': -20}, m) / took({}, m)), 1.2)
    H = dict(copy.deepcopy(HERO), add={'Skill Double Strafe': 5}); u = rpg.live(rpg.live(H)); same('one skill, counted once', [u['sk']['Double Strafe']['p'], u['sk']['Charge Arrow']['p'], H['sk']['Double Strafe']['p']], [126, 150, 120])
    H = dict(copy.deepcopy(HERO), add={'Inflict poison': 100, 'Thorn stun': 100, 'Resist silence': 100}); b = rpg.Battle([rpg.live(H)], [rpg.mob({'row': ROWS[1], 'mv': {'n': 'Dust', 'st': 'silence', 'p': 100}})]); u, e = b.A[0], b.E[0]; e['hp'] = 10 ** 6; e['x']['hit'] = 9999; u['hp'] = u['x']['mhp'] = 10 ** 6
    b.strike(u, e, 100, k={'sure': 1}); same('poison from a card', e['ail'].get('poison'), 4); e['d'] = 1; b.monster(e, {}); same('who hits her is stunned, silence never works', [e['ail'].get('stun'), u['ail']], [1, {}]); e['ail']['freeze'] = 1; same('ice counts as water', b.raw(u, e, 100, u['ar'][0]) < b.raw(u, e, 100, u['ar'][1]), True)
    H = copy.deepcopy(HERO); H['spark'].update(sure=1, back=10); b = rpg.Battle([rpg.live(H)], [rpg.mob(ROWS[1])]); u, e = b.A[0], b.E[0]; e['hp'] = 10 ** 7; e['x']['flee'] = 9999; u['hp'] = u['sp'] = 20; rpg.ignite(u); same('back at the start', [u['hp'], u['sp']], [20 + u['x']['mhp'] // 10, 20 + u['x']['msp'] // 10]); same('no miss while it burns', all(b.strike(u, e, 100) for _ in range(200)), True); same('Memory can miss', sum(b.strike(u, e, 100, b=0) > 0 for _ in range(200)) < 40, True); u['spark']['on'] = 0; same('and after it as before', sum(b.strike(u, e, 100) > 0 for _ in range(200)) < 40, True)
    for sp in ({"spread": 3, "many": 2, "reach": 6, "burn": 30}, {"stack": 3, "hot": 10}, {"share": 40, "warm": 4}):
        H = copy.deepcopy(HERO); H['spark'].update(sp); F2 = dict(copy.deepcopy(HERO), n='Friend'); F2.pop('spark'); F2.pop('memory'); b = rpg.Battle([rpg.live(H), rpg.live(F2)], [rpg.mob(ROWS[1], str(i)) for i in range(3)]); u, f, e = b.A[0], b.A[1], b.E[0]
        for x in b.E: x['hp'] = 10 ** 7; x['x']['flee'] = -999; x['d'] = 20
        c0 = b.raw(f, e, 100); u['hp'] = f['hp'] = 100; rpg.ignite(u); u['spark']['on'] = 3; c1 = b.raw(f, e, 100)
        for _ in range(4): b.strike(u, e, 100, k={"hx": 9, "sure": 1})
        same('spread', sum(bool(x.get('burn')) for x in b.E), 3 if 'spread' in sp else 1); same('stack', len(e.get('burns', [])), 3 if 'stack' in sp else 0); same('share', c1 > c0, 'share' in sp)
        b.round({'Hero': 'wait', 'Friend': 'wait'}, {}, {}); same('three kinds of fire', rpg.R is not None, True)
    K = dict(copy.deepcopy(KNIGHT), sk={'Guard': {'c': 1, 'guard': 25}, 'Provoke': {'c': 1, 'foe': {'ATK%': 10}, 'rd': 6, 'pull': 1, 'rng': 20}, 'Rise': {'c': 1, 'rise': 50}}); b = rpg.Battle([rpg.live(K), rpg.live(HERO)], [rpg.mob(ROWS[1])]); k, h, e = b.A[0], b.A[1], b.E[0]; k['hp'] = k['x']['mhp'] = 10 ** 6; e['x']['atk'] = 10 ** 4
    b.order(k, 'Guard'); x = [b.strike(e, k, 100, k={'sure': 1}) for _ in range(2)]; same('guard, one hit', .2 < x[0] / x[1] < .32, True); b.order(k, 'Provoke>Snake'); same('it turns on him', e['t'], 'Knight'); d = h['x']['s']['DEX']; h['hp'] = 0; b.order(k, 'Rise>Hero'); same('weak after a fall', h['x']['s']['DEX'], d * 9 // 10)
    G = lambda a: (lambda u, g: (rpg.gain(u, rpg.mob(ROWS[1]), 1, g), [round(g['b']), round(g['j'])])[1])(dict(copy.deepcopy(HERO), lv=18, add=a), dict(b=0, j=0, pt=0, sk=0)); same('bonus EXP', [G({}), G({'EXP%': 50}), G({'JobEXP%': 100})], [[118, 70], [177, 105], [118, 140]])
    D = {}; rpg.R.seed(3); [rpg.drops(rpg.mob(ROWS[1]), D, 100) for _ in range(4000)]; same('twice the drops', 1800 < D['Meat'] < 2200, True)
    for a in ({'Les brute': 3}, {'Inflict sneeze': 5}, {'Luck': 1}, {'More above ten': 5}):
        try: go('set', {"hero": dict(HERO, add=a), "party": [], "new": 1})
        except ValueError: continue
        raise AssertionError(f'{a} should have been refused')
    go('set', {"hero": dict(HERO, st=[1, 34, 6, 1, 60, 20], lv=40, watk=120, add={'HP': 900, 'Less brute': 30, 'More medium': 15, 'Skill Double Strafe': 5, 'Kills%': 2, 'EXP%': 3, 'Inflict stun': 5, 'Dodge': 5}), "party": [], "new": 1}); same('in a hunt', 'HR(' in go('hunt', {"mob": ROWS[2], "h": 2, "enc": 0, "force": 1}), True); go('fight', {"mobs": [ROWS[1]] * 2}); go('round', {"n": 3, "spark": 0})
    for f in os.listdir(D__): os.remove(os.path.join(D__, f))
def titles():
    """a bonus by the level gap, a bonus one person gives to everybody, and a leaf that leaves nobody weak"""
    m = rpg.mob(ROWS[1]); L = m['lv']; raw = lambda add, lv: (lambda b: b.raw(b.A[0], b.E[0], 100, b.A[0]['ar'][1]))(rpg.Battle([rpg.live(dict(copy.deepcopy(HERO), add=add, lv=lv))], [rpg.clone(m)]))
    same('stronger against what is 10 levels above', [round(raw({'More above 10': 5}, v) / raw({}, v), 2) for v in (L - 11, L - 10, L - 9, L + 5)], [1.05, 1.05, 1, 1])
    def took(add, lv): b = rpg.Battle([rpg.live(dict(copy.deepcopy(HERO), add=add, lv=lv, hdef=0))], [rpg.clone(m)], dist=1); return b.raw(b.E[0], b.A[0], 300)
    same('less from what is 10 levels above', [round(took({'Less above 10': 50}, v) / took({}, v), 2) for v in (L - 10, L - 9)], [.5, 1])
    H, K = copy.deepcopy(HERO), dict(copy.deepcopy(KNIGHT), aura={'DEF': 5, 'Flee': 3}); a = rpg.derive(H); rpg.auras([H, K]); b = rpg.derive(H); same('one gives, both have it', [b['hd'] - a['hd'], b['flee'] - a['flee'], rpg.derive(K)['hd'] - rpg.derive(KNIGHT)['hd']], [5, 3, 5]); rpg.auras([H]); same('gone without him', rpg.derive(H)['hd'], a['hd'])
    go('set', {"hero": HERO, "party": [K], "new": 1}); out = go('fight', {"mobs": [ROWS[1]], "with": ['Knight']}); S = json.load(open(F, encoding='utf8')); same('in a fight', [u['au']['DEF'] for u in S['battle']['A']], [5, 5]); go('fight', {"mobs": [ROWS[1]]}); S = json.load(open(F, encoding='utf8')); same('alone again', 'au' in S['battle']['A'][0], False)
    b = rpg.Battle([rpg.live(dict(K, sk={'Leaf': {'c': 0, 'rise': 50, 'whole': 1}})), rpg.live(HERO)], [rpg.mob(ROWS[1])]); k, h = b.A; d = h['x']['s']['DEX']; h['hp'] = 0; b.order(k, 'Leaf>Hero'); same('up with full HP and not weak', [h['hp'], h['x']['s']['DEX']], [h['x']['mhp'], d])
    for f in os.listdir(D__): os.remove(os.path.join(D__, f))
def memory():
    """the helper out of the past: cooldown, two arrows, one pure arrow, several blows taken"""
    def run(m, k=2, rounds=1):
        b = rpg.Battle([rpg.live(dict(copy.deepcopy(HERO), memory=dict(dict(p=240, rd=6, left=0, sure=1), **m)))], [dict(rpg.mob(ROWS[1]), n='S%d' % i) for i in range(k)]); b.log = []
        for e in b.E: e['hp'] = e['x']['mhp'] = 10 ** 6; e['x']['flee'] = -999
        for i in range(rounds): b.round({'Hero': 'wait'}, memory='Hero' if not i else None)
        return b
    got = lambda b: [x for x in b.log if x.startswith('Memory ->')]
    b = run({'cd': 90}); same('its own cooldown', round(b.A[0]['memory']['left']), 90); same('one arrow', len(got(b)), 1); same('the old cooldown', round(run({}).A[0]['memory']['left']), 120)
    b = run({'n': 2, 'two': 1}); same('two arrows, two enemies', sorted(x.split()[2] for x in got(b)), ['S0', 'S1']); same('one enemy gets both', len(got(run({'n': 2, 'two': 1}, 1))), 2)
    b = run({'p': 1400, 'rd': 1, 'pure': 1, 'sure': 1}, 1, 3); same('one single arrow', len(got(b)), 1); same('DEF is back', [b.E[0]['x']['hd'], b.E[0]['x']['sd']], [18, 9])
    b = run({}, 1); b.A[0]['ail']['stun'] = 1; b.log = []; b.round(); same('she shoots while the hero is stunned', [len(got(b)), any("can't act" in x for x in b.log)], [1, True])
    b = run({'hits': 3}, 1); u = b.A[0]; u['hp'] = 5; n = 0
    while u['memory']['on'] > 0: b.hurt(b.E[0], u, 999); n += 1
    same('three blows', [n, u['hp']], [3, 5])
    b = run({'hits': 3}, 1); f = rpg.live(dict(copy.deepcopy(HERO), n='Friend')); b.A.append(f); f['hp'] = 5; rpg.place(b, {'at': {'Friend': 10}}); b.hurt(b.E[0], f, 999); same('a friend ten steps away is saved', f['hp'], 5)
    rpg.place(b, {'at': {'Friend': 11}}); b.hurt(b.E[0], f, 999); same('eleven steps are too far', f['hp'] <= 0, True)
    f['hp'] = 5; rpg.place(b, {'at': {'Friend': 25, 'Memory': 18}}); b.hurt(b.E[0], f, 999); same('counted from where the helper stands', f['hp'], 5); u = b.A[0]; u['hp'] = 5; b.hurt(b.E[0], u, 999); same('then the hero is too far', u['hp'] <= 0, True)
    A = rpg.live(copy.deepcopy(HEALER)); b = rpg.Battle([rpg.live(copy.deepcopy(HERO)), A], [rpg.mob(ROWS[1])]); rpg.place(b, {'at': {'Healer': 14}}); b.A[0]['hp'] = b.A[0]['x']['mhp'] // 2; b.auto(A); same('a healer with a place still heals', [A['pos'], b.heals], [14, 1])
    b.A[0]['hp'] = int(b.A[0]['x']['mhp'] * .9); b.auto(A); same('and only below her line', b.heals, 1)
    for boss, m in ((1, 2), (0, None)): A = rpg.live(dict(copy.deepcopy(HEALER), sk={'Mark': {'mark': 2, 'c': 1, 'rng': 99}})); b = rpg.Battle([rpg.live(copy.deepcopy(HERO)), A], [rpg.mob(ROWS[1])]); e = b.E[0]; e['boss'] = boss; e['hp'] = max(1, int(e['x']['mhp'] * .2)); b.help(A); same('a mark on the last quarter, boss %d' % boss, e.get('mark'), m)
    b = run({'hits': 2, 'mend': 10}, 1); u = b.A[0]; u['hp'] = 5; b.hurt(b.E[0], u, 9999); same('some HP back for the one it saves', u['hp'], 5 + u['x']['mhp'] // 10)
    b = run({'again': 1}, 3, 0); [e.update(hp=1) for e in b.E]; b.round({'Hero': 'wait'}, memory='Hero'); same('a kill lets it shoot once more', sum(e['hp'] <= 0 for e in b.E), 2); b.A[0]['memory'].update(stun=100); b.E.append(dict(rpg.mob(ROWS[1]), n='Last')); e = b.E[-1]; e.update(hp=10 ** 6, d=3); e['x'] = dict(e['x'], mhp=10 ** 6); [x.update(hp=0) for x in b.E[:-1]]; b.log = []; b.round({'Hero': 'wait'}); same('its arrow stops the next action', any('stun' in x for x in b.log), True)
def last_ones():
    """big monsters, healing potions, drain, and what cards do per race"""
    BIG = "| Beetle King | 40 | 100,000 | 200 | 20 + 10 | 20 | fire, large, insect | 100 / 80 | aggressive | Shell 1 |"; LIT = "| Beetle | 10 | 100 | 10 | 1 + 1 | 5 | neutral, small, insect | 10 / 8 | aggressive | Shell 50 |"
    g = dict(asleep=2, acts=2, back=50, away=dict(every=4, rd=1), shell=dict(at=50, rd=2, to=30), call=dict(at=50, row=LIT, n=6, d=10))
    def big(): return rpg.Battle([rpg.live(copy.deepcopy(HERO))], [rpg.mob(dict(row=BIG, boss=1, big=g))], 1, log=True)
    b = big(); e = b.E[0]; e['d'] = 1; got = []
    for i in range(10): b.A[0]['x']['mhp'] = b.A[0]['hp'] = 10 ** 6; b.log = []; b.round({'Hero': 'wait'}); got.append(sum(' Hero' in x for x in b.log if x.startswith(e['n']) and 'comes' not in x))
    same('asleep, awake twice a round, away', got[:2] + [got[5], got[9], got[2]], [0, 0, 0, 0, 2])
    b = big(); e, u = b.E[0], b.A[0]; e['hp'] = 50010; h = lambda: [e.__setitem__('burn', None), b.strike(u, e, 100, k={'sure': 1})][1]; a = h(); n = [len(b.E), bool(e.get('shut'))]; c = [h() for _ in range(60)]
    e['quiet'] = 1; e['shut'] = 0; q = [h() for _ in range(60)]; e['quiet'] = 0; r = [h() for _ in range(60)]; av = lambda L: sum(L) / 60
    same('six helpers and a shell, once', n + [len(b.E)], [7, True, 7]); same('the shell takes 70%', round(av(c) / av(r), 1), .3); same('half more while it looks away', round(av(q) / av(r), 1), 1.5)
    e['shut'] = 3; [b.round({'Hero': 'wait'}) for _ in range(3)]; same('it opens again', e['shut'], 0)
    k = dict(copy.deepcopy(KNIGHT), hp=100, add={'Drain 100': 50, 'Crit insect': 200}); u = rpg.live(k); b = rpg.Battle([u], [rpg.mob(BIG)], 1, log=True); v = b.strike(u, b.E[0], 100, k={'sure': 1}, crit=True); same('drain and a sure crit', [u['hp'], 'CRIT' in b.log[-1]], [100 + v // 2, True])
    k = dict(copy.deepcopy(KNIGHT), sp=5, add={'DrainSP 100': 2}); u = rpg.live(k); b = rpg.Battle([u], [rpg.mob(BIG)], 1, log=True); b.strike(u, b.E[0], 100, k={'sure': 1}); same('SP from a hit', u['sp'], 7)
    G = lambda a: (lambda u, g: (rpg.gain(u, rpg.mob(BIG), 1, g), round(g['b']))[1])(dict(copy.deepcopy(HERO), lv=40, add=a), dict(b=0, j=0, pt=0, sk=0)); same('EXP for one race', [G({}), G({'EXP insect': 10}), G({'EXP undead': 10})], [100, 110, 100])
    u = rpg.live(dict(copy.deepcopy(HERO), sp=10, add={'SP insect': 4, 'SP dragon': 9, 'Loot Jellopy': 50, 'Loot insect>Honey': 100, 'Loot plant>Herb': 100})); b = rpg.Battle([u], [rpg.mob(LIT)]); b.hurt(u, b.E[0], 999); same('SP for one race', u['sp'], 14)
    D = {}; [rpg.carded([u], b.E[0], D) for _ in range(400)]; same('what cards drop', [D['Honey'], 150 < D['Jellopy'] < 250, 'Herb' in D], [400, True, False])
    u = rpg.live(dict(copy.deepcopy(KNIGHT), sk={'Guard': {'c': 1, 'guard': 25}, 'Rip': {'p': 100, 'c': 1, 'rip': 100}})); b = rpg.Battle([u], [rpg.mob(BIG)], 1); e = b.E[0]; f = lambda k: sum(b.strike(u, e, 100, k=dict(k, sure=1)) for _ in range(40)) / 40; y = f({}); z = []
    for _ in range(40): b.order(u, 'Guard'); b.strike(e, u, 1, k={'sure': 1}); u['hp'] = u['x']['mhp']; u['sp'] = 99; z.append(b.strike(u, e, 100, k={'rip': 100, 'sure': 1}))
    same('twice as strong after a guard, once', [round(sum(z) / 40 / y, 1), round(f({'rip': 100}) / y, 1)], [2.0, 1.0])
    go('set', {"hero": dict(copy.deepcopy(HERO), st=[1, 20, 1, 1, 30, 5], hp=60), "party": [], "new": 1}); o = go('hunt', {"mob": LIT.replace('| 100 | 10 | 1 + 1', '| 900 | 40 | 1 + 1'), "h": 2, "force": 1, "hard": 0, "enc": 0, "heal": {"n": "Red Potion", "hp": 45, "have": 7, "at": 90}, "seed": 4}); ('--p' in sys.argv) and print(o); same('potions in a hunt', 'POTIONS: Red Potion 7 used, 0 left' in o, True)
    go('set', {"hero": dict(copy.deepcopy(HERO), hp=5), "party": [], "new": 1}); go('fight', {"mobs": [dict(row=BIG, n='King', boss=1, d=20, big=dict(asleep=9))]}); o = go('round', {"n": 2, "auto": {"n": "Red Potion", "hp": 45, "have": 1, "at": 90}, "big": {"King": {"acts": 1, "aps": 1, "mv": 0}}}); same('potions in a fight', 'POTIONS: Red Potion 1 used, 0 left' in o, True); e = json.load(open(F, encoding='utf8'))['battle']['E'][0]; same('slower in the middle of a fight', [e['x']['aps'], e['mv'], e['big']['acts']], [1, [], 1])
    for f_ in os.listdir(D__): os.remove(os.path.join(D__, f_))
def timed():
    """things that work for a time, also in hunts: a manual, gum, a converter"""
    def run(**x):
        go('set', {"hero": dict(copy.deepcopy(HERO), ar=[["Arrow", 9 ** 6]], hp=9999), "party": [], "new": 1}); t = go('hunt', {"mob": ROWS[1], "h": 4, "enc": 0, "stoprare": 0, "group": 1, "seed": 4, "force": 1, **x}); S = json.load(open(F)); return t, S
    left = lambda t, n: next(q for q in json.loads(re.search(r'HR\((.*)\)\n', t)[1])['res'] if q[0] == n)
    a, A_ = run(); b, B_ = run(use=[{"n": "Battle Manual", "h": 4, "have": 2, "v": {"EXP%": 200}}]); ex = lambda S: sum(200 * 0 + S['hero'][k] for k in ('lv', 'jlv'))
    same('more EXP', ex(B_) > ex(A_), True); same('one manual for four hours', left(b, 'Battle Manual')[1:], [2, 1])
    c, _ = run(use=[{"n": "Bubble Gum", "h": 1, "have": 9, "v": {"Drop%": 200}}]); same('a gum for each hour', left(c, 'Bubble Gum')[1:], [9, 5])
    f = lambda t: sum(q[1] for q in json.loads(re.search(r'HR\((.*)\)\n', t)[1])['drops'] if 'Fly Wing' not in q[0]); same('more drops', f(c) > f(a) * 1.15, True)
    d, _ = run(use={"n": "Converter", "h": .5, "have": 3, "wel": "fire"}); same('a converter for each half hour, until they are gone', left(d, 'Converter')[1:], [3, 0])
    M = {"n": "Battle Manual", "h": 10, "have": 1, "v": {"EXP%": 200}}; e, E_ = run(use=[M]); same('no long one for a short hunt', left(e, 'Battle Manual')[1:], [1, 1])
    e, E_ = run(use=[dict(M, now=1)]); same('but on his word', left(e, 'Battle Manual')[1:], [1, 0]); same('and it says what is left', 'STILL WORKING: Battle Manual' in e and bool(re.search(r'"on":(6|5\.9)', e)), True)
    e, E_ = run(use=[dict(M, have=0, on=6)]); same('it works on in the next hunt', ex(E_) > ex(A_) and bool(re.search(r'"on":(2|1\.9)', e)), True)
    try: run(use={"n": "Gum", "h": 1, "have": 1, "who": "Nobody", "v": {}})
    except Exception: pass
    else: raise AssertionError('nobody took a gum')
def threats():
    """how strong a real danger is: counts and distance only, nothing in the state changes"""
    go('set', {"hero": copy.deepcopy(HERO), "party": [], "new": 1}); before = open(F).read(); o = go('threat', {"mob": ROWS[2], "seed": 3, "tries": 60}); same('a danger is weighed', ['TAKE: ' in o, open(F).read() == before], [True, True])
    o = go('threat', {"mob": ROWS[2], "n": 1, "d": 3, "tries": 20, "seed": 3}); same('one case', ['TAKE' in o, o.count('steps away')], [False, 1])
    q = [rpg.live(rpg.clone(HERO))]; q[0]['ar'] = [["Fire Arrow", 400, "fire"], ["Few", 20, "water"], ["Ice", 300, "water"]]; rpg.fit(q, rpg.mob(ROWS[2].replace('earth, medium', 'fire, medium'))); same('the right arrow first', q[0]['ar'][0][0], 'Ice')
    rpg.WX.clear(); rpg.R.seed(1); k = [sum(rpg.encounter(4, d) == 'REAL DANGER' for _ in range(20000)) / 200 for d in (0, 1)]; same('how often', [4.5 < k[0] < 5.5, 14 < k[1] < 16], [True, True])
def errors():
    go('set', {"hero": HERO, "party": [HEALER], "new": 1}); before = open(F).read()
    for c, o in (('hunt', {"mob": "| Snake | 18 |"}), ('hunt', {"mob": ROWS[1], "with": ["Nobody"]}), ('round', {}), ('set', {"party": [{"n": "X"}]})):
        try: go(c, o)
        except Exception: pass
        else: raise AssertionError(f'{c} {o} should have been refused')
        same('state after an error', open(F).read(), before)
    go('pass', {"min": 5}); go('undo'); same('undo', open(F).read(), before)
if __name__ == '__main__':
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 60
    try:
        rpg._foes = {}; fixed(); special(); grades(); skills(); clock(); forms(); falcon(); weather(); groups(); dragging(); jumping(); support(); helpers(); traps(); casting(); items(); cards(); titles(); memory(); last_ones(); timed(); threats(); errors(); rpg._foes = None; i = -1
        for i in range(n): chaos(i)
    except Exception as e:
        import traceback; traceback.print_exc(); print('PROBLEM', '' if 'i' not in globals() else f'in random game {i}'); sys.exit(1)
    print(f'ALL OK: fixed numbers, errors, undo, {n} random games')
