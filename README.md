# The Printer Excuse Open

[![Make.fun competition](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/Namskuy/printer-excuse-open/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/Namskuy/printer-excuse-open/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)

Entry for the [The Printer Excuse Open](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
competition on make.fun: a program that writes one line of text — the funniest excuse for why the printer never works
exactly when you need it most — to `entry.txt`.

> I blamed the printer for the late report, IT checked the logs, and now Dave knows I printed it Tuesday and just forgot to pick it up.

`main.ts` (Node 22, standard library only) writes that line, with no trailing
newline, to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, default
`/output`). The line was picked from 30 candidates through the funnel recorded
in `FUNNEL.md` (30 → 12 → 6 → 3 → 1, judged on the published judge brief: a
one-line excuse, a real laugh, one spoken line, freshness, and a human voice).
The twist is original: the excuse collapses on the printer's own logs — the
machine kept the receipt, and Dave knows the narrator printed the report on
Tuesday and simply forgot to pick it up.

License: MIT (see LICENSE, added by the kit's init).

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/printer-out node main.ts
cat /tmp/printer-out/entry.txt
```

Requires Node 22.18 or later (the grader runs Node 22.23.4).
