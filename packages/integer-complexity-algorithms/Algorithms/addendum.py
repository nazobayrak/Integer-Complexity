"""Unbounded precision checks above 2^128. Export smaller pairs for C++ replay."""
from bisect import bisect_left
from math import prod
from tables import maximum


def need(test, why):
    if not test:
        raise ValueError(why)


def bridge(k, source, destination, prime, exact, loss, losses=None):
    U = 1 << 128
    M = [maximum(i) for i in range(2*k+1)]
    need(132<=exact<=k<=140 and 0<=loss<=8, 'parameters')
    # In each product split at most one exponent exceeds 132.
    price = {1 << j: 2*j-(loss if j>exact else 0) for j in range(128,k+1)}
    baseline=132
    if losses is not None:
        need(k==140 and exact==134 and len(losses)==6 and losses==sorted(losses)
             and 0<=losses[0]<=losses[-1]<=8,'invalid continuation')
        baseline=134
        price.update({1<<j:2*j-losses[j-135] for j in range(135,141)})
    rows = {}
    with open(source) as inp:
        for line in inp:
            n, h, *fs = map(int, line.split())
            need(U < n < 1 << k and n & (n-1) and 1 <= h <= 2*k, 'invalid large claim')
            need(prod(fs)==n and all(prime(p) for p in fs), 'invalid large factorization')
            rows[n] = fs
            price[n] = max(h, price.get(n, 0))
    checked = [0,0]
    with open(destination, 'w') as dst:
        def pair(x,y,t):
            need(1<=x<=y and x<U, 'pair ordering')
            if y>=U:
                v=max(price.get(y,0),bisect_left(M,y))
                if v+bisect_left(M,x)>t: return
                # A unit of cost one transfers this unary inequality to C++.
                print(1,x,t+1-v,file=dst)
            else:
                print(x,y,t,file=dst)
        for n in sorted(price):
            if n<=1<<baseline and n&(n-1)==0: continue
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
    print(f'Above 128 bits, {len(rows):,} extra rows, {checked[0]:,} products, '
          f'{checked[1]:,} sums.',flush=True)

if __name__=='__main__':
    from verify import lucas
    from tables import write_tables
    from pathlib import Path
    import subprocess, tempfile, argparse, hashlib
    cli=argparse.ArgumentParser(description='Requires a previously verified 132 archive')
    cli.add_argument('--prior',type=Path)
    cli.add_argument('--continuation',action='store_true')
    cli.add_argument('--end',type=int,required=True)
    cli.add_argument('--exact',type=int)
    cli.add_argument('--loss',type=int,default=0)
    cli.add_argument('--folder',type=Path,default=Path('.'))
    opt=cli.parse_args()
    k=opt.end
    exact=k if opt.exact is None else opt.exact
    if opt.loss==0: exact=k
    folder=opt.folder.resolve()
    src=Path(__file__).resolve().parent
    losses=None
    if opt.continuation:
        losses=list(map(int,(folder/'losses.txt').read_text().split()))
        k=140
        exact=134
    if losses is None:
        seed=(opt.prior/'upper.txt').resolve()
        with seed.open('rb') as f:
            need(hashlib.file_digest(f,'sha256').hexdigest()=='1d9a7e16e684c80fe328b5a404406161f52321282b84a5a342b3baaf6da0afab','wrong prior')
    with tempfile.TemporaryDirectory() as tmp:
        d=Path(tmp)
        subprocess.run(['g++','-std=c++17','-O3',src/'addendum.cpp','-o',d/'extra'],check=True)
        write_tables(d,2*k)
        prime=lucas(folder/'new.lucas',d/'large.dat')
        if losses is not None:
            seed=d/'empty'
            seed.touch()
        bridge(k,folder/'new-roots.txt',d/'pairs.dat',prime,exact,opt.loss,losses)
        subprocess.run([d/'extra',str(k),seed,folder/'new.txt',d/'pairs.dat'],cwd=d,check=True)
    if losses is not None:
        print('VERIFIED conditional on equality through 134. Maximum savings at 135 to 140:',losses)
        raise SystemExit(0)
    print('VERIFIED after the 132 replay. Equality through',exact)
    if k>exact: print('For',exact+1,'through',k,'the maximum possible saving is',opt.loss)
