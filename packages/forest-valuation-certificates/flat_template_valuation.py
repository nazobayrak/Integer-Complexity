#!/usr/bin/env python3
"""Exact finite valuation search for flat truncated integer-complexity templates.
No floating point. This checks a necessary relaxation, not integer complexity.
"""
from functools import lru_cache
from itertools import product
import argparse

def v3(n):
    assert n>0
    k=0
    while n%3==0: n//=3; k+=1
    return k

def min_exp(x,y):
    j=0
    while y*3**j<x or x+y*3**j<=512: j+=1
    return j

def height(A,G,pairs):
    """pairs are (x,y,min exponent). Return exact maximum v3 over all j>=min."""
    @lru_cache(None)
    def rec(fixed,remaining,lower):
        base=fixed
        for x,y,m in remaining: base*=x
        h=v3(A+base)
        best=h # all remaining exponents can be chosen sufficiently large
        for i,(x,y,m) in enumerate(remaining):
            if i and remaining[i]==remaining[i-1]: continue
            # process a variable of smallest exponent, allowing ties
            for j in range(max(m,lower),h+1):
                best=max(best,rec(fixed*(x+y*3**j),remaining[:i]+remaining[i+1:],j))
        return best
    return rec(G,tuple(sorted(pairs)),0)

def templates(A,P,r):
    # For odd A, B is odd; every factor x+y*3^j must be odd.
    # Restrict only actual correction size, 3-free core, and root cutoff.
    odd=A%2
    minprice=2 if odd else 1
    options=[]
    for x in range(1,min(27,P//minprice**(r-1))+1):
        for y in range(1,P//(x*minprice**(r-1))+1):
            if y%3==0 or (odd and (x+y)%2==0): continue
            m=min_exp(x,y)
            # A unit mod 3 forces each factor a unit in any b>0 solution.
            if A%3 and m>0 and x%3==0: continue
            options.append((x*y,x,y,m))
    options.sort()
    def go(i,left,budget,chosen):
        if left==0:
            yield tuple(chosen);return
        for k in range(i,len(options)):
            price,x,y,m=options[k]
            if price**left>budget: break
            yield from go(k,left-1,budget//price,chosen+[(x,y,m)])
    yield from go(0,r,P,[])

def audit(A,G,P,r):
    n=0; best=-1; witness=None; counts={}
    for tpl in templates(A,P,r):
        if (G%2)*int(all((x+y)%2 for x,y,m in tpl)) != A%2: continue
        h=height(A,G,tpl); n+=1; counts[h]=counts.get(h,0)+1
        if h>best: best=h; witness=tpl
    return n,best,witness,counts

def selftest():
    # Exact brute-force check on small templates where the entire valuation
    # recursion returns <=8; exponents 0..9 then suffice to realize every leaf.
    cases=0
    for A in range(1,6):
      for G in range(1,5):
       for r in (1,2,3):
        for seq in product(((1,1,0),(1,2,1),(2,1,0)),repeat=r):
         h=height(A,G,seq)
         if h>8: continue
         brute=0
         for js in product(*(range(m,10) for x,y,m in seq)):
            n=G
            for (x,y,m),j in zip(seq,js): n*=x+y*3**j
            brute=max(brute,v3(A+n))
         assert h==brute,(A,G,seq,h,brute)
         cases+=1
    print('brute force tests:',cases)

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--A',type=int,default=1);p.add_argument('--G',type=int,default=5);p.add_argument('--P',type=int,default=1638);p.add_argument('--r',type=int,default=5);p.add_argument('--self-test',action='store_true');args=p.parse_args()
    if args.self_test: selftest()
    print('A,G,P,r:',args.A,args.G,args.P,args.r)
    print('templates, maximum height, witness, histogram:',audit(args.A,args.G,args.P,args.r))
