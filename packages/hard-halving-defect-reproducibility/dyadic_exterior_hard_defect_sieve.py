#!/usr/bin/env python3
"""Exact arithmetic sieve for the dyadic-exterior subcase E of a least failure.
Assumes the hard-halving defect lemmas in the accompanying note.
No floating point comparisons used. This is a root-subcase filter, not a
certificate for the entire exponent.
"""
def threshold(h,n):
    # returns (c,x) representing delta lower bound c - 3 log_3 x
    if n%2==0:
        return (22,2188) if h<=2 else (27,10936)
    if h<=2:return (27,2188*5)
    if h==4:return (44,2188**2)
    return (32,10936*5)

def ge_defect(B,c,c0,x):
    # c - 3 log_3 B >= c0 - 3 log_3 x
    d=c-c0
    return (3**d*x**3>=B**3) if d>=0 else (x**3>=3**(-d)*B**3)

def run(k,e):
    allowed=[];excluded=[];remaining=[]
    for h in range(1,k):
        B=(1<<k)-(1<<h); c=2*k-e-2*h
        if not ge_defect(B,c,0,1):continue
        allowed.append(h)
        c0,x=threshold(h,k-h)
        if ge_defect(B,c,c0,x):remaining.append(h)
        else:excluded.append(h)
    return allowed,excluded,remaining

if __name__=='__main__':
    print('k,e,growth_allowed,excluded_by_hard_defect,remaining')
    for k in range(135,141):
        for e in range(1,(3 if k==140 else 2)+1):
            print(k,e,*[str(x) for x in run(k,e)],sep=' | ')
