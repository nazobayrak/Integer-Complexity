"""Unbounded precision checks above 2^128. Export smaller pairs for C++ replay."""
from bisect import bisect_left
from math import prod
from tables import maximum


def need(test, why):
    if not test:
        raise ValueError(why)


def bridge(k, source, destination, prime):
    U = 1 << 128
    M = [maximum(i) for i in range(2*k+1)]
    price = {1 << j: 2*j for j in range(128, k+1)}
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
            if n==U: continue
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
