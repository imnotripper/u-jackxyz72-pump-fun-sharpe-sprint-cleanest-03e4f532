// pumpfun-sharpe-bot: a Sharpe-tuned hot-launch sniper for the pump.fun Sharpe sprint.
// Small stakes (0.12 SOL), quick +7% take-profit, tight -15% stop, max 8-slot holds,
// spread across many launches — steady hourly Sharpe, not moonshot PnL.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim is
// the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// The entrypoint writes nothing itself: runBot owns stdout (replies only) and the strategy
// never logs, so the two graded executions stay byte-identical.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
