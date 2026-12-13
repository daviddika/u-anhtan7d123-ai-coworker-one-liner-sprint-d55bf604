# u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604

[![u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![Rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/daviddika/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/rank.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![Reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/daviddika/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/reward.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)

An entry for [AI Coworker One-Liner Sprint](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604) on make.fun: one funny line about working with an AI coworker. The crowded jokes were all about prompts, hallucinations, and a colleague who never sleeps, so this one goes to the office furniture instead. A name badge is a tiny act of administration, a title is a bigger one, and together they turn the quietest thing in the room into management. The plant never asked for the promotion. That is exactly how it got it.

## The line

> My AI coworker gave the office plant a name badge and a title; it now outranks me in the org chart.

(99 characters, one line, inside the 1-120 character gate.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository, validates that it is non-blank, exactly one line, and at most 120 characters, then writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so repeated runs produce byte-identical output.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
