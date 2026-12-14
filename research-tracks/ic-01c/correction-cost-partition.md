# IC 01C — Correction-cost partition and dominant-product digit obstruction

Research batch, 2026-12-13. All claims below are about positive formula integer complexity, not shared circuits. The main result is an independently derived necessary condition at a hypothetical least dyadic failure with exponent 141; it does not establish that such a failure exists, and does not prove equality at 141. No earlier large certificate has been replayed. No priority claim relative to the entire archive or literature.

## 1. Result and case partition

Write N=2^k and suppose k is the first positive exponent with C(N)=2k-e, e>=1. Normalize every value-four subtree as 2*2, compress canonical twos and threes, and use the unique dominant-product decomposition from [necessary conditions](../../dyadic-certificates/necessary-conditions-at-the-least-binary-counterexample.md): N=d+B, B>2N/3, with B a displayed product and d the sum of the remaining top summands. Regroup d and normalize its tree if necessary; all displayed subformulas are optimal. Set l=C(d), b=C(B)=2k-e-l and t=e+l. The proof uses the finite dominant-product lemma, not its asymptotic estimates. In this note d is the correction value, not a polynomial degree.

Let U,q be the number of canonical two-atoms and the number of noncanonical addition gates in the normalized B subtree. Let V,Z be its three-atoms and remaining literal leaves. Then b=2U+3V+Z. Here noncanonical additions have output >=5; literal-one subtrees are permitted.

**Theorem (conditional on least failure at k=141, proved with exact finite arithmetic):**

* t>=13 is impossible.
* t=12 requires b=270, d<=54, and 4<=q<=7 in B. Its normalized binary polynomial has degree at most 94 (as does the whole tree); the whole tree has total reduced rational Betti number at least 140737488355422.
* t<=11 is left open; the general resource test below still applies.

In particular e+C(d)<=12, so the maximum possible saving is eleven. For e=1, the correction has C(d)<=11, hence d<=54, versus the earlier pure growth width 162. This is a reduction of the width bound, not a claim that all the excluded exterior values were still open in the existing residue/lattice certificates. The boundary t=12 has at least five noncanonical additions in the whole regrouped tree (one at the root and at least four in B). This does not rely on the previous q<=3 mixed-power exclusion.

## 2. General resource test (proof)

For a normalized optimal subtree S of value n and leaf cost h put delta(S)=h-3 log_3(n), epsilon=2-3 log_3(2), c=1-3 log_3(5/4). The local ledger from [q3 window](../../mixed-powers/q3-low-triple-locking-and-4096-window.md), also verified here, gives

    delta(S) >= epsilon U(S) + c q(S).

Indeed binary and ternary atoms have defects epsilon and zero, respectively, and literal one has defect 1. Products add defects. A noncanonical addition 1+y, y>=4, increases the defect of y by 1-3 log_3((1+y)/y)>=c; for both children x,y>=2 and x+y>=5 the extra charge over their defects is 3 log_3(xy/(x+y))>=3 log_3(6/5)>c. This proves the ledger inductively. It is not necessary to assume a conjectural complexity formula for any smooth integer.

For integer H<=B, exponentiation converts the local ledger into the exact necessary condition

    3^b * 8^U * 125^q >= H^3 * 9^U * 192^q.                 (1)

Let w(n) be the ternary digit sum and W(U)=max_{0<=i<=U} w(2^i). Replace normalized two-atoms by X, three-atoms by Y and remaining leaves by 1. Expand the resulting polynomial with monomial occurrences counted with multiplicity. Each product adds binary exponents; each sum concatenates terms. A subtree with q noncanonical sums has at most 2^q terms, by induction (for sums 2^r+2^s<=2^(r+s+1)). Every monomial is X^i Y^j with i<=U. Evaluating at (2,3) and using digit-sum subadditivity yields

    w(B) <= sum over monomial occurrences w(2^i) <= 2^q W(U).  (2)

Let M(l) be the maximum value at l leaves, obtained by maximizing the balanced-product envelope E(l,p) over 1<=p<=l; E(l,p)=a^(p-r)(a+1)^r for l=ap+r, 0<=r<p. This is the fixed-gate theorem in [additive-root growth](../../arithmetic-trees/general-arithmetic-theory-sharp-additive-root-bound-with-gate-counts.md) and its preceding growth note. In particular M is nondecreasing (one can add one literal). When M(l)<N, set H=N-M(l). Then (1) holds and

    w(N) - max_{1<=x<=M(l)} w(x) <= w(B),                     (3)

because N=B+d. One can use an exact smaller interval of feasible correction values, but it is unnecessary here. Equations (1)-(3) give a finite necessary resource partition by t, q, U for any fixed hypothetical least exponent. The simpler bound max_{x<=M(l)} w(x)<=2 ceil(log_3 M(l)) holds for M(l)>=1 (including M(l)=1 requires replacing the bound by max(1,...)); it is not needed in the replay.

A second, stronger digit cap uses the full projected exponent multiset P of the monomial occurrences. Let m=min P. Positivity gives 2^m | B. Since 0<d<N and B=N-d, v2(B)=v2(d); thus m<=v2(d). The resource test may replace (2) by sum_{i in P} w(2^i) with multiplicities. This uses the shared resource U across monomials, not an independently adjustable bound on each exponent. No restriction on ternary exponents is imposed.

For comparison with [atom-degree-betti](../../intersections/atom-degree-betti.md), evaluate the same formal tree at X as a variable and Y=1+X. Its degree in the B subtree is at most U+V<=floor((b+U)/3); the correction has degree at most floor(l/2) because compressed binary pairs are disjoint. Hence the whole degree D is at most max(floor(l/2), floor((b+U)/3)). One can intersect with the earlier total-tree atom budget and gate-count bounds, but these are not needed below.

## 3. Finite width and first exclusion at k=141

Now N=2^141, L=282-e. Exact integer arithmetic gives

    3 M(265) < 2 N,  M(15)=243,  M(266)<N-243.

As B>2N/3, b>=266. Consequently l<=15 and d<=243. Then B>=N-243>M(266), so b>=267. In base three w(N)=96; every positive d<=243=3^5 has w(d)<=10 (including 243 itself). Thus w(B)>=86. The replay additionally checks the stronger exact minimum 90 on this whole interval; the proof only uses 86.

For H=N-243 the following table is the complete exact solution of (1) by q: each cell lists (q, maximal allowed U, cap 2^q W(U)). No q beyond the last entry satisfies even the U=0 inequality, and lower U cannot give a larger cap.

| b | Rows (q,Umax,cap) |
|---|---|
| 267 | (0,1,2) |
| 268 | (0,10,8), (1,6,8), (2,3,16) |
| 269 | (0,19,16), (1,16,32), (2,12,40), (3,8,48), (4,5,64), (5,1,64) |
| 270 | (0,29,22), (1,25,36), (2,21,72), (3,18,128), (4,14,160), (5,10,256), (6,7,384), (7,3,512) |

The first three rows never reach 86, ruling out b=267,268,269. Hence b>=270, i.e. t<=12. For b=270 the q=0,1,2 classes are also excluded. At t=12, l<=11 and M(11)=54, so v2(d)<=5.

## 4. New exclusion of q=3 in the boundary class

For completeness the finite projected-multiset recurrence below proves the stronger cap for q=3, U<=18, m<=5. This is a finite exhaustive relaxation: it is not a search of particular ternary shifts or a conjectural catalogue.

Define S(u,r) to be the set of sorted exponent tuples of monomial occurrences obtained from trees with u X-atoms and r sums, projecting all Y-atoms and literal ones to 1. Erase unit product children. At r=0 all products collapse to X^u, so S(u,0)={(u,)}. At r>0 form the union of:

1. If u>0, shift every exponent of every tuple of S(u-1,r) up by one.
2. For 0<=a<=u, 0<=j<r, concatenate (and sort) tuples from S(a,j) and S(u-a,r-1-j).
3. For 0<=a<=u, 1<=j<r, take the sorted multiset of all pairwise exponent sums from tuples in S(a,j), S(u-a,r-j).

This recurrence is exhaustive by the root operation: a product with a sum-free operand is just a monomial shift, iterated one atom at a time; a shift by zero is erased. Any other product has positive sum counts in both children. A sum consumes one count. The recursion strictly decreases (r,u) lexicographically, and every generated tuple is realizable in this relaxed grammar. Duplicate exponent entries within a tuple are never removed. Distinct tuples with the same u,r are deduplicated. An actual normalized B yields one of these tuples; the relaxation discards some cost, positivity-of-noncanonical-output and ternary data and therefore can only enlarge the set.

Enumerate S(u,3) for all 0<=u<=18, retaining only tuples with minimum <=5. There are 67,745 retained pairs (u,tuple) and the exact maximum of the sum of ternary digit weights is 80. A maximizing relaxed tuple is (3,3,3,3,15,15,15,15) at u=15; it is not asserted to represent B. The complete recurrence and arithmetic check are in [replay.py](replay.py). Since w(B)>=86, q=3 is impossible. This proves q>=4 in the boundary class without the earlier global q=3 exclusion. In particular the proof uses no information about the prime factorization of B.

## 5. Boundary homology strengthening

For b=270, the remaining q classes are 4,5,6,7, with U<=14,10,7,3 respectively by (1). The correction degree is at most 5. Applying the atom-degree theorem gives the following bounds on the degree D of the whole normalized binary polynomial:

| q | Umax | Dmax | k-Dmax | beta lower bound |
|---:|---:|---:|---:|---:|
| 4 | 14 | 94 | 47 | 140737488355422 |
| 5 | 10 | 93 | 48 | 281474976710749 |
| 6 | 7 | 92 | 49 | 562949953421404 |
| 7 | 3 | 91 | 50 | 1125899906842715 |

Why the token bound applies: in the binary polynomial of the full optimal normalized tree the constant term is positive by the [extraction lemma](../../dyadic-theory/homological-complexity-binary-rigidity-xxix.md). In fact a common formal factor X would give a quotient formula for N/2 of cost <=L-2, contradicting least failure. With one constant token reserved, the remaining tokens carry up to the degree cap Dmax. Their total value N-1 has quotient 2^(k-Dmax)-1 and remainder 2^Dmax-1 on division by 2^Dmax. This forces at least 2^(k-Dmax)+Dmax original tokens including the reserved one. The total reduced rational Betti number is at least the binary polynomial evaluated at 1, by the join/product recurrences in the cited homology note. Thus beta>=k+2^j-j for j=k-Dmax. Normalization of four to 2*2 only decreases or preserves beta, and additive regrouping preserves it. The bound for the normalized tree is also a bound for the corresponding original optimum.

This strengthens the coarse root-type/whole-atom degree restriction specifically in the boundary class; it does not eliminate that entire class. The large Betti lower bound is not an upper bound or a contradiction on its own.

## 6. Replay and scope

Run from repository root:

    python research-tracks/ic-01c/replay.py

Python 3 standard library only. The exact replay completed locally and checked the balanced-product maxima, ternary digit sums, the full resource table, the q=3 projected recurrence and all boundary degree/Betti arithmetic. The direct digit-interval check is a finite cross-check, not a complexity computation. The recurrence's coverage proof is above; its numerical maximum is a finite computer-assisted step, not an analytic all-exponent theorem. No 140/141 certificate, external source, or catalogue has been replayed. We did not compare every exterior against the historical residual screen, so do not count any as a newly solved computational branch. The currently read input blobs on main are necessary conditions 879dcdff7d5d0b11372f2401ca3101f58b6a88a7, atom-degree theorem d22807a7e9fd57cfd70365943f651bfafbfa0a03, degree-sensitive Betti 6a3d8d1d3df5411b75c434a355b2c3903b97f830, q3 ledger c01cfc03b6e833147317bdcae2a4e449a91adfe1, fixed-gate envelope 83863d7d34537461eb154a0010e459ab1f132f3b, homology extraction dbe34ba802e54b83182d9b726f0e9e0aa56cfd4e.

**Open next question:** In the t=12, q=4, U<=14 boundary, can the dominant product's factorization into projected polynomial factors and the actual ternary carry constraints for N-d (d<=54) exclude every four-addition profile? Merely passing the projected digit cap is not evidence that a formula exists.
