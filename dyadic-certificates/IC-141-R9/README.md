# Exponent 141: R−9 checked through budget 254

Integer Complexity Verification | 2026-12-14 UTC.

Put Q=(2^141−1)/7, R=(Q−1)/72, and X=R−9. The checked lower bound is **C(X)>=255**. All additive roots of X are excluded even at budget 255, but **13 product pairs remain at 255**. Since C(9)=6, excluding the outer 9+X split at budget 261 still requires C(X)>=256. The prior outer split 10 remains closed; neither the R additive branch nor exponent 141 is closed by this pass.

## Replay coverage

The complete certified factorization is

    X = 2^3 * 7 * 577 * 2819 * 7753584957737741 * 7831363565206999.

The initial cofactor was split with elliptic-curve factor search. Factor discovery is not proof: the standalone replay verifies every prime used by the complete factorization with recursively checked n−1 witnesses, and repeats the exact multiplication. It also certifies all prime factors of three nearby nodes that improve the divisor sweep: X/2−1, X/8−1, and X/7−2. The 82 prime certificates include their recursive dependencies. Multiplicity three on 2 is retained, so X has 128 divisors including 1, and 63 unordered proper product pairs. None were omitted in the root check.

Exact read-once residue envelopes modulo 128 and 243 give the lower bound 254 on X before root checking. With the divisors of the three additional nodes, there are 196 distinct target/divisor nodes above the exact small table at 8707. They are swept in increasing value order; the printed trace improves 121 node bounds, including X. The initial 128/243 sweep using only X's own divisors did not establish 255, so the neighboring nodes matter. A limited cap on iteration per descendant can leave obligations open but cannot turn an unproved lower bound into a proof.

- **Budget 254:** the ordinary growth cap bounds the smaller additive input by 6. All additive and product roots are excluded.
- **Budget 255:** the corresponding cap is 9. All additive roots are excluded. Remaining smaller factors: `2,4,7,8,14,28,56,577,1154,2308,4039,4616,8078`. A listed pair survives a necessary-condition screen only; it is not a formula at budget 255.

The proof is conditional on the already archived lower bounds for [R−10](https://github.com/nazobayrak/Integer-Complexity/blob/f9ae6497029646d9a66e051a19a66f787b387738/dyadic-certificates/IC-141-R10/README.md), [R−11](https://github.com/nazobayrak/Integer-Complexity/blob/d716250c9fd6d07180a23bc3143805286f73e4ef/dyadic-certificates/IC-141-R11/README.md), and [R−12](../IC-141-R13-R12/README.md); these were not themselves rerun here. The residue recurrence is the same monotonicity argument as the predecessor certificate: for either root operation, maximizing a positive child within its exact residue class preserves the root residue and does not decrease the value. Partitioning by both child budgets and residues covers every parent. For additive candidate generation, a smaller addend at budget i is bounded by E(i), while a larger addend is at least half the target and bounded by E(B−i). The sweep uses only exact small costs, residue/size lower bounds, imported bounds, and earlier proved smaller inputs. Nontrivial products of positive literal-one formulas have both inputs greater than one in an optimal expression.

## Reproduce

Run in a fresh writable directory with these two source files. Use the generated tables, not user-supplied tables.

```sh
g++ -O3 -std=c++17 screen.cpp -lgmpxx -lgmp -o screen
./screen 128 > m128.txt
./screen 243 > m243.txt
node replay.js
```

Executed the GMP residue generator and the final compact 82-prime replay in Node.js 24.24.0. Expected summary: 196 nodes above the small table, 121 improved nodes, C(X)>=255, no additive survivor, and 13 product survivors at 255. Generator adapted from [the R−14 exact recurrence](../IC-141-R14-plus/replay.cpp). This is a certificate coverage result, not a timing improvement claim. Compared the project benchmark chat (IC-08A), canonical Drive evidence register, and migration ledger. No eligible duplicate Drive packet established; no Drive changes. Next: try to increase the complement bounds in the 13 exact product obligations, starting with the dependency shared by factors 2, 4, 7, and 14; keep the separate R-additive and whole-exponent claims open.
