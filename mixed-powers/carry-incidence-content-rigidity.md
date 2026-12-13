# Coefficient-incidence, common content, and maximal-width rigidity

Symbolic continuation of `carry-phase-compression-2026-12-13.md` (Drive ID 13B6ZZ-vZK6uwDCrwRtNKcVO6E9asrR9R). New necessary-condition screens tested against the archived mixed-power target table. Not a new complexity equality, runtime benchmark, or priority claim. Earlier large certificate archives were not independently replayed.

## 1. A stronger resource ledger from the expansion lemma

Use the exact convention of sections 2–3 of `integer-complexity-certificates.pdf`: at a sum above 512 retain the larger child and represent the smaller child by its value A; at a product keep both; at a terminal n<=512 write n=c*3^j with c three-free. Let q count retained additions, rho=.99, eta=2-3 log_3(2). Label every terminal coefficient and discarded-child coefficient separately by occurrence, even if two have the same value. Let K be the product of ALL these local coefficients, each counted once, not the maximum expanded coefficient.

**Lemma 1.** The optimal-tree defect satisfies delta(N)>=rho*q+eta*log_2 K. The expansion into labeled terms (before collecting equal exponents) has at most 2^q terms. Each term coefficient is the product of a subset of the local coefficient labels.

Proof: at a terminal use the original paper's audited small-value inequality; at a product multiply K and add defects, and at a retained sum with smaller value x and larger value y use the paper's local inequality C(x)-3log_3(1+x/y)>=rho+eta log_2 x. The new K is x times the larger child's K. This induction proves the stronger ledger without any new local estimate. Term counts multiply at products and change from r to 1+r at sums. Repeated coefficient values are distinct occurrences. This is stronger than the maximum-coefficient conclusion but follows from its existing proof.

For a first mixed failure N=2^a3^b=A+B, the root is a retained sum. Set Q=q-1 (the retained sums within B). Denote its coefficient product K_B by GP, where G is the product of local terminal labels with no retained-sum ancestor within B; P is the product of all other labels in B. Universal labels occur in every expanded term, and their product G divides B. In particular G is three-free and 512-smooth. The root correction A is outside both products. Lemma 1 gives A G P<=T for any previously valid coefficient ceiling derived from the joint defect budget, now interpreted as a ceiling on the entire local-label product. Set V=floor(T/A), so GP<=V.

## 2. A combinatorial incidence theorem

**Lemma 2.** In the B expansion with Q>=1 retained sums, each non-universal label occurs in at most F=2^(Q-1) labeled terms. Each universal label occurs in all terms, of which there are at most 2^Q.

Proof: for a discarded-child label at a retained sum its local multiplicity is one; for a label in the continued child of a retained sum its multiplicity there is at most 2^(number of sums in that child). In either case the sum node contributes one to the rank but no doubling of the label's incidence. At product ancestors the multiplicity multiplies by sibling term counts; at retained-sum ancestors it does not increase. Rank adds at products and increases by one at sums. Every non-universal label belongs to at least one such sum, hence its multiplicity is at most 2^(Q-1). Labels with no such ancestor occur in every term by the product rule. QED.

For any selected m terms of B, write their coefficients c_1,...,c_m. Then

    product c_i <= G^m P^min(m,F).                    (I)

This is an exact incidence upper bound on the selected coefficient product, rather than independent worst-case bounds on each term.

## 3. A heterogeneous carry potential

For base three, the preceding phase note gives W_st(c) as an upper bound on the logarithmic level increase for a coefficient of size c>=1, with s,t in {1,2}. Put h(1)=0, h(2)=1/2. Every finite transition satisfies

    W_st(c) <= log_3 c + 1/2 + h(s)-h(t).

Indeed W_11<=floor(log_3(c+1))<=log_3 c+1/2 (c=1 separately), W_22<=log_3 c+1/2, W_12<=log_3 c since (c+1)/2<=c, and W_21<=log_3(c+2)<=log_3 c+1. The inequality holds even if the previous canonical-state relaxation cannot realize a transition with that exact coefficient. The potential telescopes; for any initial A, floor(log_3 A)+h(leading_digit(A))<=log_3 A. The terminal valuation is at most its log level. Thus if A is the first term at exponent zero and the m additional low terms have coefficients c_i, their sum cannot have valuation b larger than

    b <= log_3 A + m/2 + sum_i log_3 c_i.             (II)

No free ordering assumption is needed: the bound applies to the actual exponent order, allowing equal exponents. The exact arithmetic form is 3^(2b)<= A^2 * 3^m * (product c_i)^2.

## 4. Target-conditioned common-content height theorem

Assume at least one B term has exponent >=b and b>0. This follows in the archived mixed ranges from the original R*T<2^a test (even the product ledger bounds each coefficient by T). Sort the remaining terms below b after the root coefficient A. Their sum is divisible by 3^b. At most m=2^Q-1 B terms occur below b. When fewer terms occur, (I)–(II) are monotone in the permitted m for fixed G,P>=1. For Q=0 there are no additional low terms, so 3^b|A is necessary.

Let L(V*) be the product over primes p<=512, p!=3, of the greatest p-power <=V*, where V* is any global ceiling >=V. The universal content G divides B and L(V*) because it is three-free, 512-smooth and <=V. Define U=min(V,gcd(B,L(V*))). For Q>=1 and m=2^Q-1 (or any independently proved upper bound on the selected count), F'=min(m,2^(Q-1)), we obtain

    3^(2b) <= A^2 3^m U^(2(m-F')) V^(2F').           (III)

Proof: substitute P<=V/G into (I), giving product c_i<=G^(m-F') V^F'<=U^(m-F') V^F'. Insert into (II). All comparisons are integer-only. In contrast to the earlier homogeneous bound, the largest coefficients must arise from common arithmetic content of the *specific* B, or be shared by only half the theoretical term slots. No factorization of B is necessary; one gcd with a fixed smooth envelope suffices.

If U=1 (B has no eligible small prime factors), the coefficient-dependent contribution to the log-height bound is halved relative to independently charging all 2^Q-1 low terms. This is a strict structural improvement, not an asymptotic proof of either complexity conjecture.

## 5. Maximal-width rigidity and binary–ternary interaction

**Lemma 3 (width gap).** A retained expansion with Q>=2 sums either has exactly 2^Q labeled terms or at most 3*2^(Q-2). At maximum width its retained skeleton is a product of Q single-sum factors and zero-sum factors.

Proof: at a sum with q>=2 in its subtree, the count is at most 1+2^(q-1)<=3*2^(q-2)<2^q. At a product, maximal width requires both children maximal. Induction shows a nonmaximal product has at most 3/4 of its maximum if either child is nonmaximal. Rank zero has one term and rank one has two, so these cannot be the deficient child. This proves the gap and the classification. The deficient width is attainable with one nested pair of sums and Q-2 disjoint single sums (purely as a skeleton).

At full width write B as an explicit product of Q binomials, with each binomial of the form x_i+y_i*3^j_i after its internal terminal products, and the outside zero-sum factors. Every odd binomial has one even coefficient because 3 is odd. At most v_2(B) of the binomials can be even. The even coefficients from different binomials belong to disjoint local label groups, all non-universal. Thus

    2^max(0,Q-v_2(B)) | P.

In the mixed target rows a>v_2(A), so v_2(B)=v_2(A). We can replace U in (III) at full width by

    U_full=min(gcd(B,L(V*)), floor(V/2^max(0,Q-v_2(A)))).

If U_full=0 the full-width branch is impossible. At deficient width use m=3*2^(Q-2)-1 instead of 2^Q-1 in (III), and re-evaluate the prior phase bound with this reduced slot count. A candidate survives if either branch survives; for Q=1 only full width exists. This is a genuinely joint constraint on binary valuation, ternary precision and tree geometry. It does not infer the parity of an arbitrary individual nonmaximal factor.

## 6. Exact archived-data experiment

Read `mixed-targets.csv` (Drive ID 1eShHlLs4HqL9kZBhJp6aqaGJD_UfIVXu). All 5764 records, 155628 listed corrections. For each record use e=2a+3b-max_total_cost_tested; q=1..7, d=min{j>=1:9^(100j)>=8^(100j)*3^(100e+99q)}; skip d>a; T=min(2^(a-d+1)-1,2^h_q-1), h=(59,50,41,31,22,13,4), skip T<A. The latter cap assumes the defect<=7.26 problem of paper section 6C. Intersect previous two-transition and phase-height tests before new rules; use V*=2^59-1, L(V*) from all 96 primes <=512 other than 3. Compute N exactly from the CSV. All comparisons use JS BigInt integer powers, gcd and exact integer logarithms. No floating point enters rejection. Counts:

| stage | surviving listed corrections |
|---|---:|
| original | 155628 |
| previous two-transition | 82302 |
| previous phase | 79549 |
| common-content incidence (III), plus q=1 divisibility | 67884 |
| also width-gap and full-width parity | 66932 |

Final reduction 88696/155628=56.9923%; additional reduction relative to phase alone 12617/79549=15.8607%. 2373 of the 5764 targets have no surviving listed correction. The largest b among surviving targets in this particular table is 219 (previous phase theoretical uniform height 248; table maximum is a data-specific screen, not a new uniform bound outside the listed targets). Per-a final survivors and maximum surviving b:

|a|survivors|max b|
|---:|---:|---:|
|75|3417|183|
|76|3724|202|
|77|4037|219|
|79|2433|129|
|80|2644|141|
|81|2790|148|
|82|2969|160|
|83|3125|164|
|84|3318|177|
|85|3488|185|
|86|3772|202|
|88|2264|120|
|89|2425|121|
|90|2624|140|
|91|2779|145|
|92|2995|154|
|93|3194|165|
|94|3440|182|
|95|3718|202|
|98|2410|128|
|99|2593|141|
|100|2773|150|

Independent small combinatorial regression: 10,000 deterministic random retained skeletons with q_B=0..7, labeled local coefficients 1..20, random nonnegative exponents, root A=1..27; checked term counts, incidence, universal content, full-width parity (2476 cases), and height inequalities in 3167 cases with positive target valuation and a high B term. All passed. These tests do not check optimality of arbitrary random skeletons, which is not needed for the combinatorial claims. Certificate replay and end-to-end timing remain undone.

## 7. Further sharpening: the universal-content cost monoid

The preceding test uses only an upper bound on G. There is an exact finite cost filtration that can be combined with it. For three-free c<=512 define k(c)=min_{j>=0,c*3^j<=512} (C(c*3^j)-3j), using exact small complexity. Set K(1)=0; for any three-free integer g>1 define

    K(g)=min_{c|g,2<=c<=512,3∤c} [k(c)+K(g/c)],

with empty minimum infinity. This is the minimum adjusted cost of a product of the permitted terminal labels. It need not equal unrestricted or stable complexity. For the actual common content G, the terminal defect sum is at least K(G)-3log_3 G. Let L_B be an upper budget for C(B) (for a root counterexample, the total cap minus C(A)). The optional labels plus their retained sums satisfy the same local resource ledger, hence necessarily

    eta log_2 P <= L_B - K(G) - rho Q - 3log_3(B/G).   (IV)

This follows by subtracting the universal terminal defect lower bound from delta(B)<=L_B-3log_3 B. The right side can reject G outright when negative. It also caps P much more sharply than V/G for inefficient G. The exact maximizing relaxation is now over divisors G of gcd(B,L(V*)) with G<=V, using (I)-(II), GP<=V and (IV), with the full-width parity restriction where applicable. Integer-power comparisons or directed rational log bounds are required for replay. A global memo of K(g) and enumeration of smooth divisors give a finite implementation. This cost-monoid extension is proved but not evaluated on the archived targets in this iteration. It is a promising bridge from exact small complexity to global arithmetic precision without treating a constructive bound as a lower bound. The main obstacle remains actual coefficient/exponent compatibility of the retained expression, not the relaxed phase dynamics.

No new unconditional pure/mixed exponent claimed. Current archived frontier status remains as documented in Drive, subject to independent replay.
