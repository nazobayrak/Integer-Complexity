# IC 01A — low-defect even-root sieve

Sources read on main: dyadic-theory/least-counterexample-hard-halving-defect.md (blob fb088d18abe2e51f2b0030b761db37f06c6135db), intersections/ternary-loss-at-dyadic-roots.md (blob ce3c94a6783139baaa03a9e75506ee8661caf86a).

Let k be the least failing exponent, C(2^k)=2k-e, e>=1. Assume an optimal additive root A+B with A=2^h, 1<=h<k, B>=A, and B having an optimal nontrivial product root. Set n=k-h, b=v3(B), eta=2-3 log_3 2, delta=C-3 log_3, gamma=log_2(9/8), T=c0+d7 as in the hard-halving source.

**Theorem.** (i) If n is odd then delta(B)>=T. (ii) If n>=3 and b<=5 then delta(B)>1-3 log_3(1+3^(-11)). More generally if delta(B)<=1-3 log_3(1+3^(-M)) for integer M>=7, then B=3^b(3^m+1), 7<=m<=M, b>=1, h in {1,2}, and
e+2h+2 log_2(1-2^(-n))-gamma b = log_2((9/8)^m(1+3^(-m))^2/2).
In particular the left side cannot exceed the right side evaluated at M.

Proof: halving A and B gives C(B/2)-C(B)>=e-1_{h=1}>=0. Thus B is hard. Apply the low-defect classification proof in the source to the specified optimal product tree: below T the hard terminal is a unit sum, and all its ancestors are products with odd siblings; their combined multiplier is a power of 3 or five times a power of 3. The product-root assumption forces that multiplier >1. For odd n, b=0, hence the only possibility is B=5(3^m+1). But 5|2^n-1 requires 4|n, contradiction. This proves (i).

Under the general defect cap (<1), the two forms containing a five are impossible: their defect is at least c0+d5>1. Thus B=3^b(3^m+1), b>=1, m>=7, and its displayed optimal cost is 3b+3m+1. Its defect is increasing in m, giving m<=M. The valuation of 3^m+1 gives h=1 or 2. The normalized retained tree for this displayed optimum can use pure products of threes and the single unit addition with loss m. Its adjusted gain G(B) is therefore P_m=log_2((9/8)^m(1+3^(-m))^2/2). Direct substitution in G(B) from the optimal dyadic root gives the stated identity. P_m is increasing for m>=7: the ratio of successive arguments is (9/8)((1+3^(-m-1))/(1+3^(-m)))^2>1. For M=11, P_11<1 (equivalently 9^11(3^11+1)^2<4*8^11*3^22). Meanwhile n>=3 gives 2 log_2(1-2^(-n))>-1, gamma<1/5, and b<=5, so the left side is strictly greater than e+2h-2>=1. Contradiction.

These are conditional root exclusions, not a proof of the dyadic conjecture. The first improves the source table for odd n and h=1,2; the second is a joint gain/halving sieve, not asserted to remove a new frontier row relative to all other filters. Proposed delta(B)=eta*(k-h)-e+3 log_3(1/(1-2^(-n))). 

Finite independent check: full addition and factor-pair recurrence through 10936 gave C(743)=C(1486)=22, C(1094)=C(2188)=22, C(5468)=28, C(10936)=27; no hard even integer below 1486. Thus the sharp beta witness is verified independently, including v2(10936)=3. Replay below (Python 3, exact integers).

```python
C=[0]*10937
C[1]=1
from math import isqrt
for x in range(2,len(C)):
    C[x]=min(C[i]+C[x-i] for i in range(1,x//2+1))
    for i in range(2,isqrt(x)+1):
        if x%i==0: C[x]=min(C[x],C[i]+C[x//i])
assert all(C[x]>C[x//2] for x in range(2,1486,2))
assert [C[x] for x in (743,1486,1094,2188,5468,10936)]==[22,22,22,22,28,27]
assert 10936%8==0 and 10936%16!=0
assert 9**11*(3**11+1)**2 < 4*8**11*3**22
assert 9**5<2*8**5
```

Next question: can the same gain identity for the two five-containing low-defect forms eliminate even n throughout delta(B)<T?
