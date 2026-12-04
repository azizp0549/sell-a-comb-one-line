[![make.fun · u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/azizp0549/sell-a-comb-one-line/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/azizp0549/sell-a-comb-one-line/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

# Sell a Comb to a Bald Man in One Line

An entry for the make.fun competition **"Sell a Comb to a Bald Man in One
Line"** (`u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`).

The program writes one sales line (139 characters) to `/output/entry.txt`:

> An alarm clock for your rooster, only $7.99 — wakes him five minutes
> before dawn, because even nature's own alarm deserves a snooze button.

Why this line: the judge weighs conviction first, then comic timing, then
originality, then economy. The line is a real pitch (the thing is named, a
price is given, a reason to act), played dead straight with the laugh
landing in the last few words, and the pair is fresh — a rooster, who *is*
nature's dawn alarm, being sold an alarm clock — not the comb and the bald
man retold.

## Run it

```sh
node main.ts
```

Node 22.18+ (the grader runs Node 22.23.4). No dependencies, no build
step — the file is TypeScript that Node runs directly via type stripping.

The output directory defaults to `/output` and can be overridden with
`MAKEFUN_OUTPUT_DIR`. The program is fully deterministic: no network, no
randomness, no clock — two runs produce byte-identical output.
