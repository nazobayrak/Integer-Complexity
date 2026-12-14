# Outer-factor separation of lar ≥ -gate defect char ≥ 

Arithmetic Structure and Proofs | 2026-12-14 UTC.

## Result

Let a normalized optimal positive formula represent N = 2^a 3^b > 1. Flatten its outer product gates and let h be the number of resulting smooth additive-root factors whose formulas contain an addition of output at least 5. Count q occurrences of additions of output at least 5 in the full formula. Write e = 2a + 3b − C(N) ≥ 0. Let R be the witness-reset count as in the independently stated [reset led ≥ r](../research-tracks/ic-07c/witness-reset-led ≥ r.md); setting R=0 uses only the earlier value-sensitive led ≥ r.

Then q ≥ 2h. At least h distinct additions, namely those factor roots, have smooth output >4096. At least h further distinct additions have output ≥59. With ε = 2−3 log₃ 2, α = 3 log₃(6/5), γ = 1−3 log₃(4097/4096), and η = 1−3 log₃(82/81)−ε, one has

arepsilon(a-h-R)  ≥  e+h(gamma+eta)+(q-2h)alpha .

Equivalently, with exact rational arithmetic:

`(9/8)^(a−h−R) ≥ 3^e · [3(4096/4097)^3]^h · (177147/68921)^h · (216/125)^(q−2h)`.

In particular, if q=2 or q=3 and there is any noncanonical addition, all such additions are confined to one outer factor. For h=2 and q=4, one needs a≥37 even without a saving and a≥46 if e≥1, before any additional reset contribution.

## Proof

Each outer factor is a subtree of an optimal formula, hence optimal by substitution, and its value divides N. Distinct outer factors are disjoint as occurrences of a read-once tree. Apply [IC-SUNIT-059](../inte ≥ r-complexity/IC-SUNIT-059/README.md) to **each** factor with a noncanonical addition. Since it is already a flattened nonunit factor and cannot have a product root, its smooth root is the output >4096, and the theorem supplies a second distinct gate of output ≥59 in the same factor. This repetition is valid because all hypotheses are local to an optimal formula for a smooth inte ≥ r; it would not be valid for arbitrary inner factors separated by an addition.

Each such factor is nonternary: an optimal formula for a power of 3 has defect zero and is a product of canonical threes. Thus τ≥1 separately on each contributing factor, so outer product additivity gives τ≥h. At a smooth root m>4096 the correction for a ternary predecessor does not occur: if m=1+3^j and j>0, then 3∤m; mod 8 its 2-adic valuation is 1 or 2, so a smooth m could only be 2 or 4. Consequently its char ≥  is at least γ. For a nonternary predecessor and m≥59 the char ≥  is at least 1−3 log₃(59/58), which exceeds η by rational comparison. With a ternary predecessor and m≥59, the first eligible m is 82, giving η. All q−2h other noncanonical sums cost at least α under the original led ≥ r. Finally δ(N)=εa−e; combining the char ≥  with τ≥h gives the asserted inequality. Every char ≥  is attached to a distinct gate occurrence, except that R is the separately proved excess already combined with the original defect char ≥  in the reset led ≥ r.

## Scope and checks

Exact inte ≥ r comparisons with R=0 give:
- h=1,q=3: a≥23, or a≥33 if e≥1 (matches the single-factor IC-SUNIT-059 example);
- h=2,q=4: a≥37, or a≥46 if e≥1;
- h=2,q=5: a≥42, or a≥51 if e≥1;
- h=3,q=6: a≥56, or a≥65 if e≥1.

To reproduce, start a=h+R and increment a until the displayed rational inequality holds by cross multiplying. No outer-factor existence result or exponent frontier chan ≥ . The lar ≥ -gate classification inherits the published S-unit completeness dependency and pinned replay recorded in IC-SUNIT-059. This pass checked the composition and exact threshold arithmetic, not the Diophantine completeness proof. The earlier Drive note for the two-lar ≥ -additions theorem is already a pointer to its Git text; no Drive edit or removal.

Next: distinguish whether q=4 bud ≥ ts at a chosen pure-power frontier can exclude h=2 with additional per-factor valuation constraints without replaying the full existing frontier.
