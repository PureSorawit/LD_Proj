# c3/pic: pictures
Shown once in a while, never made during play. Generated with ChatGPT's picture tool (`gpt.sh`) or the open model Anima.
- `places/` houses, shops, towns. `people/` portraits.
- WebP, 900 wide (portraits 600 wide), under 150 KB. Plain file names: what it shows, then the time of day.
- Show one: `<img src="https://cdn.jsdelivr.net/gh/PureSorawit/LD_Proj@HASH/c3/pic/places/home-evening.webp" alt="A stone house in the evening" style="display:block;width:100%;border-radius:12px">`
- `soft.py` takes the edge off blue and green, crops and shrinks. Every picture goes through it (soft ones with cool=.9 warm=.95).
- `gpt.sh` makes or changes a picture: login, wait, make, out. The key never goes into this repo.
