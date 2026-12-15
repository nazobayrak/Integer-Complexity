# Factor 12131: the last additive case is closed

For W=(R−2)/12131=455934283185072203297200793467779189 and T=W−1, the exact additive root list of W at trial 230 is empty. The [consolidated outer reduction](https://github.com/nazobayrak/Integer-Complexity/tree/72bd256f04790ef2b5d797a95effd6553ca64f28/dyadic-certificates/IC-141-additive-only-consolidation) needs just this additive-only result for the factor-12131 complement. The expected four obligations came from [S61's ten-table reassociation](https://github.com/nazobayrak/Integer-Complexity/blob/0fdd2cab1722abe5c3228f341efa1e04e9d6dd04/research-tracks/ic-s61/ten-table-reassociation.md); this standalone numerical checker independently rebuilds the T-level product census and the W-level additive census.

The [factorization-free shell proof](https://github.com/nazobayrak/Integer-Complexity/tree/fadc15e6041932ee01320755afaf3f564e645ced/dyadic-certificates/IC-141-factor21-minus3-factorization-free-closure) transfers to the four S61 descendants:
```
T−1     at 228
T−2     at 227
T/2−1   at 226
T/4−1   at 224
```
For a root product at a supported budget with n>θ² E(b), at least one factor is in its strict θ-shell. Scanning these shells with budget and residue checks exhausts the product IDs without factoring the descendants. The proof uses four ordered rows, with no numerical lower bounds imported. For T at trial 229 the checker **does** use complete factorization (2^2·2419873·2312096153·20372474980721988613), with recursive Lucas witnesses in lucas.json. The surviving smaller root IDs are exactly 2 and 4; cubic-head reassociation makes the complementary atoms additive-only at 227 and 225. Both such additive lists, and the direct additive list of T, are empty after the verified four rows. Consequently C(T)≥230, and the direct additive scan at W and 230 is empty.

The outer frontier drops from nine additive cases to **eight**: four at factor 3, three at factor 7, and one at factor 21. The fully certified endpoint remains **140**. This is not a claim about a product-rooted expression for W, or a certificate for exponent 141.

## Replay

    sha256sum -c tables.sha256
    node verify.js | cmp - results.json

Use the [pinned ten budget-258 residue tables](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier), reproduced by [mode 4](https://github.com/nazobayrak/Integer-Complexity/tree/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers). The checker regenerates required shell tables in the specified horizon, checks E by recurrence, replays all four descendant rows, verifies T's witnesses and complete divisors, and confirms the empty W additive list.
