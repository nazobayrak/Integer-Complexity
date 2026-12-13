"""Budgeted, batch-targeted affine atom extension through defect 3.99.
This is a coverage method; no claim that all generated candidates are atoms.
"""
import sys,subprocess,time,json,tempfile
from pathlib import Path
from fractions import Fraction
from math import prod
from itertools import product
from collections import Counter
from bisect import bisect_left
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from mixed import catalogue,ceil_root
from tables import maximum
from widebase import eligible

def guard(n,t):return 50*t<=399 or 3**(50*t-399)<=n**150

def small_dp(S=512):
    C=[0]+list(range(1,S+1))
    for n in range(2,S+1):
        C[n]=min(C[a]+C[n-a] for a in range(1,n//2+1))
        for a in range(2,int(n**.5)+1):
            if n%a==0:C[n]=min(C[n],C[a]+C[n//a])
    return C

def mincost(n,t,c):
    z=n**3;e=2*c-t
    if e>=0:z*=3**e
    else:
        d=3**(-e);z=(z+d-1)//d
    return ceil_root(z,6)

def query(targets,prices,work):
    assert targets and all(guard(n,t) for n,t in targets)
    K=max(t-2 for n,t in targets);ref=min(targets,key=lambda nt:Fraction(nt[0]**3,3**nt[1]))
    cuts=[mincost(*ref,c) for c in range(K+1)];rows=[(n,c) for n,c in prices.items() if c<=K]
    inp=work/'ext-input';exe=work/'ext';subprocess.run(['g++','-O3','-std=c++17',Path(__file__).with_suffix('.cpp'),'-o',exe,'-lgmpxx','-lgmp'],check=True)
    with inp.open('w') as f:
        print(K,len(targets),len(rows),file=f);print(*(n for n,t in targets),file=f);print(*cuts,file=f)
        for n,c in rows:print(n,c,file=f)
    start=time.monotonic()
    with inp.open() as f:r=subprocess.run([exe],stdin=f,capture_output=True,text=True,check=True)
    hits=[{} for _ in targets];C=small_dp()
    for line in r.stdout.splitlines():
        i,f,c=map(int,line.split());n,t=targets[i]
        if c<=t-2 and eligible(n,t,f,c):hits[i][f]=c
    for i,(n,t) in enumerate(targets):
        for f in range(2,min(512,n//2)+1):
            c=C[f]
            if n%f==0 and c<=t-2 and eligible(n,t,f,c):hits[i][f]=c
    return hits,{'scan_seconds':time.monotonic()-start,'scan_counts':r.stderr.strip(),'base_reps':len(rows)}

def inverse_hits(n,t,fs,prices):
    # Independent incidence reference: factorization enumerates all proper divisors;
    # inverse affine equation f-a=v*3^j queries the representative dictionary.
    C=small_dp();out={}
    for exps in product(*(tuple(p**j for j in range(e+1)) for p,e in Counter(fs).items())):
        f=prod(exps)
        if not 2<=f<=n//2:continue
        if f<=512:c=C[f]
        else:
            c=t+1
            for a in range(1,7):
                b=f-a;z=0
                while True:
                    if b in prices and (b>1 or z>0):c=min(c,C[a]+prices[b]+3*z)
                    if b%3:break
                    b//=3;z+=1
        if c<=t-2 and eligible(n,t,f,c):out[f]=c
    return out

def main():
    data=json.loads(Path(sys.argv[1]).read_text());rows=[r for r in data['rows'] if r[2] in ('factor','pivot') and guard(r[0],r[1]-1)];targets=[(r[0],r[1]-1) for r in rows];start=time.monotonic();_,prices,_=catalogue(2*data['k'],3,1);setup=time.monotonic()-start
    with tempfile.TemporaryDirectory() as d:hits,stats=query(targets,prices,Path(d))
    checks=[]
    for r,h in zip(rows,hits):
        n,b,m,*fs=r;expected=inverse_hits(n,b-1,fs,prices);assert h==expected,(n,h,expected);checks.append({'n':n,'h':b,'hits':len(h),'all_divisors':prod(e+1 for e in Counter(fs).values())-2})
    print(json.dumps({'setup_seconds':setup,**stats,'checks':checks},indent=2))
if __name__=='__main__':main()

# Independent Python replay of the batch: traverse by representative cost,
# then shift, then correction. No native scanner or prime data is used.
def reference_query(targets,prices):
    assert all(guard(n,t) for n,t in targets)
    K=max(t-2 for n,t in targets);maxf=max(n//2 for n,t in targets);P=prod(n for n,t in targets)
    cuts=[min(mincost(n,t,c) for n,t in targets) for c in range(K+1)]
    groups=[[] for _ in range(K+1)]
    for v,c in prices.items():
        if c<=K:groups[c].append(v)
    for g in groups:g.sort()
    hits=[{} for _ in targets];C=small_dp();p3=[3**j for j in range(K//3+1)]
    for b,vs in enumerate(groups):
        if not vs:continue
        for j,scale in enumerate(p3):
            if b+3*j+1>K:break
            if b+3*j<2:continue
            for a in range(1,7):
                c=b+3*j+C[a]
                if c>K:continue
                low=max(cuts[c],513,2*a);lo=bisect_left(vs,(low-a+scale-1)//scale);hi=bisect_left(vs,(maxf-a)//scale+1)
                for v in vs[lo:hi]:
                    f=v*scale+a
                    if P%f:continue
                    for i,(n,t) in enumerate(targets):
                        if f<=n//2 and c<=t-2 and n%f==0 and eligible(n,t,f,c):hits[i][f]=min(c,hits[i].get(f,c))
    for i,(n,t) in enumerate(targets):
        for f in range(2,min(512,n//2)+1):
            if n%f==0 and C[f]<=t-2 and eligible(n,t,f,C[f]):hits[i][f]=C[f]
    return hits

class InverseBound:
    """Unconditional additive-root lower bound from inverse affine families."""
    def __init__(self,prices,limit,roots,reference=False):
        self.prices=prices;self.limit=limit;self.roots=roots;self.reference=reference;self.cut={};self.C=small_dp(6)
    def native_cuts(self,work):
        exe=work/'cut5';src=Path(__file__).with_name('cut5.cpp')
        subprocess.run(['g++','-O3','-std=c++17',src,'-o',exe,'-lgmpxx','-lgmp'],check=True)
        rows=list(map(int,subprocess.check_output([exe,str(self.limit)],text=True).split()))
        assert len(rows)==self.limit+1
        self.cut=dict(enumerate(rows))
    def lower(self,f):
        if f<=512:return 0
        g=bisect_left(self.roots,f);t=min(self.limit,g+3)
        if self.reference:
            cube=f**300
            while t>0 and 100*t>399 and 3**(100*t-399)>cube:t-=1
        else:
            while t>0 and 100*t>399:
                if t not in self.cut:self.cut[t]=ceil_root(3**(100*t-399),300)
                if f>=self.cut[t]:break
                t-=1
        best=t+1
        for a in range(1,7):
            b=f-a;z=0
            while True:
                c=self.prices.get(b)
                if c is not None:best=min(best,self.C[a]+c+3*z)
                if b%3:break
                b//=3;z+=1
        return best
