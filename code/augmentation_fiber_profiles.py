"""Exact residue-fiber pivot decomposition and odd-power witness checks."""
from functools import lru_cache
from random import Random
from pathlib import Path
import csv

def idx(S,e):
    if len(S)==1:return 0
    h=1<<(max(S).bit_length()-1)
    A={s for s in S if s<h};B={s-h for s in S if s>=h};f=e%h
    return h+idx(A&B,f) if f in A&B else idx(A|B,f)

def pivots(S):
    # independent high-bit elimination of the full Pascal row space
    if not S:return set()
    if len(S)==1:return {0}
    h=1<<(max(S).bit_length()-1)
    A={s for s in S if s<h};B={s-h for s in S if s>=h}
    return pivots(A|B)|{h+p for p in pivots(A&B)}

def direct_pivots(S):
    basis={}
    for n in S:
        x=0;j=n
        while True:
            x ^= 1<<j
            if j==0:break
            j=(j-1)&n
        while x:
            p=(x&-x).bit_length()-1
            if p in basis:x ^= basis[p]
            else:basis[p]=x;break
    return set(basis)

def fibers(S,M):
    F={}
    for n in S:F.setdefault(n%M,set()).add(n//M)
    R={}
    for r,Q in F.items():
        for p in pivots(Q):R.setdefault(p,set()).add(r)
    return F,R

def v2(n):return (n&-n).bit_length()-1

def power_order(q,j):
    if q%4==1:return j*2**v2(q-1)
    return (j//2)*2**v2(q*q-1)+2*(j%2)

rng=Random(1213)
for _ in range(2000):
    S=set(rng.sample(range(128),rng.randrange(1,45)));e=rng.choice(sorted(S));M=2**rng.randrange(0,8)
    F,R=fibers(S,M);p=idx(F[e%M],e//M)
    assert idx(S,e)==M*p+idx(R[p],e%M)
    assert pivots(S)==direct_pivots(S)=={M*j+k for j,U in R.items() for k in pivots(U)}
print('2000 random residue-fiber index and pivot-profile checks passed (independent Pascal elimination).')
for q in range(3,32,2):
    for b in range(1,13):
        S={q**j for j in range(b+1)}
        assert idx(S,q**b)==power_order(q,b)
        assert pivots(S)=={power_order(q,j) for j in range(b+1)}
print('180 odd geometric-progression index and pivot checks passed.')
P={0};rows=[]
for b in range(0,31):
    Q={2*j-j%2 for j in range(b+1)};p=2*b-b%2
    if b==0: bonus=0
    else:
        bonus=int(p in P)
        P={2*x for x in P|Q}|{2*x+1 for x in P&Q}
    base=4*b-2*(b%2)+bonus
    for a in range(0,13):
        S={2**i*3**j for j in range(b+1) for i in range(a+b-j+1)}
        pred=2**a*base if b else (2**(a-1) if a else 0)
        actual=idx(S,2**a*3**b)
        assert actual==pred
    rows.append([b,p,bonus,base,len(P)])
    assert len(P)==(b+1)*(b+2)//2
print('403 mixed canonical 2/3 product index checks passed (0<=a<=12, 0<=b<=30).')
with open(Path(__file__).with_suffix('.csv'),'w',newline='') as f:
    w=csv.writer(f);w.writerow(['b','odd_fiber_index','cross_parity_bonus','positive_index_3_power','pivot_profile_size']);w.writerows(rows)
