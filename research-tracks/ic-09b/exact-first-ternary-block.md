# Exact first noncanonical ternary block

Input: shared-budget-low-defect.md at 437dbcbb50792a478d66577d9371f7d222eb4594; same blob dd7e5470085ef24d731dfcf0cabcdd641e4f5de5 on main when read. C(1)=1. Write e=2-3 log_3 2 and D*=11-3 log_3 33.

Theorem: Among n>3 divisible by 3 admitting an optimal additive root, the least defect is D*, uniquely at n=33.

Lemma: If m>1 and delta(m)<=5e, then m=2^i3^j, 0<=i<=5, j>=0, C(m)=2i+3j. Proof: flatten optimal outer product; each additive block x+y, x<=y, has defect <=5e. The identity delta(x+y)=delta(y)+C(x)-3 log_3(1+x/y) and growth bound imply x<=2*3^(5e/3)<3. For x=1,y>=6 the defect is >=1-3 log_3(7/6)>5e. For x=2,y>=3 it is >=2-3 log_3(5/3)>5e. Remaining splits 1+1,1+2,1+3,1+4,1+5,2+2: 1+4 has defect >5e, 1+5 is suboptimal (6 costs 5), all others have values 2,3,4 and defects e,0,2e. Thus the claimed factorization and cost follow. All numerical comparisons are exact by exponentiating base 3 and comparing rationals: 3^(5e)=3^10/32^3; compare 3*(6/7)^3, 9*(3/5)^3, and 3^5/5^3 with this rational. Smaller-addend bound cubed is 8*3^10/32^3<27.

Candidate: C(32)=10 by growth bound and 2^5. Hence C(33)<=11. Growth gives C(33)>=10; if C(33)=10, its defect would be <=5e (3^10/33^3<3^10/32^3), contradicting lemma because 11 divides 33. Thus C(33)=11, with optimal root 1+32.

Global exclusion: suppose n>33 divisible by 3 with optimal root a+b and delta(n)<=D*, a<=b. Then n>=36 and a<=2*3^(D*/3)<4 (cube: 8*3^11/33^3<64). If a>=2, C(a)>=2 and a<=3, so delta(n)>=2-3 log_3(36/33)>D* (compare 9*(33/36)^3>3^11/33^3). Thus a=1. Then b>=35, b congruent 2 mod 3, and delta(b)=delta(n)-1+3 log_3((b+1)/b)<=D*-1+3 log_3(33/32)=5e. By lemma b=2^i3^j, i<=5; congruence forces j=0, hence b<=32, contradiction.

Small finite range: exact recurrence with C(1)=1, A(n)=min_{1<=i<=n/2}(C(i)+C(n-i)), C(n)=min(A(n), min_{2<=i<=sqrt(n),i|n}(C(i)+C(n/i))). Independently executed Python through 3000. Rows (n,C(n),A(n)) for multiples of 3 from 6 to 33: (6,5,6),(9,6,7),(12,7,9),(15,8,9),(18,8,10),(21,9,10),(24,9,12),(27,9,11),(30,10,12),(33,11,11). Only (33,11) satisfies n>3, 3|n, A(n)=C(n), and exact comparison 33^3*3^C(n)<=3^11*n^3 through 3000. Global proof uses finite recurrence only through 30.

Replay:
```python
from math import isqrt
N=3000
C=[0,1]+[0]*(N-1)
hits=[]
for n in range(2,N+1):
    a=min(C[i]+C[n-i] for i in range(1,n//2+1))
    C[n]=min([a]+[C[i]+C[n//i] for i in range(2,isqrt(n)+1) if n%i==0])
    if n%3==0 and 3<n<=33: print(n,C[n],a)
    if n%3==0 and n>3 and a==C[n] and 33**3*3**C[n]<=3**11*n**3: hits.append((n,C[n]))
assert hits==[(33,11)]
```

Corollary: delta_st(n)<D* implies C(n)=C_st(n), n>1: flatten an optimal stabilized expression and note all ternary valuation is in canonical 3 blocks by theorem. Delete stabilization copies. At equality the same proof fails because 33 can carry ternary valuation, but 33 itself is stable by C_st(33)=C_st(11)+3 if independently established; no assertion about equality needed here. This is a block threshold, not a claim of exact first unstable defect or literature priority. Next: classify all ternary additive blocks at the next defect and exploit alternate multiplicative optimal representations such as 33=3*11 (C(11)=8 by recurrence).
