# S57: 2-by-8 mixed shifted products and the leading-shell boundary

Source: 43a4beeac2f957c6eb4b0f1aed588e9fcde04885, integer-complexity/linear-growth-shell-leading-coefficients/README.md. Also 12f6596935accd6e52024194f05965b21319283c, integer-complexity/four-fifths-growth-shell/README.md.

Put S=r+k+l, N=3^r(1+2*3^k)(1+8*3^l), k,l>=2, r>=0. Witness cost 3S+10. At one-saving trial b=3S+9, N/E(b)=(16+8/3^k+2/3^l+1/3^(k+l))/27. There exists a fixed shell threshold theta>3/5 for this pair iff 40/3^k+10/3^l+5/3^(k+l)>1, equivalently k<=3 or l=2. Proof: k<=3 or l=2 each suffices by its single term; remaining corner (4,3) has sum 1895/2187<1 and monotonicity. Smallest failing pair by k+l is (4,3), N=35371 at r=0, b=30, E=59049. The limiting ratio 16/27 is below 3/5. Width slopes alone do not exclude individual values, even within the applicable range. At two-saving trial b=3S+8 the four-fifths list consists of 15,16,18 times 3^S; N is strictly between 16 and 18 times 3^S (maximum normalized coefficient 1387/81), hence this trial is excluded uniformly using the pinned exact list.

Stronger theorem: C(N)=3S+10 for the whole domain, independently of the shell width theorem. The one-saving trial defect is strictly below D=9-3log_3(16)<1.43. Flatten top multiplication into optimal additive-root blocks. Defects add. For x<=y, delta(x+y)=C(x)+delta(y)-3log_3(1+x/y) for optimal root. Every odd block other than 3 is >=5 and has defect >.390 (x=1,y>=4; x=2,y>=3; or x>=3). Any integer of defect <.46 is a product of 2,3,4: x=1,y>=5 gives >.50; x=1,y=4 gives delta(5)=5-3log_3(5)>.46 by exact DP or growth bound E(4)=4; x=2,y>=3 gives >.60; x>=3 gives >1.10. Thus such a number has form 2^a3^b with a<=4 since 5delta(2)>.46.

If a top additive block F>128 occurs, x>=4 gives defect >=4-3log_3(2)>1.43; x=2 or 3 forces y>=126 and gives defect >1.43. Thus F=1+y, y>=128. With N=WF the combined defect of W (empty multiplier allowed at zero expression cost) and y is <D-1+3log_3(129/128)<.46. Hence W=2^a3^b and y=2^c3^d with a+c<=4. Oddness gives a=0,c>=1; size gives d>=1. Thus b=r. For Q=N/3^r, this would force (Q-1)/3^v3(Q-1)=2^c<=16. Instead for k<l this coefficient is 2+8*3^(l-k)+16*3^l, for l<k it is 8+2*3^(k-l)+16*3^k, and for k=l it is 10+16*3^k (valuation k, since 10 mod 3=1). All exceed 16.

If all blocks <=128, strip ternary powers at exact cost, not by assuming stability. Remaining odd blocks each have defect >.390, so at most three. Exact DP plus integer comparisons yields eligible blocks B=[5,7,13,17,19,25,37,49,55,73,109]. The 363 nonempty multisets of size <=3 yield normalized products {5,7,13,17,19,25,35,37,49,55,73,109} below the trial defect bound 1.43. Empty yields 1. Q>=1387 excludes all. This proves exact cost and stability, no exceptions. Independent full ordinary DP at N=1387 returned 22.

Executed replay for bounded catalogue (Python):
```python
from itertools import combinations_with_replacement
from math import prod
C=[0,1]+[0]*127
for n in range(2,129):
    C[n]=min([C[a]+C[n-a] for a in range(1,n)]+[C[a]+C[n//a] for a in range(2,n) if n%a==0])
def low(n,c): return 3**(100*c-143)<n**300
def norm(n):
    while n%3==0: n//=3
    return n
B=[n for n in range(5,129,2) if norm(n)!=1 and any(C[a]+C[n-a]==C[n] for a in range(1,n)) and low(n,C[n])]
D={norm(prod(t)) for j in range(1,4) for t in combinations_with_replacement(B,j) if low(prod(t),sum(C[a] for a in t))}
assert B==[5,7,13,17,19,25,37,49,55,73,109]
assert sorted(D)==[5,7,13,17,19,25,35,37,49,55,73,109]
assert 3**757<16**300
assert 3**754*129**300<(16*128)**300
```
Scope: distinct 2-by-8 family only. No assertion about theta=3/5 shell widths or new dyadic endpoint. Exact finite catalogue rather than computation-free proof. Independent target DP only at the minimal pair and r=0.
