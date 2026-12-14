# IC S57: exact stable mixed shifted ternary products

Pinned source: bbdbe2b06749dc90a818e6aebf6395a1750706d3, integer-complexity/defect-228-inverse-without-full-factorization/README.md. Published cross-check: https://arxiv.org/pdf/1207.4841 (Altman–Zelinsky, Theorem 1.6). Only Selfridge's growth bound is needed below.

Theorem: for k,l>=2 and r>=0, C(3^r(1+2*3^k)(1+4*3^l))=3(r+k+l)+8. The upper bound is the displayed expression. A trial one lower has defect < D=7-3log_3(8)<1.33. Flatten the top multiplication of an optimal expression into optimal additive-root blocks; no multiplicative 1 occurs. Defects sum exactly. For an optimal sum x+y, x<=y, defect=C(x)+delta(y)-3log_3(1+x/y). For x=1,y>=4 this exceeds .390; x=2,y>=3 exceeds .605; x>=3 exceeds 1.107. Hence defect <.35 implies only blocks 2,3,4, and the number is 2^a3^b with a<=3, with exact cost 2a+3b. This also follows from the published list.

If an additive block F>128 occurs, x>=4 is impossible by C(x)>=4 and ratio<=2; x=2,3 is impossible since y>=126 and the defect exceeds 1.33. Thus F=1+y, y>=128. The combined defect of the outer multiplier W (empty allowed at zero cost) and y is < D-1+3log_3(129/128)<.343. The elementary classification gives W=2^a3^b, y=2^c3^d, a+c<=3. Oddness forces a=0 and c>=1; size forces d>=1. Thus b=r and Q=N/3^r satisfies (Q-1)/3^v3(Q-1)=2^c<=8. For k<l the normalized coefficient is 2+4*3^(l-k)+8*3^l; for l<k it is 4+2*3^(k-l)+8*3^k; for k=l it is 2+8*3^(k-1), with valuations k,l,k+1 respectively. All exceed 8. No large block survives.

All-small case: every block is odd. Strip pure powers of 3 at their exact cost; this is a statement about actual optimal product blocks, not assumed stability. Each remaining block is >=5 and has defect >.390 by the additive inequality, so at most three remain. Exact DP through 128 and the strict rational ceiling 133/100 enumerate all eligible odd non-power-of-3 additive-root blocks: 5,7,13,17,19,25,37,55,73,109. Enumerating multisets of one to three such blocks and retaining total defect <133/100 gives normalized q:cost pairs (5,5),(7,6),(13,8),(17,9),(19,9),(25,10),(35,11),(37,11),(55,12),(73,13),(109,14). Empty multiset gives q=1. All q<=109, whereas target Q>=19*37=703. This proves all k,l>=2 uniformly in r; no exceptions, no stability assumption, no dyadic inference.

Exact replay (Python 3; executed independently in session, same recurrence and output):
```python
from itertools import combinations_with_replacement
from math import prod
C=[0,1]+[0]*127
for n in range(2,129):
    C[n]=min([C[a]+C[n-a] for a in range(1,n)]+[C[a]+C[n//a] for a in range(2,n) if n%a==0])
def norm(n):
    e=0
    while n%3==0:
        n//=3
        e+=1
    return n,e
def low(n,c):
    return 100*c<133 or 3**(100*c-133)<n**300
B=[n for n in range(5,129,2) if norm(n)[0]!=1 and any(C[a]+C[n-a]==C[n] for a in range(1,n)) and low(n,C[n])]
assert B==[5,7,13,17,19,25,37,55,73,109]
D={}
for j in range(1,4):
    for t in combinations_with_replacement(B,j):
        n=prod(t); c=sum(C[a] for a in t)
        if low(n,c):
            q,e=norm(n)
            D[q]=min(D.get(q,999),c-3*e)
assert sorted(D.items())==[(5,5),(7,6),(13,8),(17,9),(19,9),(25,10),(35,11),(37,11),(55,12),(73,13),(109,14)]
assert all((1+2*3**k)*(1+4*3**l) not in D for k in range(2,10) for l in range(2,10) if k+l<=11)
```
Finite controls: all 36 ordered pairs k,l>=2 with k+l<=11 were checked against the normalized catalogue; these are not independent full-target DP controls. The all-small catalogue itself is exact and independent of r. No other research lane modified.
