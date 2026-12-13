# Exponent 141: independent audit of the full odd-core demands

Current frontier from v30

Let Q=(2^141−1)/7. The v30 report records an independent IC18 replay of two target inequalities: C(Q−2)≥273 (either root) and C₊(Q−1)≥274 (additive root only). The latter does not settle the product root. The reported replay had two target queries, zero UNKNOWN, and 920 checked divisor cones. This pass read the report and did not rerun that large replay. The Q−1 provisional critical-atom labels remain provisional; the pure-power endpoint remains 140 as reported, with exterior branches at 141 still open.

What was independently verified

The full factorization Q−1=2³·3²·47·139·178481·2796203·168749965921·10052678938039 was verified from scratch. The exact product matches (2^141−1)/7−1, and trial division factored p−1 recursively for every prime p in the list. For each prime divisor q of p−1, the checked witness b satisfied b^(p−1)=1 mod p and gcd(b^((p−1)/q)−1,p)=1. Together with verified complete factorization of p−1 these give primality by the full-factor Pocklington criterion. The base prime 2 is immediate. The checks used only integer arithmetic.

Put R=(Q−1)/72=5530938789318110898198342825557629341761, the product of the six odd primes other than 3. A flattened product-root expression for Q−1 may have one additive-root atom dR containing all six primes, or it may distribute those primes across multiple atoms. In the former case d is a proper divisor of 72: d=72 would give a singleton atom, not a product root. The complementary factor is exactly 72/d. Exact small complexity DP confirmed C(e)=2v₂(e)+3v₃(e) for every divisor e>1 of 72, so any formula of ≤273 leaves containing dR requires C₊(dR)≤273−C(72/d)=261+2v₂(d)+3v₃(d). This includes d=1, where the ceiling is 261 directly from C(72)=12; no change to the convention C(1)=1 is needed. Thus 11 explicit additive-root exclusions close the full-odd-core portion of the product branch, regardless of unverified lower bounds on other atoms. They do not close paths with split odd support.

Independent arithmetic screen for the 11 demands

For each demand, first bound the smaller operand by max E(i) over i with 2E(t−i)≥dR. E(i) is the exact maximum with at most i leaves. Test all smaller operands up to this cap using exact costs from the ordinary sum-and-divisor recurrence. Next take the intersection of residue-conditioned upper envelopes, computed by positive monotone +/× recurrence from the single leaf 1, carrying the previous row for an at-most budget. Test moduli 5, 7, 11, 13, 17, 19, 31, then 27, 32, 48, 63, 64, 81, 91. A survivor is an unresolved necessary candidate, not an attained split.

Rows below are d: disallowed leaf budget; operand cap; survivors after exact-small growth / after seven moduli / after fourteen moduli. Totals: 442 / 296 / 223. No full-odd-core demand is closed by this screen.

1: 261; 81; 30 / 23 / 17

2: 263; 81; 44 / 26 / 18

3: 264; 81; 30 / 23 / 19

4: 265; 108; 44 / 30 / 20

6: 266; 81; 44 / 28 / 22

8: 267; 108; 44 / 28 / 23

9: 267; 81; 30 / 23 / 20

12: 268; 108; 44 / 29 / 21

18: 269; 81; 44 / 26 / 20

24: 270; 108; 44 / 30 / 22

36: 271; 108; 44 / 30 / 21

For the v30 priority atom R at budget 261, the exact survivors are 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18. The larger modular suite excludes six additional smaller operands beyond the seven-modulus baseline on that same atom. These counts are relative to this independent screen, not improvements over v30’s incomplete discovery labels or its unreported deeper search for R.

Next: generate independent negative certificates for these B=R−a obligations at budgets 261−C(a), separately retaining both root possibilities for B. Replaying just the dependencies of one anchor, rather than the exploratory 87-atom pool, makes the first pass auditable. If R closes, record precisely the paths it eliminates and retain the ten sibling demand rows plus the split-odd-support cases. Catalogue completeness remains a dependency of any IC18 replay.

DAG v30 report

DAG v29 report (historical factorization and modular baseline)

Earlier independent screening note
