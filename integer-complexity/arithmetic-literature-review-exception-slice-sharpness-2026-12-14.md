# The affine-exception slice bound is sharp for substantial polynomials

Arithmetic Literature Review | 2026-12-14 UTC.

Scope: positive read-once + and × formulas on literal ones. Compare [Altman–Arias de Reyna, Stability and Self-Similarity](https://arxiv.org/pdf/2111.00671), Definition 3.1, Proposition 4.3, Theorem 4.4, and Theorem 1.18. Proposition 4.3 concerns the order type of defect values, not Euclidean dimension or the number of exceptional parameter tuples on a fixed sum slice. Theorem 1.18 gives an eventual statement in a single variable. Reference [9] lists *Substantial Polynomials Are Usually Most-Efficient* as in preparation; an exact-title search and the author's publication list did not locate a public manuscript to compare, which neither settles priority nor implies what that manuscript proves. The [public author list](https://hjaltman.github.io/) explicitly links the published Self-Similarity paper. For the effective cover needed in the project argument, see [Altman, Representing Numbers of Bounded Defect, Thm. 4.9](https://arxiv.org/pdf/1603.06122#page=28). No claim of novelty for the tiny cost identities used below.

## Sharpness at every degree

For d>=2 let
`f_d(x_1,...,x_d)=(5x_1+1) product_(i=2)^d (1+x_i)`.
Its formal base cost is 5+d. Its leading coefficient is 5, and C(5*3^r)=5+3r for every r>=0: the five-leaf expression and 3^4<5^3<3^5 give matching upper and real-growth lower bounds. Thus C_st(5)=5 and 0<δ_st(5)<1. The base cost attains the substantial lower bound (see Proposition 2.29 and Definition 3.1 of Self-Similarity). All evaluations with positive exponents attain the supplied construction budget 5+d+3K as an upper bound, where K=sum k_i.

Every positive exponent vector on k_1=1 saves at least one leaf, even without using an exterior factor. On that hyperplane the first factor is 16, with eight leaves instead of nine. The expression 4*4 and 3^7<16^3<3^8 also show C(16*3^r)=8+3r and 0<δ_st(16)<1. For K>=d the hyperplane contains exactly binomial(K−2,d−2) ordered positive parameter vectors at sum K. Hence the [project upper bound O_f(K^(d−2))](arithmetic-literature-review-affine-exception-loci-2026-12-14.md) is attained in order of growth. In particular, within this class, improving that exponent or replacing the proper-hyperplane union by a finite union of affine subspaces of codimension at least two is impossible. This example fixes a **positive** exponent, not a substituted zero that might violate the formula budget.

For d>=3, on the same hyperplane the drop is exactly one and the result is stable for all but O_f((K+1)^(d−3)) tuples per slice, using the same project theorem. Indeed the residual polynomial is `g(y)=16 product_(i=2)^d(1+y_i)` of degree d−1 and base cost 8+d−1, itself substantial with δ_st(16)<1. Its evaluation budget is exactly one below the original. Any further ordinary or stable saving lies among the exceptions of g, to which the theorem applies. Outside that set the original formula is one above the true cost and the true cost increases by exactly 3 per exterior factor 3. This is a parameter count, not a count of distinct integers and not a sharpness example for the unweighted product.

## Exact check and boundary

Executed a bottom-up exact recurrence through 10,000: C(1)=1, and for n>1 minimize C(a)+C(n−a) over 1<=a<=n/2 and C(a)+C(n/a) over divisors 2<=a<=sqrt(n). This gives C(5)=5, C(16)=8; the proof above needs only the exact cubic inequalities, not the DP or any floating comparison. An exploratory screen also found 7*3^2+1=64 (naive 13, actual 12); C(7)=6 and C(64)=12 already follow from matching growth bounds. Either constant pair can seed a weighted sharpness example; neither implies a failure on any all-unweighted family. The evidence register and migration ledger were checked for the affine counting claim; no equivalently preserved Drive original was identified, and no Drive record was removed.

Next: determine whether a plane of positive codimension one can carry genuine savings for fully unweighted d>=4, or whether the universal upper exponent improves in that subclass.
