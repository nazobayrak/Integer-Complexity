# Complete finite optimization of the division-premium hierarchy
Continuation of `prime-division-premium-hierarchy-and-integer-phase-rigidity-2026-12-13.md` (Drive ID 1ROPDUOJI6mzO64UyCNWkPH93musSWU6c) and `weighted-correction-budget-hierarchy-2026-12-13.md` (14TrpLN3J2GbkjhTu3FFZqlMe2sj7x-Sw). No new pure-power certificate claim.

## 1. Exact closure of the outstanding pair (2,61)
Let epsilon=2-3 log_3 2, D=2+5 epsilon, M=4*61^2. Demand v_2(n)=v_61(n)=1 and divergence of both first division premiums. The previous upper construction has threshold at most D. The new exact result is

    tau({2,61}) = 30 - 3 log_3(23329) = 2.5359366414233...,
    23329 = 1+32*3^6.

This is slightly below D=2.536053696... . The proof uses an exact small table, not the published extended low-defect classification.

**Cutoff bounds.** The earlier limiting forest theorem writes any candidate limit lambda<=D as W+S, where W is the integer correction weight and S is the sum of defects of fixed terminal factors. W=0 gives no divergent premiums, and W<=2. For W=1, the form is H*3^b*(1+K*3^v), v unbounded, with fixed actual grouped terminal products H,K (or omitted units). Use actual terminal values here; there is no assumption that stripping a factor of 3 preserves ordinary optimality. Optimal grouped product prices add and defects are nonnegative. Since both valuations are one and both premiums diverge, H is coprime to 2 and 61: otherwise division by that prime merely changes the fixed multiplier, giving bounded defect. Thus K is odd, coprime to 61 and delta_*(K)<=D-1=1+5epsilon. The arithmetic conditions reduce to exact valuations of 1+K*3^v. Dropping H can only lower the limiting price.

We classify all such K. Use cutoff T=4096 in an optimal formula for K. Smaller addends at any retained addition have cost <=floor(1+5epsilon+3 log_3 2)=3, hence value <=3. The local logarithmic loss is <=3 log_3(4096/4093)<0.003. Thus there is at most one retained addition, which must be a unit correction. If there is one, remaining terminal defect is <=5epsilon+0.003<11/20. If there is none, K is a product of terminal values <4096. Separately, every optimal integer of defect <=11/20 is 2^r3^s with canonical cost 2r+3s and r<=5 (except literal 1, which has defect 1): the same cutoff admits no retained addition, and exact DP through 4095 checks that every small factor within this defect cap is canonically priced and smooth. A product of these factors has total defect r epsilon, bounding r by five. This proves the small-defect assertion globally. It also shows C(23329)=29: construction costs 29, and any cost <=28 would give defect <=11/20, impossible for this nonsmooth value.

**W=1 finite enumeration.** In the no-large-correction case of K, strip each terminal value's 3-power for modular tests, and subtract three per ternary exponent from its displayed cost (a bookkeeping price, not an asserted exact complexity of the stripped value). Nontrivial odd cores from the 4095 table with defect <=1+5epsilon are 30 distinct numbers. Every such normalized priced core has defect >3/5, so at most two occur. Enumerate all zero-, one-, and two-core products with total defect <=1+5epsilon. None has the required binomial residue. In the one-large-correction case of K, remaining factors are smooth by the preceding table, giving K=3^b*(1+2^r3^u), 1<=r<=5 (oddness forces r>=1). The displayed defect is 1+r epsilon-3 log_3(1+1/(2^r3^u)), strictly increasing in u. All binomial modular tests are periodic in u and v with period 610 (3^610=1 mod M). For each r check u in [0,609], and retain the first admissible u if its price is within cap. This suffices even for unbounded u, since subtracting periods preserves residues and cannot increase the displayed defect. The sole hit within cap is r=5,u=6, K=23329, with v=2 mod610. This gives the lower bound in the W=1 case and the matching construction n=1+23329*3^v. Indeed at v=2 the number is 209962=2*61*1721; 1721 is odd and not divisible by 61. The residue is unchanged along the progression. The quotient digit sum diverges for both primes by the long active-gap criterion. Construction cost 30+3v gives limiting defect at most the claimed threshold.

**W=2 exclusion below D.** S<=5epsilon<11/20, so the terminal products are purely 2,3-smooth, with at most five binary factors in total. Remove the outer ternary factor; a binary factor outside all corrections would make the 2-premium bounded. One cost-two correction gives 2+2^r3^v; either it is odd (r=0), or division by two has bounded defect (all coefficients even). Two unit corrections give 1+2^r3^u(1+2^s3^v) or (1+2^r3^u)(1+2^s3^v). For r+s<=4 there is no pair of exponents satisfying n=2 mod4 and n=0 mod61, as checked over the full period 10 modulo 244. At r+s=5 the nested shape with r=0,s=5,u=2,v=6 is admissible modulo M. But this limiting price is D, larger than the W=1 witness. Therefore no W=2 family improves the exact result. All price and modular exclusions are integer/rational comparisons, not numerical log estimates. The elementary slack estimates are also readily checked by clearing rational exponents (e.g. 5epsilon+0.003<11/20).

The script `last_pair_exact.py` regenerates C through 4095 by unrestricted sums and proper divisors, verifies the small-factor properties, enumerates the core products and modular families, and checks the witness. This closes the last pair in the preceding dataset, conditional only on its other 275 entries' existing proofs; those 275 were not rerun here. Initial regression assertion incorrectly placed 3log_3(23329) between 28 and 29; the actual interval is (27,28). Corrected the assertion and used the independently proved smooth-defect rigidity to establish C=29, then reran successfully.

## 2. General theorem: every threshold is an exact finite optimization
Fix any finite nonempty specification S={(p_i,a_i,j_i)}, p_i distinct and !=3, 1<=j_i<=a_i. Define M=product p_i^(a_i+1), L=ord_M(3). The threshold tau(S) is finite and can be computed as the minimum of a finite set of numbers log_3 R, R a positive rational. Moreover there is a positive multiaffine polynomial template realizing the minimum asymptotically along a single explicit exponent ray. The proof does not require the published finite low-defect catalogue theorem: it follows from the project's weighted correction pruning and bounded digit-sum equivalence. This is an effective but potentially enormous algorithm; not implemented in general here.

### 2.1 Effective finite templates
First obtain an upper bound. By CRT take c>0 with c=p_i^a_i-1 mod p_i^(a_i+1) simultaneously, and take v->infinity through multiples of L. Then n=1+c*3^v has exact requested valuations; every requested quotient activates the long gap, since the constant coefficient is one. Thus tau<=1+delta_*(c); choose an integer D strictly larger than that bound. One may take D=C(c)+2.

Choose T sufficiently large by the weighted correction theorem to ensure every optimal expression with defect <=D has retained correction weight <=D. All discarded addends have bounded value and cost. Every retained product is flattened into a region whose factors consist of small stopped subtrees and child corrections. Small stopped values other than ternary powers have a positive minimum defect d_T (literal one cannot occur as a product factor and is not a retained larger child). The telescoping identity implies that the total terminal defect is <=D, since each retained correction consumes positive defect. Hence at most floor(D/d_T) nonternary small factors occur. Their exact costs are available by a finite DP. There are finitely many rooted correction forests with <=D weighted correction nodes, each with finitely many addend labels and assignments of these small factors to its product regions. The number of ternary factors is unbounded, but they aggregate into a single exponent e_i per region. Any region consisting solely of an omitted product unit is permitted; if a region is a bare terminal with no other factor it must have e_i>=1 to avoid a free literal one. These conditions are checked in the template.

Thus every optimal formula in the defect domain has a template

    n=f(3^e_1,...,3^e_r),   displayed cost B+3 sum e_i,

where f is a positive multiaffine polynomial with nonnegative integer coefficients, obtained from the product regions and corrections. Its full monomial x_1...x_r has positive coefficient. Each regional variable appears once in the formula, as a multiplier. B counts all fixed small factors and discarded addends. This is a finite cover of optimal formulas, not a claim that all template evaluations are optimal or even satisfy the cutoff; overcoverage is harmless since all evaluations have valid constructions. The small factors are kept as actual integers with their actual costs; no unjustified stability under stripping is used.

### 2.2 Split bounded and growing exponents, then reduce fixed values
Take a sequence approaching tau with all specified premiums divergent and with delta<=D. Pass to one template and a subsequence where each e_i is either a fixed nonnegative integer (index set F) or tends to infinity (index set U). Also fix all e_i residues modulo L. Expand the template grouping terms by their support on U:

    f(3^e) = sum_{A subset U} b_A * 3^(sum_{i in A} e_i),

where b_A are fixed nonnegative integers depending on the fixed exponents. In particular b_U>0. Its displayed defect converges exactly to

    lambda = B - 3 log_3( b_U / 3^(sum_{i in F} e_i) ).

For each p_i, the following is necessary: not all b_A are divisible by p_i^j_i. Otherwise the quotient is a positive sum with fixed integer coefficients and arbitrary powers of three, so has bounded ternary digit sum and bounded defect, contradicting divergent premium. This argument works even if original growing exponents have bounded differences or colliding subset sums.

Replace each fixed exponent by its smallest legal representative modulo L (positive if the terminal condition requires it). This preserves the valuation signature and each b_A modulo M. It can only decrease the limiting displayed defect, since b_U/3^(sum fixed exponents) is a positive sum of terms of the form coefficient * 3^(-sum of omitted fixed exponents), hence nonincreasing in every fixed exponent. Consequently no unbounded search of fixed exponents is needed.

### 2.3 Exact sufficiency and a single exponent ray
For any finite template, choice of U, residues and reduced fixed exponents, check:

1. f evaluated at the chosen residues has the exact requested valuations modulo M.
2. For each requested p_i^j_i, at least one grouped coefficient b_A is not divisible by p_i^j_i.

If both pass, choose e_i(k)=r_i+L*2^i*k for i in U (i indexes distinct variables, r_i their residues). Then all distinct subset sums on U separate linearly with k, so grouped coefficients become separated fixed ternary digit clusters. A quotient modulus p_i^j_i must have a nonzero prefix remainder before at least one growing gap: if every proper prefix remainder vanished, all individual clusters, including the last by divisibility of n, would be divisible by that modulus. The long-division argument gives divergent quotient digit sum, hence divergent defect. The original displayed defects stay bounded, so every premium diverges. The construction has limiting displayed defect equal to the above lambda, whether or not the template is optimal.

Thus the exact answer is

    tau(S) = min over passing finite states [B - 3 log_3(b_U / 3^(sum e_F))].

For the lower bound extract a state from a threshold-approaching sequence, reduce fixed exponents and use monotonicity. For the upper bound realize each passing state by the explicit ray. A nonempty finite state set is guaranteed by the initial binomial construction and the existence of a threshold-approaching optimal sequence. Note that even if a chosen construction is not optimal, it supplies the required upper bound; equality of the optimal limiting defect with the minimum follows from the lower bound. All candidate prices can be compared exactly as rational numbers R=3^B * 3^(3 sum e_F) / b_U^3. No real arithmetic optimization or undecidable exponent condition is involved.

### 2.4 Consequences
- The asymptotic threshold for any finite prime specification is decidable, including fractional phases and mixed division depths. It is the logarithm base three of a rational number, not an arbitrary limit.
- A minimizing family may be chosen on one exponent ray, with at most a bounded number of independently separating ternary gaps.
- The prime compatibility problem becomes a finite residue/support optimization. For a fixed candidate template, the vector of divergence flags depends only on its grouped coefficients modulo M, while exact valuations depend only on evaluation modulo M. This strengthens the earlier integer-phase residue grammar: finite bounded exponents must be retained for fractional phases, since they can lower the limiting price by a positive logarithmic term (the exact (2,61) example).
- An efficient implementation should cache regional residue/core states and compare exact rational prices, rather than enumerating full exponent vectors or all low-defect integers. This is a suggested optimization, not a benchmark result.

## 3. Status
The last-pair computation was executed and its assertions passed. The general finite optimization theorem is an elementary proof, not a claim of literature novelty or practical computational efficiency. Its prerequisites are the previously proved correction-weight bound and digit-sum equivalence; the last-pair case uses the limiting-forest theorem. No new result about the finite exponent-141 residuals follows automatically from asymptotic thresholds. The historical anchors and remaining 275 pairwise computations were not replayed in this round. No conjecture about unrestricted powers is claimed.
