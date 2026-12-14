# R−5 partial root reduction (not closure)
Pinned input dc0b1db79fcfa4b36d1971be7bb344521aceed8b, dyadic-certificates/IC-141-R6/README.md. R−6 and R−7 closures inherited, not replayed. R=((2^141−1)/7−1)/72. Y=5530938789318110898198342825557629341756. Required C(Y)>=257.
 
Y=2^2*3^7*199*28447*55373*2016984102829313540027113. The following recursively checked Lucas witnesses give complete factorization. Each row p: (q,e,w) means q^e divides p−1; product equals p−1, q already proved, w^(p−1)=1 mod p and gcd(w^((p−1)/q)−1,p)=1. Base 2. Python exact modular arithmetic checked each witness.
 
```
3: (2,1,2)
5: (2,2,2)
11: (2,1,2) (5,1,2)
199: (2,1,3) (3,2,2) (11,1,2)
7: (2,1,3) (3,1,2)
43: (2,1,2) (3,1,3) (7,1,2)
431: (2,1,7) (5,1,5) (43,1,2)
28447: (2,1,3) (3,1,3) (11,1,2) (431,1,2)
109: (2,2,2) (3,3,3)
127: (2,1,3) (3,2,3) (7,1,2)
55373: (2,2,2) (109,1,2) (127,1,2)
13: (2,2,2) (3,1,2)
131: (2,1,2) (5,1,2) (13,1,2)
18341: (2,2,2) (5,1,3) (7,1,2) (131,1,2)
330139: (2,1,2) (3,2,2) (18341,1,2)
3961669: (2,2,2) (3,1,2) (330139,1,2)
23: (2,1,5) (11,1,2)
139: (2,1,2) (3,1,2) (23,1,2)
12511: (2,1,3) (3,2,2) (5,1,2) (139,1,2)
41: (2,3,3) (5,1,2)
83: (2,1,2) (41,1,2)
29: (2,2,2) (7,1,2)
233: (2,3,3) (29,1,2)
31: (2,1,3) (3,1,3) (5,1,2)
37: (2,2,2) (3,2,2)
149111: (2,1,7) (5,1,2) (13,1,2) (31,1,2) (37,1,2)
5767315259: (2,1,2) (83,1,2) (233,1,2) (149111,1,2)
1010168336874887: (2,1,5) (7,1,2) (12511,1,2) (5767315259,1,2)
2016984102829313540027113: (2,3,5) (3,2,2) (7,1,2) (3961669,1,2) (1010168336874887,1,2)
```
 
Exact E recurrence through 255 and exact C recurrence through 8707 independently computed. For additive root a<=Y/2 with cost i, E[256-i]>=Y/2, so cap=max E[i] over that condition =12. Growth lower bound of Y-a is 251 for all 1<=a<=12; exact small costs leave a=1..6 before inherited bounds or residue tests. All 191 unordered nontrivial factor pairs enumerated by divisors from the factorization; all survive growth plus exact small-cost screen. Example large child Y/2=2765469394659055449099171412778814670878 requires exclusion at budget 254; another pair 2742182638702812 * 2016984102829313540027113 has respective allowed budgets 158 and 103 from the other child's growth lower bound. These are preliminary candidates, not residue-screen survivors or minimal unresolved descendants.
 
Not completed: existing magnitude-conditioned mod-128/243 table replay, predecessor replay, descendant closure. No 256-leaf table used. No claim of closure or minimal unresolved descendant. No Drive edits.
