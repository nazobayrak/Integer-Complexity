# Analytic case work at the first unresolved dyadic exponent

Research continuation, December 12, 2026. No new computational searches, complexity tables, factorization algorithms, or certificate replays are used. The arithmetic below consists of elementary congruences and inequalities in proofs. The previous Drive checkpoint reports equality C(2^k)=2k through k=140; that checkpoint is inherited, not independently replayed here. The immediate target from `first-counterexample-k141-low-defect-closure.md` is C_+(Q)>=270, where Q=(2^141-1)/7. This note does not prove that target or the dyadic conjecture. Novelty relative to every archived proof or the literature is not established.

## 1. Main result and notation

C(n) is positive integer formula complexity; C_+(n) requires an additive root. Write delta(n)=C(n)-3 log_3(n), e=2-3 log_3(2), d5=5-3 log_3(5), and gamma=1-3 log_3(27/26). The standard growth bound is delta>=0. Let R_j=Q-j. The following are proved by elementary case arguments:

- C(R_j)>269-C(j) for j=5,6,7,8,9,10,12; j=11 is impossible by the root width bound.
- An additive expression for Q of cost <=269 must have smaller child j in {1,2,3,4}.
- If C(R_4)<=265, an optimal expression flattened at multiplication has exactly two additive-root factors of size >=27 and optionally a factor 3. Those two large factors cannot both be unit-plus-smooth expressions.
- In the j=1 branch, an additional cyclotomic argument limits the number and type of additive-root atoms of R_1. See Section 8.

An excluded child budget is not a proof of the full additive lower bound for Q. The restriction to j=1..4 is the result of this note, not an assertion that these were all previously unresolved in the computational archive.

## 2. Elementary defect lemmas

At an optimal product, defects add. At an optimal sum F=x+y with x<=y, the identity is

    delta(F)=delta(y)+C(x)-3 log_3(F/y).

Also delta(F)>=3 log_3(xy/F), by applying growth to both children. The same root inequalities apply with delta_+(F)=C_+(F)-3 log_3(F) when requiring an additive root. All subtree costs in an optimal formula are optimal; multiplication by 1 can be deleted. Flatten the top product into additive-root atoms (the single atom case is an additive root).

**Small-defect classification.** If delta(n)<d5, then n=2^a3^b and delta(n)=a e. Conversely this statement does not assert that all smooth numbers have their canonical complexity. If delta(n)<0.64 and n is not smooth, then n=5*3^b and delta(n)=d5. Every number that is not a power of 3 has defect at least e (n=1 has defect 1).

Proof: for an additive atom F>=9, a unit split has defect at least 1-3 log_3(9/8)>0.67; a nonunit split has defect at least 3 log_3(2(F-2)/F)>=3 log_3(14/9)>1. Thus neither occurs below 0.64. Below 9, the costs of 2,3,4,5,6,7,8 are respectively 2,3,4,5,5,6,6, from the elementary growth maximum and the corresponding constructions. Their defects are a e for the smooth entries, d5 for 5, and delta(7)>0.68 for 7. Product additivity gives the claims, since d5+e>0.71 and 2d5>0.64. In particular every nonsmooth integer has defect >=d5. For the last assertion, a defect less than e is also less than d5 and the classification forces a=0. QED.

**Large-atom lemma.** An additive-root atom F>=27 has defect >=gamma. If its smaller summand is at least 2, its defect is >=3 log_3(50/27)>1.68. If F is odd, its defect is >=gamma+e: the unit child case has even other child, and the nonunit case exceeds this threshold. These follow directly from the root inequalities.

**Low-defect normal form.** Suppose n>2^70, v_3(n)<=3, and delta(n)<1.431. Then

    n=2^r 3^s (1+2^u 3^v),  r,s,u,v>=0,
    r+u<=4,  v>=1,  F=1+2^u3^v>=27.

Proof: flatten an optimal product. There can be at most one atom >=27, since 2gamma>1.431. If there are none, at most thirteen atoms can have positive defect (each >=e); all zero-defect atoms are powers of 3 and their product is <=27. Then n<=26^13*27<2^70, impossible. Thus there is exactly one large atom F. It must have a unit split since the nonunit bound exceeds 1.431. Let the other child be W and the product of remaining atoms be M (omit it when empty). The sum delta(W)+delta(M), treating the omitted multiplier as zero defect, is <1.431-gamma<5e<d5. Both nonunit values are therefore smooth by the classification, and their combined binary exponent is at most four. Finally v=0 would give F<=17. QED.

Useful elementary bounds (strict inequalities have slack): e>0.1072, d5 in (0.6050,0.6052), gamma>0.8969, gamma+e>1.0041, 1.431-gamma<5e, 2.431-2gamma<0.64 and <6e, 3.431-3gamma<7e. Also delta(7)>0.68. These are elementary logarithm inequalities, not computational complexity data. For verification by rational arithmetic one can use log x=2 sum_{i>=0} t^(2i+1)/(2i+1), t=(x-1)/(x+1), with tail after i=m-1 bounded by 2 |t|^(2m+1)/((2m+1)(1-t^2)); or clear denominators in each rational-log inequality. In particular 3 log_3(R_j)>261.569 for 0<=j<=121: use R_j=(2^141/7)(1-(7j+1)/2^141), and the usual elementary bounds on log 2, log 3 and log 7. Consequently an assumed cost 263,264,265,269 gives defect respectively <1.431,2.431,3.431,7.431. No floating-point comparison of a candidate expression is needed.

**Width observation.** At an additive root F>2^100 with defect <=7.431, the smaller child x satisfies C(x)<=9 by the root identity and x<=y. The elementary maximum E(9)=27 bounds x<=27. Now 3 log_3(F/(F-x))<0.001, so C(x)<=floor(delta(F)+0.001). This applies also to an assumed additive-root cost, and to a large atom in the product cases below. In particular Q has x<=12 if its additive cost is <=269, since C(x)<=7 and E(7)=12. The elementary integer-break maxima at costs 1 through 9 are 1,2,3,4,6,9,12,18,27. No new table search is used.

## 3. Congruences and low-defect exclusions

Use the exact identity 7R_j=2^141-(7j+1). We have Q odd and Q=1 mod 3. The following residues follow by squaring or Fermat's theorem:

    2^141 = 8 mod 9, 17 mod 27, 17 mod 81, 98 mod 243,
    2^141 = 36 mod 49, 134 mod 343.

For the ternary residues, 2^9=26 mod 243, 2^27=80 mod 243, 2^81=-1 mod 243, so 2^141=-(80^2)*64=98 mod 243; reduce for smaller moduli. The binary order of 2 modulo 7 is 3; expand (1+7)^47 to get the two 7-adic residues. In particular v_3(2^141-260)=4. Also v_2(R_7)=1,v_3(R_7)=1; R_8 is odd and 3-free; v_2(R_9)=6,v_3(R_9)=0; v_2(R_13)=2,v_3(R_13)=1; v_2(R_19)=1,v_3(R_19)=2; v_2(R_33)=3,v_3(R_33)=0. Here v_p means the exact p-adic valuation.

We now prove C(R_j)>=264 for j=7,8,9,10,12,13,19,33,64,121. Suppose instead C(R_j)<=263. The normal form applies (each has v_3<=3), so put R_j=2^r3^s(1+2^u3^v), r+u<=4, v>=1. In every case s=v_3(R_j). If u>0 the parenthesis is odd; if u=0 its binary valuation is 1 for even v and 2 for odd v. The following are direct case exclusions:

* j=7. s=1. If u>0, r=1, and 42*2^u3^v=2^141-92; valuations give u=1 and v=0, impossible. If u=0, r=0, and 21*3^v=2^141-71; v_3 on the right is 3, so v=2, making the value tiny.
* j=8. r=s=0. Then R_9=2^u3^v, but v_3(R_9)=0.
* j=9. s=0. If u>0, r=6 contradicts r+u<=4. Otherwise r=4 and v odd. Then 7*3^v=2^137-11, whose right side is 3 mod 9. Thus v=1, impossible by size.
* j=10. R_10 is odd, and v_3(R_10)=3 (constant 71). Hence r=0,s=3, u>=1. The valuation v_3(R_37)=4 (constant 260) applied to R_10-27=R_37 gives v=1, so R_10<=27*(1+16*3), impossible.
* j=12. R_12 odd, 3-free. Thus R_13=2^u3^v and v=1. Again the value is bounded by 49.
* j=13. s=1. If u>0, r=2, and 84*2^u3^v=2^141-176. The right side has v_2=4,v_3=1, forcing u=2,v=0. If u=0 and v even, r=1, and 42*3^v=2^141-134 forces v=1. If u=0 and v odd, r=0, and 21*3^v=2^141-113 forces v=0. All impossible.
* j=19. s=2. If u>0, r=1, and 126*2^u3^v=2^141-260. The valuations 2 and 4 give u=1,v=2. If u=0, r=0, and 63*3^v=2^141-197 forces v=0 (the right side has v_3=2). Neither yields the huge R_19.
* j=33. s=0. If u>0, r=3,u=1, and 112*3^v=2^141-288 has incompatible binary valuations 4 and 5. If u=0 and v even, r=2, and 28*3^v=2^141-260 forces v=4. If u=0 and v odd, r=1, and 14*3^v=2^141-246 has right side nonzero modulo 3. Impossible.
* j=64. R_64 odd, v_3(R_64)=3 (constant 449). Then r=0,s=3, and R_64-27=R_91 has v_3=3 (constant 638, use modulus 81). This forces v=0.
* j=121. v_2(R_121)=4,v_3(R_121)=1 (constant 848). If u>0 then r=4 violates r+u<=4. If u=0 and v even, r=3 and 168*3^v=2^141-1016 forces v=2 (right side v_3=3). If u=0 and v odd, r=2 and 84*3^v=2^141-932 forces v=0. Impossible.

This is a symbolic normal-form argument, not a search over possible v. It also implies the weaker exclusions needed for j=10,12 at budget 262.

## 4. Excluding the j=6 branch at budget 264

Let n=R_6, suppose C(n)<=264, so delta(n)<2.431. Its odd prime factors are all >=29. Indeed n is odd, 3-free, and 7n=2^141-43 has v_7=1 by reduction modulo 49. For the other possible small primes p, the following elementary residues suffice:

    p             5   11   13   17   19   23
    2^141 mod p   2    2    5   15   12    6
    43 mod p      3   10    4    9    5   20

These use orders dividing p-1; for 23 the order is 11. Thus each additive atom is >=27. There are at most two (3gamma>2.431).

If there is just one, n itself has additive root. By the width observation its smaller summand is 1 or 2. The other child would be R_7 with cost <=263 or R_8 with cost <=262, already excluded.

If there are two, both are odd. Neither has a nonunit split, since 1.68+(gamma+e)>2.431. Write n=(1+U)(1+V) with U,V even. Their defects sum to <2.431-2gamma<0.64. Since both have defect >=e, neither can be nonsmooth (d5+e>0.64). Thus U=2^r3^a, V=2^s3^b, with r,s>=1, r+s<=5. Both ternary exponents are positive because each atom is >=27 and each binary exponent <=4. But v_3(n-1)=v_3(R_7)=1, so one of a,b is 1. Its binary exponent must be at least four for the corresponding atom to be >=27. Therefore that exponent is four and the atom is 49. This contradicts 7 not dividing n.

All cases are impossible: C(R_6)>=265.

## 5. Excluding the j=5 branch at budget 264

Let n=R_5, suppose C(n)<=264. Then v_2(n)=2, v_3(n)=0, v_7(n)=1. The last follows from 7n=2^141-36 and the residue 134 modulo 343: the difference is 98. The small-prime residues in Section 4, compared with 36, exclude 5,11,13,17,19,23. Thus the product D of atoms <27 divides 28. There is at least one large atom by size (n>D); at most two by defect.

**Two large atoms.** Both must be unit splits, since 1.68+gamma>2.431. Write n=D(1+U)(1+V). The sum delta(D)+delta(U)+delta(V), with omitted D counted as zero, is <2.431-2gamma<0.64 (in fact <6e). If one child is nonsmooth, it has defect >=d5. This forces D=1 because otherwise D has positive defect >=e, and forces the other child to have defect <e and hence be a power of 3. The nonsmooth child has defect <0.64, so it is 5*3^m. But n=2 mod 3, the pure-3 child is nonunit, and its unit-plus factor is 1 mod 3. The other child would have to be 1 mod 3; 5*3^m never is. Contradiction.

If both children are smooth, their binary exponents sum to at most five. Their ternary exponents are positive: if either were zero, its large atom requires binary exponent >=5, forcing the other binary exponent to be zero; then that atom is 3^v+1 and the first is 2^5+1=33, which contains 3 and 11, impossible for n. (Equivalently, if a ternary exponent is zero, any allowed exponent <=5 gives F<=17 or F=33.) Thus both large atoms are 1 mod 3. Since n=2 mod 3, D=2 or14. But C(14)=8 by E(7)=12 and its construction, hence delta(14)>0.79; D=14 is impossible. D=2 consumes e, so the two binary exponents sum to at most four. One unit-plus factor is even of binary valuation one (since v_2(n)=2), the other is odd. Now v_3(n/2-1)=v_3(R_7/2)=1, so one ternary exponent is one. It cannot be the even factor, which has binary valuation one and ternary exponent even. The odd factor has binary exponent at least four, hence equals 49, contradicting v_7(n)=1.

**One large atom.** Write n=D F with D dividing 28. F is huge (>2^100), so its additive smaller summand a is 1 or 2 by width; if 7 divides D, the defect d5 charged to D forces a=1. From F=a+W we get a positive expression D W=R_(5+Da) of cost <=264-C(a), with D=1 interpreted as omitted. The cases are

    D=1: a=1 -> R_6 (budget 263); a=2 -> R_7 (262).
    D=2: a=1 -> R_7 (263); a=2 -> R_9 (262).
    D=4: a=1 -> R_9 (263); a=2 -> R_13 (262).
    D=7,14,28: a=1 -> R_12,R_19,R_33 (263).

Every listed residual violates Section 3 or 4. Thus C(R_5)>=265.

## 6. Reduction for j=4

Suppose n=R_4 has cost <=265. It is odd, v_3(n)=1, and 7 does not divide n (7n=2^141-29, use modulo 49). Comparison of 29 with the six small-prime residues in Section 4 shows that the only possible small prime factors besides 3 are 23. If an atom <27 contains 23, it equals 23. We have C(23)=11: 23 is prime, and the only cost-10 additive split with enough growth capacity has a unit smaller summand (E(2)+E(8)=20, E(3)+E(7)=15, E(4)+E(6)=13, E(5)+E(5)=12). The other child 22 cannot cost 9: its additive growth maximum is 1+E(8)=19 and its only factor pair is 2*11, costing at least 10 because C(11)>=8. The construction 2*11+1 has cost 11 (11=9+2). Thus delta(23)>2.43. There must be a large atom: otherwise all atoms are 3 or 23 (or a pure ternary atom, with total ternary valuation one), at most one 23 can occur by defect, and n<=69. Any 23 atom alongside a large odd atom consumes combined defect >2.43+(gamma+e)>3.431. Therefore the small atom product D is either 1 or 3. There are at most three large atoms.

**Three large atoms.** All are unit splits: a nonunit atom plus two odd large atoms costs defect >1.68+2*(gamma+e)>3.431. Their three even children have total defect <3.431-3gamma<7e. If one is nonsmooth, their total defect is >=d5+2e>0.819, impossible. Thus all three children are smooth, with total binary exponent <=6 and individual exponents >=1 and <=4. All three ternary exponents are positive because the atoms are >=27. The product of the large atoms is 1 mod 3, so D=3 by v_3(n)=1. But n/3-1=R_7/3 is not divisible by 3. Contradiction.

**One large atom.** Its smaller summand a is 1,2,3 by width. The same transfer as Section 5 gives R_(4+Da) at budget 265-C(a). For D=1 all three cases are excluded by Sections 3-5. For D=3, a=2,3 yield R_10 at budget 263 and R_13 at budget 262, excluded. For D=3, a=1 the child W=R_7/3 must have cost <=261. The following analytic subargument excludes it.

Let z=R_7/3, even with v_2(z)=1, v_3(z)=0. Its mod-3 value is 1; v_3(z-1)=v_3(R_10)-1=2. The equation 21z=2^141-50 and the same residue table show that its only possible small prime factors are 2 and19 (7 excluded by the residue modulo 49). If C(z)<=261, its defect is <2.431 because delta(z) equals the proposed defect of 3z at cost 264. The product D' of atoms <27 is one of 1,2,19,38: C(19)=9 by E(8)=18 and 19=18+1, so delta(19)>0.95; two such atoms and one large atom would already exceed 2.431. A large atom exists by size, and there are at most two.

If there are two, both are unit splits since 1.68+gamma>2.431. Their children plus D' consume defect <0.64, in fact <6e. Hence D' cannot contain 19. If one child is nonsmooth, D'=1, the other child is a power of 3, and the nonsmooth child is 5*3^m by Section 2. Both resulting factors are even, contradicting v_2(z)=1. If both children are smooth, their binary exponents sum to at most five. The ternary exponents must be positive: a zero exponent with binary exponent <=5 gives a factor at most 17 or 33, the latter containing 3 and11 which do not divide z. Both factors are therefore 1 mod 3; D'=1 because z=1 mod 3. One factor is even with ternary exponent even, the other odd. Since v_3(z-1)=2, neither exponent can be one (only the odd factor could have that exponent, giving valuation one); at least one equals two. The even factor would then be 10<27, so the odd factor equals 1+9*2^r with 2<=r<=5. The four possibilities are 37,73,145,289. The latter two have a factor 5 or17, impossible. For 37, 2^141=2^(-3)=14 mod 37, not 50 mod 37 (=13); for 73, 2^9=1 and 2^141=64 mod 73, not 50. Neither divides 21z. Contradiction.

If there is one large atom in z, its smaller summand a is 1 or2, and if 19 divides D' only a=1 is possible by its defect charge. The transfer 3D'W=R_(7+3D'a) costs <=264-C(a). Thus:

    D'=1: a=1 -> R_10 (263); a=2 -> R_13 (262).
    D'=2: a=1 -> R_13 (263); a=2 -> R_19 (262).
    D'=19,38: a=1 -> R_64,R_121 (263).

These were all excluded in Section 3. This proves C(R_7/3)>=262 and eliminates the final one-large-atom case of R_4.

**Remaining two large atoms.** We have proved that n must be D F G, with D=1 or3 and odd additive-root F,G>=27. They cannot both be unit-plus-smooth. Indeed a large factor of the form 1+2^r is impossible: for r=5 it is 33, containing 11 which does not divide n; for r>=6, 2^141=29 mod (2^r+1) would require 29 to equal a power of 2 or the residue of a negative power of 2 with exponent <r. The former is impossible; the latter is at least 2^(r-1)+1>29. Smaller r yield factors <27. Hence if both unit-plus-smooth forms occurred, both ternary exponents would be positive; both factors would be 1 mod 3, forcing D=3, but n/3 is 2 mod 3. Contradiction. The two-large-atom case with nonsmooth children or nonunit splits remains open.

## 7. Consequence for the additive bound on Q

The width lemma leaves 1<=j<=12. C(5)=C(6)=5, C(7)=C(8)=C(9)=6, C(10)=C(12)=7 by elementary growth and constructions. C(11)>=8: 11 is prime and the largest sum possible at cost 7 is 1+E(6)=10 (other splits give less). Therefore Sections 3-5 exclude 5<=j<=12 at cost <=269. The only remaining additive splits are j=1,2,3,4. Section 6 handles the one- and three-large-atom subcases of j=4 and a family of two-large-atom cases. No assertion is made that the previous computational archive did not already exclude any of these splits. The contribution here is a direct analytic proof independent of those lower-bound rows.

## 8. Cyclotomic case restrictions for j=1

This section uses the reported smaller-power anchor C(2^k)=2k for k<=140. Put Y=R_1=Q-1. If this branch has cost <=269, then C(Y)<=268. The following exact identity is crucial:

    Y=8(2^138-1)/7=72 T,   gcd(T,6)=1,
    every prime dividing T is 1 mod 46.

Indeed 2^138-1=64^23-1; the factor 63 supplies exactly 3^2*7 because the geometric sum is 23 mod both 3 and7. Every other prime has order of 2 dividing 138=6*23 but not 6, hence its order is divisible by 23; odd primality gives residue 1 mod 46. Thus v_2(Y)=3,v_3(Y)=2. No complete factorization of Y is needed.

For j=1,2,3, divide the identity 2^141=8+7Y by 2^j. The smaller-power anchors give C(Y/2^j)>=270 for j=1,2 and >=269 for j=3, since C(7)=6 and C(8/2^j)=6-2j for j<3 (a literal unit costs 1 at j=3). In an optimal displayed product of Y, any even atom E therefore satisfies

    C_*(E/2)-C(E)>=2,

where C_* omits a multiplicative unit. Replace E by its half and keep the other factors to see this. In particular E cannot be smooth: its exponents a<=3,b<=2 give canonical complexity by growth (a e<1), and its half is cheaper. Every even atom thus contains a prime of T, so E>=2^a*47 when v_2(E)=a.

### 8.1 A residue-to-defect lemma

Let p=23 or47. Both 2 and3 are quadratic residues mod p (the standard quadratic-character formulas, or direct exponentiation), but -1 is not. Define

    alpha_p=1+d5-3 log_3(p/(p-1)).

Every multiple m of p has delta(m)>=alpha_p. In an optimal product descend to a factor divisible by p, since defects add and are nonnegative. Eventually reach an additive atom F>=p. If its smaller summand is 1, F-1 is -1 mod p and cannot be smooth, giving the bound. If the smaller summand is >=2, the growth bound gives >=3 log_3(2(F-2)/F)>=alpha_p for p>=23. The latter comparison follows, for example, from (2(p-2)/(p-1))^3>=3^6/5^3.

If an additive atom F>=47 is 1 mod 23, then

    delta_+(F)>=lambda=1+alpha_23-3 log_3(47/46)>2.424.

For a unit split use 23|(F-1) and alpha_23. For smaller summand 2, F-2 is -1 mod 23, so it is nonsmooth; the resulting bound 2+d5-3 log_3(F/(F-2)) is at least lambda (23(F-2)>=(23-1)(F-1) at F>=47). If the smaller summand is >=3, use 3 log_3(3(F-3)/F), also greater than lambda. Consequently every odd atom of Y coprime to 6 pays this charge.

### 8.2 Even atom and 3-bearing atom charges

Write L(x)=3 log_3(x/(x-1)). For an even atom E with a=v_2(E), one always has delta(E)>=1-L(2^a*47) (unit split or the larger nonunit growth bound). For a=3, E-1 if smooth would be an odd power of 3, but v_2(3^m+1)<=2. Hence delta(E)>=beta3=1+d5-L(376)>1.597.

For a=1 the same strengthened charge holds: delta(E)>=beta1=1+d5-L(94)>1.575. To prove it, suppose a unit split with E-1 smooth, hence E=3^m+1, m even. Let t=2^v_2(m). Then 3^t+1 divides E and therefore Y; it has binary valuation one and is 3-free. All its odd prime factors must be 1 mod 23, so 3^t+1=2 mod 23. This is impossible: ord_23(3)=11 (3 is a nontrivial square and 11 is prime), and t is a power of two. Thus E-1 is nonsmooth. A nonunit split pays the stronger growth bound in either case. For a=2 the basic charge beta2=1-L(188)>0.985 suffices.

For an odd additive atom F with 3|F and a prime of T, F>=141. Its charge is at least nu=1+d5-L(141)>1.585. For a unit split, if F-1 is smooth it must equal 2^r, r odd, since 3 divides F. The exact order of 2 modulo 2^r+1 is 2r: reduce any exponent modulo r and use 2^r=-1 and size. Since F divides 2^138-1, r divides 69; F>=141 forces r=23 or69. The smaller-power anchor gives delta(2^r)=r e>d5, and the desired bound follows. If F-1 is nonsmooth, or the smaller summand is >=2, the preceding root bounds give nu directly.

### 8.3 Defect budget for the unit branch

Let t be the number of even additive atoms, u the number of odd atoms coprime to 6, v the number of odd atoms containing 3 and a prime of T. Pure ternary factors are allowed separately. We have 1<=t<=3 and v<=2. The defect budget is delta(Y)<6.431, by C(Y)<=268 and Section 2. The charges imply the following necessary case restrictions:

| t | even-atom charge | remaining possibilities |
|---|---|---|
|1|beta3|u<=1; if u=1 then v<=1|
|2|beta1+beta2|u<=1; if u=1 then v=0|
|3|3 beta1|u=0; v<=1|

For example, with t=1 and u>=2, the charge is >1.597+2*2.424=6.445>6.431; for t=2 the same exclusion is stronger. With t=2,u=1,v=1 the charge is >1.575+0.985+2.424+1.585=6.569. With t=3,u=1 the charge is >3*1.575+2.424=7.149. The other table entries follow from the same strict bounds. These are exclusions of whole atom configurations, not claims of the complexity of Y itself. They leave the one-large-factor / hard-halving cases open.

The analogous outer fact is that every divisor of Q is 1 mod 47: outside 7 every prime divisor of 2^141-1 has order of 2 divisible by 47, and 7 occurs just once. This gives the same residue-defect lemma for non-7 additive atoms in the original unit exterior. The new unit-branch restrictions use the nested cyclotomic modulus 23 and the exact descent from 8+7Y, not further lattice computation.

## 9. Next analytic target

The two-large-atom j=4 case, the j=2 and j=3 residuals, and the reduced j=1 hard-halving configurations remain. A useful next step is to classify nonsmooth children in the two-large-atom j=4 case using their combined defect budget, the absence of a large 1+2^r factor, and the residue of R_4/3 modulo 3. A full proof of C_+(Q)>=270 is still needed; even that would only raise the existing unit-branch product bound by one, not complete k=141. No other outer exterior cases are claimed eliminated here.
