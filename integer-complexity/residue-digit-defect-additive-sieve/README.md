# Joint residue, magnitude and digit-defect test for additive roots

With a fixed residue class and trial budget, the verified [ternary digit-sum defect](https://github.com/nazobayrak/Integer-Complexity/tree/653324708c196722b19bc33940e75ee0a349f180/integer-complexity/ternary-digit-sum-defect) turns a **lower** magnitude bound on a child into an **upper** bound on its ternary digit sum. This combines modular and real information in a single screen. It makes no lower-bound claim from a modular pass, no additive valuation surcharge, and no transfer from the preprint's wire metric.

For target n, budget b, modulus 27 and candidate root x+y=n with allocations i+j=b and residues r,s, take the exact residue maxima U_i(r),U_j(s). The equation gives x≥n−U_j(s), y≥n−U_i(r); positivity and residues tighten the intervals at both ends. For a child value v≥L at budget i, set g(t)=floor(log₂(t⁴)), which is computed exactly as the integer bit length minus one. A possible digit sum t must obey
```
L^12 · 9^g(t) ≤ 3^(4i) · 8^g(t).
```
This is the fourth power of the digit-defect inequality rounded only in the safe direction. The left/right cross-product excludes large t monotonically. Modulo 27 fixes the last three ternary digits, so the exact interval cap before applying defect is their digit sum plus the largest digit sum of the quotient over its interval. The maximum occurs at its upper endpoint or at a first decrease from the upper endpoint followed by all 2s. If the two resulting caps add to less than s₃(n), this root is impossible by carry subadditivity. Individual digit caps need not be achievable simultaneously. Checking a root type this way says nothing about product roots.

## Matched controls at modulus 27

| Corpus | Targets | Standard residue/interval allocations | Adding marginal digit interval | Joint digit-defect |
|---|---:|---:|---:|---:|
| Constructed near-saturated additive slice | 192 | 192 | 192 | 6 |
| Mixed powers at k=20,40 within horizon | 10 | 84 | 84 | 83 |
| Eight exact factor-21 additive heads | 8 | 100 | 100 | 99 |

The 186 excluded synthetic cases are from deliberately constructed near-saturated roots, not a representative solver benchmark. In the k=40 test n=3^40−2^40 at trial 128, the removed allocation is (8,120), residues (11,0), forcing child values 11 and n−11 with digit caps 3 and 1 while s₃(n)=53. This does not close the trial. The one frontier allocation removed is factor d=163's head with i+j=6+228 and the small child exactly 3: digit caps 1 and 9 cannot reach 72. This is already absent from the [full ten-modulus additive census](https://github.com/nazobayrak/Integer-Complexity/tree/be9b53b23c71c80de5c9d8d6455e1ca958094bab/dyadic-certificates/IC-141-factor21-minus1-additive-heads). No new dyadic closure, and no claim at k=200 outside this benchmark's budget horizon.

The proof covers positive literal-one formula trees, including powers of two if an additive root is being tested. It does not attach a monotone 2-adic price: S63's 1+1023=1024 obstruction is irrelevant because the test only uses ternary carry subadditivity and an independently verified defect bound. Signed or shared-circuit models need a separate inequality. The preprint's real-plus-modular separation motivates the composition, not the validity of this proof.

    node replay.js | cmp - results.json

The replay builds exact modulo-27 residue maxima through budget 258, independently checks 594 small table entries, matches 2,184 interval controls and preserves 5,326 budgets with an exact additive witness.
