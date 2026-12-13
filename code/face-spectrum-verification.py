#!/usr/bin/env python3
"""Exact face spectra of reduced +/* expression trees, with minimum leaf cost."""
import argparse

def bits(x):
    while x:
        b=x & -x
        yield b.bit_length()-1
        x ^= b

def plus(a,b):
    if a.bit_count()>b.bit_count(): a,b=b,a
    c=0
    for i in bits(a): c |= b << i
    return c

def times(a,b):
    c=1
    for i in bits(a):
        for j in bits(b): c |= 1 << (i*j)
    return c

def run(limit):
    D=[{}, {3:1}]
    for n in range(2,limit+1):
        out={}
        def combine(i,j,op):
            for a,ca in D[i].items():
                for b,cb in D[j].items():
                    if i==j and a>b: continue
                    v=op(a,b); c=ca+cb
                    if c<out.get(v, n+1): out[v]=c
        for i in range(1,n//2+1): combine(i,n-i,plus)
        for i in range(2,int(n**.5)+1):
            if n%i==0: combine(i,n//i,times)
        D.append(out)
        if n & (n-1)==0:
            bad=[c for a,c in out.items() if not (a>>(n//2)&1)]
            print(n,len(out),len(bad),min(bad,default=None),flush=True)
    return D
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--limit',type=int,default=64);args=p.parse_args()
    print('value distinct_spectra missing_half min_cost_missing_half',flush=True)
    run(args.limit)
