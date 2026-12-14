# IC S29 — quartic singleton and fork
Base: 758cea45ae68a5349ea4918c5d1f8ed1930a4f51, integer-complexity/general-arithmetic-theory-five-factors-nine-point-rays-2026-12-14.md.

Cancel the quartic singleton: evaluating at its root of argument pi/4 shows that none of the target linear factors vanishes, so the target quartic must vanish and its coefficient agrees. Normalize constant to 1.

## Requested split cubic
Let P=product(1+a_i z), a_i>0, i=1..4. The identity P=A+Bz product(1+b_j z), j=1..3, requires A=1, B=e1(a), and the b_j are determined as a multiset by the cubic with elementary symmetric coefficients e2/e1,e3/e1,e4/e1.

Exact real criterion: order the reciprocal roots t1<=t2<=t3<=t4, t_i=1/a_i. Put F(t)=P(-t). The identity exists iff max on [t2,t3] F(t)>=1. Indeed F<1 on (0,t1), is nonpositive on the two negative lobes, and increases strictly from 0 to infinity after t4. The middle positive lobe, if nonempty, has exactly one maximum because log F has second derivative -sum 1/(t-t_i)^2<0 there and its derivative tends to opposite infinities at the endpoints. It supplies two roots counted with multiplicity iff the maximum is at least 1. If t2=t3 it supplies none. The three positive solutions of F(t)=1 other than t=0 give b_j=1/t. This covers repeated roots and tangency.

Exact rational example: P=(1+z)^2(1+6z)^2=1+14z(1+6z/7)(1+2z)(1+3z/2). Verify by writing Q=(1+z)(1+6z), P-1=(Q-1)(Q+1), Q-1=z(7+6z), Q+1=(1+2z)(2+3z).

No identity with all a_i and b_j in 3^Z: leading coefficient gives B=product a_i/product b_j in 3^Z, whereas B=sum a_i cannot be a power of 3 (clear denominators by a common power of 3 and reduce modulo 2). This is a coefficient restriction only, not an assertion that arbitrary low-defect forest constants are powers of 3.

## Actual four-active-variable fork
The pinned census uses coordinates (root,singleton,child,child); its quartic singleton survivor is (1,4,1,2). Thus the actual residual fork is 1+Bz(1+bz)(1+cz^2), not the requested split cubic. It is impossible for arbitrary positive coefficients: comparing gives e1=B,e2=Bb,e3=Bc,e4=Bbc, requiring e2 e3=e1 e4. But for each i choose a pair of distinct indices not containing i and its complementary triple containing i. The product of that pair monomial and triple monomial equals a_i e4. These four terms are distinct in the expansion of e2 e3 (their repeated indices differ), and other strictly positive terms remain. Hence e2 e3>e1 e4. Equivalently the quadratic binomial cannot split into two positive linear factors. This rules out the actual quartic-singleton fork only, not other forest shapes or the whole nine-point ray. No actual unit-cost saving is witnessed by the rational example.

No Drive, Codex, index edits or external communications. Dedicated branch from pinned base; only this track file written.
