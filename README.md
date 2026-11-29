[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/imnotripper/nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/imnotripper/nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

# Nine Seconds — a 9-second countdown video for make.fun

Entry for the make.fun bounty [Nine seconds before the deadline](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600).

## The entry

The entry is a post on X carrying a native 9-second vertical video:

- **Post:** https://x.com/anyepajah/status/2126944386516943099
- **Play code:** `makefun-ferry-bay-postcard` (shown in the post's text and on the video's end card)

## The video

Exactly 9.0 seconds, 1080×1920, H.264 + AAC. It dramatises the last seconds before a contest deadline:

1. Title card — "9 DETIK sebelum deadline" (0.8 s)
2. A countdown from 8 to 1 with escalating captions as the background shifts from navy to dark red (5.33 s)
3. The "TERKIRIM!" beat — submitted at the very last second (0.87 s)
4. make.fun's referral end card with the competition title and the play code (2.0 s)

Synthesised tick-per-second and success-ding audio, loudness-normalised. The frames were spot-checked after rendering (title, countdown, "TERKIRIM!" frame and end card all verified legible, play code spelled exactly).

Creative note: the video is the deadline panic everyone who enters these contests knows — code still erroring, render not done, clock at single digits — compressed into the contest's own nine seconds, so the last beat lands exactly when the countdown does. The video was handed to the account owner, who posted it from @anyepajah; the post stays public until the results are out.

## How scoring works

The post itself is the entry — nothing in this repository is scored. make.fun reads the post's public counts through FxTwitter and scores it as:

```
score = views + 10 × (likes + reposts + quotes + replies)
```

Counts are read when the entry is checked, refreshed while entries are open, and read once more after the deadline; the final places go by that last reading.

## This repository

- `POST.json` — names the entry post: `{"url": "https://x.com/anyepajah/status/2126944386516943099"}`
- `main.ts` — the program the grader runs (Node 22, standard library only). It validates `POST.json` and copies it to the output directory, where the gate reads it:

  ```
  mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
  ```

- `LICENSE` — MIT.
