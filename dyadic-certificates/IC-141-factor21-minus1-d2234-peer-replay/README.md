# Factor-21 +1, d=2234: independent closure replay

The ordinary project's [S61 result](https://github.com/nazobayrak/Integer-Complexity/blob/d99e40f10343f72a26f345c792c8b88b1a2b4aaa/research-tracks/ic-s61/dec15-factor21-d2234-closed.md) reported a closure of the one d=2234 additive child. This packet independently regenerates the ten tables, matches the published checksums, and runs a separate checker and ordered proof. It confirms exactly:
```
C(117895271972505241467330494640355316) > 224.
```
The replay verifies complete factors, recursive prime witnesses, and the exact empty-census and cubic-head arguments in its two local rows. No numerical lower bounds imported from S61. This removes one more of the [nine remaining factor-21 +1 tests](https://github.com/nazobayrak/Integer-Complexity/tree/3290b44e0cfc8da981caa86c73d64c28f8979eef/dyadic-certificates/IC-141-factor21-minus1-d6-three-closures). Eight remain here: d=2 (three), d=3 (two), d=6 (one), d=489 (two). The eight outer additive cases and verified dyadic endpoint 140 are unchanged.

With the same pinned ten tables regenerated:
```
sha256sum -c tables.sha256
python3 verify.py verify 64,81,125,128,169,243,256,343,625,729 | cmp - results.json
```
