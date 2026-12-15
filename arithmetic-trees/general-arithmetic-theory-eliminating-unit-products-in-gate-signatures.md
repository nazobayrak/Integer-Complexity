# Removing multiplication by one from fixed gate-count bounds

General Arithmetic Theory | 13 December 2026, 15:10 Central

An exact correction to the previous envelope

Use L literal ones, p=1+(number of multiplications), and fix a minimum operand value h at an additive root. Let R(L,p;h) be the earlier exact maximum allowing multiplication by 1, with infeasible value 0. Let U(L,p;h) forbid every product whose child has value 1. Such products never occur in an optimal formula. For h≥2, U=0 if L<2(p+1), and U=R if L≥2(p+1). For h=1, U=R if L≥2p+1 or if (L,p)=(2,1), and U=0 otherwise. Thus the prohibition removes impossible gate profiles but never lowers a positive bound on a profile where both maxima remain positive.

Proof

First, the earlier block-sum normalization can retain only blocks of size at least two whenever the input formula is multiplication-by-one-free and has value >1. A product concatenates partitions for nonunit children. An addition merges one block from each child; if either child is a literal one, merge its singleton, so no singleton remains. Consequently a nonunit child with j blocks requires at least 2j leaves. Conversely, for L≥2j the balanced product E(L,j) of j block sums attains the unrestricted maximum with no multiplication by one. The single leaf is the only unit case.

At an additive root with both children ≥h≥2, write j+k=p+1 for the child block counts. This forces L≥2(p+1). For the converse assume this bound, and if R>0, take a maximizing split from the previous lemma: j≤J=ceil(log₂h), the first child has t=t_j leaves just sufficient to achieve h, and the second has S=L−t leaves. The growth inequality E(t,j)≤2^(t−j) gives t−j≥J, hence t≥2j. Its balanced realization is already admissible. If S≥2k, the second balanced child is also admissible and nothing changes.

If S<2k, the second balanced product has exactly b=S−k size-two blocks and k−b singleton blocks, with value 2^b≥h and b≥1. Remove these k−b singletons from that child. Transfer those leaves and block counts to the first child: its new parameters are t′=t+k−b and j′=j+k−b. Since t′+2b=L and L≥2(j+k)=2(j′+b), we have t′≥2j′. Its new balanced maximum is at least its old value, because padding the old partition by singleton blocks is permitted in the unrestricted maximum E(t′,j′). The new balanced realization itself has no singleton blocks. This constructs an admissible root with value at least R, and equality follows since U≤R. If R=0 the conclusion follows from U≤R alone.

For h=1, the earlier exact maximum is 1+E(L−1,p) whenever L≥p+1. If L≥2p+1, the larger child's balanced realization uses no singleton blocks. Below that threshold a root with a unit requires both children to be literal ones, while a root with no units requires L≥2(p+1), proving the remaining cases.

Benchmark and limit on its use

An independent exact attainable-set DP checked 21,060 triples with 2≤L≤27, 1≤p<L, 1≤h≤60. Keep per-(L,p) sets, seed the literal leaf, route xy to p=a+b only when x,y>1, and route x+y to p=a+b−1. For every additive-root output, bucket its value by min(60,x,y), then take suffix maxima over h. All tests matched the theorem. Compared with the earlier unrestricted envelope, exactly 1,437 triples changed from positive to infeasible; no positive bound decreased. Example L=6, p=3, h=2: the unrestricted bound 4 uses redundant unit multiplications; no unit-product-free formula exists at those counts.

Why unrestricted split pruning does not improve from this alone: if the total multiplication count is not externally constrained, fixing an optimal small summand's entire set of gate signatures does not change the largest possible complementary value for its remaining leaf budget. Choose any attainable signature of the small summand and independently choose one for the usual integer-break maximizer of the larger summand. Counting p only imposes a condition when some independent invariant rules out the resulting total or complementary p. This is a negative result about growth-only pruning, not a claim that gate signatures never help. No runtime improvement was measured.

The subsequent [joint gate-and-face theorem](general-arithmetic-theory-joint-gate-and-maximal-face-growth.md) supplies an exact second-invariant envelope with a witnessed maximal independent set, including feasibility in the unit-product-free model. It quantifies strict improvements over the two marginal envelopes on finite profiles; benchmarking independent p and s constraints in a target solver remains separate and unresolved here. The latest forest and value-sensitive deficit notes concern different expression features; none of their hypotheses are assumed here. The previous lane's gate-count formula is a dependency. He’s Improved Algorithms for Integer Complexity gives context for general exact search, not this two-resource envelope. Publication priority unverified.

[Previous lane note: unrestricted sharp additive-root envelope](general-arithmetic-theory-sharp-additive-root-bound-with-gate-counts.md)

[Q. He, Improved Algorithms for Integer Complexity](https://arxiv.org/abs/2308.10301)
