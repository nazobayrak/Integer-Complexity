# S57 Dec15: coefficient 16, sharp elementary transfer

Scope: Q=(1+2*3^k)(1+16*3^l), k,l>=2, r>=0. Prior source: 62efdb72435c828b76eb4a06187cb49b4a2b871e/research-tracks/ic-s57/two-by-eight-shell-transfer.md. New theorem C(3^r Q)=3(r+k+l)+12. No stability assumption.

General family with second coefficient 2^a has witness 3(r+k+l)+2a+4 and one-saving defect strictly below D_a=1+(a+1)epsilon, epsilon=2-3log_3 2. For a=4, D=11-3log_3 32<1.54 (exact comparison 3^946<32^300).

Let eta=1-3log_3(7/6)>.57. Flatten multiplication at the top of an optimal formula, obtaining optimal additive-root blocks, with additive defects. Exclude multiplicative units. For optimal additive root x+y, x<=y, its defect is C(x)+delta(y)-3log_3(1+x/y). For x>=3 use C(x)>=3, ratio<=2; for x=2,y>=3 use ratio<=5/3; for x=1,y>=6 use ratio<=7/6; all these lower bounds are >=eta. Remaining possibilities are 2,3,4,5,6. The additive root of 6 with 1+5 is not optimal, since C(5)=5 and C(6)=5 by E(4)=4 and the explicit product. Also C(5)=5 gives delta(5)>eta. Thus every optimal additive block except 2,3,4 has defect >=eta. In particular any integer of defect <eta is 2^u3^v; all odd blocks other than 3 cost at least eta in defect.

Suppose an optimal expression at or below the one-saving trial contains a top additive block F>64. Then x>=4 gives defect >=4-3log_3 2>D; x=2 or 3 forces y>=62 and yields defect>D. Hence F=1+y with y>=64. Write N=WF, with W empty allowed at cost zero. Combined defect of W and y is <5epsilon+3log_3(65/64)<eta: the latter inequality is exactly 27*455=12285<12288. Therefore W and y are 2,3-smooth and combined 2-exponent <=5, because 6epsilon>eta. Oddness forces W=3^b, y=2^c3^d, 1<=c<=5. Since y>=64>32, d>=1. Therefore b=r and the ternary-free part of Q-1 must be <=32. If k<l it is 2+16*3^(l-k)+32*3^l; if l<k it is 16+2*3^(k-l)+32*3^k. If k=l, Q-1=3^k(18+32*3^k)=3^(k+2)(2+32*3^(k-2)). The latter parenthesis is 34 for k=2 and is 2 mod 3 for k>2; all cases exceed 32. Contradiction.

All-small case: all odd top additive blocks <=64; strip actual ternary factors at exact cost, without assuming stability. At most two remaining blocks since 3eta>D. Their normalized product <=63^2=3969; for k+l>=5, Q>32*3^5=7776, so even a computation-free bound excludes. At k=l=2, Q=2755=5*19*29; no decomposition into at most two integers <=64 exists (the pair products 5*19=95, 5*29=145, 19*29=551 all exceed 64). Normalization cannot enlarge a factor. Thus the entire theorem is computation-free. The constant sufficient threshold is min(k,l)>=2 for a=4; combined with prior a=2,3 results this is a constant threshold on the verified domain 2<=a<=4, not a claim for all a.

Independent finite control (executed Python 3):
```python
from itertools import combinations_with_replacement
from math import prod
C=[0,1]+[0]*63
for n in range(2,65):
    C[n]=min([C[i]+C[n-i] for i in range(1,n)]+[C[i]+C[n//i] for i in range(2,n) if n%i==0])
def low(n,c): return 3**(100*c-154)<n**300
def norm(n):
    while n%3==0: n//=3
    return n
B=[n for n in range(5,65,2) if norm(n)!=1 and any(C[i]+C[n-i]==C[n] for i in range(1,n)) and low(n,C[n])]
assert B==[5,7,11,13,17,19,25,33,37,49,55]
assert sorted({norm(prod(t)) for j in range(1,3) for t in combinations_with_replacement(B,j) if low(prod(t),sum(C[i] for i in t))})==[5,7,11,13,17,19,25,35,37,49,55]
assert 3**946<32**300
assert 27*455<12288
```
Independent full ordinary DP (executed C++): vector c through 8265, c[1]=1; for n>=2 take min of n, c[i]+c[n-i] for 1<=i<=n/2 and c[i]+c[n/i] for divisors 2<=i<=sqrt(n). Outputs 2755:24; 8265:27; 7975:27; 8227:27. First two are matched r=0,1 on k=l=2; latter two k,l=(3,2),(2,3), r=0.

Stable complexity C_st(Q)=min_{r>=0}(C(3^r Q)-3r) equals 3(k+l)+12 because the ordinary proof covers every r. Not inferred from finite controls. At a=5, even as cutoff tends to infinity, residual 6epsilon=.643264... exceeds delta(5)=.60508..., so the smooth classification cannot follow from residual defect alone. This is an obstruction to this method, not a counterexample to the family formula. No general-a claim beyond the witness and defect bound.
