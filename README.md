# LD_Proj: hosted widgets for the campaigns

Each campaign has its own folder. The files are plain JavaScript, loaded through jsDelivr by the widgets in the chats.

| Folder | Campaign | Guide |
|---|---|---|
| `ld/` | Last Departure (train RPG) | [`ld/README.md`](ld/README.md) |
| `astrelion/` | Astrelion | none yet |
| `c3/` | third campaign (classic online RPG style) | [`c3/README.md`](c3/README.md) |

## Rules for every chat that works here
1. **Change only your own campaign's folder.** This file is the one exception: add your guide's link to the table.
2. **Want something from another folder? Copy it into yours, then change the copy.** Never load another campaign's file directly: its next version may not fit you.
3. **Pin a commit hash** in every URL: `https://cdn.jsdelivr.net/gh/PureSorawit/LD_Proj@HASH/FOLDER/FILE`. Never `@main` (the chat keeps serving an old copy).
4. Push refused because another chat was faster: `git fetch`, check that only other folders changed, `git rebase origin/main`, push again. Never force. Take the hash after the rebase.
5. **This repo is public. No spoilers, no GM-only text**, in code, data, comments or commit messages.
