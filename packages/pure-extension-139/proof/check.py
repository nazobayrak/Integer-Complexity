"""Unbounded precision checks above 2^128. Export smaller pairs for C++ replay."""
from bisect import bisect_left
from math import prod
from tables import maximum


def need(test, why):
    if not test:
        raise ValueError(why)


def bridge(k,source,destination,prime,prior,losses):
    U=1<<128
    M=[maximum(i) for i in range(2*k+1)]
    need(135<=k<=140 and len(losses)==k-134 and losses==sorted(losses)
         and 0<=losses[0]<=losses[-1]<=3,'invalid losses')
    price={1<<j:2*j for j in range(128,135)}
    price.update({1<<j:2*j-losses[j-135] for j in range(135,k+1)})
    for line in prior.read_text().splitlines():
        n,h,*_=map(int,line.split())
        price[n]=max(h,price.get(n,0))
    rows = {}
    with open(source) as inp:
        for line in inp:
            n, h, *fs = map(int, line.split())
            need(U < n < 1 << k and n & (n-1) and 1 <= h <= 2*k, 'invalid large claim')
            need(prod(fs)==n and all(prime(p) for p in fs), 'invalid large factorization')
            rows[n] = fs
            price[n] = max(h, price.get(n, 0))
    checked = [0,0]
    with destination as dst:
        emitted=0
        def pair(x,y,t):
            nonlocal emitted
            need(1<=x<=y and x<U, 'pair ordering')
            if y>=U:
                v=max(price.get(y,0),bisect_left(M,y))
                if v+bisect_left(M,x)>t: return
                # A unit of cost one transfers this unary inequality to C++.
                print(1,x,t+1-v,file=dst)
            else:
                print(x,y,t,file=dst)
            emitted+=1
        for n in sorted(price):
            if n not in rows and n not in {1<<j for j in range(135,k+1)}: continue
            t=price[n]-1
            if n in rows:
                ds={1}
                for p in rows[n]:
                    ds.update([p*d for d in ds])
                for x in ds:
                    y=n//x
                    if 1<x<=y:
                        checked[0]+=1
                        pair(x,y,t)
            else:
                # Only pure powers have implicit product checks.
                need(n&(n-1)==0, 'missing product check')
            w=max((M[i] for i in range(1,t)
                   if M[i]+M[t-i]>=n and 2*M[t-i]>=n),default=0)
            for x in range(1,min(w,n//2)+1):
                checked[1]+=1
                pair(x,n-x,t)
        print(0,0,emitted,file=dst)
    print(f'Above 128 bits, {len(rows):,} extra rows, {checked[0]:,} products, '
          f'{checked[1]:,} sums.',flush=True)

from verify import lucas
from tables import write_tables
from pathlib import Path
import hashlib,sys,tempfile,subprocess
src=Path(__file__).resolve().parent
if __name__=='__main__':
    if len(sys.argv)<4: sys.exit('python check.py PRIOR_DIRECTORY PROOF_DIRECTORY LOSS135 [LOSS136 ...]')
    parent=Path(sys.argv[1]).resolve()
    folder=Path(sys.argv[2]).resolve()
    losses=list(map(int,sys.argv[3:]))
    k=134+len(losses)
    files=[]
    for row in (src/'pinned').read_text().splitlines():
        digest,name=row.split()
        file=parent/name
        with file.open('rb') as fp:
            need(hashlib.file_digest(fp,'sha256').hexdigest()==digest,'wrong prior file '+name)
        files.append(file)
    need(len(files)==5,'missing pinned inputs')
    with tempfile.TemporaryDirectory() as work:
        d=Path(work)
        subprocess.run(['g++','-std=c++17','-O3',src/'check.cpp','-o',d/'check'],check=True)
        write_tables(d,280)
        prime=lucas(folder/'new.lucas',d/'large.dat')
        with subprocess.Popen([d/'check',str(k),folder/'new.txt','-',*files[:-1]],cwd=d,stdin=subprocess.PIPE,text=True) as proc:
            bridge(k,folder/'new-roots.txt',proc.stdin,prime,files[-1],losses)
            need(proc.wait()==0,'native replay failed')
    print('VERIFIED relative to the pinned prior proofs. Maximum savings starting at 135',losses)
