# Arithmetic thermodynamics of expression trees

Research note — 12 December 2026 | Integer Complexity — Research and Algorithms

**Status:** symbolic results and a proposed research direction. This note consolidates the recent physics-inspired work, verifies its main inequalities, and strengthens the saving-energy bound. It is not a proof of the powers-of-two or mixed-power conjecture, and publication novelty has not been established.

## 1. Setting and background

Let C(n) be the minimum number of leaves labelled 1 in a binary expression using + and × with value n. Write L(T) for the supplied leaf count of a tree T and n(T) for its value. We may forbid multiplication by 1 when minimizing. All logarithms are natural unless explicitly marked otherwise. Put

$$\gamma=\frac{\log3}{3},\quad \alpha=\frac{\log2}{\gamma},\quad \eta=2-\alpha=0.1072107393\ldots,\quad q=1-\frac{\gamma\eta}{\log2}=0.9433583329\ldots.$$

The elementary growth bound is log n(T) ≤ γ L(T). For N=2^a3^b>1, the canonical leaf budget is B(N)=2a+3b. The saving of a tree is s=B(N)−L(T), and the maximum saving is B(N)−C(N). The Drive project guide reports equality for powers of two through exponent 134 and mixed powers through binary exponent 77 for all nonnegative ternary exponents (excluding N=1); these computational claims await independent replication. They are not used in the proofs below.

Related project material: `START HERE.txt`, `05 Research notes and transcripts/Research guide.md`, and the prior notes on conservation and entropy, entropy perturbations, low-energy ternary stability, and dyadic halving context obstructions. Earlier scalar circulation inequalities failed on Fermat-product examples; the present approach instead uses a joint arithmetic partition function.

## 2. Joint prime charge and conservation

An expansion choice ω retains both children at multiplication and exactly one at addition. The value-weighted law μ chooses a child of value A at an addition A+B with probability A/(A+B). Choices within both branches at a product are independent. For compressed atoms use their numerical values as weights; for simplicity the following formulas use raw leaves 1. For a sum gate v define g_v=gcd(A_v,B_v), u_v=A_v/g_v, w_v=B_v/g_v, K_v=(A_v+B_v)/g_v. Thus u_v+w_v=K_v and u_v,w_v are coprime.

Define the positive integer charge

$$D_T(\omega)=\prod_{v\text{ visited addition}}\frac{\text{selected child value}}{g_v}.$$

For each prime p, let c_p(v)=v_p(K_v). Define Q_p(ω) as the sum of these local carry costs over visited additions (plus selected atom valuations if compressed). Then, simultaneously for every prime,

$$Q_p(\omega)=v_p(n(T))+v_p(D_T(\omega)),\qquad \prod_p p^{Q_p(\omega)}=n(T)D_T(\omega).$$

Proof: the identity adds across products. At a sum, v_p(A)+v_p(K)−v_p(A+B)=v_p(A/g), and similarly for B. Induct on the tree. This turns the previously separate valuation cut excesses into a joint integer-valued random variable. Coordinatewise minima need not be attained by the same choice.

The original entropy ledger remains valid: if π_i is the probability that compressed atom i is visited, and μ is the expansion law, then log N=Σ_i π_i log n_i+H(μ). The unweighted nonsmooth current J_v=R(A+B)−R(A)−R(B), with R(n)=log(n/(2^{v_2(n)}3^{v_3(n)})), sums to zero on a smooth endpoint with smooth atoms. Neither identity alone controls savings.

## 3. Partition function, variational principle and universal bound

For β≥0 define

$$ Z_T(\beta)=\mathbb E_\mu D_T^{-\beta},\qquad F_T(\beta)=-\log Z_T(\beta). $$

At leaves Z=1; at multiplication Z_AB=Z_A Z_B; and at addition

$$ Z_{A+B}(\beta)=\frac{A}{A+B}(A/g)^{-\beta}Z_A(\beta)+\frac{B}{A+B}(B/g)^{-\beta}Z_B(\beta). $$

At β=1 abbreviate Z=Z(1), F=F(1). Then

$$ Z_{A+B}=\frac{Z_A+Z_B}{K},\qquad F_{A+B}=\log K-\log(e^{-F_A}+e^{-F_B}). $$

Under the tilted law μ_β=μ D^{-β}/Z(β), F'_T(β)=E_{μ_β}[log D] and F''_T(β)=−Var_{μ_β}(log D). In particular F is increasing and concave. The finite Gibbs variational identity is

$$F_T(\beta)=\min_\nu\{\beta\mathbb E_\nu\log D+D_{KL}(\nu\Vert\mu)\}.$$

Indeed the objective minus F equals D_KL(ν||μ_β). The minimizer is μ_β. All choices have positive original probability.

**Universal bound.** 0≤F(T)≤γ(L(T)−1). Proof: induct on leaf counts m,n. At a sum, Z≥(g/(A+B))(e^{-γ(m−1)}+e^{-γ(n−1)})≥e^{-γ(m+n−1)}, since A+B≤e^{γm}+e^{γn} and g≥1. The product step follows from additivity. The upper bound is asymptotically sharp: construct 3^k+1 using k ternary blocks and a singleton. Z=(1+(2/3)^k)/(3^k+1), F∼k log 3, L=3k+1.

Define the minimum-action quantity recursively by H(1)=0, H(AB)=H(A)+H(B), H(A+B)=log(K/2)+min(H(A),H(B)). Then 0≤H(T)≤F(T). This follows directly from log-sum-exp; H is a tree minimum, not the literal β→∞ limit of F(β).

## 4. Prime-selective charge

For a prime set S let D_S be D with all S-prime factors removed, and F_S=−log E[D_S^{-1}]. At a sum where every p∈S divides K, both primitive operands are coprime to S. Hence Z_S=(Z_{S,A}+Z_{S,B})/K≤2/K. Thus

$$F_S\ge\log(K/2),\qquad \Pr_\mu(D_S\le K/2^{t+1})\le2^{-t}\quad(t\ge0).$$

For a dyadic root take S={2}; for a mixed root the simultaneous S={2,3} assertion requires both primes to divide K. This caveat is necessary. For the Fermat-product expression 2^k=1+∏_{j=0}^{m−1}(2^{2^j}+1), k=2^m, all the factor subtrees have Z_{\{2\}}=1, so the root has Z_{\{2\}}=2/2^k and F_{\{2\}}=(k−1)log2. Its cost is 2k+m−1, not a saving for m≥1. This obstructs arguments based on large charge alone.

## 5. Prime-factorization potential and exact excitation recursion

Define Ω(n)=Σ_p v_p(n), Ω(1)=0, and the completely additive potential

$$\Psi(n)=\log n-\Omega(n)\log2=\sum_{p\ge3}v_p(n)\log(p/2).$$

**Theorem.** F(T)≥Ψ(n(T)). At multiplication both quantities add. At a sum, F≥log(K/2)+min(F_A,F_B)≥log(K/2)+Ψ(g)≥Ψ(K)+Ψ(g), because Ω(K)≥1. Induction proves the theorem.

The nonnegative arithmetic excitation E(T)=F(T)−Ψ(n(T)) has exact recursion

$$e^{-E(A+B)}=2^{-\Omega(K)}\left(e^{-\Psi(u)-E(A)}+e^{-\Psi(w)-E(B)}\right),\qquad E(AB)=E(A)+E(B).$$

Consequently E(A+B)≥(Ω(K)−1)log2+min(Ψ(u)+E(A),Ψ(w)+E(B)). Local costs capture both carry fragmentation and primitive odd-prime charge. Unlike the usual growth defect, this excitation is not necessarily minimized by an optimal expression for an arbitrary integer.

## 6. Arithmetic ground states

Equality E(T)=0 holds precisely when every sum gate has prime K and primitive operands that are powers of two, and all subtrees have zero excitation. Since the primitive operands are coprime, their unordered pair is {1,1} or {1,2^r}. A prime 1+2^r requires r to be a power of two (otherwise factor x^d+1 with d odd >1). Thus all prime factors of a zero-excitation output are 2 and Fermat primes.

For such integers let w be completely additive with w(2)=2 and w(1+2^r)=2r+1 for prime 1+2^r, and w(1)=0. Every zero-excitation tree has L≥w(N). For a sum with g>1 the two children cost at least 2w(g)+2r (use r=0 for the equal primitive operands 1,1), which is ≥w(g)+w(K), since w(g)≥2. If g=1, a singleton costs 1; for K=2 both singletons cost 2. The product step is immediate. Equality is achieved for N>1 by multiplying canonical prime constructions, using 1+2^r for a Fermat prime. In particular the exact minimum cost in the zero-excitation sector for N=2^a3^b>1 is 2a+3b. For N=1 the minimum is 1.

## 7. Additive-root barrier and concentration reversal

Consider any smooth-output additive-root tree of cost L=2a+3b−s, s≥0, with A≤B, N=A+B. No optimality is needed here. The smaller supplied child cost m satisfies

$$m\le\eta a-s-\gamma^{-1}\log(1-A/N)\le\eta a-s+\alpha.$$

Thus A≤2 exp(γ(ηa−s)) and

$$E(T)\ge\log(N/2g)-\Psi(N)\ge(q a+b-2)\log2+\gamma s.\tag{1}$$

For a least counterexample (lexicographic exponent order or numerical order), an optimal root must be addition: a product would split into smaller smooth factors, with canonical costs by minimality. For pure binary endpoints, (1) is also a bound on F since Ψ(2^a)=0. The bound on A/N is exponentially small in a.

At a pure binary counterexample with A<B, v_2(A)=v_2(B)=v_2(g), and g is a power of two. Hence odd(B)=B/g. Put c_0=1−log2/log3. Then F_B≥c_0 log(B/g), while F_A≤γ(m−1). Since log(B/g)≥q a log2+γs−O(1) and γm≤(1−q)a log2−γs+O(1),

$$F_B-F_A\ge (c_0 q-(1-q))a\log2-O(1),$$

where c_0 q−(1−q)≈0.29152. The charge-tilted Gibbs law at β=1 chooses B with probability Z_B/(Z_A+Z_B)≤2^{−(c_0 q−(1−q))a+O(1)}, whereas the original law chooses B with probability 1−A/N≥1−2^{−q a+O(1)}. Thus the two measures concentrate on opposite branches. Also F_T=log(N/g)+F_A−log(1+e^{−(F_B−F_A)}). This is a structural result, not a contradiction.

## 8. Uniform excitation gap and bounded cores

For an additive-root tree with smooth N>4 and supplied cost ≤B(N), necessarily a≥10. Indeed for a≤9 the bound m≤ηa+α<3 gives A=1 or 2. The necessary inequality m+γ^{-1}log(1−A/N)≤ηa fails for A=1 and 3≤a≤9 by checking the concave function 1+γ^{-1}log(1−2^{-a})−ηa at endpoints 3 and 9. For A=2 the same argument uses 2+γ^{-1}log(1−2^{1−a})−ηa. For a=0,1,2 use N≥6 directly (A=2 toll ≥2+γ^{-1}log(2/3)>ηa; A=1 toll ≥1+γ^{-1}log(5/6)>ηa). For a=10,11, m≤ηa+α<4, so A≤3, and A≥2 fails because N≥1024 and the toll exceeds ηa. Hence A=g=1. The energy is at least (a+b−1)log2≥9log2. For a≥12, (1) yields ≥9log2 directly.

Put c=q−1/6=0.7766916662… . For a≥12 equation (1) yields E≥(ca+b)log2+γs. For a=10,11 the preceding bound with g=1 yields the same inequality since s≤ηa and (1−c)a−1≥γηa/log2. Thus every non-elementary additive-root factor of supplied cost ≤B(N) satisfies

$$E\ge9\log2,\qquad E\ge(ca+b)\log2+\gamma s.$$

Flatten the maximal product region of an optimal smooth-output tree. Each factor is an optimal tree with smooth value and cost ≤ its canonical cost. Elementary factors have value 2,3,4 and zero saving (their actual excitation need not be zero). Non-elementary factors are additive-root factors with N>4. For total excitation at most M, their number is at most floor(M/(9 log2)), and Σ_core(c a_i+b_i)≤M/log2. Thus bounded excitation implies finitely many possible non-elementary optimal factors; each has bounded exponents and leaf count. This is a renormalization result for optimal trees, not a universal bound on the excitation of optimal trees.

The old coupled estimate follows from s_i≤ηa_i:

$$E(T)\ge(c\log2/\eta+\gamma)s=5.3877312508\ldots\,s.$$

## 9. Stronger saving-energy bound (new in this compilation)

We can sharpen the preceding result by restricting to factors that actually save at least one leaf. This proof applies to any supplied-cost tree, not merely optimal trees, and resolves the subtlety that an energy-constrained minimizer need not be globally optimal.

Let N=2^a3^b be a saving-producing additive-root factor, with integer s≥1. The growth bound implies a≥10. Write r=A/N. Then

$$r\le2e^{-\gamma s}2^{-qa}3^{-b}\le2e^{-\gamma}2^{-10q}<0.0021.$$

Since m≥1, the root cost inequality gives s+1≤ηa−γ^{-1}log(1−r). If a≤18 the right-hand side is at most 18η−γ^{-1}log(1−0.0021)<2, contradiction. Hence a≥19. Define

$$r_*=2e^{-\gamma}2^{-19q}=5.5768073\cdot10^{-6},\quad \epsilon_*=-\gamma^{-1}\log(1-r_*)=1.522873\cdot10^{-5}.$$

For all saving-producing additive-root factors, r≤r_* and ηa≥s+1−ε_*. Using the sharper bound log g≤log A≤γ(ηa−s)−log(1−r),

$$E\ge (qa+b-1)\log2+\gamma s+\log(1-r)$$

$$\ge K_*s+b\log2+B_*,$$

where

$$K_*=q\log2/\eta+\gamma=6.4652775009\ldots,$$
$$B_*=q\log2(1-\epsilon_*)/\eta-\log2+\log(1-r_*)=5.4058277662\ldots>0.$$

Now take *any* expression T for a smooth N with total saving s>0. Flatten its root multiplication region. Each factor is smooth. Denote by P the set of factors with positive supplied-cost saving s_i. They must be additive-root factors and a_i≥19. Negative or zero-saving factors can be ignored for the energy lower bound, because excitation is always nonnegative. Since Σ_{i∈P}s_i≥s,

$$\boxed{E(T)\ge K_*s+B_*|P|+(\log2)\sum_{i\in P}b_i.}$$

In particular every positive-saving tree has E≥6.4652775… s+5.4058277…, and any one-leaf saving requires E≥11.871105267… . This is stronger than the prior 5.3877 coefficient and the 9 log2 gap. It also does not rely on claims from computational certificates. For s≤0, the trivial E≥0 still holds. Decimal values are approximations to the exact formulas, not separate rigorous constants.

**Corollary (energy-constrained complexity).** Let C_M(N) minimize L over trees of value N and excitation ≤M. For every smooth N>1 the canonical tree has excitation zero, so the constrained problem is nonempty. If M<K_*+B_*, then C_M(N)=B(N). More generally

$$ C_M(N)\ge B(N)-\max\{0,\lfloor(M-B_*)/K_*\rfloor\}. $$

If C_M(N)<B(N), there is a saving-producing factor whose binary exponent is at least 19 and whose energy obeys the sharper factor inequality above. The result does not assert that this exponent bound is stronger than the reported computational checks; its value is an unconditional symbolic energy constraint.

## 10. Open questions and research plan

1. Seek an independent upper bound or variational replacement theorem for excitation of optimal smooth-output trees. Large excitation on its own is possible even at exact dyadic endpoints, as the Fermat example shows. The saving-energy bound only gives a necessary condition for a counterexample.
2. Couple charge to ternary-resource utilization using the joint law E_μ[D^{-β} exp(−λ·J−τU)], where J is a precisely specified vector of visited prime-current statistics and U counts retained ternary atoms. Log-partition derivatives give exact means and covariances, but no unproved sign or independence assumption should be introduced.
3. Study additive-root factors that have positive saving rather than repeatedly reducing exponents. The energy cost includes an offset per positive-saving factor and a penalty for its ternary exponent. A structural transformation that decreases excitation without increasing leaf cost could contradict minimality if it forces the energy below the necessary threshold.
4. Investigate whether near-zero-excitation *nonsmooth* subtrees have an effective structural classification; the zero-energy equality theorem alone does not imply a uniform gap for all integer values.
5. Audit related literature for novelty and comparison. Useful starting points from the earlier search: Harry Altman, “Integer Complexity: Representing Numbers of Bounded Defect” (arXiv:1603.06122); Altman and Arias de Reyna, stability/self-similarity work (arXiv:2111.00671); Konyagin and Oganesyan, integer complexity estimates (arXiv:2603.20876); Hu and Shi, branching random walks/directed polymers (arXiv:math/0702799). These are background leads from the conversation, not independently rechecked bibliographic or novelty claims in this compilation.

**Bottom line:** arithmetic excitation is an exact, multiplicatively additive order parameter with a prime-factorization baseline, classified zero-energy states, rigorous gap and bounded-core structure, and an explicit stronger inequality linking excitation to savings. The missing global stability/replacement theorem remains open.
