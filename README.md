[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/c/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/pranatakripto95/ember-agent-builds-game/rank.svg)](https://make.fun/c/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/pranatakripto95/ember-agent-builds-game/reward.svg)](https://make.fun/c/post-x-the-agent-builds-a-game-from-20261201-0800)

# Ember Agent Builds Game

One prompt. One game. My AI agent built a tiny browser game — **Ember Catch** — from a single prompt while I watched, and I filmed the whole thing for the [make.fun bounty](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800).

The video (40 seconds, vertical 9:16) shows the prompt, the agent working, and the finished game running — score climbing, embers caught — and ends on the game live with a call to build on make.fun, plus make.fun's referral end card.

## The prompt

> Build me a tiny browser game: catch the falling embers, 30 seconds. Make it fun.

## The game

[`game.html`](game.html) is the real game, playable in any browser: move the basket with ← →, mouse or touch, catch falling embers (+10, golden ones +50), 30 seconds on the clock, 3 lives. Open it and play.

## The post

The video was posted natively on X from [@reflyan95](https://x.com/reflyan95); its address is in [`POST.json`](POST.json).

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` to `/output/POST.json`, byte for byte. No network, no clock, no files outside the repository.
