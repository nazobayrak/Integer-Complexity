from functools import lru_cache
from math import gcd
from itertools import product

def val(t):
    if t==1:return 1
    op,a,b=t
    return val(a)+val(b) if op=='+' else val(a)*val(b)
def vp(n,p):
    assert n>0
    k=0
    while n%p==0:n//=p;k+=1
    return k
@lru_cache(None)
def trees(l):
    if l==1:return (1,)
    out=[]
    for i in range(1,l):
      for a,b in product(trees(i),trees(l-i)):
       if i>l-i or (i==l-i and repr(a)>repr(b)):continue
       out.append(('+',a,b))
       if val(a)>1 and val(b)>1:out.append(('*',a,b))
    return tuple(out)
@lru_cache(None)
def robust(t,p):
    if t==1:return 0
    op,a,b=t;x,y=val(a),val(b)
    if op=='*':return robust(a,p)+robust(b,p)
    if (x+y)%p:return 0
    if x%p:return 1
    return min(robust(a,p),robust(b,p))
@lru_cache(None)
def evals(t,p):
    if t==1:return frozenset((1,1+p))
    op,a,b=t
    return frozenset(x+y if op=='+' else x*y for x,y in product(evals(a,p),evals(b,p)))
@lru_cache(None)
def canonical(t):
    if t==1:return False
    op,a,b=t
    return (val(t) in (2,3) and op=='+') or (op=='*' and canonical(a) and canonical(b))
if __name__=='__main__':
    total=0; best={}; examples={}
    for l in range(1,11):
      ts=trees(l);total+=len(ts)
      for t in ts:
        for p in (2,3,5,7):
          assert vp(gcd(*evals(t,p)),p)==robust(t,p),(t,p)
        r,s=robust(t,2),robust(t,3);q=l-2*r-3*s
        assert q>=0 and (q==0)==canonical(t),(t,q)
        if t!=1 and t[0]=='+' and q>0:
          assert l<=2*q+6
          if l>best.get(q,0):best[q]=l;examples[q]=(val(t),r,s,repr(t))
      print(l,len(ts))
    print('total',total,'prime comparisons',4*total)
    print('max additive atom leaf counts by slack',best)
    for q in sorted(examples):print(q,examples[q])

# Exact state DP for the gap theorem; does not rely on tree enumeration.
# State=(ordinary value, robust 2-exponent, robust 3-exponent).
def state_dp(limit):
    states=[set() for _ in range(limit+1)]
    sums=[set() for _ in range(limit+1)]
    states[1].add((1,0,0))
    def sum_r(x,y,r,s,p):
        if (x+y)%p:return 0
        if x%p:return 1
        return min(r,s)
    for l in range(2,limit+1):
        for i in range(1,l//2+1):
            for (x,r,s),(y,u,v) in product(states[i],states[l-i]):
                sums[l].add((x+y,sum_r(x,y,r,u,2),sum_r(x,y,s,v,3)))
                if x>1 and y>1:states[l].add((x*y,r+u,s+v))
        states[l].update(sums[l])
    return states,sums

def audit_gap():
    states,sums=state_dp(14)
    expected={1:{(6,6,1,1)},2:{(4,4,1,0)},3:{(10,12,2,1)},4:{(7,9,0,1),(8,8,2,0),(9,12,1,1),(12,18,1,2)}}
    for q,expect in expected.items():
        got={(l,n,r,s) for l in range(2,2*q+7) for n,r,s in sums[l] if l-2*r-3*s==q}
        assert got==expect,(q,got,expect)
        optimal={(l,n,r,s) for l,n,r,s in got if not any(n==v for j in range(1,l) for v,_,_ in states[j])}
        assert optimal==({(4,4,1,0)} if q==2 else set())
        print("optimal additive states",q,sorted(optimal))
        print('gap',q,sorted(got))
    print('state counts',[(i,len(states[i]),len(sums[i])) for i in range(1,15)])

if __name__=='__main__':audit_gap()
