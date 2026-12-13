# Structural integer complexity XI: smooth-defect rigidity and penalty saturation

Research continuation, 12 December 2026. Proofs are supplied below. No claim of publication priority or resolution of the pure/mixed power conjectures. These deductions extend the earlier robustness and complexity-algebra notes; established literature inputs are identified explicitly.

## 1. Notation and corrected assumptions

C(n) is ordinary integer complexity; use c(1)=0 for multiplicative algebra bookkeeping only. For an expression T, L is its leaf count, and r_p is its robust valuation (minimum p-adic valuation after independent leaf perturbations by multiples of p). At a product r_p adds. At a sum, r_p is zero if the parent is not divisible by p, one if both children are p-units and the parent is divisible by p, and the minimum of child robustness if both children are divisible by p. For a finite prime set P and P-smooth endpoint, write x=v_P(n), h=x-r_P(T), c_p=C(p), ell_p=3 log_3 p, S=sum c_p, theta=max c_p/ell_p. The classical logarithmic lower bound applies to every expression.

In sections 2–3 assume the full prime-weight vector c is universally admissible: L(T)>=sum c_p r_p(T) for all T, including nonsmooth endpoints. This holds for P={2,3,5,7} by the earlier finite certificate (not replayed in this round). It also holds for each singleton p in {2,3,5,7} directly: C(p)=ceil(ell_p); at a born prime the endpoint is at least p and its cost is at least ceil(ell_p), at an inherited prime each child has enough robust cost, and at a product robustness adds. No assertion of automatic admissibility of C(p) for an arbitrary prime is made.

## 2. Half-mass obstruction and improved penalty threshold

For a smooth additive-root block put A=c·x, B=c·h, s=A-L. Partition the parent robust weight A-B into I+J, inherited and born contributions. The two child expressions have cost at least I each; J<=S. Hence L>=2(A-B-S), or B>=(A+s)/2-S. This holds even when s is negative. For large saving blocks, B/A>=1/2-o(1), and if s/A tends to sigma>0 the lower limit is at least (1+sigma)/2.

Let F_t(x)=min_T (L+t ell·h) over expressions of the smooth endpoint. In a penalized optimum each additive-root factor is at least as good as its canonical prime construction, so s>=t ell·h>=tB/theta. Also L>=ell·x>=A/theta, so s<=kappa A, kappa=1-1/theta. Substitute A<=2B+2S-s to obtain s<=beta(B+S), beta=2(theta-1)/(2theta-1). Consequently if t>t*=theta beta, then B<=beta S/(t/theta-beta), and L<=A<=2St/(t-t*). Every optimal formula can therefore be flattened into a finite catalogue of additive-root blocks with that leaf bound, and F_t is exactly a fixed integer program, with cost l_j+t ell·h_j per block. This improves the preceding sufficient threshold 2(theta-1) when theta>1. For theta=1 the ordinary canonical cost is already optimal.

## 3. Singleton saturation at the boundary

For P={p}, assume the individual robust weight c=C(p) is admissible, theta>1, and C(p^a)=ac for integers 2<=a<2theta. At an inherited additive root J=0, the proof above gives s<=beta B=t* ell h. At a born root r=1, h=a-1, and s<=(c-ell)a<=t* ell(a-1) whenever a>=2theta. The remaining small exponents are covered by the stated hypothesis; exponent one cannot save. Thus F_t(a)=ac for all a>=1 and t>=t*. This is a sufficient saturation threshold, not necessarily the least one.

Exact recurrence through 49, independently run in this turn:

p C(p) C(p^2) theta old_threshold t_star
2 2 4 1.0566416671474377 0.11328333429487536 0.10751970097995978
3 3 6 1 0 0
5 5 10 1.1376769908099758 0.2753539816199515 0.24562897339217524
7 6 12 1.1291500681071593 0.2583001362143187 0.23178859161214446

All three nonternary singleton thresholds are saturation bounds by the preceding theorem. For p=3 saturation holds even at t=0.

## 4. Digit sum, effective Diophantine rigidity, and stable defect

Write delta(n)=C(n)-3 log_3 n, epsilon=2-3 log_3 2>0, s_3 the ternary digit sum, and delta_st(m)=inf_{j>=0} delta(3^j m). The standard defect gap says nonzero defect is at least epsilon; zero defect occurs precisely for powers of three (with bookkeeping unit). The digit inequality delta(n)>=epsilon log_2 s_3(n) follows by induction on an optimal tree: the cases 1,2,3,4 are direct; at product the defects add and digit sums are submultiplicative. At a sum 1+b with b>=3, the defect increases relative to b by at least 1-3 log_3(4/3)>=epsilon, and digit sum at most doubles. At a sum a+b with 2<=a<=b and b>=3, the defect exceeds delta(a)+delta(b) by 3 log_3(ab/(a+b))>=3 log_3(6/5)>epsilon; digit sum is at most the sum of child digit sums, bounded by twice the product of their upper bounds. This also proves the inequality for stable defect because multiplying by three does not change ternary digit sum.

Bugeaud and Kaneko, On the digital representation of smooth numbers, Math. Proc. Camb. Phil. Soc. 165 (2018), 533–540, Corollary 1.5, https://arxiv.org/abs/1704.00432 (published DOI 10.1017/S0305004117000640), prove that for fixed finite prime set P and 0<eta<1, every sufficiently large P-smooth m not divisible by 3 has more than (1-eta) ln ln m / ln ln ln m nonzero ternary digits, with an effectively computable threshold. Combining gives

delta_st(m) >= (epsilon/ln 2)[ln ln ln m - ln ln ln ln m + ln(1-eta)]

for sufficiently large m. Hence the set M(P,D) of ternary-free P-smooth m with delta_st(m)<=D is finite for every finite D>=0, effectively bounded in principle. No practical bound is computed here. This is a weak but divergent lower bound, not a linear defect bound.

Alternative qualitative proof: m is a sum of B<=2^(D/epsilon) powers of 3 (digit multiplicities allowed), one of which is 1 since 3 does not divide m. Divide by m. This yields a positive, hence nondegenerate, S-unit equation with a coordinate equal to 1/m in the group generated by P union {3}. For B>=2 the S-unit theorem of Evertse, Schlickewei and Schmidt proves finiteness of tuples; B=1 forces m=1. See Linear equations in variables which lie in a multiplicative group, Ann. Math. 155 (2002), 807–836, https://annals.math.princeton.edu/2002/155-3/p04. This provides finiteness but no practical height bound.

## 5. Strong tree-core theorem for fixed prime support and ordinary defect

Let n>1 be P-smooth with delta(n)<=D. Every optimal additive-root subtree obtained by flattening the outer multiplication is itself optimal and P-smooth, with defect <=D (defects add at optimal products). We show all such additive-root blocks have bounded value.

Write the block as n'=a+b, 1<=a<=b, cost C(a)+C(b). The defect identity is delta(n')=delta(b)+C(a)-3 log_3(1+a/b). Thus C(a)<=D+3 log_3 2, a<=2*3^(D/3), and delta(b)<=D+3 log_3 2. Put A0=floor(2*3^(D/3)), d=ceil(log_3(A0+1)), U=2^((D+3 log_3 2)/epsilon). If k=v_3(n')>=d, then b mod 3^k=3^k-a. In its last k ternary digits the digit sum is 2k-s_3(a-1), by ternary digit complementation; s_3(a-1)<=2d. Hence 2(k-d)<=s_3(b)<=U. For k<d the same upper bound is automatic. Therefore k<=d+floor(U/2). The ternary-free core of n' belongs to the finite set M(P,D) from section 4 because its stable defect is at most delta(n'). This bounds n', and thus its leaf count, in terms only of P,D.

Flatten the outer multiplication of an optimal tree. Each zero-defect additive-root block must be the value 3: the classical zero-defect characterization of optimal trees as products of three-leaf sums is also easily proved from the exact maximum-value function, or from the additive defect identity (a=1,b>=3 gives positive increase; a>=2,b>=3 gives positive increase; a=b=2 positive; the only zero-defect sum is 1+2). Every other additive-root block contributes at least epsilon. There are at most floor(D/epsilon) of them. Consequently the nonternary core of EVERY optimal expression lies in a finite set, up to reassociation/reordering of the outer product and deletion of canonical ternary blocks. The empty core is permitted. If P omits 3 there are no ternary blocks to delete. In particular any admissible nonnegative robustness weight with w_3=3 has a uniform bound on the slack of all these optimal expressions (not just existence of one low-slack optimum); each deleted block has slack zero and the bounded core has slack <= its leaf count. This is a bridge from ordinary low defect to the robust finite-core theory, but only at fixed finite prime support and fixed defect. It does not control large defects.

## 6. Algebraic consequences: Noetherianity restored under fixed prime support

Use c(1)=0 and define A_P(D) with basis E_n for P-smooth n with defect <=D and unit, multiplication E_a E_b=E_ab iff the product is optimal and its defect <=D, else 0. It is the prime-support subalgebra of the bounded-defect complexity algebra. If 3 is absent from P it is finite-dimensional, hence Artinian and Noetherian; the positive-defect ideal is nilpotent by the epsilon gap. If 3 belongs to P, write t=E_3. Each n is 3^j m for one of finitely many ternary-free cores M(P,D). Along a ray defect is nonincreasing and decreases by integers, eventually constant. The subset of indices with defect <=D is either empty or a tail. Each maximal constant-defect interval is a finite cyclic torsion K[t]-module or one free K[t]-module; only finitely many occur. Thus A_P(D) is a finite K[t]-module and Noetherian for EVERY finite D, with reduced algebra K[t]. The free rank is exactly |M(P,D)|, and finite torsion contributes only finitely many basis elements. Cumulative Hilbert function for the ordinary cost grading is |M(P,D)| L/3+O_{P,D}(1). Its Hilbert series has denominator dividing 1-z^3. The number of eligible smooth integers <=X is |M(P,D)| log_3 X+O_{P,D}(1). Without 3 the count is eventually constant. The restricted defect set is locally finite, hence has no finite accumulation points, in contrast to the global defect spectrum. All assertions follow from the finite core set and ternary stabilization, not from a solution to a power conjecture.

## 7. Status and research priorities

Established ingredients: classical logarithmic bound and defect gap, Bugeaud–Kaneko digit theorem, S-unit finiteness. The robust recurrence and full four-prime weights are earlier project results. Derived here: half-mass obstruction, improved penalty threshold, singleton saturation, quantitative stable-defect lower bound, fixed-smooth-support optimal tree-core theorem, and its algebraic consequences. No full literature-priority audit, no independent replay of the earlier large certificates, and no practical effective Diophantine height bound extracted. The only fresh numerical computation was the full exact recurrence through 49. The key remaining issue is controlling high-defect smooth additive-root blocks with large hidden valuation; this remains open.
