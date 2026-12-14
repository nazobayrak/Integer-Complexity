# S39: cutoff nine and odd-target monomial constraint

Baseline 96d3663001e0caebeefa0e720fe8ad7685364a7c, integer-complexity/adaptive-digit-expansion-bound. For n=3^200-2^200, s3(n)=291. At budget 605 the following exact replay excludes every tuple, hence C(n)>=606. No claim about dyadic complexity.

Collapse optimal subtrees <=9, normalize 4,6,8,9 into products of 2 and 3 at exact costs 4,5,6,6 (growth lower bound rounded up); 5 and 7 cost 5 and 6 (small DP). Unit addition charge q=1-3log_3(10/9); nonunit charge r>=3log_3(8/5) since xy>=2(x+y-2). All positive atom defects >0.1, q>0.5, trial defect <5.01 (baseline exact k>=16 inequality). Thus total nonternary atoms <=50 and additions <=10. Cutoff seven uses q=1-3log_3(8/7). Exact charge test below. M is max digit sum over all submonomials. At cutoff seven 1895 affordable tuples, 20 survive; cutoff nine 1739 affordable, 3 survive (11,0,0,5),(12,0,0,5),(13,0,0,5). Caps 640 and 320. Replacing one unit charge by r is unaffordable for each; more nonunit charges only worsen it.

For unit-only additions, formal term count T is 1 at atoms, multiplies at products and increments at unit additions. T<=2^A. If any addition has an addition descendant, choose such an outer addition with j>=1 descendant additions: its term count <=2^j+1 <=3*2^(j-1), i.e. <=3/4 of its local 2^(j+1) cap. This ratio persists up products and up unit additions: for a child with k>=2 additions, (3/4*2^k+1)/2^(k+1)<=3/4. Thus nested case T<=24 for A=5 and M=10, giving <=240. Otherwise additions are independent binomials and expression is 2^i3^j product(1+2^p_l 3^q_l). Odd n forces i=0. Sum p_l=u; sum of digit sums of 32 subset monomials bounds digit sum after carries. Exhaust unordered partitions into five slots: counts 37,47,57 and maxima 176,184,189 for u=11,12,13. Thus all cases excluded. General rule applies to odd targets with v=w=0; not an expression existence test.

Exact replay (Python 3):
```python
from functools import lru_cache
from itertools import combinations_with_replacement
def ds(n):
    s=0
    while n:
        s+=n%3
        n//=3
    return s
@lru_cache(None)
def M(u,v,w):
    return max(ds(2**i*5**j*7**k) for i in range(u+1) for j in range(v+1) for k in range(w+1))
n=3**200-2**200
b=605
assert ds(n)==291
def ok(u,v,w,a,h,T):
    c=2*u+5*v+6*w+a
    p=(2**u*5**v*7**w)**3*T**(3*a)*5**(3*h)
    q=n**3*(T-1)**(3*a)*8**(3*h)
    return p*3**max(b-c,0)>=q*3**max(c-b,0)
for T in [8,10]:
    rows=[]; states=0; cap=0
    for u in range(51):
        for v in range(51-u):
            for w in range(51-u-v):
                if not ok(u,v,w,0,0,T): continue
                for a in range(11):
                    if not ok(u,v,w,a,0,T): break
                    states+=1
                    m=M(u,v,w)*2**a
                    cap=max(cap,m)
                    if m>=291: rows.append((u,v,w,a))
    assert (states,cap,len(rows))==({8:(1895,640,20),10:(1739,320,3)}[T])
assert rows==[(11,0,0,5),(12,0,0,5),(13,0,0,5)]
for u,count,best in [(11,37,176),(12,47,184),(13,57,189)]:
    assert not ok(u,0,0,4,1,10)
    assert M(u,0,0)==10
    vals=[]
    for p in combinations_with_replacement(range(u+1),5):
        if sum(p)==u:
            vals.append(sum(ds(2**sum(p[i] for i in range(5) if mask>>i&1)) for mask in range(32)))
    assert (len(vals),max(vals))==(count,best)
    assert max(24*M(u,0,0),max(vals))<291
```
Coverage is exact for this target; no matched 3500-integer corpus replay or timing claim in this track.
