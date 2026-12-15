# A sharp digit-sum coefficient for integer complexity

Let s₃(n) be the sum of ternary digits, C(n) the literal-one cost, and δ(n)=C(n)−3log₃n. Independently of classification into low-defect families,
```
δ(n) ≥ log₃(9/8) · log₂ s₃(n).
```
The coefficient cannot be increased in this uniform inequality, since equality holds at n=2. Multiplication by 3 preserves digit sum, so the same lower bound holds for the stable defect. For published context see [Altman and Zelinsky on the defect and its minimum positive value](https://arxiv.org/abs/1207.4841) and [Altman on explicit low-defect families](https://doi.org/10.1016/j.tcs.2016.09.005). The argument below is self-contained apart from the usual Selfridge growth bound δ≥0. This note makes no claim of priority.

## Proof

Put d=log₃(9/8)=δ(2) and A=2^(1/d). Carrying a ternary digit can only reduce the digit sum, so s₃(x+y)≤s₃(x)+s₃(y) and s₃(xy)≤s₃(x)s₃(y). Induct along an optimal positive formula, with n≤4 checked directly. For a product of two nonunit factors the defect adds, so the multiplicative inequality suffices. Value-one factors can be dropped in an optimal formula.

For an additive root x+y with x,y≥2, except for the already checked pair 2,2, the extra defect beyond the two child defects is 3log₃(xy/(x+y))≥3log₃(6/5)>d. Thus A to that extra defect contributes at least 2, and A^(δ(x)+δ(y)) is at least the maximum of the two individual exponential bounds because both defects are nonnegative. For the root 1+y with y≥3, the extra defect compared to y alone is 1−3log₃(1+1/y)≥log₃(81/64)=2d, while s₃(y+1)≤1+s₃(y)≤2s₃(y). These are all root possibilities.

## Powers differences

Let L be the ternary length of a−1 (zero for a=1) with 1≤a<3^K. Subtract a−1 from the K ternary digits 2 of 3^K−1. In particular,
```
s₃(3^K−a)=2K−s₃(a−1) ≥ 2(K−L).
```
For a=2^K, L=ceil(K log₃2), so substitution proves the unconditional asymptotic bound
```
C(3^K−2^K) ≥ 3K + log₃(9/8) · log₂ K − O(1).
```
More generally the same uniform additive term holds if 1≤a≤3^(ηK) for fixed η<1. This shows the excess over 3K grows without bound; it does not give a linear surplus or transfer to C(2^K). At K=200 the direct digit bound is weaker than the project's existing scoped certificate C(3^200−2^200)≥608, so use it for the general family, not as a frontier improvement. For moderate K the [separate exact ray-gap ledger](https://github.com/nazobayrak/Integer-Complexity/tree/f82047176d100fa9096f6f7696d9d8dc1272eae3/integer-complexity/exact-one-sided-ray-gaps) may also give a stronger known lower bound.

    node replay.js | cmp - results.json

Recomputed exact costs through 8,192 and checked the stronger deterministic upper-grid approximation to log₂ s₃ via integer cross-products (no floating logarithms used for proof). Independently checked the digit-complement identity through K=4,096. The sample printed integer lower bounds use floor(log₂ s₃) for cheap exact evaluation; the displayed theorem uses the full logarithm. No new exponent or budget-608 exclusion.
