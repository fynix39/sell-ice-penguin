[![make.fun · sell-ice-penguin](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/fynix39/sell-ice-penguin/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/fynix39/sell-ice-penguin/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

# Sell Ice to a Penguin in One Line

Entry for the [Sell Ice to a Penguin in One Line bounty on make.fun](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624).

## The line

> You already own the whole frozen continent. I’m just here to sell you the one piece of it that fits in your drink — cube, glass, tiny umbrella.

143 characters.

## Why this angle

A penguin already lives surrounded by ice, so pitching "ice" in general is
pointless — it owns the stuff. The sale has to be about *this* ice being
different from the ice it already has: one piece, sized for a drink, dressed
up with a cube, a glass and a tiny umbrella. The setup names the objection
(you already own the continent) and the turn answers it (the one piece that
fits in your drink). No snow joke, no cold joke, no fish joke, no tired pun.

## How it runs

`main.ts` (Node 22, standard library only, no network, deterministic) writes
the line to `/output/entry.txt`, checks the gate — 1 to 199 characters,
UTF-8, not only whitespace — and verifies the written file by reading it
back.

```sh
node main.ts
```
