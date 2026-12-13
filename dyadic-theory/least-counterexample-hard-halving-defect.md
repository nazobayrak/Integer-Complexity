# Sharp defect thresholds for hard halving: an attack on least counterexample E

Research continuation, 12 December 2026. **Proved conditional root exclusions and two sharp global defect bounds, using an explicitly reproducible finite base check.** The dyadic conjecture is not proved. Literature novelty is not asserted.

## 1. Grounding and notation

Read the Drive project's [first-counterexample.pdf](https://drive.google.com/file/d/1BDWOQf5KivC9OU1ejUFYSnJzyGgc02yr/view), [powers-of-two.pdf](https://drive.google.com/file/d/17Fh8E1dPNiakPThVy3drXsYv50BWA9L9/view), [combinatorial-minimum-counterexamples.md](../dyadic-theory/combinatorial-minimum-counterexamples.md), [multifactor-descent-research](../integer-complexity/multifactor-descent-research.md), and [pure-rows.csv](https://drive.google.com/file/d/1LsBrfum8svYlAjdB0oU1Ti6P69lHC_sH/view). The last records equality through k=134, saving at most 2 for 135–139, and at most 3 for 140; those earlier certificates were not replayed. The new work takes the E/U/P classification and concentrates on the hard-halving obstruction in E, not on exponent reduction alone.

Let C(x) be integer complexity, kappa=3/log2(3), eta=2−kappa, and delta(x)=C(x)−3 log_3(x). Say an even positive integer x is **hard** if C(x/2) >= C(x), i.e. g(x)=C(x)−C(x/2) <= 0. All subtrees of an optimal formula are optimal. At an optimal product, defects add; at an optimal sum x+y with both operands >=2,

    delta(x+y)=delta(x)+delta(y)+3 log_3(xy/(x+y)).

At an optimal unit sum 1+y, delta(1+y)=delta(y)+1−3 log_3(1+1/y). Defect is always nonnegative by the standard growth bound.

## 2. Exact small base check and low-defect odd factors

The attached C++ program computes C(n) for every 1<=n<=30000 by the full addition/product recurrence (all summands and all proper factor pairs). In particular:

- No even n<1486 is hard; C(1486)=C(743)=22.
- C(2188)=C(1094)=22.
- C(10936)=27 and C(5468)=28, so 10936 is strictly hard and v2(10936)=3.

These are integer computations, not floating-point certificates. Only the first 1486 entries and the two witness pairs through 10936 are needed for the ensuing global theorem. The audit scanned 84 hard integers through 30000 (5 divisible by 8); its floating-point defect summaries are descriptive only.

**Lemma 1 (odd low-defect classification).** Put d5=delta(5)=5−3 log_3 5 and d7=delta(7)=6−3 log_3 7. Every odd integer x>1 that is not a power of 3 satisfies delta(x)>=d5. Moreover if delta(x)<d7, then x=3^a or 5*3^a (with x>1).

Proof. First every even x>=2 has delta(x)>=eta: induct on an optimal formula. An even product has an even factor. An even sum with both children even has defect increment nonnegative, and both children have defect >=eta. An odd+odd sum with both >=3 has increment >=3 log_3(3/2)>eta. For a unit plus odd y>=3 the increment is at least 1−3 log_3(4/3)>eta; 1+1 is the base. These cases prove the even bound.

For the odd lemma, use induction. At a nontrivial odd product all factors are odd and defects add. At an odd sum the even operand is at least 2. If the odd operand is 1, the even operand 2,4,6 yields 3,5,7 respectively; an even operand >=8 gives defect at least eta+1−3 log_3(9/8)>d7. If the even operand is 2 and odd operand is 3, the result is 5; if odd operand >=5, defect >=eta+3 log_3(10/7)>d7. If even operand >=4 and odd operand >=3, increment >=3 log_3(12/7)>d7. Thus only 3 and 5 arise as odd additive atoms below d7. Two copies of a 5 atom cost 2d5>d7 in defect. The asserted classification follows, and C(5*3^a)=5+3a by the growth bound, integrality, and explicit product. Hence the only non-power of 3 below d7 has defect d5. QED.

## 3. Global hard-halving classification and exact minima

Let

    c0 = 1−3 log_3(1486/1485) = 0.998161751744865...
    T  = c0+d7               = 1.684430504260599...
    alpha = delta(2188)      = 0.998751671896030...
    beta  = delta(10936)     = 1.604829726568105...

**Theorem 2.** Every hard integer has delta(x)>=alpha. Every hard integer divisible by 8 has delta(x)>=beta. Both bounds are attained. Furthermore every hard integer with delta(x)<T has one of the forms

    3^b (3^m+1),
    5*3^b (3^m+1),
    3^b (5*3^m+1),

with b>=0, m>=1, and with the parenthesized even number itself hard. These are necessary forms, not a claim that every member is hard. In the first two forms m>=7. If 8 divides a low-defect hard x, only the third form is possible, with m odd and m>=7.

Proof. In an optimal tree for hard x, a product with an even factor y satisfies g(x)>=g(y) (halve y, keep the other factor; omit a unit quotient if needed). At an even-even sum y+z, g(x)>=g(y)+g(z), since the two halves sum to x/2. Thus recursively descend through such nodes to a hard terminal V with an odd-odd sum at its root. Every hard V>=1486 by the exact base check. If its two odd operands are both >=3, their defect increment is >=3 log_3(3(V−3)/V)>T. If one is a unit, V=1+y and delta(V)>=c0. This proves delta(V)>=c0 in all cases. Along the path from V to x, any optimal product preserves or increases defect; any addition with the large child >=1486 increases defect by at least c0, whether the other child is a unit or >=2. Hence every hard x has defect at least c0.

Now suppose delta(x)<T. The inequalities T<2c0 and T<3 log_3(3(1486−3)/1486) exclude a nonunit terminal and all additive ancestors of V. Thus V=1+y with delta(y)<d7 by the unit increment bound, and the rest of the tree along the path consists only of multiplications. Every even multiplication sibling would have to be hard (otherwise halving it would make g(x)>0), adding at least c0 more defect, impossible. All other factors are odd. Their combined defect is <d7, since V consumes >=c0. Lemma 1 classifies both y and the odd multiplier as powers of 3, optionally times a single 5. Both cannot contain a 5, since c0+2d5>T. This gives exactly the three necessary forms. The displayed factorization, including V=1+y, is optimal; therefore its defect is the sum of the corresponding child defects.

In the first two forms V=3^m+1>=1486 implies m>=7, and its defect is exactly 1−3 log_3(1+3^(−m)), increasing in m. Thus delta(x)>=alpha, attained at x=2188=3^7+1. The third form has defect >=c0+d5>alpha. If delta(x)>=T, it already exceeds alpha. This proves the first global minimum.

For 8|x, the first two forms are impossible since v2(3^m+1) is 1 for even m and 2 for odd m. In the third form m is odd (even m gives 5*3^m+1=6 mod 8). Since V>=1486 and m odd, m>=7 (m=5 gives V=1216). The defect is exactly d5+1−3 log_3(1+1/(5*3^m)), which increases with m. The minimum permitted is beta at m=7, attained at x=10936=5*3^7+1. A hard x with delta(x)>=T also exceeds beta. QED.

**Corollary (valuation-sensitive envelope).** For j>=3, put m_j equal to the smallest odd m>=7 satisfying 5*3^m+1=0 mod 2^j. If no such m exists use +infinity for the low-defect branch. Every hard x with 2^j|x satisfies

    delta(x) >= min(T, d5+1−3 log_3(1+1/(5*3^m_j))).

This is an unconditional lower bound (given the finite base check), not an existence assertion for hard numbers at every j. For example m_3=7, m_4=9, and the lower envelope tends to 1+d5 as m_j grows. This is a stronger bridge between high binary divisibility and leaf defect than a uniform positive contact charge.

## 4. Apply to E with dyadic exterior: a new root sieve

Assume k is the least failing exponent, N=2^k, C(N)=2k−e, e>=1. In the flattened dominant-product display suppose N=A+B, A=2^h with 1<=h<k, and B is a nontrivial optimal product. Put n=k−h, so B=2^h(2^n−1), v2(B)=h. Write B as any displayed product of at least two factors >1. For each even factor F, divide F and A by 2 and retain all other factors. Comparing to C(2^(k−1))=2k−2 gives

    C(F/2)−C(F) >= e−1_{h=1} >= 0.

Here the unit A/2 at h=1 costs one; if F/2=1 we may omit the factor. Thus every even displayed factor is hard, with defect >=alpha, and if 8|F its defect >=beta. If t is the number of displayed even factors, delta(B)>=t*alpha+(beta−alpha)*1_{h>2t}. If n is odd, 3 does not divide B; every odd displayed factor has defect >=d5 by Lemma 1. For t=1 a nontrivial product forces an odd factor, so add d5 in this case.

The following universal necessary bounds follow by minimizing over t, with one extra congruence for h=3:

| n=k−h | h | necessary lower bound on delta(B) |
|---|---|---|
| even | 1,2 | alpha |
| even | >=3 | beta |
| odd | 1,2 | alpha+d5 |
| odd | 3 or >=5 | beta+d5 |
| odd | 4 | 2*alpha |

For n odd, h>=5: t=1 pays beta+d5; t=2 must have a factor divisible by 8 and pays alpha+beta; t>=3 pays 3alpha. For h=3, t=2 is the only extra case needing proof. Suppose delta(B)<beta+d5. Then no odd factor can be present (2alpha+d5>beta+d5), and both even factors individually have defect <beta+d5−alpha< c0+d5. Theorem 2 and Lemma 1 force both to have form 3^b(3^m+1); n odd forces b=0. Their product is 1 mod 3, but B=2^3(2^n−1)=2 mod 3. Contradiction. For h=4, t>=2 pays 2alpha, while t=1 pays beta+d5>2alpha. All other entries follow immediately.

**Exact test.** Since C(A)=2h, optimality gives C(B)=2k−e−2h. The root is impossible if this proposed defect lies below the table. A threshold of the form c−3 log_3(x) is compared exactly by 3^(2k−e−2h−c) * x^3 >= B^3 (clear denominators when exponent is negative). The Python sieve implements this without floating-point decisions.

### Tests at the recorded unresolved frontier

Using k=135..140 and the recorded saving ranges (not independently replayed), the growth bound alone allows 79 triples (k,e,h), and the new table removes 13. The precise rows are in the attached output. Notably h=6 is excluded at k=135,136,137,139 for both e=1 and e=2; at k=138 it is excluded for e=2; at k=140,e=1 the allowed h=7 is excluded; k=140,e=2 loses h=6; k=140,e=3 loses h=5 and 6. These are exclusions relative to growth alone, not claims of 13 new cases relative to every previous certificate or other filters. No entire exponent has been resolved by this test.

## 5. Separate U-root computational attempt (negative result)

Also tested a contextual padding lower bound on every factor of B=2^k−1. Under minimality, for q>=1 and j<k with r=2^j−qx>=0, a positive formula q*x+r gives C(x)>=2j−U(q)−U(r), using cost zero for the omitted multiplier 1 or correction 0, and any certified upper bounds U. The prototype uses q<=64, first dyadic anchor above qx, exact small costs and multi-radix Horner upper bounds. It combines this with exact maximum-product growth and a divisor-lattice recurrence. For an additive root of cost c>=2, the maximum is <=1+M(c−1): M(c) is the exact maximum product of positive parts totaling c, and its first differences are nondecreasing. Hence C_add(x)>=1+min{c:M(c)>=x−1}. The factor-root lower bound uses all proper factor pairs from a fully factored Mersenne number, with deterministic primality testing restricted to factors below 2^64.

At k=135 (511 proper unordered factor pairs) and k=136 (767 pairs), the combined bound increased some factor lower bounds by up to 3 and 6 leaves respectively but excluded zero U-root pairs. The run at k=140 timed out; no result is claimed for it. This negative result is useful: the weak padding implementation does not suffice to attack U at these exponents. Code and actual completed outputs are retained separately. It is not a full contextual-complexity search, nor a replacement for the established certificates.

## 6. What remains

The sharp hard-halving bounds are global, but their immediate root application concerns only the dyadic exterior in E. A non-dyadic even exterior does not automatically impose nonpositive halving gain on every even factor; the appropriate gain budget must instead be charged to the weighted context. U and P remain open. A useful next direction is to classify the *next* odd-defect bands and combine the resulting valuation-sensitive hard factors with the exact divisibility of B=2^h(2^n−1), and with strict penalties C(F/2^j)>=C(F)+e−1_{j=h}. This would sharpen root defect budgets without presuming that sign cancellation supplies a cheap positive expression.

Reproduction: compile hard_halving_audit.cpp with g++ -O3 and run with 30000; run dyadic_exterior_hard_defect_sieve.py with Python 3. The base audit is exact; its printed defect values are illustrative approximations. The sieve's comparisons are exact integer arithmetic. The source and output files are bundled in the companion archive.
