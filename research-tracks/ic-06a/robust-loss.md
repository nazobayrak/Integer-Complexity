# IC 06A — two-prime robust loss at a smooth additive endpoint

Sources read on main: arithmetic-trees/joint-prime-robustness-and-finite-core-audit.md (blob 4fbacb453b034de818ca24f3c6d832b7c0f8a9c2), dyadic-theory/spectral/22-robust-valuation-equals-boolean-vanishing-degree.md (blob f2cad08006bf6c2c3f82d46e832df5e22658c2c0).

## Proved: cancellation forces hidden valuation in a low-robust child

Let A,B be positive read-once trees, with values x,y, and x+y=N=p^a q^b, distinct primes p,q, a,b>0. Assume both primes are inherited (divide both x and y). Write r_l for the perturbation invariant of the first source, m_l=min(r_l(A),r_l(B)), M_l=max(...), g_l=M_l-m_l. The inherited recurrence gives r_l(A+B)=m_l. Thus g_l is the robust imbalance, not the total product-to-sum loss (which is M_l). Define h_l(C)=v_l(value(C))-r_l(C).

There exists l in {p,q} with v_l(x)=v_l(y)<v_l(N). Indeed if min(v_l(x),v_l(y)) >= v_l(N) for both primes then N divides both positive summands, impossible. For a prime where the minimum is strictly smaller, unequal valuations would force v_l(N) to equal that minimum. Hence they are equal, say t. Choose a child C with r_l(C)=m_l. Then
h_l(C)=t-m_l >= M_l-m_l=g_l,
and v_l(N)-r_l(A+B) >= g_l+1.
In particular if both robust imbalances are positive, at least one low-robust child has a hidden valuation at least the corresponding imbalance. If both children are fully robust at both primes, simultaneous nonzero imbalances are impossible. This is a local obstruction, independent of optimality and valid for arbitrary distinct primes.

More precisely put D=p^min(v_p(x),v_p(y)) q^min(v_q(x),v_q(y)). The normalized sum N/D is smooth, >1, and each prime dividing it has equal child valuations before division. For any such prime l, writing e_l=v_l(N/D), the endpoint hidden exponent equals h_l(C)+e_l >= g_l+e_l. Thus if H_l=v_l(N)-r_l(A+B), at least one H_l>=g_l+1. Equivalently the simultaneous inequalities H_p<=g_p and H_q<=g_q are impossible. This gives a disjunctive pruning rule for inherited-inherited roots, not an additive lower bound across both primes.

## Relation to Boolean vanishing degree

For p=2 the second source identifies r_2 with the Boolean annihilator degree of the intrinsic signed zero locus. The first source identifies the signed and perturbation gcd valuations. Thus g_2 is also the difference of the two child vanishing degrees, and H_2 is the endpoint valuation minus its vanishing degree. The argument does not assert a ternary analogue of the Boolean theorem: the q-adic recurrence suffices.

## Limited check and open step

The companion replay checks the numerical implication on all positive splits of 2^a3^b <= 10000 with both primes inherited, and all abstract robust valuations between 0 and the actual child valuations. These abstract states need not be realizable by trees; this is a stronger finite domain check, not an optimality certificate. No conjecture is proved and archive-wide novelty is not certified.

Next question: can optimality of the low-robust child bound its hidden valuation strictly below the robust imbalance in every inherited-inherited root of a least smooth counterexample?
