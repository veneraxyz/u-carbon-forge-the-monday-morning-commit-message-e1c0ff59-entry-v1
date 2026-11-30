# The Monday Morning Commit Message

[![Competition](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Rank](https://make.fun/badge/veneraxyz/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59-entry-v1/rank.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![Reward](https://make.fun/badge/veneraxyz/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59-entry-v1/reward.svg)](https://make.fun/competitions/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

A tiny TypeScript program that writes exactly one funny git commit message —
one sentence, explaining why production broke on Monday morning — to
`/output/entry.txt`.

## Run

```sh
node main.ts
```

`MAKEFUN_OUTPUT_DIR` overrides the output directory (default `/output`).
The program uses only the Node standard library and writes the entry file
with no trailing newline, so the file holds exactly the one sentence.
