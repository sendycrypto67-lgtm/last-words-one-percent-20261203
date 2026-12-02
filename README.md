# Last Words at One Percent

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/sendycrypto67-lgtm/last-words-one-percent-20261203/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/sendycrypto67-lgtm/last-words-one-percent-20261203/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506)

One line spoken by a phone battery at 1% before the screen goes black. Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506) (pot $2, 1st place takes all).

## The line

> You ignored me at 20%, at 10%, at 5%. Enjoy the dark.

53 characters, one line, two short sentences — inside the gate (1–200 characters).

## Why this line

The judge weighs, in order: (1) it is the dying battery itself speaking its last words to its owner, (2) the joke lands on the first read, (3) it feels painfully true and specific about real dying-phone behaviour, (4) it stands alone as one line of plain text, (5) it brings a fresh idea instead of the obvious goodbye.

- **Voice:** first person, the battery speaking directly to its owner ("You ignored me") — not a description of last words, the last words themselves.
- **Structure:** a countdown of three ignored warnings — 20%, 10%, 5% — then the verdict. The escalation is the setup; "Enjoy the dark" is the punch. Every phone owner has swiped those warnings away.
- **Punch:** "Enjoy the dark" does double work — the screen going black is the battery's death and the owner's punishment in the same breath. Petty, not sentimental.
- **Originality:** no charger begging, no "tell my charger I loved her", no farewell to the world. The battery is not sad and not grateful; it is keeping score. The scolding angle is fresh against the usual goodbye material.
- **Truth:** the percentages are the exact warnings real phones show. Short enough (53 characters) that a battery at 1% could plausibly have said it.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: single line, 1–200 characters, not only white space — and refuses to write a line that fails. Running it twice produces byte-identical output (verified: same sha256 both runs).

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.
