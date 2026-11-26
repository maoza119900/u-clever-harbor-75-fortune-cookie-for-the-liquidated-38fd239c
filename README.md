# Fortune Cookie for the Liquidated Trader

One fortune cookie line for a crypto trader who has just been liquidated —
written for the make.fun competition
`u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c`.

[![competition](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c.svg)](https://make.fun/c/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)
[![rank](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/maoza119900/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/rank.svg)](https://make.fun/c/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)
[![reward](https://make.fun/badge/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/maoza119900/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c/reward.svg)](https://make.fun/c/u-clever-harbor-75-fortune-cookie-for-the-liquidated-38fd239c)

## The fortune

```
Your lucky numbers are 0, 0, 0, 0: the market has balanced your account with cosmic precision.
```

## Why this line

- **Fortune voice:** "Your lucky numbers are …" is the classic fortune-cookie
  opener, and "cosmic precision" keeps the small, oracular phrasing.
- **Trader and loss, both in it:** "the market" and "your account" name the
  trader; the four zeros are the loss — the account is at zero.
- **The joke lands on the loss, rueful and warm:** the loss is reframed as
  cosmic bookkeeping, not as the trader's stupidity. Nobody is mocked.
- **Fresh turn:** the word "liquidation" never appears. The turn is the double
  meaning of "balanced" — a balanced account is a good thing, until the
  balance is exactly zero.

## Gate

- **Words:** 17 (brief allows at most 20)
- **Characters:** 94, 95 with the trailing newline (gate allows 1–160)
- **Lines:** one line of plain text
- **Determinism:** the fortune is a fixed string constant — no clock, no
  randomness, no network, no file reads. Two runs produce byte-identical output.
- **Self-check:** `main.ts` verifies the gate (1–160 characters, not only
  whitespace) and the brief (one line, at most 20 words) before writing, and
  refuses to write if the fortune ever broke either.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Requires Node 22 or later (`main.ts` runs as-is on Node 22.18+; the grader runs
Node 22.23.4). In the grader sandbox the program writes to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
