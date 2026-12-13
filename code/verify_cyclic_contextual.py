"""Independent finite checks of the cyclic partition and mixed-radix lemmas.
Run: python3 verify_cyclic_contextual.py
The C++ companion independently computes complexity through 10000.
"""
from itertools import product
from math import prod
from fractions import Fraction
from random import Random

C=[0,1]
for n in range(2,2001):
    C.append(min([C[i]+C[n-i] for i in range(1,n//2+1)]+[C[i]+C[n//i] for i in range(2,int(n**.5)+1) if n%i==0]))

def digit_cost(d,bs):
    ans=0
    for b in reversed(bs):
        d,a=divmod(d,b)
        ans+=C[a]
    assert d==0
    return ans

def pair_bound(bs):
    p=0; ans=0
    for b in bs:
        A=max(C[a]+C[b-1-a] for a in range(b))
        B=max(C[a]+C[b-a] for a in range(1,b))
        ans=max(ans,p+B);p+=A
    return ans

def segments(w,H,s):
    # Intersect [0,w] with periodic length-H cells whose boundaries are s mod H.
    pts=[0]+list(range(s or H,w,H))+[w]
    return [b-a for a,b in zip(pts,pts[1:])]

nr=0; ns=0
for t in range(1,5):
    for bs in product(range(2,7),repeat=t):
        w=prod(bs)
        vals=[digit_cost(d,bs) for d in range(w)]
        assert max(vals[d]+vals[w-d] for d in range(1,w))==pair_bound(bs)
        assert sum(vals)==sum(w//b*sum(C[:b]) for b in bs)
        nr+=1
        for H in {1,2,3,max(1,w//2),w,w+1,2*w}:
            R=lambda d:1 if d==w else vals[d]
            brute=sum(sum(R(d) for d in segments(w,H,s)) for s in range(H))
            if w<=H:
                formula=H-w+1+2*sum(vals[1:])
            else:
                formula=(w-H+1)*R(H)+2*sum(vals[1:H])
            assert brute==formula,(bs,H,brute,formula)
            ns+=1
print(f'Exact digit-complement identities: {nr} paths; cyclic expectation identities: {ns} path/target pairs.')

# Test simultaneous grouping identity and the averaging result on arbitrary cuts;
# this checks arithmetic, not existence or optimality of an expression tree.
rng=Random(1941); cases=0
for _ in range(300):
    # Each width is a single radix; add units to make total a power of two.
    ws=[rng.randint(1,40) for _ in range(rng.randint(2,9))]
    N=1<<(sum(ws)-1).bit_length()
    ws += [1]*(N-sum(ws))
    H=N//(2**rng.randint(1,N.bit_length()-2))
    q=N//H
    observed=0
    for s in range(H):
        group=[0]*q;cost=0;offset=0
        for w in ws:
            pts=[offset]+[x for x in range(offset+1,offset+w) if (x-s)%H==0]+[offset+w]
            for a,b in zip(pts,pts[1:]):
                d=b-a;group[((a-s)//H)%q]+=d
                cost+=1 if d==w else C[d]
            offset+=w
        assert group==[H]*q
        observed+=cost
    expected=0
    for w in ws:
        if w<=H:expected+=H-w+1+2*sum(C[1:w])
        else:expected+=(w-H+1)*C[H]+2*sum(C[1:H])
    assert observed==expected
    cases+=1
print(f'Whole-cut randomized grouping checks: {cases}.')
