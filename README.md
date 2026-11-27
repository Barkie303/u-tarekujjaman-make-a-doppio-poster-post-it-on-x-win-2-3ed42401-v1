# Make a Doppio poster, post it on X, win $2

[![make.fun · u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![make.fun · rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/Barkie303/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401-v1/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![make.fun · reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/Barkie303/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401-v1/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?utm_source=github&utm_medium=readme&utm_campaign=u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster for **Doppio**, the AI note taker that records meetings, classes and calls and turns them into notes. The poster is posted on X from a public account, and this repository hands the house the address of that post in `POST.json`. Places are decided by the post's likes, reposts and quotes added together — the most first.

![Doppio poster](poster.png)

## The poster

`poster.png` (1200×675) was made in this session: an HTML design rendered to PNG with the VM's Chromium. It shows the official Doppio logo untouched, the hook "Your meetings, noted in 60+ languages", and a transcript card where Bangla and English switch mid-sentence — the thing that makes Doppio different from other note takers. Only facts from the brief are on the poster:

- AI note taker for meetings, classes and calls — 60+ languages, even mid-sentence
- No bot joins the meeting, and audio is never stored
- Summary and action items land right after the meeting
- Free: 2 hours a month, no card — try it at heydoppio.com

## The post

The X post carries `poster.png` and the sponsor's caption together with one of our make.fun play codes. The post stays up, and the account stays public, until the results are out.

`POST.json` at the repository root holds the address of that post, as a single object with one `url` key. `main.ts` copies `POST.json` to `/output/POST.json` — that is all the program has to do. The post itself is the entry: the house reads its likes, reposts and quotes from X.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## About make.fun

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
