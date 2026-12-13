# Exact leading-digit carry compression and coefficient pairing

Research continuation, 13 December 2026. Symbolic theorem and exact arithmetic checks against archived mixed-power data. No new complexity equality or independent replay of the large certificate archives. No claim of publication priority.

## 1. Context

Sources: `03 Powers of two — certificates/Extension through k = 140.md`; `04 Mixed powers — certificates/height-details.csv` and `mixed-targets.csv`; `integer-complexity-certificates.pdf`, sections 2–3 and 6C; `interval-carry-and-quotient-sieves-2026-12-13.md`. The latter addresses minimum completion of a specified token histogram; the present theorem concerns maximum attainable height given coefficient ceilings and term count, not a fixed target digit histogram. The reported pure frontier 140 and mixed frontier 84 are not independently replayed here.

For base p>=2 (primality not needed), start with a positive root coefficient A. Append at most m coefficients, with ordered ceilings M_i>=1. Terms have nondecreasing base-p exponents, beginning with A at exponent 0. A zero coefficient means an omitted slot. Maximize the exponent of p dividing the positive sum. This is a relaxation of formula feasibility. A normalized carry state u is the positive partial sum divided by the power of p at the current exponent. A step adds c in [0,M_i], then divides u+c by p^g for 0<=g<=v_p(u+c), increasing the current exponent by g. A terminal division can always be absorbed into the last step (or the initial shift if there are no additions). The initial A may also be divided by p^g before a coefficient is appended. All bounds below remain valid with that initial shift, since it preserves the leading digit and reduces the integer logarithm by exactly g. In the canonical case 1<=A<p no initial shift is possible.

## 2. Exact leading-digit phase compression

For u>=1 put l=floor(log_p u), s=floor(u/p^l), so 1<=s<=p-1. Define the (p-1)-square max-plus matrix W(M) by

    W_st(M) = floor(log_p(floor((M+s)/t))),

with the entry -infinity if M+s<t or if the displayed integer logarithm equals 0 and t<s. Indices s,t range from 1 to p-1. Use exact integer comparisons to compute W.

Theorem. For canonical initial A in [1,p-1], the exact maximum terminal p-height in the relaxed ordered-slot model is the largest component of

    e_A ⊗ W(M_1) ⊗ ... ⊗ W(M_m),

where e_A has 0 at A and -infinity elsewhere, and ⊗ denotes max-plus multiplication. For arbitrary A, initialize instead at leading digit s(A) with value floor(log_p A); the result is a valid upper bound, not necessarily equality. If A=p^j s with 1<=s<p, the bound is attained by an initial shift of j and the canonical construction (including m=0).

Proof. If u has phase s and log level l, then u+c <= (s+1)p^l-1+M, so (u+c)/p^l <= s+M for M>=1. If the new leading digit is t and the log level is l+h, then t p^h <= M+s. The logarithm cannot decrease before division, and if h=0 the leading digit cannot decrease. Thus h<=W_st(M). Dividing by p^g leaves t unchanged and decreases the log level by g. Along a path, total accumulated shifts plus current log level increases by h, so the sum of the matrix weights bounds the final height, since v_p(u)<=floor(log_p u). For canonical states each finite entry is attained: choose c=t p^W-s, which lies in [0,M] by the definition of W and its exclusion rule; divide by p^W to obtain state t. This realizes every max-plus path, with zero slots omitted. A terminal canonical state has no further p-divisibility. QED.

If the application requires all appended terms strictly below the final height, remove any final terms at the final level: the partial sum before reaching that level is already divisible by the required power. The theorem computes an at-most-slot maximum, not existence with prescribed nonzero coefficients, endpoint, or formula structure.

## 3. Complete homogeneous-cap phase diagram

For A=1, a constant cap M>=1, and m appended slots, write k=floor(log_p(M+1)). The exact height is:

* k=0: floor(m/ceil((p-1)/M)).
* k>=1 and M<=p^(k+1)-p: km.
* k>=1 and M>=p^(k+1)-(p-1): km+floor(m/2).

Proof. In the first regime weights are 0 or 1; a weight-1 edge must end at digit 1 and requires s+M>=p. After each such edge, at least ceil((p-1)/M) steps are needed to repeat it because a weight-0 edge can increase the digit by at most M. This bound is attained by incrementing from 1 to p and dividing, using that many coefficients. In the second regime M+s<=p^(k+1)-1 for every phase, so all weights are <=k. Repeating 1->1 with c=p^k-1 attains k each time. In the third regime let r=p^(k+1)-M, so 2<=r<=p-1. A weight k+1 can only end at digit 1 and requires input digit >=r. No two such edges can be consecutive; none can be first from digit 1. All other weights are <=k. The two-edge cycle 1->r->1 has weights k,k+1: c_1=r p^k-1<=M since (p-r)p^k>=r-1; c_2=M. A trailing step 1->1 supplies k. QED.

For p=3 this simplifies to km except when M=3^(k+1)-2, in which case the exact value is km+floor(m/2), including k=0, M=1. Thus the apparent continuous amplification rate log_3(M+1) is actually a staircase in the relaxed height problem. For binary-minus-one ceilings M=2^h-1, h>=1, the exceptional cases are M=1 and 7: 2^h+1=3^r has h=1,r=1 or h=3,r=2. For h>=3 reduce mod 8 to get even r; (3^(r/2)-1)(3^(r/2)+1)=2^h forces two powers of two differing by 2, hence 2 and 4. h=2 is impossible. No unbounded improvement to the relaxed model is possible in the ordinary cases without imposing additional arithmetic/formula constraints.

## 4. Exact heterogeneous, order-free ternary pairing

For each ceiling M_i>=1 put k_i=floor(log_3(M_i+1)). Call an index exceptional if M_i=3^(k_i+1)-2; call it entry-capable if M_i+1>=2*3^k_i. Every exceptional index is entry-capable. Let E and H count these two classes respectively. If the slots can be permuted freely and A=1, the exact maximum ternary height is

    sum_i k_i + min(E, floor(H/2)).

Proof. Subtract k_i from each transition weight. A 1->1 transition is always zero. The sole positive transition is 2->1 at an exceptional index, giving +1. Entering phase 2 from 1 is zero precisely at an entry-capable index, otherwise it is -1. Staying in 2 gives <=0. A phase-2 excursion can contribute at most +1 and can be positive only if it entered at an entry-capable index and exited at an exceptional index, distinct. Thus the number of positive excursions is bounded by E and floor(H/2), and all other excursions contribute <=0. To attain the bound choose that many disjoint pairs, each with an exceptional exit and a distinct entry-capable entry; this is possible since exceptions are a subset of the H entries. Place each pair consecutively, then use 1->1 for every leftover index. QED. For fixed order, use the matrix theorem instead. This is an exact resource-interaction law for relaxed coefficient slots, not a bound on literal-one complexity without a separately justified expansion cover.

## 5. Certificate application

Use the existing expansion lemma with rho=0.99, eta=2-3 log_3 2. A first mixed failure saving e>=1 has retained-sum rank q, at most R_q=1+2^(q-1) terms, root correction A at exponent zero, and A times the maximum remaining coefficient <= T. The rank-dependent ceiling T=2^(a-d+1)-1 uses d=min{j: eta*j>=e+rho*q}. This is obtained by exact comparison 9^(100d)>=8^(100d)*3^(100e+99q). For defect <=7.26 also cap T by 2^h_q-1, h_q in (59,50,41,31,22,13,4) for q=1..7. These are inherited from the paper; the root-coefficient product charge follows from its proof of (2), which pays for A times the maximum of the larger child's coefficients. As in section 3 of that paper, the expansion must contain a term of exponent >=b since R*T<2^a for the relevant rows; hence at most R-2 additional terms lie below b after the distinguished root correction. If b=0 no height exclusion is needed. The upper bound uses m=R-2, A and M=floor(T/A), skips T<A, and intersects the phase bound with the earlier two-step bound. If the coefficient-ceiling argument or high-term condition changes in a new application, re-check coverage.

All 405 original height-detail entries were independently reconstructed in the prior iteration via integer arithmetic. Applying the homogeneous staircase (with floor(log_3 A) potential for A<=T and the exceptional half-step potential), and intersecting with the earlier pair bound, improved the row maxima as follows:

| a | original | two-step | new |
|---:|---:|---:|---:|
|65|100|98|96|
|74|201|197|192|
|75|222|212|192|
|80|323|321|320|
|84|444|424|384|
|87|565|545|512|
|94|888|848|832|
|97|1130|1090|1024|
|100|1372|1333|1280|

257 of the 405 individual entries improve under the staircase bound alone intersected with the original; 237 improve relative to the pair bound before taking minima. The first-coefficient upper bound T in the unconditioned table is allowed because floor-log and half-step potentials are monotone.

For all 5,764 rows of mixed-targets.csv, testing the listed 155,628 correction requests gives 82,302 survivors under the prior root-conditioned two-step test and 79,549 after intersecting with the leading-digit matrix bound. This excludes 76,079 requests (48.8852% of original); 1,996 targets have no surviving listed correction. These are mathematical necessary-condition screens, not full certificates, measured speedups, or new equality results. The uniform defect-7.26 height limits for A=1,2,3,4,7,10,15,20,27 are respectively 248,217,218,187,187,188,167,167,158. Small nonmonotonicity is permitted because initial leading digit and integer ceiling change; these are upper bounds, not exact heights for arbitrary A.

## 6. Checks and next work

Actual deterministic checks in this iteration: 1,000 random canonical cases (bases 2–11, up to six heterogeneous caps 1–14) compared to explicit carry-state DP; 1,000 arbitrary-A cases checked the upper inequality. All passed. 15,939 homogeneous cases (bases 2–10, M<2p^2, slots 0–20) matched the exact matrix against the phase diagram. 100 random ternary cap multisets of size up to six matched the order-free pairing formula against all distinct permutations. The earlier five illustrative carry examples now agree with the analytical matrix (and four with a separate direct DP). No separate evidence was retained here for the earlier claimed 1,800-case test; the recorded tests above are the actual new checks. The preceding 47.12% request reduction was reproduced by exact arithmetic. Large archive replays were not performed.

Next: derive heterogeneous coefficient ceilings from the retained expression tree, rather than assigning each term its worst possible ceiling independently. The pairing law says exactly which coefficient caps can support surplus precision. Combine it with antichain monomial supports and joint defect/coefficients budgets, then intersect with actual target residue and the earlier carry-histogram/quotient sieves. The sharp relaxed theorem identifies where further improvement must come from: constraints on available coefficients, their order, or exact endpoint arithmetic. No changes to prior files or proof status.
