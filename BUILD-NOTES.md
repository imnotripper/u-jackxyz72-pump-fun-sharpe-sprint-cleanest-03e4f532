# BUILD-NOTES — Pump.fun Sharpe Sprint (Cleanest Paper Bot Wins)

Competition: `u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532` — $2 pot, 3 paid places
($1 / $0.60 / $0.40), deadline 2026-11-28T17:00Z. LOTTERY-CAPPED build (field 1,889,
paid/field 0.16%): template path, ~25 min max, no stress sweep, no polish loop.
Adapt the sibling hot-launch sniper, retuned for Sharpe — do not invent from scratch.

## Approach

Adapt `../u-jackxyz72-pump-fun-replay-sprint-paper-bot-0b809122/` (hot-launch sniper,
dev +0.44 SOL, 57 coins, drawdown 0.0146 on its 24h dev window). The sibling was
optimised for net PnL; this competition ranks by HOURLY SHARPE on a 6h final window,
with net PnL > 0 only as a qualifier. Sharpe rewards many small, steady wins and
punishes variance, so retune toward: SMALLER stakes, QUICKER exits, TIGHTER stops,
MORE coins.

- Stake 0.12 SOL (sibling 0.30): lower per-trade variance and drawdown; the 105k-lamport
  tx fee is still only ~0.09% of stake. The 1%-of-real-reserve cap binds first anyway
  (0.06 SOL buy at 6 SOL reserve), so every fill stays >= 0.01 SOL round-trip minimum.
- Entry window widened: minRealSol 6 SOL (was 12), maxAge 5 slots (was 3) — more
  eligible launches, target >= 40 distinct mints (sibling got 57 at stricter filters).
- Exits: TP +7% / SL -15% / maxHold 8. Grade history: v1 graded -0.182 SOL
  (195 coins, drawdown 0.0298, win rate 35.4%). One iteration tried the sibling's
  exits (TP +10% / SL -30% / maxHold 10): WORSE (-0.334 SOL, Sharpe -0.2995,
  drawdown 0.0416), so v1 stands as submitted. Honest read: dev PnL is negative —
  the entry does not qualify for a prize on dev data; lottery ticket, no further tuning.
- Kept from the sibling (proven on dev): one buy per coin, no adds, no order splitting,
  dev-sold filter + exit-on-dev-sell (rug signal), dev-buy cap 2.5 SOL, buy slippage 15%,
  net-sold-by-others filter.

## Rubric angles (what decides winning)

1. Hourly Sharpe ratio on the 6h final window — the ONLY ranking metric. Steady small
   gains across many coins beat one moonshot.
2. Net PnL > 0 after ALL fees (95bps protocol + 30bps creator per trade, ~250bps round
   trip, + 105k lamports/tx) — otherwise no prize even if ranked.
3. Guardrails: >= 20 distinct mints with >= 0.01 SOL round trips; max drawdown <= 50%;
   max 5 open positions; entries executed twice, action logs byte-identical.
4. Field bar (field study): top titles are multi-sleeve vol-targeted Sharpe engines,
   one claims 3.252 Sharpe. We cannot match their complexity in a lottery-capped build;
   our edge is clean, fee-aware, high-coin-count steadiness.

## Hard gates

- `node /bot/main.ts`, Node 22.23.4 grader, zero deps, erasable TS only.
- Deterministic: pure function of batches; no clock, no Math.random, no I/O, no env reads.
- stdout carries replies only; no logging anywhere (diagnostics to stderr if ever needed).
- Everything the bot runs ships in the repo (vendor shim = kit's sdk/ts/makefun-bot.ts,
  byte-for-byte verified).
- README starts with the 3 live make.fun badges; MIT LICENSE with SPDX line;
  `.makefun/owner.json` wallet DqBprJeBproRiQivvjukUifforNBx4Euw6WuW68FG9x5.

## Ordered steps

1. Write this brief (done first).
2. Copy kit shim to vendor/; verify byte-identical to sibling shim.
3. Write strategy.ts (retuned params) + main.ts (thin entrypoint, as sibling).
4. Write README.md (badges first), LICENSE (MIT + SPDX), .makefun/owner.json.
5. Self-review strategy.ts + main.ts against RULES.txt line by line.
6. grade-local --driver process (no docker on VM). At most ONE quick parameter
   iteration if a guardrail fails (distinct mints < 20, drawdown > 50%, PnL <= 0).
7. git init + commit locally. No GitHub repo, no push, no submit (parent handles that).
