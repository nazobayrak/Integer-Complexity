"""Verify a sliced archive. The only external mathematical assumption is
C(2^j)=2j for 1<=j<=134 (previous project certificates). Tables regenerated
by the original exact recurrence; all supplied factor primes checked.
Usage: python replay9.py q261.rows q261.lucas n h kind
"""
import sys,math,time,subprocess,tempfile
from pathlib import Path
from functools import cache
from slice9 import ROOT,K,S,maximum,root3,catalogue

def primecheck(rows,witness,target):
    ps=set();seen=set()
    for line in Path(rows).open():
        n,h,*fs=map(int,line.split())
        if not S<n<target or not 1<=h<=K or n in seen or not fs or math.prod(fs)!=n or min(fs)<2:raise ValueError('bad row')
        seen.add(n);ps.update(fs)
    sieve=bytearray([1])*65536;trial=[]
    for p in range(2,65536):
        if sieve[p]:
            trial.append(p)
            for j in range(p*p,65536,p):sieve[j]=0
    known=set()
    @cache
    def smallprime(n):
        if n<2:return False
        if n>=2**32:raise ValueError("small prime domain")
        for p in trial:
            if p*p>n:break
            if n%p==0:return False
        return True
    def prime(n):return n in known if n>=2**32 else smallprime(n)
    for line in Path(witness).open():
        p,a,*fs=map(int,line.split())
        if p<2**32 or not 1<a<p or p in known or math.prod(fs)!=p-1 or not all(prime(q) for q in set(fs)) or pow(a,p-1,p)!=1 or not all(pow(a,(p-1)//q,p)!=1 for q in set(fs)):raise ValueError(f'bad Lucas row {p}')
        known.add(p)
    if not all(prime(p) for p in ps):raise ValueError('missing prime proofs')
    print('verified',len(seen),'rows;',len(ps),'distinct primes;',len(known),'Lucas witnesses',flush=True)

def main():
    start=time.monotonic();rows,w,n,h,kind=sys.argv[1:];n=int(n);h=int(h);kind=int(kind)
    if kind!=1:raise ValueError('this replay supports additive-root targets only')
    if not 1<=h<=K or not 1<n<2**141:raise ValueError('target domain')
    primecheck(rows,w,n)
    with tempfile.TemporaryDirectory() as tmp:
        d=Path(tmp);e=d/'small';subprocess.run(['g++','-O3',str(ROOT/'dag5/small4.cpp'),'-o',str(e)],check=True)
        with (d/'small.bin').open('wb') as f:subprocess.run([str(e)],stdout=f,check=True)
        with (d/'bounds').open('w') as f:
            for i in range(K+1):print(maximum(i),root3(3**i),file=f)
        with (d/'catalog.dat').open('w') as f:
            for v,c in catalogue(K).items():print(v,c,file=f)
        exe=d/'native9';subprocess.run(['g++','-O3','-std=c++17',str(Path(__file__).with_name('native9.cpp')),'-o',str(exe)],check=True)
        subprocess.run([str(exe),'verify',str(d),rows,str(n),str(h),str(kind)],check=True)
    print('VERIFIED additive-root bound',n,h,'conditional on pure-power anchors through 134; elapsed',time.monotonic()-start,flush=True)
if __name__=='__main__':main()
