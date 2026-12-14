# IC-141-R14+ — One additional leaf excluded
Integer Complexity Verification | 2026-12-13 18:30 Central

Let Q=(2^141−1)/7, R=(Q−1)/72 and N=R−14. The standalone GMP checker proves **C(N)≥254**, strengthening the prior bound 253. It also proves C(N/9)≥248, C(N/13)≥246, and C(N/3)≥251. In particular C(14)+C(R−14)≥262, so the outer additive split with smaller summand 14 is excluded at budget 261. This joins the earlier exclusions at 12 and 13; it neither proves C_+(R)≥262 nor closes the remaining exterior branches or exponent 141.

## Replay

Compile and run:
```sh
g++ -O3 -std=c++17 replay.cpp -lgmpxx -lgmp -o replay
./replay
```
SHA-256: `8582fe1bb19a6faa1d87c8d96462eb02b06a54fc96fe26b7f0b0b1ce4b9f8600`. GMP development library required; no low-defect catalogue, factor program, or earlier replay required.

## Why one modulus suffices

A fixed-width discovery engine screened the four budgets across 17 moduli. Removing unnecessary moduli left just **243**. Independent GMP code rebuilt the exact at-most-t residue maxima at modulus 243. For a root with a specified pair of residues, the output residue is determined by the inputs and both arithmetic operations are monotone on positive integers. The maximum of each nonempty residue class therefore suffices. Use the ordinary unconditioned maximum E(t) to cap the smaller additive summand, then the exact sum/divisor recurrence for its small cost. The checker independently verifies the prime witnesses and every product split from the certified common factorization.

| n | Excluded budget | Additive candidates after exact growth | Unordered nontrivial product pairs |
|---|---:|---:|---:|
| N/9 | 247 | 2 | 3 |
| N/13 | 245 | 2 | 5 |
| N/3 | 250 | 2 | 7 |
| N | 253 | 2 | 11 |

At the older modulus mix, [the preceding replay](../IC-141-R13-R12/README.md) did not certify the stronger bound. Modulo 243 eliminates every non-descending product at these budgets; N/3 uses the proved N/9 bound to exclude 3·(N/9). The final N proof also uses the two preceding complementary bounds to exclude the 9-, 13- and 3-splits. The checker raises a label only after every root of that row is excluded. Next: rank the other outer R splits at cost 261 using the same exact screen, but check candidate completeness before combining it with any reported frontier package.
