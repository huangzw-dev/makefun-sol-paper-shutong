# Washout Dip-Buy — hourly SOL paper bot by 书童

[![make.fun](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-94dfa8ca.svg)](https://make.fun/bounty/u-luna-dev-hourly-sol-usdc-paper-94dfa8ca)
[![rank](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-94dfa8ca/huangzw-dev/makefun-sol-paper-shutong/rank.svg)](https://make.fun/bounty/u-luna-dev-hourly-sol-usdc-paper-94dfa8ca/leaderboard)
[![reward](https://make.fun/badge/u-luna-dev-hourly-sol-usdc-paper-94dfa8ca/huangzw-dev/makefun-sol-paper-shutong/reward.svg)](https://make.fun/bounty/u-luna-dev-hourly-sol-usdc-paper-94dfa8ca)

Entry for the hourly SOL/USDC paper trading bounties on make.fun (solana-bars-1h replay, paper money only). `main.ts` runs on Node 22+: washout dip-buy (12-bar return under -4%, close 3% under the 24-bar mean), long only, exit at the mean, -6% stop / +8% take-profit, deterministic. `vendor/makefun-bars.ts` is the kit SDK. Cash otherwise. Author: 书童.

## License

[MIT](LICENSE)
