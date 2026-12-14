# Exponent 141: H−1 now has only the ternary factor family

December 14, 2026. **The budget-255 proper-product frontier for H−1 went from 86 to 15.** Every remaining split has smaller factor 3^j or 2·3^j. This is not closure of H−1, R−3, the unit-root branch, or exponent 141; the verified contiguous prefix is unchanged.

Let F=H−1=2765469394659055449099171412778814670878. The [R−3-plus certificate](https://github.com/nazobayrak/Integer-Complexity/blob/9efcad6f8d1c9730bbd6fec64be1bb3c1b0de63d/dyadic-certificates/IC-141-R3-plus/README.md) first identified 114 surviving proper-product pairs at this budget and excluded the additive root. The [finer exact residue tables](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/README.md) then excluded 28, leaving 86. This delta proves 293 descendant bounds, replaying 793 additive splits and 6,006 proper-product checks, with 239 additional recursively verified prime witnesses. They exclude 71 more pairs from the same 86. The certificate reuses the inherited proofs and the exact m=512 and 729 tables only at budgets ≤255. No timeout, probable-prime outcome, or numerical expression search is used as an exclusion. GNU factor proposed complete factorizations during search; the verifier does not call factor and only accepts an exact product of recursively certified primes.

## Remaining proof obligations

Exact census: factors 2, 3, 6, 9, 18, 27, 54, 81, 162, 243, 486, 729, 1458, 2187, 4374. For d in this family the child obligation is C(F/d)≥256−C(d), with C(2^e·3^j)=2e+3j for a nontrivial factor. The [S33 proof](https://github.com/nazobayrak/Integer-Complexity/blob/bb2f767e4d10d7225de76df32ad803d5b9424ae1/research-tracks/ic-s33/ternary-family-compression.md) shows two sufficient anchors:
- C(F/2)≥254 would discharge the entire even family.
- C(F/3)≥253 would discharge the entire 3-divisible family.
Neither anchor is newly certified here. Backward propagation uses C(du)≤C(d)+C(u), not a stability assumption. The replay applied the more general divisor pullback using verified bounds and explicit binary/ternary/factored upper costs; it removed no further pairs yet.

The family dependency replay lists every surviving root of each quotient at its own trial budget. Every remaining product moves to another quotient in this same family; the budget decreases by the corresponding exact small-factor cost. Thus one may also handle all listed additive obligations in reverse dependency order and close the family by finite descent. At the bottom, F/4374=632251804906048342272329998349065997 has **no surviving proper products** at budget 232 and exactly four remaining additive cases, with smaller addends 1, 2, 3, 4. The first equality-tight complementary costs in the four cases are 231, 230, 229, 228 respectively; each would need one more to exclude its split. The detailed dependency file is a list of unresolved obligations, not four counterexamples.

## Replay

Stage the predecessor chain and compile/generate the four 255-row-horizon tables and the pinned full 399-horizon m512/m729 files exactly as in the linked fine-envelope README. Put this directory’s cert.json and replay.js beside that setup. Then:

    node replay.js 125 169
    sha256sum cert.json replayed-frontier.json dependency-frontier.json

The two output JSON files provide exact IDs. Expected SHA-256 (no final newline): cert 69f846a3b054ad1e04c40d8064461eeee61054b578b453ccf26c13591c8867e5; recomputed product frontier d82d13c15dde8c9f6130464a2d97e6193f30583203e609c6169be85db7ed8f31; recomputed family dependencies e4fd514bb4acae7ac87a16752ffcd33b7cf6b4a8355220bb4fc7a8d38a6878a0. The predecessor replays retain their explicitly documented imported bounds. This new delta does not change Drive or claim a proof of any additional dyadic exponent.
