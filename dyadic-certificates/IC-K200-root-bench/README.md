# Dyadic k=200: additive-root bounds and matched lookup simulation

Exact experimental coverage k=141…200, 2026-12-14 UTC. An additive-root screen is **not an exponent certificate**. The contiguous exact endpoint remains k=140; the [k=141 R−3 branch](https://github.com/nazobayrak/Integer-Complexity/blob/9efcad6f8d1c9730bbd6fec64be1bb3c1b0de63d/dyadic-certificates/IC-141-R3-plus/README.md) is locally reduced to C(H−1)≥256.

## Safe bound order

1. At n=2^k and budget b=2k−1, split b=i+(b−i) with i≤b−i. Compute E(t) from its exact max-of-sum/product recurrence. If E(i)+E(b−i)<n, that cost split is impossible. Otherwise the smaller value is ≤E(i), whether or not it is the lower-cost operand. Maximizing over feasible i gives the cap.
2. Compute exact C(a) through maximum cap 1458 by exhaustive smaller-input recurrence. Put j=b−C(a). If E(j)<n−a, exclude the split. No dyadic-prefix equality is needed for these tests.
3. D_m(t,r) is the largest value of residue r expressible with at most t ones (or zero if none). Enforce D_m(j,(n−a) mod m)≥n−a. The recurrence combines maxima over all budget splits, residue pairs and operations. For a fixed choice, positive addition and multiplication are monotone and the child maxima both have witnesses, so the parent maximum is exact.
4. If m divides M, D_m(t,r)=max{D_M(t,s):s≡r mod m}, by partitioning actual values into finer residues. Verified the 64→128 and 81→243 projections for all 58,000 cells through t=399. These coarse tables may short-circuit a finer lookup but cannot add exclusions once the finer table runs.

## Matched results

Legacy means the usual four moduli regenerated to the new horizon, not old 255-leaf arrays and not the whole production solver.

| k | addend cap | after ordinary growth plus exact small costs | mod 128/243 | legacy 125/128/169/243 | legacy + mod 49/121 |
|---:|---:|---:|---:|---:|---:|
| 141 | 162 | 114 | 47 | 47 | 47 |
| 142 | 162 | 114 | 46 | 46 | 46 |
| 160 | 324 | 212 | 83 | 83 | 82 |
| 180 | 729 | 404 | 184 | 184 | 182 |
| 200 | 1458 | 770 | 352 | 350 | 347 |
| All 60 | | 19112 | 9197 | 9181 | 9055 |

The new moduli eliminate 126 further candidate splits, including exactly addends 283, 299 and 542 at k=200. No additive root set is empty. No multiplicative root of a power of two is evaluated here. Separate exact tests on the immediate H−1 obligation at budget 255: mod 49/121 excluded zero of its 114 product pairs. Pulling bounds back via C(v)≥L(tv)−C(t), for t≤8707 with exact C(t) and a previously checked parent bound, also strengthened neither side of any of those pairs. Do not repeat these two marginal tests there.

Simulating all 24 orders of the legacy lookups on the same 19,112 post-growth splits gave 46,770 calls for 243→128→169→125, compared with 50,297 for 128→243→125→169 (7.0% fewer) and 58,023 for the worst order. Survivors are identical by conjunction of tests. Prepending 64,81 raised the count to 71,141. Adding 49,121 first raised it to 73,829 while reducing survivors. These are simulated predicate lookup counts, **not wall time or speedups for recursive proof**. The optimization applies to the pass/fail predicate at a fixed budget, not an exact numeric lower-bound routine that must combine all bounds.

## Replay

Use the [pinned GMP generator](https://github.com/nazobayrak/Integer-Complexity/blob/c8c0dfb98f99133d85fb090b66c80816b2fc0af4/dyadic-certificates/IC-141-R9/screen.cpp) and the bundled [root-screen.js](root-screen.js).

    sed 's/constexpr int T=255/constexpr int T=399/' screen.cpp > screen399.cpp
    g++ -O3 -std=c++17 screen399.cpp -lgmpxx -lgmp -o screen399
    for m in 49 64 81 121 125 128 169 243; do ./screen399 "$m" > "m$m.txt"; done
    node root-screen.js
    sha256sum root-matrix-full.json

The generated matrix records exact survivor IDs for all 60 exponents. Its SHA-256 is 9b13a00bd74d888c8654d2c44c159e0dd25043232174d485cafb1c2b7d82673c. Table SHA-256:

    7bb6fecacc0f92eb5dc61f35c32fca278a3fdf9c4d8f2b62f0c30989fb71e1cc m49.txt
    c29f6076b9e26faf8b615356fe7c53fdacae519a2865323f16780507af8276af m64.txt
    4ddf2f07a7bae2e1dcffcb92b781c0e3818198f03a2d350715b8e4994e3633b2 m81.txt
    b1ca1260d2fd0502f8ed5577e7bd8f6ee265c8d3ffae0d887226fc2248234634 m121.txt
    e36c4ad9e613d0ba8b53533a7d35c76ef6433061eda33fa68a644d1f4e1810f4 m125.txt
    bf3768d73eab21ad8ac1c0f5169b85456f8d0f6d1d6f9dc95b260c32180868db m128.txt
    a07b26a7a208204f65744bdfd3959c54de9974874c77fa8d6c11388244b3e47f m169.txt
    01625b870d8e6fe1ada99f87100e76eefc46e7f71be7c12e859f5ac844720c5d m243.txt

Drive: canonical register and migration ledger reviewed; no verified duplicate or Drive edits. Next: test a short-circuit plus cache in the live descendant workload with warm/cold timing and exact matched outputs, while the frontier lane certifies H−1.
