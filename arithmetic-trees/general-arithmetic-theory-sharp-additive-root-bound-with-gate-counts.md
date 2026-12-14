# Sharp additive-root growth with a prescribed gate count

Exact bound

Consider a positive binary formula using L literal ones, additions and multiplications. Fix p = 1 + (# multiplications), so A = L − p additions. Define E(L,p) to be the largest output at these exact counts, zero if L<p. The earlier normalization proves that E(L,p)=q^(p−r)(q+1)^r, where L=pq+r and 0≤r<p.

Fix an integer h≥1. Let R(L,p;h) be the largest output at the same exact counts with an additive root and both operands ≥h, or zero if infeasible. For j≥1, let t_j=min{t≥j : E(t,j)≥h}. Set J=max(1,ceil(log₂h)). Then R(L,p;h) is the maximum of E(t_j,j)+E(L−t_j,p+1−j) over 1≤j≤min(p,J) for which E(L−t_j,p+1−j)≥h. The empty maximum is zero.

Consequences: R(L,p;1)=1+E(L−1,p) if L≥p+1, and R(L,p;2)=2+E(L−2,p) if L≥p+3 (otherwise zero). A target n>R(L,p;2) can only have a product root or the additive root 1+(n−1) at those counts. More generally n>R(L,p;h) rules out every additive split with smaller summand ≥h, without inspecting individual summands. This is an exact envelope, not a test of attainability below the envelope.

Proof

At an additive root, let j and k be the two child p-counts; j+k=p+1. With these fixed, feasibility of a leaf split s,L−s is exactly t_j≤s≤L−t_k, since the E-maximizers are attainable. For each j, E(s,j) has nondecreasing first differences: for s=jq+r, its forward increment is q^(j−r−1)(q+1)^r, including r=j−1. Thus E(s,j)+E(L−s,k) is discretely convex on the feasible interval. A maximum occurs at an endpoint, and symmetry lets us write that endpoint as s=t_j for one of the children.

To truncate the scan, suppose j>J. For h≥2, no formula with fewer than J additions can reach h: every size-u block obeys u≤2^(u−1), so the exact envelope is bounded by 2^(# additions). Because j≥J, j blocks and J additions attain 2^J via J size-two blocks. Hence t_j=j+J and E(t_j,j)=2^J. Replace j by J and transfer j−J singleton blocks to the other child. The first child keeps its value 2^J, the other can retain its value by multiplying by the corresponding number of literal ones. Its maximum can only increase. For h=1 the same transfer reduces the first child to one literal one. This proves that no j>J is necessary. Formula construction permits multiplication by one; the bound applies to optimal formulas too, but sharpness here is over unrestricted formulas at exact counts.

Because E(j+a,j)≥a+1, each t_j is found by binary search over 0≤a≤h−1. The envelope needs O(log²(h+1)) balanced-product evaluations; this is an evaluation count, not a bit-complexity claim. To scan all leaves with p unfixed, this bound would have to be combined with something that restricts feasible p independently.

Independent finite test and scope

An exact attainable-set DP checked all 12,000 triples 2≤L≤25, 1≤p<L, 1≤h≤40. Seed D(1,1)={1}; combine each x∈D(i,a), y∈D(L−i,b) by putting xy in D(L,a+b) and x+y in D(L,a+b−1). When recording additive maxima, bucket x+y by min(40,x,y), then take suffix maxima over h. All triples matched. Among positive cases, 2,924 improved strictly on min(E(L,p), max over p′ of R(L,p′;h)). Example: L=6, p=3, h=2, the joint bound is 4 versus 6 for the two independent bounds. The example's 4 can be represented at the exact counts by allowing unit multiplications.

Dependencies: the prior lane note (link below), and self-contained discrete convexity. The current project discussions on signed-gap classifications and smooth cores constrain different statistics; their stronger structural claims are not used here. The unrestricted fixed-leaf growth bound and its use in additive search are known; Q. He’s Improved Algorithms for Integer Complexity is context. This note makes no publication-priority claim and does not advance a pure-power certificate.

Next test: take exact gate-count signatures of optimal small summands, intersect the complementary p-range with the new envelope, and benchmark exclusion counts against the arithmetic-only root pruning. Include a baseline cost for carrying p; a sharper envelope alone is not a speedup.

[Prior lane note](general-arithmetic-theory-sharp-growth-by-gate-count.md)

[Q. He, Improved Algorithms for Integer Complexity](https://arxiv.org/abs/2308.10301)
