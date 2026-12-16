# Joint prime robustness and a finite-core theorem for expression trees

Research continuation, 12 December 2026. Status: symbolic proofs plus reproducible finite classification; no new exponent certificate or proof of the conjecture. Novelty within the full archive and literature is not certified. This is an additive research note, not a replacement for the prior records.

## 1. Audit and relationship to prior work

Read the project START HERE, unified-descent-and-contextual-complexity.md, General-tree-geometry-and-carrying.md, affine-cut-width-and-ternary-precision.md, frontier-cyclotomic-modular-defect-2026-12-12.md, and introductory sections/theorem maps of the spectral, category, Gram, thermodynamics, combinatorial, multifactor and divisor-DAG notes. At this note's original 12 December snapshot, the project reported pure equality through exponent 134 and mixed equality through binary exponent 77 for all ternary exponents. For the later reported ranges and their precise certificate dependencies, consult the canonical [pure-power status](../dyadic-certificates/README.md) and [mixed-power status](../mixed-powers/README.md). No certificates were replayed for this note. The literature baseline is Altman, *Integer complexity: algorithms and computational results* (arXiv:1606.03635), and *Representing numbers of bounded defect* (arXiv:1603.06122). The finite-core result below uses a different slack parameter than ordinary low-defect polynomial theory.

The binary robust recurrence in General-tree-geometry-and-carrying and the restricted division recurrence in unified-descent are consistent with the following general-prime extension. The distinction between divisibility and economical division is essential. Independently recomputing exact C(n) by every additive split and every proper factorization through 10000 confirmed the unified-descent examples C(2188)=22, C(1094)=22, C(547)=20, and the first even n with C(n)-C(n/2)<=0 is 1486 (22 versus 22); the first with negative gain is 2998 (24 versus 25). This directly refutes an unconditional saving-per-robust-division claim. The accompanying complexity_audit.cpp reproduces these results. The broad archival audit is selective, not a line-by-line validation of every file.

## 2. Prime-adic perturbation theorem (proved)

Let T be a positive read-once expression, L its literal-leaf count, n its value at all ones, and P_T its multilinear polynomial in distinct leaf variables. For a prime p define

r_p(T) = min v_p(P_T(1+p t_1,...,1+p t_L)),

where all t_i are nonnegative integers. Define d_p(T) as the minimum valuation of a nonzero difference between two such evaluations. By the [canonical content equivalence](general-prime-structural-perturbation/README.md#minimum-attainable-prime-valuation-with-a-limited-number-of-changed-leaves), r_p is the valuation of the evaluation ideal and d_p the valuation of the difference ideal; both are computed on the Boolean grid. In particular r_p<=v_p(n).

**Theorem.** For every prime p, d_p=max(1,r_p), and the exact robustness rules are leaf 0, product r_A+r_B, and sum 0 if p does not divide n_A+n_B, 1 if p divides the sum but neither child, or min(r_A,r_B) if both children are divisible.

**Proof.** Specialize the [two-state fixed-divisor fold](general-prime-fixed-divisor-fold/README.md) to (a_i,d_i)=(1,p). The sum difference valuation is min(d_A,d_B), and the product difference valuation is min(d_A+v_p(n_B),v_p(n_A)+d_B,d_A+d_B), equivalently min(d_A+r_B,r_A+d_B) since r=min(v_p(n),d). The evaluation valuation is min(v_p(n),d). Starting from r=0,d=1 at a leaf, substitution gives d=max(1,r) at each gate and exactly the displayed rules. Alternatively the evaluation rules are the [local formal multiplicity recursion](general-prime-structural-reconstruction-multiplicity/README.md#c-multiplicity-equals-attainable-prime-adic-divisibility-floor) at residue point (1,...,1), which identifies that multiplicity with r.

**Coefficient and grid equivalences.** If c_I counts the monomials containing all leaves in I (c_empty=n), the canonical content identity applied to P_T(1+p t) gives r_p=min_I (|I|+v_p(c_I)), with v_p(0)=infinity. Its difference version is the same minimum over nonempty I. For p=2, the signed grid {1,-1} has the same coefficient ideal (replace t by -t at the Boolean corners), so gives exactly the same robustness. For squarefree m and p|m, replacing the increment p by m leaves every coefficient's p-adic valuation unchanged, giving the same simultaneous prime profiles. These are equivalent presentations of one invariant; ordinary numerical divisibility of n is only an upper bound.

## 3. A joint cost theorem for 2 and 3 (proved)

Define the robust weight W(T)=2 r_2(T)+3 r_3(T) and the joint slack Q(T)=L(T)-W(T).

**Theorem.** Q(T)>=0, and Q(T)=0 iff T is a product of two-leaf sums of value 2 and three-leaf sums of value 3 (up to multiplication association and swaps). In particular, any fully robust smooth expression, r_2=a and r_3=b at value 2^a3^b, costs at least 2a+3b.

**Proof.** Induction handles a leaf and product, since Q adds at products. At an additive root, call a prime inherited if both children are divisible by it, born if the endpoint is divisible but neither child is, and absent otherwise. Write W=I+J for the contributions of inherited and born primes. Each child has robust weight at least I by the prime recurrence, so L>=2I. If I>J this strictly exceeds W. If I=J=0 then L>=2>0; positive I=J is impossible for these two primes (sole born 2 has inherited weight a positive multiple of 3, and sole born 3 has inherited weight a positive multiple of 2). If I<J, there are only four possibilities:

- I=0, J=2: endpoint divisible by 2, L>=2; equality only at the two-leaf sum.
- I=0, J=3: endpoint divisible by 3, L>=3; equality only at the three-leaf sum.
- I=0, J=5, or I=2, J=3: endpoint divisible by 6, L>=5. In fact an additive-root formula of <=5 leaves has value at most 5: split the leaf budget and use the exact maxima 1,2,3,4 for the children. Thus L>=6 and equality is impossible.

This establishes the cost bound and equality classification inductively. QED.

## 4. Finite noncanonical core at bounded joint slack (proved)

For any nonnegative universally admissible robust weights w, put Q=L-w·r and split w·r=I+J into inherited and born weights. Each child has weight at least I, so L>=2I iff L<=2Q+2J. For w=(2,3), either J<=3 or I=0,J=5,L=Q+5. Hence

**L <= 2Q+6 for an additive-root tree.**

Flatten the outer multiplication of a reduced tree (no multiplication by a value-one factor) into its additive-root factors. Q adds across these factors. Zero-slack factors are exactly the canonical 2 and 3 blocks. Each noncanonical factor has integer slack q>=1 and at most 2q+6<=8q leaves. Consequently, for n>1, at total slack Q, all noncanonical factors together contain at most 8Q leaves; there are at most Q of them. After deleting the canonical 2 and 3 factors, one obtains a finite collection of possible cores depending only on Q. A unit tree is treated separately. This is a structural finiteness theorem for arbitrary displayed reduced formulas, not merely optimal ones. It differs from the project’s affine-density core and from low-defect polynomial parameterizations.

## 5. Complete small-slack classification (proved by finite recurrence)

A state is (n,r_2,r_3) at exact leaf count L. Start at (1,0,0) for L=1. For every split i+j=L and pair of previous states, add the sum state by the recurrence in Section 2; add the product state if neither value is 1. Record the additive-root states separately. This recurrence exhausts all reduced formulas by induction. The bound L<=2Q+6 makes it enough to enumerate additive states up to L=14 for Q<=4. The accompanying Python program uses a separate state DP and obtains these complete positive-slack additive-root states:

| Q | (L,n,r2,r3) | Optimal among all formulas? |
|---:|---|---|
| 1 | (6,6,1,1) | No |
| 2 | (4,4,1,0) | Yes |
| 3 | (10,12,2,1) | No |
| 4 | (7,9,0,1); (8,8,2,0); (9,12,1,1); (12,18,1,2) | None |

Optimality was verified by exact smaller-budget reachability. Every subtree of an optimum is optimal. Thus an optimal formula of value n>1 with Q<=4 is necessarily a product of 2 and 3 blocks and at most two additive four-leaf blocks of value 4. Conversely these tree types have the indicated slack, but a product with a very large smooth endpoint is not automatically proved globally optimal. In particular Q=1 and Q=3 never occur in an optimum of n>1, and Q<=4 implies n is smooth and the displayed cost is canonical. The first possible non-smooth optimum is 5 (Q=5). This corrects the tempting but false assertion that all nonzero Q<5 are impossible: the optimal sum 2+2 is a counterexample with Q=2.

Independent direct evaluation on 832 unordered-child reduced binary trees through ten leaves confirmed all 3,328 gcd comparisons for primes 2,3,5,7. This test does not assume the valuation recursion. The state classification through 14 leaves is separate from the direct grid check. See joint_robust_check.py and joint_robust_results.txt.

## 6. Consequence for least smooth counterexamples (conditional, proved)

Suppose N=2^a3^b>1 is a least counterexample under any ordering guaranteeing canonical complexity of proper smooth divisors, and let an optimum have L=2a+3b-s with s>=1. Write hidden exponents h2=a-r2, h3=b-r3. A nontrivial product root contradicts minimality, so the optimum has an additive root. Its joint slack is exactly

Q=2h2+3h3-s.

Sections 4 and 5 imply

**2h2+3h3 >= s + max(5, ceil((2a+3b-s-6)/2)).**

The bound strengthens by root type: no born primes gives L<=2Q; only p=2 born gives L<=2Q+4; only p=3 born gives L<=2Q+6; both born gives Q=L-5 exactly. Thus a hypothetical saving tree cannot keep most of its smooth mass robust. Its hidden weighted valuation must grow on the scale of the canonical budget. This is a structural obstruction rather than a contradiction. The pure case specializes to the binary robust obstruction; the mixed case couples both prime weights simultaneously and is the main motivation for this note.

## 7. Research directions and limitations

1. Define the exact joint division-saving surface H_T(i,j), using prime births as terminal quotient substitutions and inherited primes as synchronous splits. Independent one-prime optima need not be simultaneously realizable, so a two-dimensional DP must charge their conflicts. Establishing a lower bound on H_T in terms of joint Q or hidden exponents would convert the present obstruction into a descent mechanism. Do not infer such a bound from robustness alone: the independently checked example 1486 disproves unconditional positive binary saving.
2. The finite-core theorem can be combined with the existing ordinary defect filtration. Their joint state may prune families that either parameter alone leaves unresolved. For a large hypothetical saving, Q itself is large, so a fixed-Q enumeration is not a global solution.
3. Generalize to further primes only after checking the additive-root cost of a multiple of each simultaneous born-prime set. The 2,3 proof relies on the small exact growth cases, and does not assert a naive sum of C(p)r_p for arbitrary primes.
4. Investigate sharper bounds on the inherited prime mix and whether the positive arithmetic repair algorithm can exploit the actual coefficient attaining r_p. No new equality range is asserted here. A preliminary literature check identifies related bounded-defect work but does not establish publication priority for this perturbation invariant or the joint core theorem.
