"""Conditional minimum-counterexample root screen (separate from unconditional v3).
All smaller pure powers are assumed exact. A root rejection is conditional on that
assumption; factored branches also require independently certified prime factors.
"""
import argparse,json,tempfile,sys,time
from pathlib import Path
from functools import cache
from math import isqrt,prod,gcd
from bisect import bisect_left
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from tables import maximum
from bounds import Residues
from pivot import Pivot,full_distance

def small_table(N):
    C=[0,1]+[0]*(N-1)
    for n in range(2,N+1):
        C[n]=min(C[i]+C[n-i] for i in range(1,n//2+1))
        for i in range(2,isqrt(n)+1):
            if n%i==0:C[n]=min(C[n],C[i]+C[n//i])
    return C

class Frontier:
    def __init__(self,k,e,work):
        self.k=k;self.e=e;self.N=1<<k;self.t=2*k-e;self.M=[maximum(i) for i in range(self.t+2)];self.C=small_table(2000);self.R=Residues(self.t,work);self.H=[1<<j for j in range(1,k)]
    @cache
    def upper(self,n):
        if n<len(self.C):return self.C[n]
        # Positive Horner constructions with exact small prefix; omit zero digits.
        best=10**9
        for b in (2,3,4,5):
            q=n;c=0
            while q>=len(self.C):q,r=divmod(q,b);c+=self.C[b]+self.C[r]
            best=min(best,c+self.C[q])
        return best
    @cache
    def anchor(self,n):
        ans=0
        for u in range(1,17):
            j=bisect_left(self.H,u*n)
            if j<len(self.H):
                H=self.H[j];ans=max(ans,2*(j+1)-(self.C[u] if u>1 else 0)-self.upper(H-u*n))
        return ans
    def low(self,n):return max(self.C[n] if n<len(self.C) else 0,bisect_left(self.M,n),self.R.lower(n))
    def exteriors(self):
        w=0
        for i in range(1,self.t):
            if 2*self.M[self.t-i]<self.N:break
            if self.M[i]+self.M[self.t-i]>=self.N:w=self.M[i]
        if w>=len(self.C):raise ValueError('small exterior table insufficient')
        return [a for a in range(1,w+1) if self.N-a<=self.M[self.t-self.C[a]]]
    @cache
    def edge(self,f):return max(self.low(f),self.R.lower(f,1),self.anchor(f))
    def cap(self,A,f):
        # Every optimal displayed factor must obey each allowed exact division.
        # F/2^j=1 is omitted in the other nonempty product.
        cap=10**9;j=1
        while A%(1<<j)==0 and f%(1<<j)==0 and j<self.k:
            q=1<<j;z=f//q;u=0 if z==1 else self.upper(z)
            cap=min(cap,u+2*j-self.e-self.C[A]+self.C[A//q]);j+=1
        return cap
    def screen(self,A,fs):
        B=self.N-A;H=self.t+1-self.C[A]
        if prod(fs)!=B or min(fs)<2:raise ValueError('invalid factor product')
        g=Pivot(B,fs);INF=10**7
        w0={f:max(self.low(f),self.R.lower(f,1)) for f in g.ds[1:-1]};w1={f:max(w,self.anchor(f)) for f,w in w0.items()};w2={f:(INF if w>self.cap(A,f) else w) for f,w in w1.items()}
        d0,_=g.solve(w0.__getitem__);d1,_=g.solve(w1.__getitem__);d2,_=g.solve(w2.__getitem__)
        assert d2==full_distance(B,fs,w2.__getitem__)[0]
        # Every prefix and suffix of a path is also a displayed subproduct.
        # Reject a suffix only when even its minimum lower cost violates its cap.
        suffix={1:0};suffix_prunes=0
        for d,es in g.edges.items():
            v=min((w2[f]+suffix[d//f] for f in es if w2[f]<INF),default=INF)
            if v>self.cap(A,d):v=INF;suffix_prunes+=1
            suffix[d]=min(v,INF)
        pref={B:0};prefix_prunes=0
        for d in reversed(g.ds[1:]):
            if d not in pref or suffix[d]>=INF:continue
            for f in g.edges[d]:
                q=d//f
                if w2[f]>=INF or suffix[q]>=INF:continue
                v=pref[d]+w2[f]
                if v>self.cap(A,B//q):prefix_prunes+=1;continue
                pref[q]=min(pref.get(q,INF),v)
        d3=max(d2,pref.get(1,INF))
        return dict(A=A,budget=H-1,base=d0,anchor=d1,descent=d2,group_descent=d3,removed_factor_labels=sum(w2[f]>=INF for f in w2),suffix_prunes=suffix_prunes,prefix_prunes=prefix_prunes,excluded=d3>=H)

@cache
def certify(p):
    # Exact Pocklington certificate check; sympy only proposes factors.
    if p<1000000:return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
    import sympy
    if not sympy.isprime(p):return False
    F=1
    for q,e in sympy.factorint(p-1,limit=100000).items():
        q=int(q)
        if not certify(q):continue
        if any(pow(a,p-1,p)==1 and gcd(pow(a,(p-1)//q,p)-1,p)==1 for a in range(2,80)):F*=q**e
        if F*F>p and (p-1)%F==0:return True
    return False

def main():
    p=argparse.ArgumentParser();p.add_argument('k',type=int);p.add_argument('--saving',type=int,default=1);p.add_argument('--factors',type=Path);p.add_argument('--out',type=Path,required=True);a=p.parse_args();assert 10<=a.k<=140 and 1<=a.saving<2*a.k
    with tempfile.TemporaryDirectory() as tmp:
        f=Frontier(a.k,a.saving,Path(tmp));A=f.exteriors();remaining=[x for x in A if f.R.lower(f.N-x,2)<=f.t-f.C[x]];result={'k':a.k,'saving':a.saving,'assumption':f'all pure exponents below {a.k} exact, optimal first-failure flattened root','exteriors':A,'modular_remaining':remaining,'factor_screens':[]}
        if a.factors:
            for row in map(json.loads,a.factors.read_text().splitlines()):
                k,x,fac=row
                if k!=a.k or x not in remaining:continue
                fs=[p for p,e,_ in fac for i in range(e)]
                if prod(e+1 for _,e,_ in fac)>2048:
                    result['factor_screens'].append({'A':x,'status':'divisor-limit'});continue
                if prod(fs)!=f.N-x or not all(certify(p) for p in set(fs)):
                    result['factor_screens'].append({'A':x,'status':'uncertified'});continue
                result['factor_screens'].append(dict(status='prime-certified',**f.screen(x,fs)))
        a.out.write_text(json.dumps(result,indent=2)+'\n');print('initial',len(A),'modular remaining',len(remaining),'factor screens',result['factor_screens'],flush=True)
if __name__=='__main__':main()
