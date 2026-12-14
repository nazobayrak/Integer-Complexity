# IC S22 — Nine-point collision boundary

Source: 29bbbbf8068874388a8bed4e010c51a1cfc500cf, research-tracks/ic-s20/comparable-pair-forest.md (retrieved).
Scope: conditional positive band-polynomial identity, four active antichain variables, no inactive extension. Target weights (1,1,1,2,3), normalized common units. No actual complexity saving or general comparable-band theorem claimed.

Let P=prod(1+a_i z^w_i), all a_i>0. Subset multiplicities are (1,3,4,5,6,5,4,3,1), by expanding (1+z)^3(1+z^2)(1+z^3). Every interior coefficient c_k satisfies c_k c_(8-k)>c_0 c_8 by complementary subset products and positivity.

Normalize the antichain by its constant coefficient: F=prod(1+b_i z^u_i), b_i>0. If F=P, positivity implies each u_i is an integer in 1..8 and sum u_i=8. Any singleton interior subset sum has a singleton complementary sum, giving equality of complementary coefficient product with endpoint product, impossible. Therefore all seven interior multiplicities are >=2. Exactly 16 formal terms force multiplicities (1,2,2,2,2,2,2,2,1). At exponent 1 this forces exactly two weights 1. Remaining weights >=2 sum to 6; sorted possibilities (2,4) and (3,3). The latter has singleton at exponent 2. The former has required multiplicities since (1+z)^2(1+z^2)(1+z^4)=(1+z)(1+z+...+z^7).

Exact obstruction: F=(1+b_1 z)(1+b_2 z)(1+b_3 z^2)(1+b_4 z^4). Put r=b_4^(-1/4)>0 and q=r(1+i)/sqrt(2). Then q^4=-1/b_4, so F(q)=0. But q, q^2, q^3 all have strictly positive imaginary part (respectively r/sqrt(2), r^2, r^3/sqrt(2)). Each factor 1+a_i q^w_i has strictly positive imaginary part and hence is nonzero. Thus P(q) != 0, contradiction. Equivalently the exact quartic divisibility condition fails; this is algebraic, not a numerical root test. Positive scalar normalization does not affect the obstruction.

Auxiliary observation: for any nine-point target with all interior multiplicities >=2, the doubled-antichain profile is necessarily proportional to (1,1,2,4). Indeed the smallest positive support point d must occur as exactly two singleton weights. The next weight must be 2d: if it is smaller, its exponent must occur twice, forcing the remaining weights equal, and 2d then has singleton representation unless a collision with their sum or d plus one occurs (neither possible for weights strictly between d and 2d). If it is larger, 2d is singleton. This observation is not needed for the scoped proof and no broader classification is asserted.

Remaining: other five-weight targets, non-antichain forests, band-lift and cost constraints. No Drive or shared index edits.
