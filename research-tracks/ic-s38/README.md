# IC S38 — F/1458 singleton: checked screen and remaining blocker

Pinned starting commit: `343994976057c6bc304747bce8a7654c627fdecb`.

Target:
[
N=1896755414718145026816989995047197990.
]
The parent frontier in `dyadic-certificates/IC-141-H-minus-one-frontier/bottom-closure/next-frontier.json` records F/1458 at trial budget 235 with the sole additive child (1+N), so the local obligation is (C(N)\ge235). This note does not claim anything about the other frontier nodes or exponent 141 as a whole.

## 1. Exact target checks

- Ternary digit sum: (s_3(N)=64).
- Exact factorization:
  [
  N=2\cdot5\cdot7\cdot31\cdot223\cdot593\cdot4457
  \cdot9152215592123\cdot162040347643.
  ]
  The factors multiply exactly to (N); each factor is below (2^{64}) and passed deterministic 64-bit primality testing.

## 2. Adaptive cutoff-seven digit bound

The cutoff-seven checker from `integer-complexity/adaptive-digit-expansion-bound/README.md` was applied to the target using integer-power comparisons only. Its exact trial result is:

| Trial budget b | Digit screen |
|---:|---|
| 228 | excludes |
| 229 | excludes |
| 230 | excludes |
| 231 | inconclusive |
| 232 | inconclusive |
| 233 | inconclusive |
| 234 | inconclusive |

At (b=234), the simple tuple ((u,v,w,A)=(0,0,0,6)) survives: the digit majorant is (2^6=64=s_3(N)), and the exact charge inequality is
[
3^{228}8^{18}>N^3 7^{18}.
]
At (b=231), another surviving tuple is ((3,0,0,4)). These are only witnesses that the sufficient screen is inconclusive, not arithmetic expressions for (N).

Thus this digit bound certifies (C(N)\ge231), but does not reach 235.

## 3. Independent residue-table audit

I regenerated the exact cumulative maximum tables from the pinned `bound-table.cpp` recurrence, using the mode-2 sorted/pruned implementation. For each modulus (m), the row (t), residue (r) stores the largest positive integer in that residue attainable with complexity at most (t). The recurrence's pruning is exact by the monotonicity/threshold argument documented in the pinned fast-envelope README; it does not change the attainable maxima.

For the new moduli 343 and 625, I generated the full requested horizon 255. The output hashes match the hashes required by the bottom-closure replay:

- (m=343), horizon 255: `fc0fef007f531948f54942821f4351288a752506a42fa62846e75cc948fd3228`.
- (m=625), horizon 255: `fc3ccfc8b856cfaf4b023ebe5c8b096542f0bc2ebf850783ca39d97fed48ad08`.

For the target-specific check, I regenerated rows through 234 for all twelve moduli below. The residue (r=N\bmod m), and the first row at which the table maximum in that residue reaches or exceeds (N), are:

| m | r | First t with table[m][t][r] >= N |
|---:|---:|---:|
| 49 | 14 | 230 |
| 64 | 38 | 230 |
| 81 | 77 | 231 |
| 121 | 8 | 230 |
| 125 | 115 | 230 |
| 128 | 38 | 230 |
| 169 | 167 | 230 |
| 243 | 77 | 231 |
| 343 | 14 | 230 |
| 512 | 294 | 230 |
| 625 | 490 | 230 |
| 729 | 320 | 231 |

Consequently the strongest individual residue lower bound in this set is (C(N)\ge231): moduli 81, 243, and 729 still have table maxima below (N) at budget 230, but reach or exceed (N) at budget 231. No table excludes budget 231, let alone budgets 232–234. These are maxima in separate residue systems; their lower bounds cannot be added.

The 343/625 horizon-255 hash matches validate the new-table generation byte-for-byte. The other target-specific rows were independently generated from the same exact recurrence through horizon 234; they are not claimed to be the official full-horizon files.

## 4. Smallest explicit blocker

The currently checked general-purpose screens establish only
[
\boxed{C(N)\ge231,}
]
leaving the exact three-budget gap
[
C(N)\ge232,\quad C(N)\ge233,\quad C(N)\ge234,\quad
\text{and ultimately }C(N)\ge235
]
unproved.

To close the singleton, the next required artifact is a target-specific lower-bound certificate at budget 234. It must exclude every additive root (a+(N-a)) and every proper product root (d(N/d)) whose child lower-bound sum is at most 234, using exact descendant bounds, exact factor witnesses, or a stronger residue/defect screen. The factorization above supplies the complete prime-divisor support for enumerating product roots, but does not by itself settle either root type.

No claim is made that the child is closed, that F/1458 is closed, or that exponent 141 is proved.
