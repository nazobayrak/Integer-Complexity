# Structural Integer Complexity VIII: robust-weight polytopes and finite cores

Additive research checkpoint. Proofs below use the prime perturbation recurrence in the project's `joint-prime-robustness-and-finite-core-audit-2026-12-12.md` (https://docs.google.com/document/d/1HLdfOkXqZF-yLegEPY4mhK2-y7675t1h/edit). The general finite certification theorem is symbolic; the four-prime classification is computer-assisted by the attached standalone scripts. No new unrestricted power-conjecture result or publication-priority claim.

## 1. Definitions and finite certification

For a finite prime set P and a positive read-once expression T with L leaves and value n, let r_p(T)=min v_p(P_T(1+p t)) over nonnegative integer vectors t. The inherited recurrence is r_p(1)=0; at multiplication the valuations add; at an addition of values a,b they are zero if p does not divide a+b, one if p divides a+b but not a, and min(r_p(A),r_p(B)) otherwise. Multiplication by a unit can be removed without changing robustness. Define W_P={w>=0: w·r(T)<=L(T) for all T}. Let S=sum_{p in P} C(p).

Theorem. W_P is a compact rational polytope cut out by 0<=w_p<=C(p) and all tree inequalities with L<2S. Proof: an optimal formula for prime p has a sum root and r_p=1, all other coordinates zero, proving the coordinate bound. In a smallest violating tree the root is additive, since products conserve cost and robustness. Separate inherited and born primes; their contributions I,J satisfy 2I<=L, by the inductive inequalities on both children, and J<=S. Violation implies L<I+J<=L/2+S, so L<2S. Finite integer-coefficient inequalities establish the claim. The restriction maps W_{P'} -> W_P are surjective for P subset P': extending a feasible vector by zeros works.

## 2. Four-prime classification, actual computation

For P=(2,3,5,7), C(p)=(2,3,5,6), S=16. Enumerate minimal-cost states (n,r_2,r_3,r_5,r_7) at exact minimum leaf counts 1 through 31. Both operations use the exact recurrence; product by a unit is redundant. Replacing any nonminimal child by a minimal state-equivalent realization preserves its parent state. Hence every minimal state is reached. A minimal violating tree necessarily uses minimal-cost child states, so all additive roots assembled from the rows must be checked. The scripts found 51,572 distinct minimal-cost states and 74,051 distinct additive row states (within each row); no violation. The analogous three-prime run had 1,009 states through 19. Thus the maximal corner (2,3,5,6) is valid and W_P=[0,2]x[0,3]x[0,5]x[0,6]. These are finite computations with a symbolic completeness argument, not an exhaustive direct enumeration of all trees. The code recomputes everything, with no external libraries.

The naive universal vector C(p) fails for P={2,41}: T=3^4+1=82 has L=13 and r_2=r_41=1. Exact C(41)=12, so w_2+w_41<=13. This shows genuine coupled constraints.

## 3. General weighted finite-core theorem

For any rational feasible vector w define Q_w=L-w·r>=0. At an additive root, with inherited contribution I and born contribution J, L>=2I and Q_w=L-I-J; hence L<=2Q_w+2J<=2Q_w+2 sum w. Flatten all outer multiplication (unit factors may be removed). Every additive-root zero-slack block has bounded size <=2 sum w. If w has denominator dividing M, each positive slack block has slack >=1/M. Thus at total slack <=q the total cost of nonzero-slack blocks is <=2q+2(sum w) floor(Mq). There are finitely many zero-slack additive block types and bounded positive-slack cores, plus the isolated unit expression. This provides a finite multiplicative language at every rational slack threshold; no assumption of global optimality is necessary.

For the four-prime vector, extend the state enumeration through L=32 to check equality at additive roots. The complete zero-slack additive states are (L,n,r)=(2,2,(1,0,0,0)), (3,3,(0,1,0,0)), (5,5,(0,0,1,0)), (6,7,(0,0,0,1)), (7,10,(1,0,1,0)). 71,490 distinct minimal states through 32. A zero-slack state must be minimal by the already certified bound; each child is state-minimal or else it could be replaced to violate the bound. This proves completeness for arbitrary zero-slack additive-root trees. The composite 10 is genuinely an additional additive block (1+9). It is equivalent in cost, endpoint and robustness to 2*5. Consequently zero-slack products can be replaced by canonical prime blocks of identical cost and state. For integer q, positive-slack core cost <=34q. For general displayed trees use reduced expressions; removing a unit factor preserves value and decreases slack, so suffices for constrained minima.

## 4. Exact finite classification of constrained complexity

Let C_q(n) minimize cost over Q_w<=q for the four-prime vector, n>1, with infinity for unavailable n. Let B run through the finite cores of nonzero-slack additive factors, total slack <=q, total leaf count <=34q, including empty core of value 1 and cost 0. Write V(B)=m_B prod_{p in P}p^{u_p(B)}, gcd(m_B,210)=1. For n=m prod p^{a_p}, gcd(m,210)=1, set gamma_B=L(B)-sum w_p u_p(B). Then

C_q(n)=sum w_p a_p + min{gamma_B: m_B=m, u_p(B)<=a_p for all p}.

Proof: the finite-core theorem gives every minimizing realization, and conversely every feasible core extended by the requisite prime blocks realizes n at exactly the indicated cost and preserves slack. Correction is coordinatewise nonincreasing and constant sufficiently far in all four directions when a core exists. The constrained complexity decreases pointwise to C as q increases since every optimal formula has finite integral slack. The number of distinct positive n<=X admitting such a formula is Theta_q((1+log X)^4): finitely many core values give the upper bound, and all products of the four primes give the lower bound by independently varying each exponent up to floor(log X/(4 log p)). This count concerns constrained realizability, not unconstrained bounded defect.

## 5. Stabilization bound from a stable optimal core

For n>1 put s(n)=min_j[C(3^j n)-3j] and K(n)=least j reaching this minimum. Let q_infty(n) be the minimum four-prime slack among optimal expressions for all stabilized representatives 3^j n, j>=K(n). This integer minimum exists. Choose a representative attaining it, remove zero-slack blocks and replace them by canonical primes. Its nonzero-slack core B costs <=34q_infty, hence v_3(V(B))<=L(B)/3 by the classical growth bound. Remove enough outer ternary blocks so that the remaining exponent is max(v_3(n),v_3(V(B))). The resulting endpoint is 3^h n, h=max(0,v_3(V(B))-v_3(n)); its cost is s(n)+3h, since only canonical ternary factors were removed. This is optimal by the definition of s, and stable. Hence

K(n)<=max(0,floor(34q_infty(n)/3)-v_3(n)).

The same argument with the project's two-prime 8q bound replaces 34 by 8 when slack is measured only by 2r_2+3r_3. This does not provide an independent bound on q_infty, nor show that numerical divisibility guarantees economical division. It identifies exactly the parameter whose control would bound stabilization length.

## 6. Joint ordinary defect and robustness

Let displayed defect d(T)=L(T)-3log_3 V(T). All multiplicative factors have nonnegative displayed defect. After removing the four-prime zero-slack blocks and replacing with prime blocks, remove only the canonical ternary blocks. Each other prime block p contributes C(p)-3log_3 p>0. For p=2,5,7, the ratio of cost to defect is at most 2/epsilon, epsilon=2-3log_3 2. (Direct evaluation gives ratios approximately 18.655, 8.263, 8.743.) Therefore the remaining representation has cost <=34q+2D/epsilon whenever Q<=q and d(T)<=D. The statement concerns existence of a reduced representative, preserving endpoint up to powers of 3 and robust-state data up to the removed 3 coordinates. It need not preserve the original tree isomorphism type (the 10 block is replaced). Hence simultaneous boundedness yields finitely many numerical cores modulo 3. Compare the established low-defect polynomial classification, Altman, https://doi.org/10.1016/j.tcs.2016.09.005. A targeted literature search found that background but did not establish priority for robust-weight polytopes.

## 7. Next targets

Compute W_P for larger prime sets by retaining all facet candidates rather than just testing a corner. Find a provable upper bound for q_infty in a nontrivial class of integers; characterize new zero-slack generators and how they constrain asymptotic complexity. No exhaustive audit of the full project or unrestricted conjecture claim is made.
