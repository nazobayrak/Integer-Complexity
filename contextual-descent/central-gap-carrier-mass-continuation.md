# Central gaps, carrier mass, and spectral descent

**Research continuation — 2026-12-12**  
Companion to `spectral-sequences-and-counterexample-duality.md`, `General-tree-geometry-and-carrying.md`, and the existing contextual-descent notes.  
Scope: positive read-once expressions in literal ones, with binary addition and multiplication. The conjecture C(2^a)=2a remains open. All least-counterexample statements below are conditional. This note consolidates the recent conversation, not a literature-priority claim. Prior chat experiment counts are not independently reproduced here unless explicitly stated.

## 1. Conventions and fundamental descent

Let V(T) and L(T) be value and displayed leaf cost, C(n) the minimum cost, and C_0(0)=0, C_0(n)=C(n) for n>0. Put rho=3/log_2(3), eta=2-rho, delta(T)=L(T)-rho log_2 V(T), and g(T)=2 log_2 V(T)-L(T). The classical growth lower bound is C(n)>=rho log_2 n, with C(1)=1. In an assumed least pure dyadic counterexample, V(T)=2^a, L(T)=2a-s, s>=1, and C(2^m)=2m for 1<=m<a. Its reduced root is additive, because a nontrivial multiplicative root would have smaller dyadic factors.

**Repair lemma.** Any positive pruning or other legal modification of cost <=L(T)-b and value 2^m-D, 0<=D<2^m, forces C_0(D)>=b+s-2(a-m). Proof: append an expression for D and use minimality. For m=a-1 this becomes C_0(D)>=b+s-2. This is the basic cost-sensitive central-gap obstruction. For effective tests use a certified *upper bound* on correction complexity, not an unproved lower bound or an assumed optimal value. The zero value is permitted as a formal empty pruning with cost zero.

## 2. Complete cuts, intrinsic carriers and contexts

A complete affine cut meets every expanded monomial exactly once. Recursively, a leaf is its own cut; a sum takes a cut in each child; a product takes a cut in exactly one child. Carrier w_l at a marked leaf is the product of all multiplicative sibling values along its root path (the formal partial derivative at all leaves equal to one). It is independent of the cut that contains the leaf. For each cut C, sum_{l in C} w_l=V(T). Selecting a subset I realizes the sum of its carriers by zeroing unselected marked leaves and simplifying.

Each unmarked leaf belongs to exactly one sibling context subtree. Denote context cost tau_j and its nonempty support S_j of marked leaves. Supports are laminar (duplicates may be combined); k=|C| and L=k+sum_j tau_j. The exact accounting cost, before simplifying redundant units, is

    c(I)=|I|+sum_{j:S_j intersects I} tau_j.

The actual simplified cost is <=c(I). The saved cost is at least k-|I|+sum_{j:S_j disjoint I} tau_j. Context costs must be included: a whole factor may disappear when the last carrier requiring it is deleted. In a reduced additive-root tree of value 2^a, a>=2, each complete root cut has at least three marked leaves (otherwise both children would be literal ones). A cut half and its complement are both legal prunings; one deletes at least two marked leaves. Thus any cut half excludes a least counterexample.

## 3. Central-gap algebra and repair DP

For each T let A(T) be the union of all complete-cut subset sums and S(T)={V(T)-2x:x in A(T)}. Exact laws:

    S(1)={-1,1}; S(A+B)=S(A)+S(B);
    S(AB)=V(B) S(A) union V(A) S(B).

G(T)=min |S(T)| obeys G(AB)=min(V(B)G(A),V(A)G(B)); G(A+B) is the distance between the symmetric spectra. In particular for odd B, G(1+B)=G(B)-1. If B is a displayed product of two or more nonunit odd factors, then G(B)>=B/max_i B_i>1. This is a genuine obstruction to single-cut halving, especially in dyadic amplification displays.

Broaden to arbitrary positive pruning P(T), obtained by zeroing arbitrary leaves. P(1)={0,1}; P(A+B)=P(A)+P(B); P(AB)=P(A)P(B). Let p_T(v) be the least simplified displayed cost of a pruning producing v, infinity when unattainable. Set p_T(0)=0 and p_T(1)=1. For v>1, sums use min-plus convolution over u+w=v; products use min-plus divisor convolution over uw=v with cost p_A(u)+p_B(w)-1_{u=1}-1_{w=1}. The exact repair objective is R_m(T)=min_{0<=v<=2^m}(p_T(v)+C_0(2^m-v)). A least counterexample requires R_m>=2m. If using an upper bound U on C_0 instead, R_m^U<2m is a sound exclusion certificate, but R_m^U>=2m does not establish optimality.

Universal arbitrary halving is false: 64=1+3*3*7, with 7=1+2*3, has 13 leaves. Without the root unit a dyadic pruning product is at most 2*2*4=16 (the factor 7 has maximum attainable power of two 4). With the root unit, reaching 32 would require product 31, impossible as 31 is prime and each factor <=7. The value 31 is available as 1+3*2*5, then repair by one. Thus exact halving is too restrictive.

### Central progressions and CRT

A certificate (p,l) for a *specified cut* of value N asserts {l,l+p,...,N-l} is attainable, p|N, p|l and 2l<=N. For additive children with certificates (p,l_A),(q,l_B), set g=gcd(p,q), p'=p/g,q'=q/g, U=(A-2l_A)/p,V=(B-2l_B)/q. When N=A+B is even, a half is in their sum iff g divides N/2 and either U,V are both even, or U>=q' and V>=p'. Indeed p'(2x-U)+q'(2y-V)=0 implies 2x-U=q't,2y-V=-p't; admissible t is zero or has odd parity with minimal absolute value one. Multiplication scales a certificate by the other factor. For compatible sums U>=q'-1,V>=p'-1, bounded coin coverage gives a central certificate (g,l_A+l_B+g(p'-1)(q'-1)) provided the central interval is nonempty. Proof of coverage: choose x modulo q' in [0,q'-1], then adjust by q' while y decreases by p'; the conductor and symmetric upper endpoint guarantee an allowed solution.

For odd-odd dyadic roots A+B=2^a, gcd(A,B)=1. Then p,q coprime and U,V odd; pq<=min(A-2l_A,B-2l_B) suffices for descent. For unit roots the central pair in B is forbidden in every cut.

Modular balancing: if B offers every multiple of q in [0,B], pair carriers of A (pad zero if odd count). Selecting one from each pair gives discrepancy at most sum |u_i-v_i|. If that sum <=B and subset sums of differences cover Z/qZ, choose the residue of N/2 to attain a half. q-1 unit differences suffice for coverage by repeated strictly expanding translations. This is sufficient, not necessary.

## 4. Central separators and complementary repair

Order a cut by a tree traversal (each context is consecutive), H=2^{a-1}. If no prefix equals H, the crossing carrier w_p separates disjoint prefix X and suffix Y with X,Y<H and X+Y+w_p=2H. Deficits D_X=H-X,D_Y=H-Y satisfy D_X+D_Y=w_p. For contexts used by both sides let c_shared be their total cost; c_lost is the cost used by neither. Exact accounting:

    c(X)+c(Y)=L(T)-1+c_shared-c_lost.

Repairing both to H yields the necessary inequality

    c_shared-c_lost+C(D_X)+C(D_Y)>=2a+s-3.

The shared contexts belong to the nested context chain containing p. Let c_p be the total cost along that chain, so c_shared<=c_p. Since w_p<=3^(c_p/3) and C(x)<=3 log_2(x)+1, complementary deficits give C(D_X)+C(D_Y)<=6 log_2(w_p)-4. Hence c_p>=(2a+s+1)/(1+2 log_2 3). This is a cost restriction on every strict separator.

For the binary digit refinement, h=floor(log_2 w), s_2(w)=popcount(w). C(n)<=2 floor(log_2 n)+s_2(n), and binary addition gives s_2(x)+s_2(y)=s_2(w)+#carries<=s_2(w)+h. As x+y=w, the floor logs sum to <=2h-1 (<=2h-2 for w=2^h). Thus C(x)+C(y)<=5h+s_2(w)-2, or <=5h-3 for a pure power of two. Substitute into the separator inequality.

For a fixed cut and marked leaf p, the possible prefix values immediately before p under arbitrary swaps of additive children are precisely subset sums of its additive sibling-block contributions along the root path. Their sum is N-w_p. This gives an exact path subset-sum algorithm for finding all strict separators. Track the first point where sibling blocks lie on both sides; contexts above it are shared.

Multiway: lay carriers as consecutive intervals and split [0,N] into q=N/2^m bins. Remove every carrier straddling a boundary; let J be their set, X_i the retained value in bin i and D_i=2^m-X_i. Then sum D_i=sum_{j in J}w_j. If nu_j is the number of bins retaining support S_j, minimality requires

    2mq <= L(T)-|J|+sum_j tau_j(nu_j-1)+sum_i C_0(D_i).

If b_j is the count of boundaries strictly inside the support interval, nu_j-1<=b_j. This separates numerical repair costs from contextual replication costs.

## 5. Carrier mass and exact carry gain

At precision M=2^m, set b_i=min(2^v2(w_i),M), B=sum b_i. Equal-valuation binary carrying pairs unfinished positive bundles of equal v2=j<m; each new value has valuation >=j+1. Stop when divisible by M. If total divisible by M, no unfinished bundle remains after exhausting all pairs (distinct valuations would give a nonzero lowest bit). Every completed bundle contains original capped mass <=M, by induction: each unfinished valuation j bundle has original mass <=2^j. Therefore q>=ceil(B/M). The bound for m=a-1 forces an exact half whenever B>N/2. The untruncated carrier mass D(T) satisfies D(1)=1, D(A+B)=D(A)+D(B), D(AB)=max(2^v2(B)D(A),2^v2(A)D(B)); r(T)<=log_2 D(T)<=log_2 V(T). Least dyadic counterexample: D(T)<=N/2.

Carry gain at precision M for children of valuation j<m is Gamma=min(2^v2(u+v),M)-2^(j+1)>=0. Exact ledger:

    M q = B + sum_merges Gamma.

The maximum possible zero-sum partition count equals the maximum q over carrying procedures: each group of a maximum partition is a minimal zero-sum sequence, so carrying within it cannot finish a proper subset. This equivalence does NOT mean every arbitrary partition has original mass capacity <=M; maximum partitions admit a carrying realization, and coarsening completed groups can lose capacity.

Residue enhancement: extract all zero residues as singleton groups, and complementary nonzero pairs modulo M, then carry the residual. This is safe for unrestricted optimal group count. Proof: if pair occurs in one maximum group, minimality forces it to be the whole group. If in two, remove the pair, merge their nonempty remainders, and preserve group count. The residual lowbit bound plus extracted groups is never weaker. At M=4, with residue counts n_0..n_3 and divisible total, exact maximum count is

    n_0+min(n_1,n_3)+floor(n_2/2)+ceil(|n_1-n_3|/4).

After pairing, only residues 1 or 3 of one type and at most one residue 2 remain. The minimal groups are four equal odd residues or two odd residues plus 2.

## 6. Hierarchical locality and multiscale cost

Run equal-valuation carrying bottom-up on the laminar support tree, final precision a for total N=2^a. Record all merges. At a support S, pass upward unfinished bundles with distinct valuations V_S; their total is W_S=sum_{i in S} w_i (mod N). Restrict the recorded merge tree to threshold m by stopping each leaf path at its first bundle of valuation >=m. This gives nested partitions P_0,...,P_a, each mass-capacity-preserving at its threshold. For every context S,

    cross_m(S) <= #{j in V_S:j<m} <= max(0,m-v2(W_S)).

In particular, divisible contexts are sealed at that precision. The total usage count nu_S(m) satisfies

    nu_S(m)<=min(q_m,|S|,floor(W_S/M)+max(0,m-v2(W_S))).

Summing crossings across m gives <=sum_{j in V_S}(a-j)<= (a-v)(a-v+1)/2, v=v2(W_S). Unrestricted maximum packing and sealing are incompatible in general: contexts (1,1,1,1) and (3,3,3,3) modulo four produce two sealed groups but four unrestricted complementary pairs.

The context-accounted expenditure K_m=k+sum tau_j nu_j(m) is nonincreasing. A merge U,V decreases it by sigma(U,V)=sum tau_j over contexts intersecting both. For merges with child valuation m, q_m-q_(m+1) equals their count and K_m-K_(m+1)=sum sigma. These are exact accounting identities, not exact simplified complexity.

Define repair-enhanced lower bound, for 0<v<N,

    ell_a(v)=max(ceil(rho log_2 v), max_{m<a, v<=2^m} [2m-U(2^m-v)]),

with ell_a(1)>=1 and certified correction upper bound U, U(0)=0. For a partition into q>=2 groups Mh_i with sum h_i=H=N/M, minimality requires sum ell_a(Mh_i)<=K_m. The composition minimum provides a computable packing test. With q chosen by the lowbit lower bound, groups can be merged to exactly q for the *local replication* bound, but then do not assume mass capacity. Energy E=K_m-sum ell_a(Mh_i); a negative value excludes. A merge changes energy by ell_a(u)+ell_a(v)-ell_a(u+v)-sigma(U,V), for merges whose parent remains <N. Do not apply ell_a(N) at the final root.

Multiway small dyadic pieces: at least max(0,ceil((3q-H)/2)) groups have h_i=1 or 2, from H>=3q-2t. A group of value 2^b<N with k_j marked leaves must satisfy k_j>=k-L(T)+2b. More generally k_j>=max(1,k-L(T)+ell_a(Mh_i)). Minimize the sum over all compositions to obtain a width-aware packing test.

Mass-width recursion for fixed m,k: D_T(m,k)=max truncated mass among complete cuts of width k. At sum max-plus convolution of widths; at product max of 2^v2(B) D_A(m-v2(B),k) and its other-child analogue. For nonpositive precision m, use k 2^m whenever feasible. Infeasible states -infinity.

## 7. Majorization and carrier-to-gap transfer

For a capacity-preserving carrying partition define u_i=w_i/b_i, and sort carriers by decreasing u_i. The fractional envelope A(t) is the maximum sum of normalized carrier value obtainable by taking fractional weights of capacity t, where carrier i occupies mass b_i/M and has density u_i. It is concave and nondecreasing, with saturation at H=N/M. If h_1>=...>=h_q are normalized group values, then for j=1,...,q,

    sum_{i<=j} h_i <= F(j)=min(A(j),H-q+j).

Proof: the j groups consume mass <=jM, and every remaining group is a positive integer. F is concave (minimum of concave functions), F(0)=0, F(q)=H, and F(q-1)<=H-1. Hence z_j=F(j)-F(j-1) are decreasing and >=1, and h is majorized by z. Log concavity yields sum C(Mh_i)>=rho(qm+sum log_2 z_i). Strengthen the composition DP by requiring every prefix sum <=floor F(j); do not use separate envelope minima from incompatible cuts as if they were one attainable cut profile.

**Exact maximum gap.** For positive weights h_1<=...<=h_q, the maximum distance between consecutive subset sums is

    gap = max_i (h_i - sum_{j<i} h_j).

Induct by union of the old subset sum set and its translate. The positive gap from the preceding total to h_i cannot be filled by later weights. Thus complete integer coverage holds iff h_i<=1+sum_{j<i}h_j at every i. In decreasing order, h_j<=floor(F(j)/j) and sum_{i>j}h_i>=H-floor F(j), so

    gap <= Gamma_F=max_j(floor(F(j)/j)+floor F(j)-H).

Symmetry of subset sums gives a below-half deficit <=floor(Gamma_F/2) in normalized units (H even). Therefore Gamma_F=1 forces exact half; otherwise the original-scale deficit is <=M floor(Gamma_F/2). This converts the mass envelope directly into a central-gap bound.

One may deliberately discard groups J whose total value <=N/2, saving at least b(J)=|union J|+sum tau_j for supports contained in union J. The remaining group total reaches H/2, so if their maximum normalized gap is g_J, some subset lies below target by delta<=g_J-1 (integer target). An explicit uniform correction upper bound is U_m(1)=0 and U_m(g)=2m+3 floor(log_2(g-1))+1 for g>=2. The repair lemma forces b(J)+s-2<=U_m(g_J). This is a joint context-deletion and central-gap certificate.

### Recursive envelope optimization

Fractional knapsack duality gives

    A_C(j)=min_{lambda>=0} [j lambda + (1/M)sum_{l in C}(w_l-lambda b_l)_+].

A minimizing lambda lies in {0} union {u_l: all leaves}. For fixed lambda define DP D_{T,lambda}(k,B) as minimum sum of leaf scores (w_l-lambda b_l)_+ over complete cuts of width k and capped mass B. Ambient weights are fixed globally. At leaves store one state; at addition min-plus convolve (k,B); at multiplication take pointwise min. Then min A_C(j) over that width/mass class equals min_lambda [j lambda+D/M]. This is exact, pseudopolynomial in mass with sparse states possible. Distinct j optimizers need not select the same cut. For a joint envelope use Pareto states or optimize an entire objective over a single backtracked cut.

## 8. Bounded residual content and the ternary obstruction

If every truncated residual u_i<=3, every normalized group has value in {1,2,3}. For H=2^h, h>=2, a collection of such groups totaling H is half-free iff n_1+n_2=1. Proof: two ones, or one one and a two, imply complete coverage by the maximum-gap criterion. If no ones, n_3 even. If n_2 even choose half of each. If n_2 odd>=3, then n_3>=2 (otherwise H=2n_2 is not a power of two with h>=2); choose (n_2+3)/2 twos and n_3/2-1 threes. Exactly one exceptional value r=H mod 3 in {1,2} makes H/2 have unavailable residue 2r mod 3. The case of all threes cannot total H.

Saturation: a group of value 3M must have mass exactly M and every constituent u_i=3. Thus in a half-free carrying partition all carriers with u_i<3 lie in its single exceptional group of value rM. With B_<3=sum_{u_i<3} b_i and W_<3=sum_{u_i<3} w_i, necessary inequalities are

    B_<3 <= M; W_<3 <= rM;
    3B-N <= (3-r)M;
    B <= M ceil(H/3).

The latter improves the generic half-mass threshold from roughly 1/2 to 1/3 for bounded content. The exceptional group must contain all low-content carriers plus u=3 carriers with total mass (rM-W_<3)/3. That quantity must be nonnegative integral, attainable by subset sums of the corresponding powers of two, and its addition to B_<3 must be <=M. Failure of any condition certifies a cut half. These are necessary conditions for half-freeness, not a full classification of the original carrier system (a half can exist outside a chosen carrying partition).

Optimize each necessary score B, W_<3, B_<3 over eligible complete cuts with u_l<=3 by a single tree traversal (sum at +, max at multiplication, ineligible leaf -infinity). For every m<=a-2, a least counterexample must obey all three bounds whenever an eligible cut exists. Separate maximizers are legitimate for individual exclusion tests.

Bounded *odd* content algorithm: write w_i=2^e_i o_i, o_i odd <=U. Group by exponent e and compute S_e, the subset sums of the o_i in that group. For target binary digits t_e, start carry c_0=0 and transition c_e+s_e=t_e+2c_(e+1) for s_e in S_e. Final carry zero after sufficient digits iff target is attainable. Carries <=Uk, so simple preprocessing and transition scanning cost O((a+1)U^2 k^2) for total <=2^a. Can track additive costs in the same states; laminar context costs need additional information. Do not confuse bounded odd content with truncated content when v2(w_i)>m.

## 9. Odd-skeleton precision and spectral bridge

For odd B, its odd skeleton retains both factors at odd products and only the odd child P_i at odd-even additions P_i+Q_i. The recorded even attachments Q_i are disjoint. Let b be the remaining literal-one count, a_i=v2(V(Q_i)), r_i the minimum finite signed valuation. Write R=sum r_i. The corrected gain ledger is

    g(B)=-b+sum_i [2 log_2(1+Q_i/P_i)-L(Q_i)].

The terminal -b is essential. For any deletion J, retained odd-child values decrease, so gain after deletion is at least g(B)-sum_{i in J} local_gain_i. Arithmetic pruning deleting a_i>=m preserves B modulo 2^m. Robust pruning deleting r_i>=m preserves all signed values at that precision, and the augmentation filtration of logarithms. For 1+B=2^a and cost 2a-s, the retained expression is >=2^m-1 and its retained addition-node dimension >=m (for m>=2).

**Weighted precision compression.** Hold attachments of valuation <r fixed. For eligible retention variables t_i, weight 2^(a_i-r), target m>r. The multilinear B(t) has coefficient at monomial I divisible by 2^(sum_{i in I}a_i). The congruence indicator chi=binom((B(t)-B(1))/2^r-1,2^(m-r)-1) mod 2 detects the original residue modulo 2^m. Vandermonde and Lucas imply weighted degree <=2^(m-r)-1: a term with coefficient divisible by 2^j cannot contribute modulo two below binomial index 2^j, and 2^(sum a_i-r)>=sum 2^(a_i-r). A maximal monomial of a nonzero Boolean polynomial supplies a satisfying assignment supported on it by setting all other variables to zero. Thus some positive pruning retains eligible weight <=2^(m-r)-1. Simultaneous k signed congruences have bound k times this capacity, using robust valuations and product of indicators.

This yields a precision knapsack: maximize retained eligible leaf cost under the capacity; add fixed leaf costs and b. That total must be >=rho log_2(2^m-1) at a dyadic unit-root endpoint. If a strict deletion occurs at m<a, 1+B' is a smaller multiple of 2^m; its cost is at least min(2m,ceil(rho log_2(3*2^m))) by minimality or growth. At m=a-1, any proper congruence-preserving deletion saves >=2 leaves and would be a smaller counterexample. Hence a least unit-root counterexample must have sum_i 2^a_i<=2^(a-1)-2 (for a>=3; a_i>=a-1 already forbidden).

### Robust defect and branching width

The robust valuation recursion is additive on products, zero at odd nodes, one at odd+odd, minimum at even+even. Inductively delta(T)>=eta r(T): at even+even, the extra defect is rho log_2(AB/(A+B))>=0, and at odd+odd use either 1+1, the literal-one charge when one operand is 1, or AB/(A+B)>=3/2. For r>=2, define w(T)=1 at even*even, inherited from the even child at even*odd, and summed at even+even. This counts terminal even-product blocks. Each has robust valuation >=r; each even additive merge incurs rho(r-1) defect. Hence

    delta(T)>=eta r+(w-1)(2r-rho),  L(T)>=2rw.

Pruning all a_i>=m and applying these charges gives the precision-packing inequality

    rho log_2(2^m-1)+sum_{a_i>=m}(rho a_i+eta r_i)
      +sum_{a_i>=m,r_i>=2}(w_i-1)(2r_i-rho) <=2a-s-1.

### Logarithmic isolation and pruning flats

In the integral sign algebra R_d=Z_2[(C2)^d] (d=# additions), the logarithm of an odd unit is Lg(U)=1/2 log(U^2). Let Delta_i=Lg(P_i+x_iQ_i)-Lg(P_i) and p_i=max(2,r_i). Each even attachment has a zero signing, and every odd expression has a magnitude-one signing. Disjoint attachment signs allow setting every other Q_j to zero while picking Q_i of minimum valuation. When r_i=1 choose its relative phase for logarithmic valuation 2. Hence Delta_i have private sign coordinates, and min_z v2(sum c_i Delta_i(z))=min_i(v2(c_i)+p_i). The submodule has induced augmentation Hilbert series sum X^p_i/(1-X). The same private-sign argument proves exact all-sign distance for any two prunings: minimum valuation of logarithmic difference is min_{i in symmetric difference} p_i. Consequently full signed precision cannot compress low-precision attachments even if endpoint arithmetic can.

At the first affected logarithmic layer r>=2, leading differences are XOR of independent bits Q_i/2^r modulo 2; probability = (1-prod(1-2 Pr(v2(Q_i)=r)))/2. At layer 2 when some changed r_i=1, condition on internal signed Q values. If any changed Q has valuation 1, toggling its relative phase changes one pruning by 4 mod 8, with odd propagation coefficient, so the bit is uniform. Otherwise changed valuation-2 attachments XOR. Formula = (1-prod(1-Pr(v2(Q_i)=1)-2 Pr(v2(Q_i)=2)))/2. These formulas concern signed evaluation density, not Smith multiplicities.

Zero-isolating flat: choose a linear flat through all-positive signs on which Q equals its value only at origin and zero elsewhere. Maximum dimension zeta satisfies r<=zeta<=v2(Q). Lower bound: odd+odd line to zero, product tensor flats, even+even synchronize the child flats diagonally. Upper bound: Walsh coefficients of isolated delta are Q/2^zeta and must be integral. Product of attachment flats of dimensions r_i, with other phases fixed positive, is a positive-pruning flat of dimension R. Every point is a legal pruning. The completely pruned locus Z is product of punctured cubes. For dyadic unit roots some a_i=1 (odd number of such attachments by expansion modulo four), so min r_i=1.

Using prior inverse-pairing and endpoint isolation theory, on the flat the minimum support-witness degree kappa= min r_i (zero set product; the indicator of one block suffices, and lower-degree polynomials cannot vanish on the product while detecting origin). For H=Lg(B), unique deepest finite endpoint valuation a, the dual witness precision mu_a=R-min r_i and maximal Smith valuation a+R-2 min r_i. These follow from the earlier beta=kappa theorem; verify any new use of the full-cube beta/kappa identities against the earlier notes. The endpoint-detecting annihilation witness is product e_i - (-1)^n product(1-e_i), e_i block endpoint indicators; top degree cancels. For positive operator B+1, no zero signs on this flat, largest Smith valuation is a+R (multiplicity one). A least counterexample has all proper prunings of B+1 of valuation <=a-2, as deletion saves >=2 leaves. Rank-one endpoint term in Walsh inverse then implies second-largest Smith valuation <=a+R-2.

### Compressed flat Smith matrices

For N_i=2^r_i and U_i=sum of group elements in block i, U_i evaluates to N_i e_i. Multiplication by U_i is integrally similar to J_i=[[N_i,1],[0,0]] plus N_i-2 zero directions. Any restricted integral element H depending only on retention patterns is sum_I b_I product U_i with integral b_I (Walsh inversion or successive finite differences). Tensor decomposition gives one block for each active subset A, multiplicity prod_{i notin A}(N_i-2), and block sum_{I subset A} b_I tensor_{i in A}(J_i if i in I else I_2). Largest matrix dimension 2^n, not 2^R. With H=(B^2-1)/2, its Smith spectrum agrees with the logarithmic operator via the integral unit factor.

Permanent birth polynomial of the cancellation locus Z is product_i((1+X)^r_i-1). Its lattice discriminant valuation is sum_i r_i prod_{j !=i}(2^r_j-1). Aggregate finite Smith torsion valuation is

    sum_{nonempty S} prod_{i notin S}(2^r_i-1) [v2(B_S^2-1)-1]
       - sum_i r_i prod_{j !=i}(2^r_j-1).

Here B_S is the positive expression retaining attachments S; B_empty=1. This follows from tensoring the punctured Walsh restrictions and the support discriminant formula in the companion note.

## 10. Higher Smith preservation: proof sketches and audit status

Let A=m_Q for an even Q of robust valuation r>=2; logarithmic lift of 1+xQ is integrally equivalent to K=[[A,A^2/2],[A^2/2,A]]. All rational nonzero signed eigenvalue pairs have the same valuation as the original Q twice; kernel support unchanged. Aggregate finite torsion doubles by support discriminant. Full individual preservation remains open in general. Do not infer individual Smith factors from eigenvalues alone.

**First layer.** In characteristic two write q=Q mod2, theta=Q^2/2 mod2. For read-once trees r>=2, m_{u q+v theta} is similar to m_q over any commutative characteristic-two coefficient ring with u unit. Induct: even*even theta=0; even*odd absorbs the odd factor as a coefficient unit; even+even Q=A+yB has theta=theta_A+theta_B+y q_A q_B. Change variable y'=y(1+(v/u)q_A), an involutive generator substitution since q_A^2=0. Then u q+v theta splits into (u q_A+v theta_A)+(u y' q_B+v theta_B); apply induction on independent child algebras, with y' a coefficient. Thus rank modulo two doubles. This proof uses the tree's independent phase variables.

**Sufficient full preservation.** If theta belongs to ideal(q), its multiplier can be augmentation-zero (theta has strictly higher augmentation order for r>=2). In Smith coordinates, B=A^2/2 has off-diagonal blocks between unit and nonunit parts even mod2, and unit-unit block is nilpotent mod2, by the absorption identity B=A C=C A. The unit sector of K is invertible; Schur elimination and the eigenvalue valuation identity yield full preservation. In the positive Smith sector, after dividing rows by the Smith diagonal, cross-term denominators of 2 are cancelled by even opposite cross-blocks; verify this using the finite-support coordinates if formalizing. In particular Q^2 divisible by 4 suffices. This covers products of at least two even factors and sums of two such independent product blocks (theta=q_A q_B times phase, absorbed by q). A sum of three independent quadratic blocks need not satisfy absorption: x+y=x+z=y+z=1 impossible over F2.

**High layers via inverse correction.** On the saturated support lattice S, compare inverse pairings of K and D=A direct sum A. Difference series is sum_{j>=0} (-1)^(j+1) J^(j+1) D^j/2^(j+1), J switches phases. For general even Q, Q^j divisible by 2^(j-popcount(j)) in R_d (iterated squaring), giving denominators <=2^(1+popcount(j)). The support-lattice signed divisibility beta(Z_Q)=r gives another lower pairing valuation 2r-d+(r-1)j-1. Combining gives equality of torsion tails 2^c T(K) = 2^c T(A) direct sum 2^c T(A) whenever d<=(r-1)2^c+r+c. Taking c=2, plus rank and aggregate torsion, gives full preservation for d<=5r-2. For arbitrary odd child P, replace Q by P^-1 Q; integral P^-1 tensor factors add no denominators, so the dimension bound uses d_Q and multiplicities scale by 2^(d_P+1).

**Branching width.** Write Q as a sum of w terminal even-product blocks U_i with inherited odd multipliers/phase units. Q^j/j! divisible by 2^max(0,ceil((j-w)/2)) by multinomial expansion and v2(n!)>=floor(n/2) for each of the two even factors. Thus inverse correction valuation >=-1-popcount(j)+max(0,ceil((j-w)/2)). This yields torsion-tail preservation when w<=2^c-2. Refine by absorbing integral terms D^n/2^n into a unit U=I+sum integral (-1)^n J^n D^n/2^n; eigenvalues congruent to one mod2, hence U integral invertible on S. Remaining inverse error bounded by 2^-c implies same tails. For c>=2 and w<=2^c-1 the only exceptional j=2^c-1 has integral next power Q^(2^c)/2^(2^c), so absorption proves the stronger bound. In particular width<=3 yields full preservation irrespective of dimension. At critical w=2^c, extra condition (prod U_i)S subset 2S suffices by the multinomial expansion of Q^(2^c). It holds if every terminal block contains an exposed canonical two, using the tensor support decomposition for the product of individual zero sets. The more detailed critical pairing and multiplicity-change estimates from conversation should be checked against this integral absorption step before formal citation; do not simply assume the correction series contains only one exceptional term at critical width (the next-power absorption can matter).

Because delta>=eta r+(w-1)(2r-rho), any failure of preservation above c requires w>=2^c (c>=2), hence defect >=eta r+(2^c-1)(2r-rho). In a saving unit-root expression, disjoint attachments whose lifts have such failures obey sum r_i<= (2a-s-1)/2^(c+1). This is a genuine cost linkage, not a proof that spectral uncertainty produces numerical descent.

### Endpoint lifting gap

For normalized signed Q/2^r in augmentation degree r, binomial functions binom(h,n) have normalized degree <=rn by Vandermonde and coefficient divisibility. At endpoint of valuation a, binom(h,2^(a-r)) is odd and vanishes on signed zeros. Thus r<=kappa<=min(d,r*2^(a-r)), assuming earlier beta=r. Flat sum of 2m ones attains kappa=2^v2(m): the lower bound follows by averaging on a weight-m slice of m+J-1 variables with J=2^v2(m), via Lucas. This shows lifting gap can be very large in inefficient trees. It does not establish an upper bound on lifting gap in terms of binary gain strong enough to close the conjecture.

## 11. Audit and limitations

- The research contains several independent conditional descent tools, not a global proof. In particular the remaining target is an efficiency-to-cut theorem guaranteeing a violating repair or packing certificate. A generic exact half-expression theorem is false, even for arbitrary pruning.
- Exact root-cut carrier mass and gap tests require a cut with at least three marked leaves for the two-leaf complementary deletion argument. Reduced additive dyadic roots with a>=2 satisfy this condition. Do not extend this argument to arbitrary product roots or unit displays without checking.
- A partition optimized for group count may not respect locality; an arbitrary coarsening may not respect mass capacity. Use the same witness partition/cut for joint inequalities. Optimizing F(j) independently loses joint attainability.
- The earlier chat's smooth-carrier complementary Horner bounds, numerical Smith tables, critical-width pairing details, and all reported random/enumeration counts should be treated as prior work needing reproducible code or independent verification. No new large Smith calculation was performed for this upload. The proof sketches above separate the strongest usable symbolic results from those details.
- Inverse-pairing arguments depend on the saturated support lattice and the normalized self-dual pairing, not on diagonalizing over Z_2. General diagonalizable integral matrices need not exhibit full Smith preservation. No literature novelty claim is made.

## 12. Next work

1. Extend bounded-content half-free classification to U=4,5 and arbitrary fixed U via residue-supported semilinear families; find sharp mass thresholds and exceptional group constraints.
2. Develop a Pareto DP over a single cut's mass, envelope, laminar context cost and residue state. Use certified correction upper bounds and avoid ungrounded estimates of C(n).
3. Find a cost-sensitive efficiency-to-cut theorem. In particular investigate whether a least counterexample must have high residual content along every cut, and quantify the mandatory defect of that obstruction.
4. Connect separator repair to the carrying hierarchy via exact group contexts and joint energy. Seek either a negative packing energy or a repair saving at some smaller dyadic target.
5. Independently reproduce earlier experiment counts and Smith spectra; archive code and raw results with versioned logs. Audit critical width and logarithmic higher layers before treating universal preservation as settled.
