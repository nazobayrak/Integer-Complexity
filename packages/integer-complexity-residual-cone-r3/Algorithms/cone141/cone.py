"""Exact divisor-cone lower bounds. No historical anchors or claimed archive rows."""
import sys,math,time,json
from collections import Counter
from functools import cache
from itertools import product
from bisect import bisect_left,bisect_right
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from tables import maximum
K=282
INF=K+1
Q=((1<<141)-1)//7
class Tables:
    refine = None  # Optional additional unrestricted bound, before memoizing.
    def __init__(self,mods=None,catalog=True):
        self.M=[maximum(i) for i in range(K+1)];self.p3=[3**i for i in range(K+1)];self.C=Path('small.bin').read_bytes();assert len(self.C)==2000001
        self.core={}
        if catalog:
            for l in open('catalog.dat'):
                n,c=map(int,l.split());self.core[n]=c
        self.res={}
        for l in open('residues.dat'):
            m,t,r,*v=map(int,l.split())
            if mods is not None and m not in mods:continue
            if m not in self.res:self.res[m]=[[[0]*(K+1) for _ in range(m)] for k in range(3)]
            for k in range(3):self.res[m][k][r][t]=v[k]
        self.cat=catalog
    @cache
    def growth(self,n):return bisect_left(self.M,n)
    @cache
    def low(self,n,k=0):
        if n==1:return 1 if k==0 else INF
        if k==0 and n<len(self.C):return self.C[n]
        g=self.growth(n)
        if self.cat:
            # Catalogue theorem: all optimal expressions of defect <=3 covered.
            # Stripped-core price is a lower bound, not a witness.
            v=n;z=0
            while v%3==0:v//=3;z+=3
            if v==1:g=max(g,z)
            else:g=max(g,min(INF,bisect_right(self.p3,n**3)+3,z+self.core.get(v,INF)))
        for m,T in self.res.items():
            if g>K:break
            a=T[k][n%m]
            if a[g]<n:g=bisect_left(a,n,g+1)
        if k == 0 and self.refine is not None:
            g = self.refine(n, g)
        return g
    @cache
    def width(self,n,t):
        if t<2:return 0
        w=0
        for i in range(1,t):
            if 2*self.M[t-i]<n:break
            if self.M[i]+self.M[t-i]>=n:w=min(self.M[i],n//2)
        return w
    def sums(self,n,h,low):
        w=self.width(n,h-1)
        if w>=len(self.C):return None
        return [(a,n-a,int(self.C[a])+low(n-a)) for a in range(1,w+1) if self.C[a]+low(n-a)<h]

def divisors(fs):
    return sorted(math.prod(v) for v in product(*(tuple(p**i for i in range(e+1)) for p,e in Counter(fs).items())))

def cone(T,n,fs,h):
    ds=divisors(fs);D=set(ds);L={1:1};A={};P={};stats=Counter()
    def low(x):return L.get(x,T.low(x))
    for d in ds[1:]:
        cap=h-T.low(n//d) if d!=n else h
        cap=max(T.low(d),cap)
        # All proper unordered product splits are covered using earlier cone rows.
        vals=[]
        for a in ds[1:]:
            if a*a>d:break
            if d%a==0:vals.append((low(a)+low(d//a),a));stats['product_pairs']+=1
        P[d]=min([INF]+[v for v,a in vals]);P[d]=max(P[d],T.low(d,2))
        if d<len(T.C):
            L[d]=T.C[d];A[d]=min(T.C[a]+T.C[d-a] for a in range(1,d//2+1)) if d<513 else max(L[d],T.low(d,1));continue
        g=max(T.low(d),T.low(d,1))
        # Ascend one leaf at a time. If budget h-1 cannot be excluded,
        # the last established bound is retained, not an asserted upper bound.
        while g<cap:
            s=T.sums(d,g+1,low);stats['add_tests']+=1
            if s is None or s:break
            g+=1
        A[d]=g;L[d]=max(T.low(d),min(A[d],P[d]))
    prod_open=[(a,n//a,low(a),low(n//a)) for a in ds[1:] if a*a<=n and low(a)+low(n//a)<h]
    add_open=T.sums(n,h,low)
    return {'n':n,'goal':h,'divisors':len(ds),'baseline':T.low(n),'add_lower':A[n],'product_lower':P[n],'unrestricted_lower':L[n],'add_open':add_open,'product_open':prod_open,'stats':dict(stats),'labels':[[d,L[d],A[d],P[d]] for d in ds[1:]]}
if __name__=='__main__':
    t=time.monotonic();T=Tables();print('tables loaded',time.monotonic()-t,flush=True);data=[]
    for n,fs in json.load(open('factors.json')).items():
        n=int(n);r=cone(T,n,fs,274 if n==Q-1 else 273);data.append(r);print({k:v for k,v in r.items() if k not in ('labels','add_open','product_open')},'add open',len(r['add_open']),'product open',len(r['product_open']),flush=True)
    Path('cone.json').write_text(json.dumps(data,indent=2));print('total',time.monotonic()-t,flush=True)
