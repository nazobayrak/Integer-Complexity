# Factor 21: W−3 reduces to four additive descendants

Let W=(R−2)/21=263378037586576709438016325026553778179. The [shared +2/+3 reduction](https://github.com/nazobayrak/Integer-Complexity/blob/ce86ded53067a8633fdaccb5f9e2c62ed8d5e848/dyadic-certificates/IC-141-factor21-minus2-merged/README.md) makes the common target T=W−3 at trial 247. This packet does not yet close it. Starting from the ten exact residue tables and the known C(W−4)≥247, there is no additive root at T and there are 306 screened product IDs. A replay of 421 ordered descendant exclusions reduces their smaller divisors to 2,4,8,16. T has complete factorization
```
2^12 · 19 · 43 · 73 · 127 · 337 · 5419 · 92737 · 649657 · 77158673929.
```

Apply the [cubic head criterion](https://github.com/nazobayrak/Integer-Complexity/blob/ce86ded53067a8633fdaccb5f9e2c62ed8d5e848/integer-complexity/cubic-head-criterion/README.md) with D=16. Since T>D³, an optimal product has exactly one outer atom above D; the atom must be rooted at addition, because all top products are flattened and a unit factor can be omitted. All remaining outer atoms have product d≤D; the resulting allowed root d is one of 2,4,8,16 with its exact small cost. Conversely any affordable additive expression for T/d lifts by multiplying a minimal expression of d. Here the additive census gives no branch for d=2 and just these four exact open descendant obligations:

| d | Addend | Complement | Trial budget |
|---:|---:|---:|---:|
| 4 | 1 | 65844509396644177359504081256638444543 | 242 |
| 8 | 1 | 32922254698322088679752040628319222271 | 240 |
| 8 | 2 | 32922254698322088679752040628319222270 | 239 |
| 16 | 1 | 16461127349161044339876020314159611135 | 238 |

The final two complements differ by a factor of two, but that does not make their budgeted feasibility equivalent without a proof about their root cases. These are local descendants; closing all four closes both parent additive IDs, while the current outer open count stays 11 and the certified exponent stays 140.

## Dependencies and replay

Use the [pinned ten table checksums](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier) (build each through 258, e.g. [mode 4](https://github.com/nazobayrak/Integer-Complexity/tree/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers)). Independently replay the prior [W−4 exclusion](https://github.com/nazobayrak/Integer-Complexity/tree/25f270630716ab0074b2f7425cf6cf14d6591018/dyadic-certificates/IC-141-factor21-minus4-closed) for the single imported lower bound. No other numerical lower bounds are imported into this verifier.

    sha256sum -c tables.sha256
    python verify.py 64,81,125,128,169,243,256,343,625,729 | cmp - results.jsonl

The verifier recomputes exact small costs and envelope caps, tests the complete candidate split lists, recursively verifies Lucas witnesses and factorization products, and accepts no unchecked factoring at replay time. Each accepted row checks against only previously verified rows and the stated W−4 import.
