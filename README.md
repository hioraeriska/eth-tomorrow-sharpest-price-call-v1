# ETH Tomorrow: Sharpest Price Call Wins $3

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/hioraeriska/eth-tomorrow-sharpest-price-call-v1/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/hioraeriska/eth-tomorrow-sharpest-price-call-v1/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

A deterministic program that writes one short ETH forecast for tomorrow to `/output/entry.txt`: a price call, the thesis behind it, and the level that would prove it wrong.

The call is grounded in live market data at build time (Dec 6, 2026): ETH at $1,311 after a 15.6% one-day slide, 14 straight sessions of spot ETF outflows, and over $600M of ETH liquidations in 24 hours.

Run it with Node 22.18 or later: `node main.ts`. It writes the same 345-character text on every run.

Verified locally: two runs produce byte-identical output, and the text stays inside the competition's 1-600 character gate.
