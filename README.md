# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/denbisa/boost-x-note/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/denbisa/boost-x-note/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000)

An entry in the [make.fun](https://make.fun) bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261217-2000):
four quote posts from the public X account @ridhobudika, each quoting a
different @makefunai post, each in its own words carrying @makefunai and a
play code, with the quoted posts liked from the same account.

## The posts

`POSTS.json` names the four posts:

- https://x.com/ridhobudika/status/2133847481196929418
- https://x.com/ridhobudika/status/2133847757702222258
- https://x.com/ridhobudika/status/2133848111428796705
- https://x.com/ridhobudika/status/2133848423522812237

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/POSTS.json
```

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the output
directory — `/output` under the grader, `$MAKEFUN_OUTPUT_DIR` locally — and
exits 0. The score comes from the posts' reposts, quotes and likes on X.
`LICENSE` is MIT.
