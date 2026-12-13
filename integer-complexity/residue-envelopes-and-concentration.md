# Residue envelopes, exponent concentration, and the finite-modulus barrier
Research continuation — 12 December 2026

Status: three proved propositions and one theorem conditional only on the established low-defect covering theorem of Altman (not on either power conjecture). Finite arithmetic checks accompany this note. New relative to the particular project files examined; literature priority is not established. Neither power conjecture nor a new exponent certificate is claimed.

## 1. Audit and connection to the existing project

Read START HERE.txt, the Research guide, the Divisor-DAG research summary, and retrieved the 15 topical markdown notes in folder 05 for their theorem/section maps; specifically inspected the Boolean restriction, cograph incidence and Gram-geometry results and the residue-DAG recurrence. The archive reports dyadic equality through 134 and mixed equality for a<=77, all b>=0, excluding 1. These are reported results, not independently replayed in this round. The large raw transcript/dump, code archives, certificate papers and every proof in the topical notes were not exhaustively audited.

The residue-DAG note uses M[l,r] (maximum value at cost at most l and residue r) and P[l,r] (same, requiring a nontrivial product root). The recurrence is exact, since addition and multiplication are monotone in positive operands and preserve the prescribed residue when operands are replaced by maxima. One implementation detail: carry the previous rows of BOTH root-constrained tables forward, not only M, if the budget convention is “at most.” Introduce A[l,r] for an additive root. A product is nontrivial if both factors >=2. The companion code uses zero for an empty state and checks positive operands. Splits i+j=l suffice with carried states. The earlier DAG edge argument is valid as a lower-bound argument provided all edge weights are genuine lower bounds; a checked path potential alone does not certify those weights. The reported k=140,A=9 result is scoped to that exterior and product-root class; this note does not extend it.

The probability/density note already studies quadratic transfers at fixed exponent sums, and the frontier geometry note studies convex optimization of cuts. The present work combines exponent transfers with the residue DP and bounded-defect covering to derive an exact eventual envelope, rather than a density bound or descent on a fixed expression tree.

## 2. A finite-modulus barrier (elementary)

Write C(n) for integer complexity and delta(n)=C(n)-3 log_3(n). For m>=2 define H_m=max_{1<=u<=m} C(u). Let q=m+1, so q>=2 and q=1 mod m. Let X denote one of M,A,P and define q_X=1 for M,A and q_X=q for P, and c_X=0 for M,A and C(q) for P. For any budget L>=H_m+c_X+3 set t=floor((L-H_m-c_X)/3)>=1. For each residue r, choose the unique u in {1,...,m} with u=r-3^t (mod m). The expression 3^t+u has an additive root, and q(3^t+u) has a nontrivial product root. Both have the required residue; the applicable construction costs at most L. Hence

    X[L,r] >= q_X 3^floor((L-H_m-c_X)/3).

In particular X[L,r] > 3^((L-H_m-(c_X-3 log_3 q_X)-3)/3). The universal upper bound is X[L,r]<=3^(L/3). Thus for every fixed m and r the exponential growth rate is exactly 3^(1/3), even with either root condition. This is uniform over r. It also bounds the defect of extremizers and, in the root-constrained case, each optimal child: if n=x+y or xy is a maximizing construction with optimal children, the children's defects are nonnegative. For a product they add to the supplied root-formula defect. For a sum with x<=y, the supplied defect is delta(y)+C(x)-3 log_3(1+x/y) >= delta(y)-3 log_3 2, so delta(y) is bounded and C(x) <= supplied defect + 3 log_3 2. Therefore both child defects are bounded uniformly in L for fixed m. (An optimal realization of a root-constrained maximizer is chosen within its root class, with children independently optimal.)

Corollary: no collection of separate fixed-modulus residue maxima can asymptotically reject 2^k-u at budget L=2k-s-C(u), with fixed u,s, even when a product root is required. More generally this holds uniformly for m=2^o(k) and s+C(u)=o(k), because binary Horner gives C(v)<=3 floor(log_2 v)+1, so H_m+c_X=O(log m)=o(k). Then log_3 X >= (2/3)k-o(k), whereas log_3(2^k-u)<=k log_3 2. This is a statement about the maximum-value test only, not about full residue reachability, divisor-specific lower bounds, or a CRT computation whose combined modulus grows exponentially. It explains why fixed precision becomes powerless on the full unrestricted asymptotic target, despite its utility for finite certificates. It is a worst-case impossibility result, not an assertion that the target itself can be constructed.

## 3. Exact residue-preserving concentration (elementary)

Let F be a nonzero multilinear polynomial with nonnegative integer coefficients in d variables, with allowed inputs 3^{e_i}, e_i>=0, and cost c+3 sum e_i. Write m=3^v m0, gcd(m0,3)=1, h=ord_{m0}(3), with h=1 for m0=1, and H=max(1,v). Partition exponent space into finitely many cells. Each coordinate is either fixed to one of 0,...,H-1, or is e_i=b_i+h t_i, H<=b_i<H+h, t_i a nonnegative integer. All input residues modulo m are constant within a cell (CRT); therefore F's residue is constant. Fix a cell and a budget L. Its free coordinates satisfy sum t_i<=Q=floor((L-c-3 sum b_i)/(3h)), with b_i understood as the fixed exponent for fixed coordinates. Ignore infeasible cells.

Claim: the maximum over any feasible cell occurs with at most one nonzero t_i. Indeed, hold all coordinates except i,j fixed, and let t_i+t_j=T. After substitution F is A+B 3^{h t_i}+C 3^{h(T-t_i)}+D 3^{hT}, with A,B,C,D>=0 (fixed base factors absorbed). This is convex on [0,T], hence its maximum occurs at an endpoint. Repeatedly move all surplus from two occupied coordinates to one, preserving cost and residue and weakly increasing value. Monotonicity permits using all Q units in a single coordinate if a free coordinate exists. If none exists the cell gives one constant value. This is an existence statement; not every maximizer need use all budget when inactive variables occur.

Rigidity: if two coordinates have different incidence columns in the monomial support of F, then B+C>0, since the other inputs are positive and at least one monomial contains exactly one of those variables. The transfer is strictly convex, so an interior point cannot be maximal. Consequently the set of positive-surplus coordinates in ANY maximizer has identical support incidence columns; if the columns are all distinct, at most one surplus coordinate occurs in every maximizer. This identifies the precise obstruction to strict concentration: the two variables always occur together or are both absent, so the polynomial sees only their product. No assumption of independent arithmetic residues is needed.

## 4. Eventual affine residue envelopes (theorem)

For each fixed m>=2, residue r, root type X in {M,A,P}, and budget phase ell modulo D=3h, there exist rational alpha>0, beta (in fact beta>=0) and an effective finite threshold such that, for all sufficiently large integers j,

    X[ell+D*j,r] = alpha (3^h)^j + beta.

In particular X[L+2D,r]-(3^h+1)X[L+D,r]+3^h X[L,r]=0 for every sufficiently large L, simultaneously across all residue classes and root types for fixed m. The phase ell may be taken from 0,...,D-1.

Proof. Use the established effective bounded-defect covering theorem: for every bound R>0 there is a finite family of augmented low-defect pairs (F,c) with F a nonnegative integer multilinear polynomial, such that every positive integer of defect <R is represented as F(3^{e_1},...,3^{e_d}) with C(n)=c+3 sum e_i, and every specialization has complexity at most that displayed budget. The outer ternary multiplier is included as an additional variable. See Altman, “Integer Complexity: Representing Numbers of Bounded Defect,” Theoretical Computer Science 652 (2016), 64–85, https://arxiv.org/abs/1603.06122 (efficient 3-representation and good coverings; also Altman, “The integer defect,” https://arxiv.org/abs/1804.07446). Include a constant 1 template of cost 1 if needed. This is the only non-elementary imported result. Choose R larger than the uniform defect bounds in Section 2. The elementary lower construction and Selfridge growth bound ensure that every sufficiently large maximizing value for M belongs to this finite family. For A,P use two disjoint-variable copies of the finite family, combine by sum or product, and add their costs; the child-defect bound ensures these pairs cover the extremizers. Each specialized pair constructs a value in the claimed root class at cost no greater than the displayed budget, provided product children are nonunits.

Apply Section 3 to each pair/polynomial. Product-root nonunit status is constant in each cell: variables in a free coordinate have e>=H>=1, and all others are fixed; for a nonnegative polynomial with positive integral coefficients, its value can equal 1 only if all its nonzero terms are independent of those free coordinates and the fixed evaluation is 1. Discard cells with a unit child. Discard all cells whose residue is not r. Because the family covers an actual maximizer and every feasible specialization is a legal upper-budget construction, maximizing across this finite collection gives X exactly for sufficiently large L.

Now fix a budget phase L=ell+Dj. Each cell's Q is j+q0 for an integer q0 independent of j. If free coordinates exist, its maximum is one of finitely many values obtained by placing all Q on a single coordinate. By multilinearity each such value is a*(3^h)^{j+q0}+b = alpha*(3^h)^j+beta, with alpha,beta>=0 rational; fixed-only cells are constants. Every cell becomes feasible for all sufficiently large j. The maximum of finitely many affine functions in z=(3^h)^j is eventually the one with largest slope, breaking ties by largest intercept. Section 2 implies that this slope is positive. The finite threshold is computable from the covering, feasibility bounds, and pairwise crossings. This proves the stated theorem, including noncoprime moduli and both root types. No conjectural stability or defect well-ordering assumption beyond the cited covering theorem enters the proof.

Algorithmic consequence: for a fixed modulus, finite low-defect templates can in principle replace indefinite quadratic-in-budget DP by a finite collection of affine branches and an eventual order-two recurrence. This need not be practical: the size of the covering and the effective threshold are uncontrolled here. Empirically fitting a recurrence is not a certificate for its starting index; one must construct and check the finite family or prove a separate threshold bound. The result differs from just periodicity of 3^e mod m: the actual maximum values, not merely their residue, eventually obey the recurrence.

## 5. Computation and reproducibility

Executed standalone Python 3 script residue_envelope_check.py, using exact integers and the audited at-most recurrence. For m=2,...,15, budgets through 100, tested all residues and all three root types against the predicted recurrence wherever all three budgets were available. 28,356 scalar recurrence checks (including pre-stabilization failures). The largest tested starting budget at which any residue failed, separately by root type, is recorded below. All later tested starting budgets passed; this does NOT independently certify the recurrence beyond the finite test or establish the true onset.

m h L last_failure_M last_failure_A last_failure_P
2 1 100 3 4 5
3 1 100 22 23 24
4 2 100 7 8 8
5 4 100 13 14 13
6 1 100 24 25 24
7 6 100 16 17 19
8 2 100 10 11 13
9 1 100 25 26 25
10 4 100 19 20 22
11 5 100 14 15 15
12 2 100 26 27 26
13 3 100 21 22 21
14 6 100 19 20 22
15 4 100 26 27 28
scalar recurrence checks: 28356

## 6. Research direction

The key next target is an effective uniform-in-m bound on envelope onset and slope. A more promising asymptotic filter must increase arithmetic precision with k, or restrict the admissible expression templates using divisor-specific or structural information. Try applying concentration to the low-defect factors in the divisor-DAG catalogue, where a fixed small defect bound is realistic, rather than to a whole hypothetical 2^k-saving tree whose allowed defect grows linearly with k. The transfer improves value while preserving the residue, not the exact numerical endpoint; this cannot be turned into a complexity descent without an independent endpoint-preserving construction. The original files are preserved because this update is an additive research checkpoint, not a replacement for the certificate archive.
