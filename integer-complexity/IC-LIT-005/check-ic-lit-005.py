from fractions import Fraction as F
from itertools import combinations, product
from time import perf_counter
from functools import lru_cache

@lru_cache(None)
def pow3(e): return 3**e

def v3(n):
    assert n>0
    k=0
    while n%3==0: n//=3; k+=1
    return k

def invert(terms, n, d):
    # Terms are (0/1 exponent vector, positive coefficient).
    # Rows stored in echelon form (pivot, row with pivot 1, right-hand side).
    bound=n.bit_length()
    sols=set()
    nodes=0
    initial=tuple((tuple(map(F,v)),c) for v,c in terms)
    def visit(rows):
        nonlocal nodes
        nodes+=1
        if len(rows)==d:
            x=[0]*d
            for p,r,b in reversed(rows):
                z=b-sum(r[j]*x[j] for j in range(p+1,d))
                if z.denominator!=1 or not 0<=z<=bound: return
                x[p]=int(z)
            if sum(c*pow3(sum(int(a)*b for a,b in zip(v,x))) for v,c in initial)==n:
                sols.add(tuple(x))
            return
        groups={}
        for v,c in initial:
            u=list(v); offset=F(0)
            for p,r,b in rows:
                f=u[p]
                if f:
                    u=[a-f*g for a,g in zip(u,r)]; offset+=f*b
            groups.setdefault(tuple(u),[]).append((offset,c))
        remain=n; active=[]
        for u,g in groups.items():
            off=min(t for t,c in g)
            if not any(u):
                for t,c in g:
                    if t.denominator!=1 or not 0<=t<=bound: return
                    remain-=c*pow3(int(t))
                continue
            a=0
            for t,c in g:
                gap=t-off
                if gap.denominator!=1 or gap>bound: return
                a+=c*pow3(int(gap))
            active.append((u,off+v3(a)))
        if remain<=0 or not active: return
        z=v3(remain)
        branches={(u,z-b) for u,b in active}
        branches.update((tuple(a-c for a,c in zip(u,v)),l-b)
                        for (u,b),(v,l) in combinations(active,2))
        unique=set()
        for u,b in branches:
            p=next(i for i,h in enumerate(u) if h)
            f=u[p]
            row=(p,tuple(a/f for a in u),b/f)
            unique.add(row)
        for new in unique:
            visit(tuple(sorted((*rows,new))))
    visit(())
    return sols,nodes

def evalp(terms,x):
    return sum(c*pow3(sum(a*b for a,b in zip(v,x))) for v,c in terms)

def two(a,b,c,h):
    return tuple((v,w) for v,w in zip(((1,1),(1,0),(0,1),(0,0)),(a,b,c,h)) if w)

def brute(terms,n,d):
    lim=0
    while pow3(lim+1)<=n: lim+=1
    count=0
    def xs(k,b,pre=()):
        if not k:
            yield pre
        else:
            for j in range(b+1): yield from xs(k-1,b-j,pre+(j,))
    result=set()
    for x in xs(d,lim):
        count+=1
        if evalp(terms,x)==n: result.add(x)
    return result,count

def window(terms,n):
    a,b,c,h=(dict(terms).get(v,0) for v in ((1,1),(1,0),(0,1),(0,0)))
    top=0
    while a*pow3(top+1)<=n: top+=1
    mix=a+b+c+h
    result=set(); visits=0
    for s in range(top+1):
        if mix*pow3(s)<n: continue
        visits+=1
        K=n-h-a*pow3(s)
        if K<=0: continue
        z=v3(K); bb=v3(b); cc=v3(c)
        trial={z-bb,cc+s-z}
        if (s+cc-bb)%2==0: trial.add((s+cc-bb)//2)
        for k in trial:
            if 0<=k<=s and b*pow3(k)+c*pow3(s-k)==K: result.add((k,s-k))
    return result,visits

def main():
    # Make exhaustive quadratic small corpus and exercise collisions and missing monomials.
    checked=0; node_max=0
    for a,b,c,h in product((1,3),(0,1,2,3),(0,1,2,3),(0,1,3)):
        if not(b or c): continue # rank must be two
        t=two(a,b,c,h)
        allpos={evalp(t,x) for x in product(range(5),repeat=2)}
        for n in allpos|{z+1 for z in allpos}|set(range(1,21)):
            res,vis=invert(t,n,2); ref,_=brute(t,n,2)
            assert res==ref,(t,n,res,ref)
            checked+=1; node_max=max(node_max,vis)
    # Degree three: nested chain, parallel factors and mixed branching.
    three=[
        (((1,1,1),1),((0,1,1),3),((0,0,1),1),((0,0,0),1)),
        tuple((v,1) for v in product(range(2),repeat=3)),
        (((1,1,1),3),((1,0,1),1),((0,1,1),2),((0,0,1),3),((0,0,0),1))]
    d3=0
    for t in three:
        vals={evalp(t,x) for x in product(range(4),repeat=3)}
        for n in vals|{v+1 for v in vals}:
            r,count=invert(t,n,3)
            expect,_=brute(t,n,3)
            assert r==expect,(t,n,r,expect)
            d3+=1
    # Check the augmented outer exponent directly, without a shift loop.
    shifted=tuple((v+(1,),c) for v,c in two(1,1,1,1))
    aug_n=0
    for x in product(range(5),repeat=3):
        n=evalp(shifted,x)
        actual,_=invert(shifted,n,3)
        expected,_=brute(shifted,n,3)
        assert actual==expected
        aug_n+=1
    print(f'{aug_n} augmented exact-set checks with external shift')
    t=two(1,1,1,1)
    batch=[]
    for i in range(12):
        # An exact template hit and a miss. f never vanishes mod 3.
        n=evalp(t,(20+i,41+2*i))
        batch.extend((n,n-1))
    start=perf_counter()
    answers=[invert(t,n,2) for n in batch]
    t1=perf_counter()-start
    start=perf_counter()
    baseline=[brute(t,n,2) for n in batch]
    t2=perf_counter()-start
    assert all(x[0]==y[0] for x,y in zip(answers,baseline))
    assert sum(bool(r) for r,v in answers)==12
    start=perf_counter()
    old=[window(t,n) for n in batch]
    t3=perf_counter()-start
    assert all(x[0]==y[0] for x,y in zip(answers,old))
    print(f'Existing fixed-sum valuation solver: {sum(v for r,v in old)} cells in {t3:.4f}s')
    print(f'{checked} quadratic exact-set checks; peak {node_max} nodes; {d3} cubic exact-set checks')
    print(f'24 queries (12 hits): {sum(v for r,v in answers)} valuation nodes in {t1:.4f}s; '
          f'{sum(v for r,v in baseline)} unrestricted tuples in {t2:.4f}s')
if __name__=='__main__': main()

