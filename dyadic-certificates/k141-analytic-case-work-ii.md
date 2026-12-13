# Analytic case work II: closing the fourth summand and reducing the third

Research continuation. No new complexity-table generation, formula enumeration, numerical search, or certificate replay was performed. The arithmetic is elementary finite congruence case work. Use the notation and earlier proofs in `k141-analytic-case-work.md` (Drive ID 1X2g4ZwxEgtQl--qa7S-IGCyBGZzMX_7S). Write Q=(2^141-1)/7, R_j=Q-j, C for integer complexity, δ(n)=C(n)-3 log_3 n, e=2-3 log_3 2, d5=5-3 log_3 5, γ=1-3 log_3(27/26), and L(t)=3 log_3(t/(t-1)). Omitted multiplicative units have zero cost and zero defect. The previously reported equality through exponent 140 is an inherited dependency only in Section 4, and was not replayed. The earlier analytic reductions are inherited in Section 1; the full older note was read, but not independently re-established line by line. No novelty claim relative to literature or all archived work.

## 1. Closing R_4 at budget 265

The previous note, Section 6, reduces C(R_4)<=265 to R_4=DFG, D=1 or 3, F,G odd additive-root atoms >=27, and excludes the case when both atoms are unit-plus-smooth. In particular δ(R_4)<3.431, v_3(R_4)=1, R_4/3≡2 mod 3. It also excludes prime divisors 5,7,11,13,17,19 and allows 23. We use these earlier conclusions. The following closes the remaining two-atom configuration.

**Size improvement.** Both F and G are >=47. The only remaining primes 29,31,37,41,43 below 47 cannot divide R_4, since their residues of 2^141 are respectively 2,2,14,2,2, none equal to 29 modulo the corresponding prime. For 29 use Fermat, for 31 use 2^5=1, for 37 use 2^18=-1 and 141≡-3 mod36, for 41 use 2^10=-1, for 43 use 2^7=-1. A composite odd divisor below 47 with these allowed primes can only be a power of 3 or contain at least 3*23=69; the power of 3 allowed here is just 3. Also max(F,G)>2^60 by size. The prime 23 divides R_4 since 2^11≡1 mod23, 2^141≡2^9≡6≡29 mod23. Consequently one atom is divisible by 23.

**Both atoms must have unit splits.** For any sum H=x+y with x<=y, δ(H)>=3 log_3(x(H-x)/H). If both smaller children are >=2, then the bound at H>=47 and at H>2^60 gives a combined charge >3.431. If one smaller child is >=3, its charge is >=3 log_3(3*44/47)>2.81, and the other odd atom's charge is >=γ+e>1.004; again impossible. Thus the only possible nonunit configuration has smaller children 2 and 1. Removing these summands leaves children with combined defect less than

    3.431 - 3 + 3 log_3(47/45) + 3 log_3(2^60/(2^60-2)) < 0.551 < d5.

Here the larger loss is bounded at the smaller possible atom, and the other loss is bounded at the huge atom. Both children must be smooth by the prior low-defect lemma. But the child of the 23-divisible atom is -1 or -2 mod23. Both are quadratic nonresidues since 2,3 are squares and -1 is not; no 2^a3^b has such a residue. Contradiction. Hence F=1+W and G=1+U, with W,U even and optimal.

Their combined defect satisfies

    δ(W)+δ(U)<3.431-2+L(47)+L(2^60)<1.491.                 (1)

These numerical constants are strict elementary logarithm inequalities (they can be checked by clearing denominators for rational log bounds or by the convergent log series in the previous note). All comparisons have slack.

## 2. Case I: one of W,U contains a large additive atom

Flatten their optimal product roots. At most one atom H>=27 occurs, since two cost >=2γ>1.491. If the other child is nonsmooth, its defect is >=d5, and γ+d5>1.491, impossible. Therefore, after swapping children if necessary, U is smooth and W=M H. H must have a unit split, because a nonunit split has defect >=3 log_3(50/27)>1.68. Write H=1+S. By (1), δ(M)+δ(S)+δ(U)<1.491-γ<d5. Therefore all nonunit M,S,U are smooth and canonically priced by the previous small-defect lemma. Write

    U=2^a3^b, M=2^r3^t, S=2^c3^d,
    a>=1, a+r+c<=5.

The earlier note excludes any divisor of R_4 of the form 1+2^a >=27 (for a=5 it contains 11; for a>=6 use 2^a=-1 modulo the divisor, where 29 cannot be a signed power of 2 residue). Thus b>=1. If t>=1, both F and G are 1 mod3, contradictory to R_4/D being 0 or 2 mod3. Hence t=0. Since H>=27 and c<=4, d>=1. We now have

    R_4/D=(1+2^a3^b)(1+2^r+2^(r+c)3^d).                (2)

If r=0, W=1+S is even, forcing c=0. As a>=1, r<=4. Reduction mod3 forces r odd for D=1 and r even for D=3. The possible pairs (D,r) are (1,1),(1,3),(3,0),(3,2),(3,4).

Subtract 1+2^r in (2). Its ternary valuation is at least min(b,d). On the other hand

    7D(R_4/D-(1+2^r)) = 2^141 - [29+7D(1+2^r)].

The exact valuations of the left-hand quotient after division by 7D are:

| D | r | bracket | v_3(R_4/D-(1+2^r)) |
|---|---|---|---|
|1|1|50|1|
|1|3|92|1|
|3|0|71|2|
|3|2|134|1|
|3|4|386|1|

Use 2^141≡8 mod9,17 mod27,17 mod81,98 mod243, as in the previous note. Thus min(b,d)<=1 except the pair (3,0), where min(b,d)<=2.

If b=1, G=1+3*2^a>=47 with a<=5, so G is 49 or97. The first has forbidden prime 7. For the second, 2^24≡-1 mod97 (2^8≡62, 2^16≡61), and 2^141≡2^(-3)≡85 mod97, not29. So b>=2. If d=1, H=1+3*2^c>=27 forces c>=4. Then a+r+c<=5 forces r=0, but r=0 forces c=0. Thus d>=2. This excludes all four valuation-one cases.

In the remaining pair (3,0) we have c=0, H=1+3^d>=27, so d>=3. Thus b=2. Now G=1+9*2^a>=47 is 73,145 or289 for a<=5. The latter two have forbidden primes 5 and17. For 73, 2^9≡1 and 2^141≡64 mod73, not29. Contradiction. Case I is closed.

## 3. Case II: neither W nor U contains a large additive atom

Every atom less than 27 can be replaced by the product of its prime factors at no cost increase. Here is a direct verification rather than a complexity search. Prime-factor costs meet the integer-break growth lower bound for all integers 2 through 26 except 11,17,22,23,25,26. For 11 and17, primality and the largest sums at costs 7 and8 (10 and13) give costs 8 and9. At cost 9 the largest additive-root value is 19, so the only multiplicative possibilities for 22,25,26 are 2*11,5*5,2*13, costing 10 in each case. For 23 at cost 10 only the split 1+22 could reach 23 (integer-break maxima of the other splits are <=20); the cost of 22 excludes it. The matching constructions give cost 11. The maximum additive-root values quoted follow directly from the finite integer-break maxima at the relevant cost splits, not a recursive complexity table. Since the original expression is optimal, replacing all these atoms preserves cost.

Write W=2^r3^s p and U=2^a3^b q, where p,q are composed of primes in {5,7,11,13,17,19,23}. Now r,a>=1 and the prime costs give exact defect additivity in these displayed constructions. From (1), the total non-2,3 prime defect is <1.491-2e<1.277. The possible product pq is therefore one of 1,5,7,13,17,19,25: the defects of 11 and23 exceed 1.277, the cheapest two distinct primes 5 and7 have combined defect >1.277, two sevens also exceed it, and three fives do too. A factor 25 may split across the two children. The same list therefore contains the core of each individual child.

At least one of W,U is 3-free, because otherwise F,G would both be 1 mod3, inconsistent with R_4/D. Let that child be V=2^r p. Its atom 1+V>=47. The other child has at least one binary prime factor, so (1) imposes r <= floor((1.491-δ(p))/e)-1, interpreting δ(1)=0 for the omitted core. In the following table we may safely ignore additional charges in the other child. The p=1 case is the previously excluded pure dyadic unit-plus divisor. For p=25 use δ(25)=2d5.

| p | maximum r | candidates for 1+V>=47 |
|---|---|---|
|5|7|81,161,321,641|
|7|6|57,113,225,449|
|13|3|53,105|
|17|1|none|
|19|3|77,153|
|25|1|51|

All are impossible divisors of R_4. The numbers 81,161,57,225,105,77,153,51 contain a forbidden prime or more than one factor 3. For the remaining five numbers (321 has prime factor 107), use:

| modulus m | 2^141 mod m | necessary residue 29 mod m |
|---|---|---|
|107|18|29|
|641|500|29|
|113|2|29|
|449|184|29|
|53|19|29|

(There are five distinct modular tests, covering 321,641,113,449,53.) For 107, 2^7=21, 2^14=13, 2^28=62 modulo107 and reduce 141 modulo106 to35; for 641, 5*2^7=-1 and 5^4=-2^4, yielding 2^32=-1, so 2^141=2^13=500 modulo641. For 113, 2^7=15 and 2^14=-1, hence 2^141=2. For 449, repeated squaring gives 2^16=-18, 2^32=324, 2^64=-90, 2^128=18, and 2^13=110; hence 184. For 53, 2^13=30, 2^26=-1 and 2^141=-2^11=19 modulo53. These are direct modular arithmetic exclusions, not a search over possible expressions. Case II is closed.

Combined with the previous one- and three-atom exclusions for R_4, this establishes C(R_4)>=266 and eliminates the j=4 summand of Q at additive budget 269. The remaining smaller summands are j=1,2,3. This is not yet C_+(Q)>=270.

## 4. Progress on R_3: eliminating four large atoms

Suppose C(R_3)<=266, so δ(R_3)<4.431. We now use the project's reported C(2^140)=280. The identity 2^140=11+7*(R_3/2), with C(11)=8 and C(7)=6, yields C(R_3/2)>=266. Thus any even displayed atom E of an optimal product for R_3 must satisfy C_*(E/2)>=C(E); otherwise halving that atom gives a cheaper construction of R_3/2. The unique even atom exists because v_2(R_3)=1. Also v_3(R_3)=0 and v_5(R_3)=1: use 7R_3=2^141-22 and 2^141≡2 mod25. The small primes 7,11,13,17,19,23 cannot divide R_3, by the residues in the previous note (use modulus49 for the possible factor7). Consequently the only possible atoms below27 are 2,5,10; 2 and10 violate the necessary halving inequality. There is an atom >=27, and the small-atom multiplier D is either 1 or5. There are at most four large atoms by their γ charge.

Suppose exactly four occur. One is even and three are odd. If any has a nonunit split, the defect of that atom is >1.68, while the other three have total defect at least 2(γ+e)+γ (or 3(γ+e) if the nonunit is even), pushing the total above 4.431. Thus all are unit splits. Their three even children and one odd child, together with D, have total defect <4.431-4γ<0.844. If D=5, the charge d5+3e>0.844 excludes it. If the odd child is nonsmooth, the same charge excludes it. If an even child is nonsmooth, the previous small-defect classification below 0.64 forces its defect >=0.64 (a nonsmooth value below this cutoff is 5*3^m, odd). The two other even children contribute >=2e, again exceeding 0.844. Thus D=1 and all four children are smooth.

Each even child's defect is <0.844-2e<0.64, and the odd child's defect is <0.844-3e<d5. The previous small-atom classification below 0.64 gives canonical complexity for smooth values in that range (its atom proof uses only 2,3,4,5,6,7,8); hence the sum of binary exponents in the four children is <=7. This justification is important: mere smoothness alone would not permit assuming canonical pricing in an argument about the mixed-power conjecture.

The even atom is 1+3^v with v>=3 and even (v_2=1). Each odd atom is 1+2^r3^s with r>=1, and r<=5 since the other two odd atoms each require a binary exponent. If s=0 the atom is at most17 or is33, incompatible with size or the exclusion of 3. Therefore s>=1 in every odd atom. Now R_3-1=R_4 has v_3=1. If all four ternary exponents were at least2, all factors would be 1 mod9, contradiction. Thus one of the three odd atoms has s=1. Its size >=27 requires r>=4, so it is 49 or97. But 7 cannot divide R_3, and 2^141≡85 mod97 is not22. Contradiction.

**Conclusion.** In a hypothetical optimal formula for R_3 at cost <=266, the flattened product has at most three large additive-root atoms, exactly one even atom with a nonpositive halving gain, and optionally a small factor5. The single-, two-, and three-large-atom configurations are not excluded by this note. The analytic exclusion of four atoms uses the earlier dyadic anchor, not new computational evidence.

## 5. Status and next steps

The earlier eight small-summand exclusions plus the new fourth-summand proof leave only 1,2,3 for a hypothetical additive construction of Q at budget269. R_3 has fewer remaining structural configurations, but the unit branch and R_2 have not been resolved in this round. Even a proof of C_+(Q)>=270 would improve the unit-exterior lower bound only by one; it is not equality at k=141. All claimed exclusions are conditional on the stated earlier reductions where used. Next: attack the at-most-three atoms of R_3 with the v_5=1 constraint and hard-halving condition, and analyze R_2 separately.
