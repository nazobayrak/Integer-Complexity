# Chapter XXXI — Global exclusion of two-addition smooth cores by sparse ternary lifting
Integer Complexity — Research and Algorithms

## 0. Scope, dependencies, and current frontier
This continues `link-excess-and-prime-supported-core-XXX.md` and the parallel `normalized-link-budget-XXX-2026-12-13.md`. Both charge the number q of ALL additive gates of output at least 5 after normalizing every 4 as 2×2 and compressing literal 2 and 3 blocks. The current Drive audit reports unrestricted pure equality through a=140, with residual obligations at 141; this chapter does not replay the archived certificates or claim a new unrestricted exponent. The central result below is an all-exponent structural exclusion, with a finite, independently replayable exact modular calculation and a classical explicit linear-forms-in-logarithms input. It is not a proof of the unrestricted power conjectures. Publication priority is unverified.

## 1. Structural reduction: only two possible binary coefficients
Let C(n) be ordinary integer complexity. Every subtree of an optimal positive read-once formula is optimal. Multiplication by one is excluded. All 4-subtrees are normalized to 2×2. Compress each 2 and 3 block to a formal atom X or Y, respectively; all remaining literal ones are constants 1. The expanded polynomial in X,Y has positive integral coefficients, counted with multiplicity. Write q for the count of all remaining sums (output >=5). Strip all exposed 2/3 factors at the outer multiplication. The remaining core is optimal and consists of noncanonical additive-root factors, each with q>=1. A smooth endpoint means 2^a3^b, a,b>=0, a+b>0; every factor of such an endpoint is smooth.

Recall the formal extraction lemma (XXX §3): for either p=2 or 3, if every monomial contains at least h copies of the corresponding atom, the expression can be divided by p^h at leaf cost at most L−ph, with an omitted multiplicative unit free. At a sum with h>0 both children can be divided, with at most two literal ones restored. Restoring the common p^h once costs at most L−ph+2, strictly less than L except possibly p=2,h=1 with both quotients units. That exception is value 4, normalized away. Thus each optimal noncanonical additive-root factor has minimum formal exponent zero in each variable separately. In particular a smooth core with q=1 cannot exist: its two monomials have min binary and min ternary exponent zero. If its value is odd it is a ternary power, for which the zero-defect equality classification excludes a noncanonical additive root. If its value is even both monomials are odd, hence its value is 1+3^j. For j>=1 this is coprime to 3 and has binary valuation 1 or 2 by reduction modulo 8; if smooth it is <=4. j=0 gives 2. No optimal noncanonical sum remains.

**Theorem A (two-addition shape rigidity).** Suppose an optimal normalized smooth additive-root core F has q=2 and a=v_2(F)>=3. Then F is a pure power of two, and has the form

    2^a = 2^u 3^x + 3^y + 3^z,
    u in {1,2}, x,y,z >= 0, min(x,y,z)=0.                 (A)

Moreover there are precisely u binary atoms in the supplied core formula.

Proof. After flattening products, exactly one of the root children contains the other noncanonical sum. Consequently the shape is A+B(C+D), where A,B,C,D are smooth monomials (B may be an omitted unit; literal summand units cost one). Expanding yields exactly three monomials, A,BC,BD. The formal minima are zero by the extraction lemma. The total is even and at least one monomial is odd, hence there are exactly two odd monomials and one even monomial. Thus the three terms are 2^u 3^x,3^y,3^z in some order, and their minimum ternary exponent is zero. A binary atom in the shared factor B would occur in two monomials, impossible. All binary atoms are therefore confined to the unique even monomial, with total count u. For all y,z, the sum 3^y+3^z has valuation 1 or 2: factor out 3^min(y,z) and reduce 1+3^|y-z| modulo 8. Since a>=3, the valuation u of the even term must match that valuation (otherwise the total has valuation min of the two), hence u=1 or 2.

Suppose v_3(F)>0. If precisely one exponent is zero its term is a 3-adic unit and the other terms vanish mod 3, contradiction. If all three are zero, F=2^u+2<=6, contradiction. If exactly two are zero their coefficient sum must vanish mod 3; among (1,1,2^u) this is possible only for u=1 and the pair (1,2). Then F=3+3^h with h>=1, whose binary valuation is at most 2, again contradiction. Therefore v_3(F)=0. QED.

This eliminates arbitrary binary and ternary exponent parameters in a q=2 mixed core: its only surviving Diophantine shape has two fixed coefficient choices. It is stronger than a finite-S-unit existence statement and uses no large-exponent certificates.

## 2. An effective sparse-digit theorem (independent of expression trees)
Let w_3(n) be the sum of ternary digits. Both 2 and 4 have ternary digit sum 2. Digit sums are subadditive under addition and invariant under multiplication by powers of three. Thus (A) implies w_3(2^a)<=4. The following theorem completely resolves this sparse digit-mass layer, not the much stronger Erdős conjecture about arbitrary 0/1 ternary digits.

**Theorem B (computer-assisted, all exponents).** For a>=0,

    w_3(2^a)<=4   iff   a in {0,1,2,3,4,5,6,8}.         (B)

We prove a fully explicit analytic bound, followed by a finite exact modular search. This does not rely on a heuristic about digits or a table of powers up to a guessed threshold.

### 2.1 Explicit height bound
Use the standard real multiplicative form of Matveev's theorem (rational specialization, degree D=1). If gamma_i are positive rational numbers, Lambda=prod gamma_i^{b_i}−1 !=0, B>=max |b_i|, A_i>=max(h(gamma_i),|ln gamma_i|,0.16), then

    ln |Lambda| > −1.4 * 30^{t+3} * t^{4.5} * (1+ln B) * product A_i.

Here h(p/q)=ln max(|p|,|q|) in lowest terms. Omit factors equal to one and zero exponents. The theorem does not require multiplicative independence. Source for the precise displayed version: Theorem 2.3 in *On a problem of Pillai involving S-units and Lucas numbers*, Periodica Mathematica Hungarica, DOI 10.1007/s10998-025-00649-x, https://link.springer.com/article/10.1007/s10998-025-00649-x . The original is E. M. Matveev, *An explicit lower bound for a homogeneous rational linear form in the logarithms of algebraic numbers. II*, Izv. Math. 64 (2000), 1217–1269. All constants below deliberately overestimate the theorem; no unverified weighted-height refinement is invoked.

For a>=1 and w_3(2^a)<=4, expand each digit into repeated powers to get

    2^a = sum_{i=1}^r 3^{k_i},  2<=r<=4,
    a>=k_1>=...>=k_r=0.

The case r=1 gives only a=0. The least exponent is zero because 3 does not divide 2^a. Let X=1+ln a, D_j=k_1−k_j and for j<r set Q_j=sum_{i<=j}3^{k_i−k_j}. Put

    Lambda_j = 2^a/(3^{k_j}Q_j)−1 > 0.

Positivity follows from the omitted terms, and the leading prefix is at least 3^{k_1}. Hence Lambda_j<=4*3^{−D_{j+1}}. The three potential rational bases are 2,3,Q_j with integer exponents a,−k_j,−1. We may take B=a, A_1=1, A_2=2, A_3=max(1,ln Q_j), and omit trivial factors. For t<=3 the numerical prefactor times A_1 A_2 is <10^12 (use 3^{4.5}< 3^5=243; then 1.4*30^6*243*2<10^12). Also Q_j<=4*3^{D_j}, so max(1,ln Q_j)<=2(D_j+1), using ln 4<2 and ln 3<2. Combining the lower and upper bounds, and using ln 3>1, yields

    D_{j+1} < 10^12 X * 2(D_j+1)+2,
    D_{j+1}+1 <= 10^13 X (D_j+1).

Since D_1=0 and at most three steps occur,

    k_1+1 = D_r+1 <= 10^39 X^3.

The value estimate 2^a<=4*3^{k_1}, ln 2>1/2 and ln 3<2 give a<4(k_1+1)<10^40 X^3. For a>=10^50 this is impossible: the function a/(1+ln a)^3 is increasing there (differentiate; ln a>2), and at a=10^50, 1+ln a<151 and 10^40*151^3<10^50. Therefore every exponent in (B) is strictly below 10^50. No logarithms are computed by floating point in the subsequent decision procedure.

### 2.2 Exact modular suffix lift
For m>=1, 2 generates the units modulo 3^m. Indeed v_3(4^t−1)=1+v_3(t) by LTE; together with parity this gives order O_m=2*3^{m−1}. The least residue of an exponent modulo O_m determines the lowest m ternary digits of 2^a. Start with seeds 0 and 1 (weights 1 and 2 respectively). Lift each retained exponent seed e to e+j O_m for j=0,1,2, at depth m+1. The lower m digits do not change; the next trit is computed modulo 3^{m+1} exactly. Discard a seed if it is >=10^50 or its lowest m+1 trits already have weight >4. This is sound: any nonnegative exponent below the bound has a unique sequence of such seeds, each <= the exponent, and digit sums of suffixes cannot exceed the full digit sum. Induction proves complete coverage, not merely sampling.

At m=106, O_m=250473475075757506883720109066091938533224255692486 >10^50. Every surviving seed is now a particular exponent, not an infinite class within the bounded range. The exact replay `q2_global_modular_sieve.py` retains 83,921 such seeds. At modulus 3^212, an additional independent low-digit check with modular exponentiation rejects all but [0,1,2,3,4,5,6,8]. All these have actual full ternary digit sum <=4, verified directly. This proves (B). The code also compares the exact lift for bound 1000 to direct evaluation of all 1000 small powers. The finite search uses O(m^3) possible low-weight suffixes for this cap (the lowest digit is nonzero, leaving at most three tokens for the other positions); it does not enumerate 10^50 exponents. No floating-point operations or huge integers 2^{10^50} occur. See log.

Further background: Bugeaud and Kaneko, *On the digital representation of smooth numbers*, Math. Proc. Cambridge Philos. Soc. 165 (2018), 533–540, DOI 10.1017/S0305004117000640, studies effective sparse digits for smooth numbers generally. The specific finite classification and implementation here are internal deductions; literature priority has not been established. Saye, *On Two Conjectures Concerning the Ternary Digits of Powers of Two* (JIS 25, 2022), https://cs.uwaterloo.ca/journals/JIS/VOL25/Saye/saye3.html, concerns distinct digit-avoidance conjectures; our digit-mass cap is far narrower than those conjectures.

## 3. Global exclusion of q=2, and improvement of the low-excess layer
**Theorem C.** For any smooth integer n>1, every normalized optimal formula with q<=2 has q=0. Equivalently, any noncanonical normalized optimal smooth formula must have at least three noncanonical additions. This is independent of the value of either exponent.

Proof. Strip exposed canonical blocks. If q=1 there is a smooth noncanonical factor with q=1, already excluded. If q=2 and there are two noncanonical factors each has q=1, again impossible. Thus there is a single additive-root core f with q=2, smooth and optimal. For a=v_2(f)<=2, the growth bound and canonical upper bound give delta(f)<=epsilon*a<=2epsilon, where epsilon=2−3log_3 2. The normalized all-gate joint link budget (XXX Theorem 2, also parallel normalized-link-budget) gives delta(f)>=epsilon*tau+(epsilon+c)q, c=1−3log_3(5/4), tau>=0. This contradicts q=2. For a>=3 Theorem A reduces f to 2^a, and Theorem B gives a<=8. Again delta(f)<=8epsilon<2(epsilon+c), since 3epsilon<c (equivalent to 30375<32768). Contradiction. The q=0 case is a product of canonical 2 and 3 atoms, hence has canonical cost. QED.

For a completely separate check in the pure residual case, `q2_smooth_core_check.py` enumerates all relaxed triples in (A) through a=20,000. There are only twelve triples, all at a=3,4,5,6,8. For each the cheapest of the three possible pair groupings has cost STRICTLY greater than 2a. This provides an alternative final finite check once Theorem B reduces to a<=8, and checks the arithmetic shape without reliance on the numerical constants in the link budget. The enumeration fixes one exponent at zero (symmetry reduces to x=0 or y=0) and solves the remaining two-term equation c3^i+d3^j=R: equal exponents give R/(c+d) a pure power of three; distinct exponents force min(i,j)=v_3(R), after which the other exponent is determined exactly. This covers all triples and costs. Literal summand units cost one, an omitted common multiplicative ternary factor costs zero; no hidden binary common factor exists because there is only one even term. A direct triple scan for exponents through a=16 independently agrees.

Consequences (using the previous sharp normalized excess inequality E_N>=c q):

* If a smooth n admits an optimum with E_N<3c, then q<=2, so C(n)=2v_2(n)+3v_3(n). This improves the old threshold 2c to 3c, without an exponent cap.
* For any noncanonical normalized smooth optimum, delta>=epsilon*tau+3(epsilon+c). Since tau>=1 for nonternary values, this excludes such a display whenever its defect is smaller than that threshold. An actual least smooth saving tree has a noncanonical additive root and satisfies s+epsilon*tau+3(epsilon+c)<=epsilon*a. No unrestricted equality beyond the existing certificates is asserted.
* The noncanonical gate count cannot equal one or two in any normalized smooth optimum, even one attaining canonical complexity. This is stronger than merely excluding savings in these layers.

## 4. Generalizable method and next obstacle
The useful new interaction is parity of compressed monomials + small 2-adic valuation of a sum of two powers of 3 + exact ternary suffix lifting. For q=3 an additive core has at most five monomial terms. It may have four odd terms instead of two, or two even terms instead of one. Valuations of sums of four odd ternary powers are not bounded by two, so the binary coefficient reduction in Theorem A does not extend directly. Do not infer q>=4 from this work. A plausible next goal is to separate the q=3 architectures by term parity and the placement of binary atoms, obtain bounded coefficient or digit-mass subcases, then apply a similar explicit Matveev bound and a modular suffix lift for those subcases. A weight-six lift without further restrictions grows much faster (up to O(m^5) suffixes), so use additional arithmetic constraints before attempting it.

Proof audit: all q counts are normalized and count gate occurrences, not only retained sums. The smooth factor argument uses positivity and integer divisibility, and the formal exponent lemma uses optimality, not merely the endpoint valuation. The analytic bound is explicit but invokes a published deep theorem; the modular exhaustion is exact Python, not independently formalized in a proof assistant. The local small-range scan and independent direct enumerations are regression checks, not substitutes for the analytic bound. No new unrestricted exponent or external priority claim; earlier Drive files are preserved.
