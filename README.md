# Sell a Comb to a Bald Man in One Line

A make.fun entry for the bounty
[Sell a Comb to a Bald Man in One Line](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da).

## The line

> For $9, this comb doubles as a back scratcher, a beard tamer, and the only hair product you'll ever need twice.

111 characters, under the 199-character limit.

## How it works

`main.ts` (Node 22+, stdlib only, no network, no secrets) writes exactly
that one line to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, as the grader does locally. No trailing newline,
so the file holds exactly the 111 characters the judge reads.

## Run it locally

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes `entry.txt`.
- `LICENSE` — MIT.
