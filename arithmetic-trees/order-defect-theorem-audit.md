# Audit of the order–defect and mixed relation–defect theorems

The main counting and simultaneous divisor theorems are valid. This note fills the uniform counting gap, sharpens the exceptional exponent, and proves a limitation on the high-order fractional packing method. This is a mathematical verification, not a new finite complexity computation or a claim of literature priority.

## 1. Uniform correction forests

Write C(n) for integer complexity, δ(n)=C(n)−3 log_3 n, and h(n)=log_2 n. Use an integer cutoff T≥6. In an optimal tree retain both operands at a product, retain the larger Y of a sum d+Y>T and record d≤Y, and stop at values ≤T. Optimal subexpressions give the identity

    δ(F) = Σ_i [C(d_i)−3 log_3(1+d_i/Y_i)] + Σ_j δ(t_j),

where t_j are retained stopped values. Every charge is at least γ_T=1−3 log_3(1+1/T)>0. For C(d)=1, d=1 and Y≥T; for C(d)=2, d=2 and Y≥T−1, so 2−3 log_3(1+2/(T−1))≥1 for T≥6; for C(d)≥3 use d≤Y and 3−3 log_3 2>1. Thus q≤D/γ_T when δ(F)≤D. Also Σ C(d_i)≤D+3q log_3 2.

The only positive integers of defect zero are 3^j, j≥1 (from n^3=3^{C(n)} and C(3^j)=3j). Hence the positive minimum defect α_T among all other stopped values 1≤t≤T exists. There are at most D/α_T such stopped values. Assign every stop to the nearest retained additive ancestor, or to an external region if none exists. Multiplicative branches flatten between additive ancestors; each region is a product of its stop values, its immediate child correction values, and an aggregated power of three. This yields V_i=d_i+B_i 3^{v_i}∏_{j child of i} V_j and F=B_0 3^{v_0}∏_{i root}V_i.

The number of plane forest shapes with q vertices is at most 4^{q+1} (adjoin an external root). If m≤D/α_T nonzero-defect stops are encoded as an ordered sequence, assigning them to q+1 regions takes at most binom(m+q,q)≤2^{m+q} choices and their values at most T^m choices. The ordered correction costs have total M≤D+3q log_3 2, so summing over all possible ordered positive cost lists takes at most 2^{floor(M)+1} choices; a list of costs c_i admits at most ∏3^{c_i/3}≤3^{M/3} correction values by the elementary growth bound. Summing over q,m introduces only exp(O_T(D+1)) factors. This establishes exp(K_T(D+1)) uniformly, not only at a fixed D. The q+1 exponents are the only unrestricted parameters. Each is ≤log_3 F≤H when h(F)≤H, by positivity of all expression operations.

For F odd with d=ord_F(2)≤2X, F divides 2^d−1. If d odd then v_3(F)=0; otherwise v_3(F)≤1+v_3(d)≤1+log_3(2X) by LTE. The external exponent v_0≤v_3(F) thus has O(1+ln X) choices. For gcd(F,6)=1 it vanishes. Consequently

    #F(D,H,X) ≤ O_T(1+ln X) exp(K_T(D+1)) (1+H)^{D/γ_T},

for X≥2, H≥1, D≥0. The analogous mixed estimate omits the logarithmic factor.

## 2. Sharp exceptional count

Fix 0<η<1 and any 0<ρ<η. For order d in [X,2X], log_2 X≤h(F)≤2X. Dyadic height bin H/2<h≤H requires D_H=(1−η)ln(2X)/ln(2+H/2) for bad F. Uniformly D_H=O(ln X/ln ln X), and ln(1+H)/ln(2+H/2)=1+O(1/ln ln X). Choose fixed T so (1−η)/γ_T<1−η+ρ/2. Taking logs of the uniform count and summing O(ln X) height bins gives

    # {bad F : X≤ord_F(2)≤2X} = O_{η,ρ}(X^{1−η+ρ}).

This sharpens the proposed unspecified c_η to any c_η<η; equivalently the upper exponent is 1−η+o(1) in the limsup sense. No claim of a matching lower bound is made. The same proof applies to the mixed relation length ℓ(F), since ℓ≤ord_F(2)≤J(F)≤F and F<3^ℓ, with h≤2X log_2 3 in the corresponding dyadic length interval.

For bad orders E, Σ_{d∈E,d≥Y}1/d=O_{η,ρ}(Y^{−η+ρ}). For k≤X, summing floor(X/d) over the bad orders bounds the exceptional proportion by this tail. In particular any threshold Y(X)→∞ gives density one in initial intervals, and an intrinsic nondecreasing threshold g(k)→∞ gives a density-one set of integers satisfying the stated simultaneous bound (discard k<sqrt X, use g(sqrt X)). A fixed Y gives a small exceptional upper density, not necessarily zero.

For prime p, all nontrivial divisors of 2^p−1 have order p, since order 1 would imply F divides 1. The bad prime count up to X is O(X^{1−η+ρ}), hence o(π(X)) by the prime number theorem. The factor bound r_D=O(p^{1−(1−η)/D}) holds for fixed D>0, and if D<1−η eventually no such factors exist.

## 3. Mixed exponent plane

For gcd(F,6)=1, the lattice Λ_F=ker[(u,v)↦2^u3^v mod F] has index J=|<2,3>_F|. A triangular integer basis can be chosen (r,0),(t,s), with rs=J. For each v in [1,X] divisible by s there are at most X/r+1 possibilities for u in [1,X]. Thus the count is at most X²/J+2X+1. For positive endpoints any divisor F>1 of 2^a3^b−1 has ℓ(F)≤a+b≤2X. Dyadic summation yields Σ_{mixed-bad F:ℓ≥Y}1/J(F)=O(Y^{−η+ρ}) and # mixed-bad F with ℓ≤2X=O(X^{1−η+ρ}). The union bound therefore gives O(X²Y^{−η+ρ}+X^{2−η+ρ}) exceptional pairs in [1,X]². This verifies the simultaneous mixed theorem for growing thresholds. It is a box-density result, not a theorem uniform along individual rows or rays.

## 4. Fractional packing: valid but provably sublinear

For an optimal displayed product, all grouped subproducts are optimal (regroup by associativity, then substitute a cheaper expression if one exists). Hence δ(F_I)=Σ_{i∈I}δ(F_i). Nonnegative packing weights λ_I with Σ_{I∋i}λ_I≤1 give the advertised lower bound by summing inequalities. The dual minimizes Σ_i x_i subject to x_i≥0 and Σ_{i∈I}x_i≥w(I). This is the tightest total defect lower bound obtainable solely from these group constraints and nonnegativity.

If every atom is eligible and the atoms are pairwise coprime, o(F_I)=lcm_i o(F_i), so w(I)≤Σ_{i∈I}w({i}); the same holds without coprimality at prime endpoint indices because all orders are p. In these situations singletons already optimize the packing. Groups may help when low-order atoms become eligible only after grouping or when shared prime powers cause order growth. Mixed relation length is different from order and this particular subadditivity argument need not apply.

A stronger limitation: for any eligible group with order ≥Y, h_I=log_2 F_I≥log_2 Y and ln o(F_I)≤h_I ln 2. Consequently

    w(I) ≤ [(1−η)ln 2 / ln(2+log_2 Y)] h_I.

Since h_I=Σ_{i∈I}h_i, every fractional packing obeys Σ_I λ_I h_I≤Σ_i h_i. For a Mersenne product, Σ_i h_i=log_2(2^k−1)<k. Thus its optimized high-order lower bound satisfies

    L ≤ [(1−η)ln 2 / ln(2+log_2 Y)] k.

For Y→∞ this is o(k), independently of the partition. In particular these order prices alone cannot exceed the Θ(k) defect budget of a fixed-saving candidate. This is an upper bound on the strength of this method, not a conjectural weakness. The same estimate with relation length and total binary height a+b log_2 3 applies to mixed products, and is sublinear in a along comparable a,b. It does not settle the b≫a regime.

One useful strengthening is to combine the group constraints with independently certified per-factor defect floors or new arithmetic constraints; a different invariant or additive-region penalty is required to produce a linear obstruction. The density-one result does not certify any particular finite k.

## 5. Amplification

If C(2^{k0})≤2k0−e, multiplying by a canonical construction of 2^{k−k0} shows every k≥k0 is a counterexample (omitting a unit if k=k0). In fact savings ≥e floor(k/k0). Thus density-one equality is sufficient, even infinitely many equality exponents would suffice. Likewise a mixed counterexample at (a0,b0) extends by multiplying by 2^{a−a0}3^{b−b0} to the entire upper quadrant a≥a0,b≥b0; mixed box-density-one equality would imply universal equality. The present density-one divisor restrictions are strictly weaker than equality.

## Literature and status

Harry Altman, Integer Complexity: Representing Numbers of Bounded Defect, https://arxiv.org/abs/1603.06122; Harry Altman and Juan Arias de Reyna, Integer complexity: Stability and self-similarity, https://arxiv.org/abs/2111.00671. These support the low-defect polynomial background. The uniform forest proof above is self-contained given the classical growth bound. No literature priority for the arithmetic order application is asserted. No computational search was conducted.
