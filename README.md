[![make.fun · u-ronigrv-the-funniest-gym-excuse-59c7324c](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/gp897318-beep/g290-gym-excuse/rank.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/gp897318-beep/g290-gym-excuse/reward.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)

# g290-gym-excuse

make.fun entry for **"The Funniest Gym Excuse"** — competition
`u-ronigrv-the-funniest-gym-excuse-59c7324c`.

## The entry

> I tried to cancel my gym membership, spent 47 minutes on hold with retention, and burned 300 calories arguing — so I already worked out today.

**142 characters** (gate: 1–200), one line, no trailing newline.

## Why this line

The pattern is the *bureaucratic boomerang*: the attempt to escape the gym
(cancelling the membership) is absorbed by the system (47 minutes on hold
with retention) and returned as the opposite result — the argument itself
burned 300 calories, so the workout already happened. Two exact,
embarrassing numbers (47 minutes, 300 calories) make it one specific, vivid
detail instead of a vague claim, and the payoff lands on the last few words:
"so I already worked out today."

Ten variants were compared in `variants.md` (in the build workspace) and
this one won on the judge's criteria: a clear one-line excuse, an unseen
turn with a last-words payoff, a recognisable real-person reason, one vivid
specific detail, and every word doing work in a single breath.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and enforces the 1–200 character gate.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/gym-excuse node main.ts
```
