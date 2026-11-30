# mkfn-donut_duel

[![bounty](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/aditisstillalive/mkfn-donut_duel/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/aditisstillalive/mkfn-donut_duel/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

Entry for the make.fun bounty **Donut Duel: The 1 kg High-Protein Recipe**.

`main.ts` holds a yeast-donut formula for 1 kg of strong (12-14% protein) flour,
checks its baker's percentages (liquid 69%, instant yeast 1.5%, salt 1.8%,
sugar and butter 12% each), checks the text fits the 1000-character gate, and
writes the recipe to `/output/entry.txt`.

```sh
node main.ts                                  # writes /output/entry.txt
ENTRY_PATH=./entry.txt node main.ts           # local run
```

Runs on Node 22.18+ with no dependencies.
