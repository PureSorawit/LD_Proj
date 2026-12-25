#!/bin/bash
# Pictures through OpenAI's own program Codex, on the owner's ChatGPT plan. The sign-in key stays in ~/gpt, never in this repo.
# gpt.sh login            prints a link and a one-time code (15 minutes); the owner enters it on OpenAI's page
# gpt.sh wait             waits until he is signed in (at most 9 minutes)
# gpt.sh make TEXT.txt OUT.png [PICTURE.png]   one picture; with PICTURE it is changed or used as a model
# gpt.sh out              signs out and deletes the key
set -e
G=$HOME/gpt; mkdir -p -m 700 "$G/home"; export CODEX_HOME=$G/home; C=$G/node_modules/.bin/codex
[ -x "$C" ] || npm i --silent --prefix "$G" @openai/codex >/dev/null
case $1 in
 login) (setsid nohup "$C" login --device-auth >"$G/login.log" 2>&1 &); sleep 8; sed 's/\x1b\[[0-9;]*m//g' "$G/login.log";;
 wait) for i in $(seq 1 108); do [ -f "$CODEX_HOME/auth.json" ] && break; sleep 5; done; "$C" login status;;
 make) J=$(mktemp -d); { echo "Use your built-in image generation tool (not code, not a script) exactly once. Make one picture, high quality. Then copy the result as out.png into the current folder and finish. Do nothing else."; [ -z "$4" ] || echo "The attached picture is the one meant below."; cat "$2"; } >"$J/p.txt"
  A=(); if [ -n "$4" ]; then cp "$4" "$J/in.png"; A=(-i in.png); fi
  O=$(realpath -m "$3"); cd "$J"; timeout 400 "$C" exec --skip-git-repo-check -s workspace-write "${A[@]}" - <p.txt >run.log 2>&1 || true
  [ -f out.png ] && cp out.png "$O" && echo "saved $O" || { tail -15 run.log; exit 1; };;
 out) "$C" logout || true; rm -f "$CODEX_HOME/auth.json"; "$C" login status || true;;
 *) sed -n 2,7p "$0";;
esac
