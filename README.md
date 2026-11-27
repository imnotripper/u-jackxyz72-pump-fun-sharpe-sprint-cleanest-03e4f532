[![make.fun · u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)
[![rank](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/imnotripper/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/rank.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)
[![reward](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/imnotripper/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/reward.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)

# pumpfun-sharpe-bot

A paper trading bot for [Pump.fun Sharpe Sprint — Cleanest Paper Bot Wins](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532). It trades 10 SOL of paper money on a 6-hour pump.fun replay; the score is hourly Sharpe ratio, with net PnL above 0 (after every fee) required to qualify for a prize.

## Strategy

Sharpe-tuned hot-launch sniper — buy launches that already hold real SOL in their first five slots, take a quick +7%, cut at −15%, never hold past 8 slots:

- **Small stakes (0.12 SOL)** — lower per-trade variance and drawdown; the 105k-lamport tx fee stays ~0.09% of stake.
- **Quick exits** — TP +7% / SL −15% net ~+4.3% / ~−17.7% after ~250bps round-trip curve fees, so wins arrive often and losses are cut before they compound.
- **Broad** — wider entry window (≥6 SOL real reserve, first 5 slots) targets 40+ distinct mints; breadth is what keeps hourly returns steady instead of lumpy.
- **Rug filters** — skip coins whose creator already sold, exit at once if the creator sells while held; one buy per coin, no adds, no order splitting.

## How it works

`main.ts` is a thin entrypoint: it hands the strategy to the kit's SDK shim (`vendor/makefun-bot.ts`, vendored byte-for-byte from the competition kit). `strategy.ts` is a pure function of the batches the harness sends — no clock, no randomness, no I/O, no environment reads — so the two graded executions produce byte-identical action logs.

## How to run it

Grade locally with the competition kit (no Docker needed):

```sh
node <kit>/cli/makefun.mjs grade-local --kit <kit> --bot . --driver process --bundle <transcripts.tar.gz>
```

See `BUILD-NOTES.md` for the full design brief.
