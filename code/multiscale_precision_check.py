from itertools import product
from math import inf

def vp(n,p):
    if not n: return inf
    a=0
    while n%p==0: n//=p; a+=1
    return a

def states(p,k,B):
    rows=[set() for _ in range(B+1)]
    rows[1].add((1,0,k)); seen=set(rows[1]); best={}
    for L in range(2,B+1):
        cur=set()
        for i in range(1,L//2+1):
            for n,r,d in rows[i]:
                for m,s,e in rows[L-i]:
                    D=min(d,e); N=n+m
                    cur.add((N,min(vp(N,p),D),D))
                    if n>1 and m>1:
                        cur.add((n*m,r+s,min(d+s,r+e)))
        rows[L]=cur-seen; seen.update(rows[L])
        for n,r,d in rows[L]:
            if r: best[r]=min(best.get(r,inf),L)
    return rows,best

def test_grid():
    trees={1:[None]}
    def evaluate(t,x):
        if t is None:return next(x)
        a=evaluate(t[1],x);b=evaluate(t[2],x)
        return a+b if t[0]=='+' else a*b
    def recurrence(t,p,k):
        if t is None:return (1,0,k)
        n,r,d=recurrence(t[1],p,k);m,s,e=recurrence(t[2],p,k)
        if t[0]=='+':return (n+m,min(vp(n+m,p),d,e),min(d,e))
        return (n*m,r+s,min(d+s,r+e))
    count=0
    for L in range(1,7):
        if L>1:trees[L]=[(op,a,b) for i in range(1,L) for a in trees[i] for b in trees[L-i] for op in ('+','*')]
        for t in trees[L]:
            for p,k in [(2,1),(2,2),(3,2),(5,3)]:
                vals=[evaluate(t,iter(1+p**k*z for z in bits)) for bits in product((0,1),repeat=L)]
                rr=min(vp(v,p) for v in vals);dd=min(vp(v-vals[0],p) for v in vals)
                assert recurrence(t,p,k)==(vals[0],rr,dd)
                count+=1
    print('Boolean-grid comparisons:',count)

if __name__=='__main__':
    test_grid()
    for p,k,B in [(5,1,10),(5,2,20),(5,3,30),(2,2,8),(2,3,12),(7,2,24)]:
        rows, best=states(p,k,B)
        assert all(l>=r*({2:2,5:5,7:6}[p]) for r,l in best.items())
        print('p,k,budget,states,precision-cost:',p,k,B,sum(map(len,rows)),sorted(best.items()))
