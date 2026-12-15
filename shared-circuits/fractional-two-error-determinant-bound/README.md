# Determinantal two-error bound with prime-power denominators

This extends [the integral two-error cut proof](https://github.com/nazobayrak/Integer-Complexity/blob/3ea25e26a0974143a1a41b3c638fa0f4be752cb6/shared-circuits/integral-two-error-collinear-wire-bound/README.md) to allowed fractions in a graph-relation flattening. It is a restricted, direct determinant argument inspired by the denominator / modulus conditions in [OpenAI's arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex). It does not claim the preprint's general planar result.

## Finite cut theorem

Suppose Y has R disjoint, equal-size all-one rectangles of area ab, with disjoint row sets and disjoint column sets. Let Y=Z+G+L, with p^B Z,p^B L integral, G entrywise an integer multiple of p^h, p prime, B>=0, h>=1. Put rho=||L||_F^2/||Y||_F^2<1. Then, over the rationals,

    rank Z >= max(0, (1−rho) R [h−log_p((1+sqrt(rho))/sqrt(1−rho))]/(h+B)).

Choose one row and one column uniformly in each rectangle, independently. Each selected possible error entry is hit with probability 1/(ab), so there is a selected R×R submatrix with Y'=I and ||L'||_F^2<=rho R. Set A=I−L'=Z'+G'. If the kernel dimension of A is t, then L' acts as the identity on a t-dimensional subspace, so t<=||L'||_F^2. Thus d=rank A>= (1−rho)R.

Choose any nonzero d×d minor A0. The integer matrix p^B A0 is p^B Z0 plus a matrix all of whose entries are divisible by p^(h+B). On expanding the determinant by column multilinearity, any nonzero term must use at least d−r columns of the latter matrix if r=rank Z<=d, since any r+1 columns of the restriction of Z are dependent. Consequently its nonzero determinant is divisible by p^((h+B)(d−r)). The opposite inequality follows from Hadamard and the arithmetic-geometric mean of the squared row norms:

    |det(p^B A0)| <= p^(Bd) (||A0||_F/sqrt(d))^d
                  <= p^(Bd) ((1+sqrt(rho))*sqrt(R/d))^d.

Comparing exponents gives r>=d(h−log_p((1+sqrt(rho))*sqrt(R/d)))/(h+B). If the lower coefficient using d>=(1−rho)R is negative, use zero; otherwise substitute d>=(1−rho)R. When r>d the claimed inequality is automatic. This argument avoids reducing an identity multiplied by p^B modulo p, which would be zero.

## Transfer and limits

For graph-support tensors on a line, apply this at each prefix cut. If wire products are locally restricted exactly to Z, ranks bound their capacities, so sum the logarithmic cut bounds weighted by the gaps, clipping each rank bound below at one. For tensor powers, a fixed rho<1, h tending to infinity, and B/h bounded already retain a positive constant fraction of each exact cut rank, and hence the exact asymptotic single-product line cost. This is **only** graph-support tensors with disjoint uniform rectangles and the single restricted wire-product model. For B=0 the earlier random-minor integral theorem is usually stronger. Unrestricted sums of products, arbitrary plane geometries, and ordinary arithmetic leaf count do not follow. No dyadic endpoint or arithmetic-tree exclusion transfers from this theorem.

## Checked controls

900 exact small identity-minor cases check determinant divisibility and the Frobenius rank-loss inequality over p=2,3,5; 675 allow fractional entries. One p=2, B=3, h=4 control gives scaled minor determinant 64 and rank 2 despite a fractional norm error and a nonzero modular error. This tests the determinant step, not the entire preprint or a solver benchmark.

    node replay.js | cmp - results.json
