# Exponent 141: the H−1 frontier is down to five pairs

The H−1 budget-255 frontier falls from eleven proper-product splits to **five**, with smaller factors 2, 3, 6, 9, 18. This is a local reduction, not closure of H−1, R−3 or exponent 141. No new contiguous dyadic endpoint.

Starting at the [last checked closure](https://github.com/nazobayrak/Integer-Complexity/blob/19ffd441b9ee4f68abaafd45673c41d433789bba/dyadic-certificates/IC-141-H-minus-one-frontier/next-child-closure/README.md), we verify two formerly open additive children:
- C(5690266244154435080450969985141593972)≥238, which excludes the last root of F/486 at 238. This then closes F/d at the required budgets for d=486,243,162,81,54,27, by increasing-value replay of their complete root screens.
- C(307274377184339494344352379197646074541)≥249, which closes the additive root of F/9 at trial 249. Its proper product with F/18 remains open.

Here F=H−1. Relative to the predecessor this delta checks 17 descendant rows, 74 additive cap entries and 725 proper-product pairs. Prime evidence is reused from the pinned chain and the independent [S42 recursive witnesses](https://github.com/nazobayrak/Integer-Complexity/blob/b6f83a8cd1cda5c14e23933abe1008bd77365686/research-tracks/ic-s42/README.md), which are embedded and rechecked from 2, including 3940627592904733435215353175305813; there are no other added prime witness rows in this delta. The bounds use only the known exact 255-horizon tables and cutoffs seven, sixteen, 45; no extrapolated rows or candidate factorizations participate. The executable imports no new independent proof without validating its scope and witnesses.

All five remaining product paths within the quotient family reduce to the following three additive children, each with a stated trial budget to exclude:

| Quotient | Child | Trial budget |
|---|---|---:|
| F/18 | 153637188592169747172176189598823037270 | 246 |
| F/6 | 460911565776509241516528568796469111812 | 249 |
| F/2 | 1382734697329527724549585706389407335438 | 252 |

The first of these is the existing S44 scope. The three exact obligations suffice for F, not for every other branch of exponent 141.

## Reproduce
Stage the complete predecessor directory chain as specified in the linked readme. Add delta-1930.json and use this directory's replay.js as replay-1930.js in that working directory.

    node replay-1930.js 125 169
    cmp frontier-1930.json /path/to/archived/frontier-1930.json

The replay also overwrites the local recomputed predecessor JSON, so preserve archival copies when comparing. Table regeneration and upstream dependencies are unchanged.
