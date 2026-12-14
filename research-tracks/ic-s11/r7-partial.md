# R−7 partial certificate (not closure)

Pinned input e2ed909b871e29fa525c9f54d2055b85ff6aca8d, dyadic-certificates/IC-141-R8/README.md. Import C(R−8)>=256 without replay. No other predecessor bounds used. Y=5530938789318110898198342825557629341754=2*31*377993698109173099*236005760404308727433. Budget 255.

## Reproducible exact factor certificate
The following Python uses no primality oracle. Each row gives n, witness, and complete prime factors of n−1 with multiplicity. Verify in order.
```python
from math import prod,gcd
rows=[
(3,2,[2]),(5,2,[2,2]),(31,3,[2,3,5]),
(11,2,[2,5]),(193,5,[2]*6+[3]),(1931,2,[2,5,193]),
(13,2,[2,2,3]),(7,3,[2,3]),(29,2,[2,2,7]),(59,2,[2,29]),
(17,3,[2]*4),(89,3,[2]*3+[11]),(179,2,[2,89]),(359,7,[2,179]),
(97649,3,[2]*4+[17,359]),
(16477292261,7,[2,2,5,11,13,59,97649]),
(20999649894954061,2,[2,2,3,5,11,1931,16477292261]),
(377993698109173099,2,[2,3,3,20999649894954061]),
(73,5,[2]*3+[3,3]),(3943,3,[2,3,3,3,73]),
(37,2,[2,2,3,3]),(53,2,[2,2,13]),(107,2,[2,53]),
(643,11,[2,3,107]),(241,7,[2]*4+[3,5]),(521,3,[2]*3+[5,13]),
(149,2,[2,2,37]),(1789,6,[2,2,3,149]),
(3144800807,5,[2,7,241,521,1789]),
(3740897799966851,2,[2,5,5,37,643,3144800807]),
(7481795599933703,5,[2,3740897799966851]),
(236005760404308727433,3,[2,2,2,3943,7481795599933703])]
P={2}
for n,a,f in rows:
 assert set(f)<=P and prod(f)==n-1
 assert pow(a,n-1,n)==1
 assert all(gcd(pow(a,(n-1)//r,n)-1,n)==1 for r in set(f))
 P.add(n)
Y=5530938789318110898198342825557629341754
p=377993698109173099; q=236005760404308727433
assert {2,31,p,q}<=P and 62*p*q==Y
def E(k):
 if k==1:return 1
 if k%3==0:return 3**(k//3)
 if k%3==1:return 4*3**((k-4)//3)
 return 2*3**((k-2)//3)
assert [k for k in range(1,128) if E(k)+E(255-k)>=Y]==[1,2,3,4]
```
The recursive witnesses and cap were checked during this pass (the consolidated standalone snippet is a transcription). E is the standard exact maximum value with k ones. Pad the budget inequality by monotonicity of E; order child costs, so the smaller cost is <=127. Its value is <=4. Thus after imported exclusion of 1+(Y−1), the unresolved additive descendants Y−2,Y−3,Y−4 require respective exclusions at budgets 253,252,251.

## Multiplicative pairs
Columns d, Y/d, growth lower bounds on both factors:
2 | 2765469394659055449099171412778814670877 | 2 | 249
31 | 178417380300584222522527187921213849734 | 10 | 241
62 | 89208690150292111261263593960606924867 | 12 | 239
377993698109173099 | 14632357145067141100846 | 111 | 140
755987396218346198 | 7316178572533570550423 | 113 | 138
11717804641384366069 | 472011520808617454866 | 120 | 131
23435609282768732138 | 236005760404308727433 | 122 | 129
All seven remain under the growth-only screen. In particular Y/2 needs exclusion at budget 253. No claim that these are survivors of the stronger predecessor residue screen.

## Residue scope
Independently computed ordinary minimum residue costs via bottom-up modular expression DP, retaining each residue only at its first cost. This is exact for unrestricted residue complexity by optimal substructure, but is much weaker than the predecessor magnitude-conditioned screen. For Y−a, a=1,2,3,4, mod 128 costs are 12,12,12,11 and mod 243 costs are 16,18,17,17. No exclusions follow. The predecessor screen was not replayed and no descendant factorization or closure is claimed. Next step: magnitude-conditioned residue screening and recursive certificates for surviving descendants. Only R additive branch, not exponent 141 overall.
