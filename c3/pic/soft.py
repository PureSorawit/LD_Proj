#!/usr/bin/env python3
"""Softens a picture so that blue and green sit quietly in the warm light, crops, shrinks and saves it.
python3 soft.py IN OUT.webp [width=900] [cool=.62] [warm=.88] [crop=40,30,1310,862]   (cool, warm: 1 = as it is, 0 = gray)"""
import sys, cv2, numpy as np
o = dict(a.split('=') for a in sys.argv[3:]); im = cv2.imread(sys.argv[1])
if o.get('crop'): a, b, c, d = map(int, o['crop'].split(',')); im = im[b:d, a:c]
w = int(o.get('width', 900)); im = cv2.resize(im, (w, round(im.shape[0] * w / im.shape[1])), interpolation=cv2.INTER_AREA)
H, S, _ = cv2.split(cv2.cvtColor(im, cv2.COLOR_BGR2HSV)); f = im.astype(np.float32); g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32)[..., None]
m = cv2.GaussianBlur(((H > 38) & (H < 135) & (S > 50)).astype(np.float32), (0, 0), 1.2)[..., None]
x = g + (f - g) * (float(o.get('warm', .88)) * (1 - m) + float(o.get('cool', .62)) * m); x = x * (1 - .1 * m) + np.array([150, 185, 205], np.float32) * .1 * m
cv2.imwrite(sys.argv[2], np.clip(x, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86])
