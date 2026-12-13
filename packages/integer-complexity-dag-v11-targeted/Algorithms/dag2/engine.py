"""Hybrid proof search with exact low-defect atom incidence and live factor fallback."""
from pathlib import Path
from math import gcd,prod
from bisect import bisect_left
from functools import cache
from fractions import Fraction
from collections import Counter
import sys,json,time,subprocess,tempfile,argparse
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from mixed import catalogue,ceil_root
from tables import maximum,write_tables
S=2_000_000

def need(ok,msg):
    if not ok:raise ValueError(msg)

def eligible(n,t,f,c):
    # 2*(c-3 log_3 f) <= t-3 log_3 n, with no logarithms.
    e=2*c-t
    return n**3*3**e<=f**6 if e>=0 else n**3<=f**6*3**(-e)

class AtomTree:
    def __init__(self,atoms,block=24,budgeted=False):
        self.budgeted=budgeted
        self.atoms=sorted(atoms,key=lambda fc: Fraction(3**fc[1],fc[0]**3)) if budgeted else atoms
        atoms=self.atoms
        def build(l,r):
            if r-l<=block:return (l,r,prod(f for f,c in atoms[l:r]),min(f for f,c in atoms[l:r]),None,None)
            a,b=build(l,(l+r)//2),build((l+r)//2,r)
            return (l,r,a[2]*b[2],min(a[3],b[3]),a,b)
        self.root=build(0,len(atoms))
    def hits(self,n,stats,t=None):
        end=len(self.atoms)
        if self.budgeted:
            # Eligible factors form an exact defect-ordered prefix. Binary
            # search once; do not compute the gcd of excluded suffix blocks.
            lo,hi=0,end
            while lo<hi:
                mid=(lo+hi)//2
                if eligible(n,t,*self.atoms[mid]):lo=mid+1
                else:hi=mid
            end=lo
        def visit(node,g):
            l,r,p,m,a,b=node
            if l>=end:
                stats['defect_block_prunes']+=1;return
            if m>n//2:return
            if r<=end:
                stats['gcd_tests']+=1;g=gcd(g,p)
                if g<m:return
            if a is None:
                for f,c in self.atoms[l:min(r,end)]:
                    if f>min(g,n//2):continue
                    stats['atom_mods']+=1
                    if g%f==0:yield f,c
            else:
                yield from visit(a,g);yield from visit(b,g)
        yield from visit(self.root,n)

class Context:
    def __init__(self,k,work,mode='hybrid',scan=False,budgeted=False):
        self.k=k;self.limit=2*k;self.M=[maximum(i) for i in range(self.limit+1)]
        self.mode=mode;self.scan=scan;self.budgeted=budgeted;self.stats=Counter();start=time.monotonic()
        write_tables(work,self.limit);(work/'large.dat').write_text('')
        subprocess.run(['g++','-O3','-std=c++17',ROOT/'dag2/small.cpp','-o',work/'small'],check=True)
        self.small=subprocess.check_output([work/'small'],cwd=work);need(len(self.small)==S+1,'small table')
        self.core={int(n):int(c) for n,c in (line.split() for line in (work/'catalog.dat').read_text().splitlines())}
        self.cut=[ceil_root(3**max(0,i-6),3) for i in range(self.limit+1)]
        self.roots=[int(b) for a,b in (l.split() for l in (work/'bounds').read_text().splitlines())]
        if mode!='factor':
            _,_,self.atoms=catalogue(self.limit,3,1);self.tree=AtomTree(self.atoms,budgeted=budgeted);self.stats['catalogue_atoms']=len(self.atoms)
        self.stats['setup_seconds']=round(time.monotonic()-start,4)
    @cache
    def base(self,n):
        if n<=S:return self.small[n]
        c=min(self.limit,bisect_left(self.roots,n)+3);z=0;u=n
        while u%3==0:u//=3;z+=3
        if u==1:return z
        return max(bisect_left(self.M,n),min(c,z+self.core.get(u,self.limit+1)))
    def width(self,n,t):
        if t<2:return 0
        w=0
        for i in range(1,t):
            if 2*self.M[t-i]<n:break
            if self.M[i]+self.M[t-i]>=n:w=self.M[i]
        w=min(w,n//2);need(w<=S,'small table insufficient');return w
    def atom_cover(self,n,t):return 0<=t<=self.limit and n>=self.cut[t]
    @cache
    def atom_hits(self,n,t=None):
        if self.scan:
            out=[]
            for f,c in self.atoms:
                if f>n//2:break
                self.stats['atom_mods']+=1
                if n%f==0 and (not self.budgeted or eligible(n,t,f,c)):out.append((f,c))
            return tuple(out)
        return tuple(self.tree.hits(n,self.stats,t))
    @cache
    def factor(self,n):
        self.stats['factor_calls']+=1
        s=subprocess.check_output(['factor',str(n)],text=True,timeout=12).split();f=tuple(map(int,s[1:]))
        need(s[0]==str(n)+':' and prod(f)==n and all(x>=2 for x in f),'factor output');return tuple(sorted(f))
    @staticmethod
    def divisors(n,fs):
        ds=[1]
        for p,e in Counter(fs).items():
            old=ds[:];power=1
            for i in range(e):
                power*=p;ds.extend(d*power for d in old if d*power<=n//(d*power))
        return (d for d in ds if d>1)

class Search:
    def __init__(self,c,order):self.c=c;self.order=order;self.rows={};self.blocked={};self.stats=c.stats
    def low(self,n):return max(self.c.base(n),self.rows.get(n,(0,))[0])
    def prove(self,n,h):
        c=self.c;s=self.stats;s['calls']+=1;l=self.low(n)
        if l>=h or n<=S:return l
        if self.blocked.get(n,0)>=h:return l
        cap=h;s['expansions']+=1;method='';fs=()
        def sums():
            nonlocal cap
            for a in range(1,c.width(n,cap-1)+1):
                if cap<=l:break
                s['sum_pairs']+=1;u=c.small[a]
                if u+self.low(n-a)<cap:cap=min(cap,u+self.prove(n-a,cap-u))
        def products():
            nonlocal cap,method,fs
            if cap<=l:return
            if c.mode!='factor' and c.atom_cover(n,cap-1):
                method='atom';s['atom_expansions']+=1
                for f,cost in c.atom_hits(n,cap-1 if c.budgeted else None):
                    if cap<=l:break
                    s['atom_hits']+=1;q=n//f
                    if cost+self.low(q)<cap:cap=min(cap,cost+self.prove(q,cap-cost))
            else:
                method='factor';fs=c.factor(n)
                for a in c.divisors(n,fs):
                    if cap<=l:break
                    s['product_pairs']+=1;b=n//a;u,v=self.low(a),self.low(b)
                    if u+v>=cap:continue
                    u=self.prove(a,cap-v)
                    if u+v>=cap:continue
                    v=self.prove(b,cap-u);cap=min(cap,u+v)
        if self.order=='add':sums();products()
        else:products();sums()
        need(cap>=l,('lower regressed',n,cap,l))
        if cap>l:
            need(bool(method),'missing product coverage');self.rows[n]=(cap,method,fs);s['upgrades']+=1
        if cap<h:self.blocked[n]=max(h,self.blocked.get(n,0))
        return cap
    def run(self):return self.prove(1<<self.c.k,2*self.c.k)

def witness_rows(primes,factor):
    done={}
    def visit(p):
        if p<2**32 or p in done:return
        fs=factor(p-1)
        for q in set(fs):visit(q)
        for a in range(2,10000):
            if pow(a,p-1,p)==1 and all(pow(a,(p-1)//q,p)!=1 for q in set(fs)):
                done[p]=(a,*fs);return
        raise ValueError(('cannot certify prime',p))
    for p in primes:visit(p)
    return [[p,*done[p]] for p in sorted(done)]

def main():
    p=argparse.ArgumentParser();p.add_argument('k',type=int);p.add_argument('--mode',choices=['hybrid','factor'],default='hybrid');p.add_argument('--order',choices=['add','product'],default='add');p.add_argument('--scan',action='store_true');p.add_argument('--budgeted',action='store_true');p.add_argument('--out',type=Path,required=True);args=p.parse_args();need(21<=args.k<=127,'supported range 21..127')
    with tempfile.TemporaryDirectory() as d:
        c=Context(args.k,Path(d),args.mode,args.scan,args.budgeted);search=Search(c,args.order);t=time.monotonic();h=search.run();c.stats['search_seconds']=round(time.monotonic()-t,5)
        c.stats['search_factor_calls']=c.stats['factor_calls'];ps={p for _,m,fs in search.rows.values() if m=='factor' for p in fs};t=time.monotonic();witness=witness_rows(ps,c.factor);c.stats['witness_seconds']=round(time.monotonic()-t,5)
        data={'k':args.k,'lower':h,'mode':args.mode,'order':args.order,'scan':args.scan,'budgeted':args.budgeted,'rows':[[n,b,m,*fs] for n,(b,m,fs) in sorted(search.rows.items())],'lucas':witness,'stats':dict(c.stats)}
        args.out.write_text(json.dumps(data,separators=(',',':'))+'\n');print('lower',h,'rows',len(search.rows),'witnesses',len(witness),'stats',dict(c.stats),flush=True)
        return 0 if h>=2*args.k else 2
if __name__=='__main__':sys.exit(main())
