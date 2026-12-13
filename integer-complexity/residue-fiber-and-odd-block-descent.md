# Residue-fiber pivot profiles and grouped odd-unit descent

Research continuation, 2026-12-13. Companion to `pruning-augmentation-filtration-2026-12-13.md` and `mixed-derivative-pruning-obstructions-2026-12-13.md`. Scope: positive read-once formulas in ones using + and multiplication. The conjecture C(2^a)=2a is open. No literature-priority claim is made. All least-counterexample exclusions below are conditional. This note distinguishes exact identities, certified lower bounds, and finite experiments.

## 1. Exact low-bit residue-fiber decomposition

For a finite nonempty set S of nonnegative integers, let W(S) be the F2-span of (1+X)^n for n in S. Let ord denote X-adic order (infinity at zero), and define the pivot set Pi(S)={ord f: 0!=f in W(S)}. Set Pi(empty)=empty. Distinct generators are linearly independent by their distinct ordinary degrees. Thus |Pi(S)|=|S| by elimination at the smallest nonzero coefficient. For e in S, I(S,e) is the greatest ord of a parity distribution on S whose coefficient at e is one. Equivalently it is the minimum weighted Boolean degree of an indicator isolating e on S, weights 1,2,4,..., by Lucas and linear duality.

Fix M=2^k. Define S_r={q>=0:Mq+r in S}, 0<=r<M, and R_p={r:p in Pi(S_r)}. Then exactly

    Pi(S) = union_p { M p+j : j in Pi(R_p) }.

For e=Mq_0+r_0, put p=I(S_{r_0},q_0). Then exactly

    I(S,e)=M p+I(R_p,r_0).

Proof. A parity distribution decomposes as f(X)=sum_r (1+X)^r f_r(X^M), with f_r in W(S_r), by characteristic two. If h is the smallest order of a nonzero f_r, its coefficient block in degrees Mh through Mh+M-1 is sum_{r:ord f_r=h}(1+X)^r. This is nonzero by independence of the residue polynomials. Thus floor(ord f/M)=h. At a fixed h, the leading block can be any nonzero vector of W(R_h): choose a pivot-h vector independently in each selected fiber, and zero elsewhere. This proves the pivot identity. For the marked endpoint, h<=p, and at h=p the leading block must include residue r_0. Every such leading block is achievable using an endpoint witness of order p in S_{r_0}. Maximization proves the endpoint identity. In particular, restricting to the endpoint residue class loses exactly the low-bit bonus I(R_p,r_0), between 0 and M-1, rather than merely giving a one-sided estimate.

Further property: Pi(S) is a downset under bit containment. The column vector c_j=(binom(n,j) mod 2)_{n in S} is independent of preceding columns exactly when j is a pivot. If i is a bit-subset of j and c_i is in the span of c_h for h<i, multiply the relation pointwise by c_{j-i}. Then c_j is a combination of c_{h OR (j-i)} with h OR (j-i)<=h+j-i<j, a contradiction. Thus i is a pivot. For any pivot p there are at least 2^popcount(p) values in its fiber. The residue-fiber formula explains how valuation strata contribute to the low-order remainder of a positive pruning index.

## 2. Weighted odd-unit group algebra, audit of filtration

For odd residues modulo 2^m (m>=3), write u=(-1)^s 5^t. In F2[C2 x C_{2^{m-2}}] use z=[-1]+1, y=[5]+1, with z^2=0, y^{2^{m-2}}=0. The weight of z is 2 and of y is 4. The weighted order of A(y)+zB(y) is min(4 ord_y A, 2+4 ord_y B). It equals the additive augmentation order whenever the latter is below 2^m. Indeed, bit 1 of u is s, and bit i (i>=2) is bit i-2 of t plus a Boolean function of preceding bits: changing t by 2^{i-2} multiplies u by 5^{2^{i-2}}=1+2^i mod 2^{i+1}. The triangular transformation and its inverse preserve the weighted Boolean filtration, because the sum of all preceding weights is smaller than the current weight. Lucas identifies the moment coordinates with coefficient coordinates in the binomial basis of the unit group algebra. Take m sufficiently large for any finite support and any desired order. Multiplication by a group element, a weight-zero unit whose inverse is also integral, preserves weighted order exactly.

For independent odd-support distributions U_i=A_i+z B_i, their product is

    product A_i + z sum_i B_i product_{j!=i} A_j.

If p_i=ord_y A_i are finite, put P=sum p_i, and d_i=p_i-ord_y B_i (d_i=-infinity when B_i=0). The signless part has order P. The z coefficient has order >=P-max d_i, with equality when an odd number of terms attain the maximum, since the leading nonzero coefficient in F2 is one. If an even number attain it, at least one additional y degree is gained. These statements describe actual orders of actual witnesses, not a parity assumption about lower bounds. In particular, an unrestricted bonus of four when two sign-leading terms occur is false: take distributions on {1,3} and {1,7}. Each has additive order 2, and their multiplicative convolution has order 6, not 8. Their signless orders differ. The previous two-factor +2 bound remains valid.

## 3. Exact geometric-progression formula

Let n>m>0 be odd, q=n/m in Z_2^x, and G_b={m^{b-j} n^j:0<=j<=b}. Then

    I(G_b,n^b)=Omega_b(q),
    Pi(G_b)={Omega_j(q):0<=j<=b},
    Omega_j(q)=j*2^v2(n-m)                  if n=m mod 4,
    Omega_j(q)=floor(j/2)*2^v2(n^2-m^2)+2*(j mod 2) otherwise.

Proof. Normalize by m^b (unit shift in multiplicative group algebra). The witness space has basis ([q]+1)^j, j=0,...,b, since the binomial change of basis from [q]^j is triangular. If q=1 mod4, [q]=[5]^t, v2(t)=v2(q-1)-2, so [q]+1 has y order 2^v2(t) and no z part. If q=-1 mod4, write [q]=(1+z)h, h=[-q], with h+1 of y order p=2^(v2(q+1)-2). Then [q]+1=(1+h)+zh. Its jth power has signless order jp and, if j odd, z coefficient order (j-1)p; if j even the z coefficient vanishes. This gives the displayed formulas using v2(q-1)=1 for q=-1 mod4. The resulting weights increase strictly with j. Thus every nonzero linear combination has weight given by its least basis index and the only endpoint-containing vector with order Omega_b is the top basis witness. All computations can be made at sufficiently large modulus (finite support and finite orders).

For n,m of common valuation e, scale all progression entries by 2^(eb), which multiplies the orders by the same factor after normalizing n,m to odd. For repeated factor blocks whose displays all admit the same smaller pruning m, the geometric progression is an attainable subset of their product pruning values. Hence the formula gives a certified lower bound, even when the actual factor supports are not identical. The bth witness has 2^popcount(b) terms by Lucas; every nonendpoint term replaces at least 2^v2(b) factor copies. This can be used to certify a minimum leaf saving in addition to the order. Example q=2^k-1, k>=2: a single pair has order 2, but the square witness has order 2^(k+1). One must retain the signless component to see this gain.

## 4. Exact canonical mixed-power positive pruning index

A displayed product of a canonical twos and b canonical threes has positive pruning support

    S_{a,b}={2^i 3^j: 0<=j<=b, 0<=i<=a+b-j}.

This follows by choosing 1 or 2 from each two-factor and 1,2,3 from each three-factor. Define P_b=Pi(S_{0,b}) and Q_b={2j-(j mod2):0<=j<=b}. Start P_0={0}. For b>=1, split at modulus 2. The even fiber is S_{0,b-1}; the odd fiber has pivot set Q_b by the geometric formula for q=3 (dividing by two in additive augmentation order). Thus

    P_b={2p:p in P_{b-1} union Q_b} union {2p+1:p in P_{b-1} intersect Q_b}.
    epsilon_b=1 if 2b-(b mod2) in P_{b-1}, else 0.
    I(S_{0,b},3^b)=4b-2(b mod2)+epsilon_b.

For a>=1,b>=1 the even endpoint fiber is S_{a-1,b}, and the odd fiber again has pivots Q_b. Its maximum pivot 2b-(b mod2) is smaller than I(S_{a-1,b},2^(a-1)3^b), by the base formula and induction. No extra odd-residue bonus occurs. Therefore

    I(S_{a,b},2^a 3^b)=2^a [4b-2(b mod2)+epsilon_b], b>=1.

For b=0,a>=1 the exact positive index is 2^(a-1), since S consists only of powers of two from 1 to 2^a; use the even-fiber recurrence. S_{0,0}={1} has index zero. The pivot recurrence has |P_b|=(b+1)(b+2)/2. The base index is not always the fixed-odd-valuation index: epsilon_b first equals one at b=4,5,6,8,9,10,12,13,... . This is a precise cross-valuation effect. No claim about integer complexity optimality of these displays is needed.

## 5. Grouped witness lower bound and optimization

Flatten a connected multiplication region into independent factors. Group factors of equal endpoint value n, with group multiplicity b; use any common legal positive pruning m<n with v2(m)=v2(n). Normalize the values to odd u,w. A group witness shifted by a multiplicative unit has form ([u/w]+1)^b. Its signless y order is

    P_i=b p_i,  p_i=2^(v2(u-w)-2) if u=w mod4, else 2^(v2(u+w)-2).

Its z part vanishes if b even or u=w mod4; otherwise its order is P_i-p_i. Associate gap d_i=p_i in the latter case, 0 in the former. No modification (singleton endpoint) is option (P_i,d_i)=(0,0) after unit shift. Let P=sum P_i, D=max d_i, t the parity of the count attaining D if D>0. By the two-component identity, the normalized product order is at least

    4P                                        if D=0,
    min(4P,4(P-D)+2)                         if D>0 and t=1,
    min(4P,4(P-D+1)+2)                       if D>0 and t=0.

The first two formulas give exact order for the selected product; the third is a lower bound. Scale by the lowbit of the full product value. A DP retaining only maximal P at each (D,t) optimizes this bound over group choices: updating with (P_i,d_i) replaces the maximum and sets parity one if d_i>D, toggles parity if d_i=D>0, otherwise preserves it. This keeps the tradeoff between signless order and leading sign cancellation rather than separately maximizing scalar orders. All support points are legal positive prunings, and the largest value occurs only from all endpoint choices, so the endpoint coefficient is one even when other convolution coefficients cancel. The bound is safe to maximize with the earlier recursive bounds. It can operate on any certified list of replacement values; discovering every possible replacement via exact pruning support is not required for validity.

For a least pure dyadic counterexample T of value N=2^a (a>=2), any positive endpoint witness of order >=M=N/2 contradicts minimality: its support contains another positive value congruent to N mod M, necessarily M. Any such pruning deleting >=2 leaves gives the contradiction. If just one leaf is deleted, its carrier equals M, extend to a complete affine cut and retain only that marked leaf, deleting >=2 other marked leaves in a reduced additive-root tree. Hence the grouped witness can be inserted at an arbitrary subtree S, not just the root: the read-once context is an affine map x -> A+Kx with K>0, A>=0. Translation multiplies the polynomial by a unit, odd scaling preserves its order, and scaling by 2^v2(K) multiplies order by that amount. Thus 2^v2(K) times the subtree positive witness order must be <M. At an additive node one can also use additive convolution of the positive witness of one child and any witness of the other child (even including zero). These constraints are conditional on least-counterexample minimality; they are not a universal halving theorem.

Concrete example: 32=7+5*5, with each 5 displayed as 1+2*2, each prunable to 3. The group of two fives has witness supported on {25,9}, of order 16 by the exact formula. Keeping 7 fixed and replacing the two fives gives 7+9=16. The scalar recursive certificate from the previous note yields P=15 on the particular selected optimal-child display used in the experiment; the improved combined bound is 23. The example is not a saving display for 32.

## 6. Executed verification and limitations

`augmentation_fiber_profiles.py` checked 2000 random finite sets (residue-fiber pivot and endpoint identities, independent Pascal-matrix elimination), 180 geometric progression cases (odd q=3,...,31, b=1,...,12), and 403 canonical mixed-power cases (a=0,...,12, b=0,...,30). All assertions passed. The CSV records the base mixed-power pivot recurrence and bonus.

`odd_block_descent.py` independently built one DP-optimal expression per integer through 1024, then examined every unordered additive root split of 2^a, a=3,...,10 (1020 total). It compared the prior scalar recursive certificate, the improved grouped witness certificate, and exact positive pruning sets and indices. Every recursive bound was checked against its exact index. Results: scalar 168; grouped 264; exact half 999; strict positive-bound improvement in 614 cases. Grouped witnesses add 96 certificates (57.14% relative to 168). These are selected displays, not exhaustive all optimal trees. Exact pruning supports were used to discover all common replacements; the measured improvement is certificate strength, not a runtime speedup. The DP itself can use cheaper certified subsets of replacements in future work.

An initially attempted stronger parity bonus independent of signless orders failed a computational assertion. It was discarded; section 2 gives a simple exact counterexample and section 5 the corrected aligned-order rule. All reported experiments are from the corrected implementation. The remaining blocker is linking the leaf saving assumption to existence of an endpoint witness of order >=N/2 or to a suitable near-half repair. The result does not settle C(2^a)=2a, C(2^a3^b), or the earlier full sign-algebra Smith conjecture.
