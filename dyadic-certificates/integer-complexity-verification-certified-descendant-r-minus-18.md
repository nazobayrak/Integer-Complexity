# Exponent 141: an independent certificate for the R−18 descendant

Exact local result and scope

Put Q=(2^141−1)/7 and R=(Q−1)/72=5530938789318110898198342825557629341761. This pass proves C(R−18)≥254, with both root forms excluded at budget 253. Since C(18)=8, this rules out the split 18+(R−18) in the pending C₊(R)≥262 query. It is one of the previous independent screen’s 17 surviving splits, not a full proof of the R demand or the Q−1 product branch. Four other descendants, R−a for a=11,14,15,16, have their additive roots excluded at the corresponding 253-leaf budget. The product root of R−12 is excluded at 254.

State reconciliation: v30 records independent IC18 replay of unrestricted C(Q−2)≥273 and additive-only C₊(Q−1)≥274. The newer R3 benchmark report lists weaker residual bounds from its own standalone baseline, not a refutation of v30. Neither this work nor R3’s fresh benchmark at 100 changes the reported pure-power endpoint 140. The proofs below are exact and do not assume the project low-defect catalogue.

How to replay the additive exclusions

Let E(t) be the standard greatest output from at most t leaves. In n=b+c with b≤c, if b receives i leaves, 2E(t−i)≥n and b≤E(i). Screen b within this cap by E(t−C(b))≥n−b, using exact small C by all sums and proper divisors. For a=11,14,15,16,18 and n=R−a, t=253, the cap is 4 and only b=1,2 pass the latter screen.

For modulus m, M(t,r) is the maximum positive attainable value with at most t leaves in residue r, or zero if empty. Seed t=1 with the literal one, carry previous rows, and for every positive split use both sums and products of nonempty child maxima, placing each result in its own residue. Each maximum is witnessed, and positivity and operation monotonicity make the recurrence exact. This is also a sound lower-bound test for a putative multiplicative factor: if M(t,x mod m)<x then C(x)>t.

The following replay rows give a, the proposed smaller operand b, the remaining budget, modulus, and the actual envelope for R−a−b. Every envelope is strictly below that target.

11 | 1 | 252 | 48 | 5255425045843410606794069696226961692485

11 | 2 | 251 | 17 | 5321928881300071049657821812753290528712

14 | 1 | 252 | 27 | 5025500200087761392746829147017032118451

14 | 2 | 251 | 13 | 5518196298135581137133773181038309777104

15 | 1 | 252 | 81 | 4817472958689793056227897221541381552320

15 | 2 | 251 | 11 | 5518196298135581137133773181038309777104

16 | 1 | 252 | 81 | 5255425045843410606794069696226961693440

16 | 2 | 251 | 17 | 5321147896782513158278211354293631743824

18 | 1 | 252 | 63 | 5518196298135581137133773181038309777108

18 | 2 | 251 | 17 | 5386810671989495871963921438632635734792

How to replay the product exclusions

The independently completely factored descendants are R−12=6271×12452441×70828420779119308051149422659, and R−18=1483×407857×1205284211×7586829309050782004623. Each displayed factor is prime by the recursive modular witnesses below, and the two products were checked exactly.

Rows give a, smaller factor x / lower bound for C(x) / modulus, then larger factor y / lower bound for C(y) / modulus. For any bound L in these rows test M(L−1, factor mod m)<factor. The sums are at least 255 for a=12 and 254 for a=18. The lists enumerate every proper unordered factor pair by the complete factorizations.

12: 6271 / 26 / 17; 881986730875157215467763167845260619 / 229 / 27

12: 12452441 / 48 / 48; 444165026705857180788758029494589 / 208 / 27

12: 78089257511 / 71 / 27; 70828420779119308051149422659 / 184 / 27

18: 1483 / 23 / 48; 3729560882884767969115537980821058221 / 233 / 48

18: 407857 / 38 / 27; 13560975511804654322957170835752799 / 218 / 48

18: 604851931 / 58 / 48; 9144285577750946947375030907453 / 197 / 27

18: 1205284211 / 60 / 27; 4588908357746761272556272477013 / 195 / 17

18: 1787436484913 / 79 / 11; 3094341441501524796059522911 / 175 / 13

18: 491583602445827 / 95 / 27; 11251267865322309712855909 / 160 / 27

18: 729018482427161441 / 115 / 27; 7586829309050782004623 / 140 / 32

Certificate for the prime factors

Each line p: q/b pairs certifies p. Divide p−1 repeatedly by each listed q, checking that the residual is one. Recursively verify each q (base 2 is immediate), then check b^(p−1)=1 mod p and gcd(b^((p−1)/q)−1,p)=1 for each pair. This is full-factor Pocklington. Probable-prime tests were used only to propose candidates, never to certify them.

3: 2/2

5: 2/2

7: 2/3, 3/2

11: 2/2, 5/2

13: 2/2, 3/2

17: 2/3

19: 2/2, 3/2

23: 2/5, 11/2

29: 2/2, 7/2

31: 2/3, 3/3, 5/2

41: 2/3, 5/2

53: 2/2, 13/2

61: 2/2, 3/2, 5/2

73: 2/5, 3/2

83: 2/2, 41/2

89: 2/3, 11/2

97: 2/5, 3/2

101: 2/2, 5/2

107: 2/2, 53/2

113: 2/3, 7/2

127: 2/3, 3/3, 7/2

167: 2/5, 83/2

181: 2/2, 3/2, 5/2

211: 2/2, 3/2, 5/2, 7/2

227: 2/2, 113/2

233: 2/3, 29/2

277: 2/2, 3/3, 23/2

293: 2/2, 73/2

311: 2/11, 5/2, 31/2

509: 2/2, 127/2

643: 2/2, 3/7, 107/2

809: 2/3, 101/2

1483: 2/2, 3/2, 13/2, 19/2

1811: 2/2, 5/3, 181/2

2003: 2/2, 7/3, 11/2, 13/2

2129: 2/3, 7/2, 19/2

3623: 2/5, 1811/2

4259: 2/2, 2129/2

5237: 2/2, 7/3, 11/2, 17/2

6271: 2/3, 3/11, 5/2, 11/2, 19/2

8627: 2/2, 19/2, 227/2

14419: 2/2, 3/2, 89/2

59627: 2/2, 7/2, 4259/2

98327: 2/5, 211/2, 233/2

407857: 2/5, 3/3, 29/2, 293/2

442007: 2/5, 61/2, 3623/2

477017: 2/3, 59627/2

1288051: 2/2, 3/2, 5/2, 31/2, 277/2

2556503: 2/5, 13/2, 98327/2

12452441: 2/3, 5/2, 7/2, 11/2, 13/2, 311/2

15456613: 2/2, 3/2, 1288051/2

1205284211: 2/2, 5/2, 13/2, 643/2, 14419/2

157163583541007: 2/5, 7/2, 509/2, 2556503/2, 8627/2

1264471551508463667437: 2/2, 97/2, 15456613/2, 442007/2, 477017/2

7586829309050782004623: 2/3, 3/3, 1264471551508463667437/2

70828420779119308051149422659: 2/2, 3/2, 53/2, 167/2, 809/2, 2003/2, 5237/2, 157163583541007/2

Remaining cases

Across the 17 descendants, growth and exact-small screening gave 102 two-level additive splits, of which 50 survived the fourteen-modulus run. Modular product-root maxima alone closed none. The exact factor search fully certified six descendants; applying ten modular envelopes to all complementary factors closed only the two product roots above. Unverified factorizations were treated as unknown.

Next: R−12 at 254 now has only additive splits with smaller operand 1 or 2, requiring C(R−13)≤253 or C(R−14)≤252. R−13 at 253 has only the additive split with operand 1 and three product partitions still allowed by the factor screen. R−14 at 252 has no additive root (already excluded at 253); a certified product exclusion there would remove the 1+(R−14) split of R−13 and the 2+(R−14) split of R−12. It would not remove the remaining R−13 product cases. The three surviving R−13 smaller product factors are 2, 4 and 244.

Prior independent odd-core demands

v30 residual closure report

R3 benchmark and standalone residual status
