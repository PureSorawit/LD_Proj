#!/usr/bin/env python3
"""Draws every example of README.md at phone and wide width, presses every button once, and names what is wrong.
python3 check.py [picture folder] [icon css file]. Run it after every change of a window."""
import re, sys, os, json, html
from playwright.sync_api import sync_playwright
H = os.path.dirname(os.path.abspath(__file__)); T = open(os.path.join(H, 'README.md'), encoding='utf8').read()
OUT = sys.argv[1] if len(sys.argv) > 1 else None; ICON = sys.argv[2] if len(sys.argv) > 2 else None
EX = re.findall(r'^```js ([\w. ]+)\n(.*?)^```', T, re.S | re.M)
# the app lays its own padding and line height over plain buttons, so only !important in a window counts
CSS = ''':root{--surface-2:#fff;--surface-1:#faf9f5;--surface-0:#f0eee6;--bg-neutral:#f1efe8;--bg-accent:#e6f1fb;--bg-danger:#fcebeb;--bg-success:#eaf3de;--bg-warning:#faeeda;--text-primary:#191919;--text-secondary:#5e5e5e;--text-muted:#777;--text-accent:#185fa5;--text-danger:#a32d2d;--text-success:#3b6d11;--text-warning:#854f0b;--border:#0002;--border-strong:#0004;--border-stronger:#0006;--fill-ghost-hover:#0001;--radius:8px}
body{margin:0;font:400 16px/1.7 system-ui,sans-serif;color:var(--text-primary);background:var(--surface-1)}
button{font:inherit;font-size:14px;line-height:1.7!important;padding:8px 16px!important;background:transparent;border:.5px solid var(--border-strong);border-radius:8px;color:inherit;cursor:pointer}input{font:inherit;height:36px}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden}'''
LOOK = '''()=>{const o=[],W=document.documentElement.clientWidth;const nm=e=>(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,30);
document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>W+1&&getComputedStyle(e).visibility!='hidden')o.push('too wide by '+Math.round(r.right-W)+': '+e.tagName+' '+nm(e))});
document.querySelectorAll('input[type=number]').forEach(e=>{if(getComputedStyle(e).appearance!='textfield')o.push('arrows in a number box')});
document.querySelectorAll('button').forEach(b=>{const r=b.getBoundingClientRect(),c=getComputedStyle(b);if(!r.width||c.visibility=='hidden')return;const g=document.createRange();g.selectNodeContents(b);const q=[...g.getClientRects()].filter(x=>x.width&&x.height);if(!q.length)return;const L=Math.min(...q.map(x=>x.left)),R=Math.max(...q.map(x=>x.right)),A=Math.min(...q.map(x=>x.top)),B=Math.max(...q.map(x=>x.bottom)),dx=(L+R)/2-(r.left+r.right)/2,dy=(A+B)/2-(r.top+r.bottom)/2;
if(R>r.right+1||L<r.left-1)o.push('text sticks out of the button: '+nm(b));if(c.flexDirection=='column'||c.justifyContent=='space-between'||c.textAlign=='left'||c.textAlign=='start'&&c.display=='flex'&&r.width>200)return;if(Math.abs(dx)>2||Math.abs(dy)>2.5)o.push('text off the middle by '+Math.round(dx)+' / '+Math.round(dy)+': '+nm(b))});return [...new Set(o)]}'''
bad = n = 0
with sync_playwright() as p:
    b = p.chromium.launch(**({'executable_path': '/usr/bin/google-chrome'} if os.path.exists('/usr/bin/google-chrome') else {}))
    for files, code in EX:
        files = files.split()
        for w in (360, 720):
            pg = b.new_page(viewport=dict(width=w, height=900)); err = []; pg.on('pageerror', lambda e: err.append('ERROR ' + str(e)[:160]))
            ids = 'cc tr bt rc pt st hr mn eb pn tt jn ca mp wk bg ac mk hm au fd ft sw po bx gu pl'.split(); run = lambda: None
            def load():
                pg.set_content('<style>' + CSS + '</style>' + (f'<style>{open(ICON).read()}</style>' if ICON else '') + ''.join(f'<div id="{i}"></div>' for i in ids) + '<script>window.sent=[];window.sendPrompt=t=>sent.push(t)</script>')
                for f in files: pg.add_script_tag(path=os.path.join(H, f))
                pg.add_script_tag(content=code)
            load(); pg.wait_for_timeout(60); found = list(pg.evaluate(LOOK)); k = pg.locator('button').count()
            if OUT: pg.screenshot(path=os.path.join(OUT, f"{files[-1]}-{w}.png"), full_page=True)
            for i in range(k if w == 360 else 0):
                if i: load()
                q = pg.locator('button').nth(i)
                if q.is_visible(): q.evaluate('e=>e.click()'); n += 1; found += pg.evaluate(LOOK)
            for x in sorted(set(found + err)): bad += 1; print(f'{files[-1]} {w}: {x}')
            pg.close()
    b.close()
print(f'{len(EX)} windows, {n} buttons pressed, {bad} problems' if bad else f'ALL OK: {len(EX)} windows, {n} buttons pressed')
