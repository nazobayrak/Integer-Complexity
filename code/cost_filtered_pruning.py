"""Cost-filtered pivot profiles and localized spectral repair.
One optimal expression per child, all additive splits of 2^a, 3<=a<=10.
No claim of exhaustive search over optimal expression trees.
"""
from functools import lru_cache
from math import isqrt
from pathlib import Path
import csv, random
INF=10**9
N=1024
C=[0]*(N+1); T=[None]*(N+1); C[1]=1; T[1]=1
for n in range(2,N+1):
    c,a,b,op=min((C[a]+C[n-a],a,n-a,'+') for a in range(1,n//2+1))
    for d in range(2,isqrt(n)+1):
        if n%d==0 and C[d]+C[n//d]<=c: c,a,b,op=C[d]+C[n//d],d,n//d,'*'
    C[n]=c; T[n]=(op,T[a],T[b])

@lru_cache(None)
def pruning(t):
    if t==1: return {0:0,1:1}
    op,A,B=t; P=pruning(A); R=pruning(B); D={0:0}
    for x,c in P.items():
        for y,d in R.items():
            if op=='+': z=x+y; cost=c+d
            else:
                if x==0 or y==0: continue
                z=x*y; cost=c+d-(x==1)-(y==1) if z>1 else 1
            if cost<D.get(z,INF): D[z]=cost
    return D

def pivot_costs(c):
    """Cost of first availability of each pivot, for 2^k residue costs."""
    if len(c)==1: return tuple(c)
    h=len(c)//2; a=c[:h]; b=c[h:]
    return pivot_costs(tuple(map(min,a,b)))+pivot_costs(tuple(map(max,a,b)))

@lru_cache(None)
def band(t,u,w,Q):
    P=pruning(t)
    return pivot_costs(tuple(P.get(u+i,INF) if i<w else INF for i in range(Q)))

def pair_cost(A,B,Q,d):
    return min((A[p]+B[q] for p in range(Q) if A[p]<INF
                for q in range(max(0,Q-d-p),Q-p) if B[q]<INF),default=INF)

def window(TA,TB,M,L):
    """Find a spectral repair certificate using powers Q<=16, d<=4.
    Two disjoint bands, sum range [M-Q+1,M+Q-d].
    Returns the best (guaranteed total repaired cost, Q, d), or INF.
    """
    best=(INF,0,0); exact=(INF,0,0)
    for Q in (2,4,8,16):
        if Q>M: break
        for d in (1,2,4):
            if d>=Q: continue
            repair=max(C[:d])
            for A,B in ((TA,TB),(TB,TA)):
                ma=max(pruning(A)); mb=max(pruning(B))
                for u in range(0,min(ma,M)+1,Q):
                    v=M-Q+1-u
                    if v>mb or v+Q-1<0: continue
                    p=band(A,u,Q-d+1,Q); q=band(B,v,Q,Q)
                    c=pair_cost(p,q,Q,d)+repair
                    if c<best[0]: best=(c,Q,d)
                    if d==1 and c<exact[0]: exact=(c,Q,d)
    return best,exact

# Independent direct Gaussian elimination of Pascal moment rows at random budgets.
def direct_pivots(S,Q):
    basis={}
    for n in S:
        row=sum(1<<j for j in range(Q) if j&n==j)
        while row:
            p=(row&-row).bit_length()-1
            if p not in basis: basis[p]=row; break
            row^=basis[p]
    return set(basis)

def tests():
    rng=random.Random(20261213); count=0
    for Q in (2,4,8,16,32,64):
        for _ in range(100):
            c=[rng.choice([0,1,2,3,4,5,INF]) for i in range(Q)]
            pc=pivot_costs(tuple(c))
            assert sorted(c)==sorted(pc)
            for budget in range(6):
                S={r for r,v in enumerate(c) if v<=budget}
                assert {p for p,v in enumerate(pc) if v<=budget}==direct_pivots(S,Q)
                for d in (1,2,4,8,16,32,64):
                    if d>Q:break
                    assert (pc[Q-d]<=budget)==any(all(r+j*d in S for j in range(Q//d)) for r in range(d))
                count+=1
    print('independent cost-pivot and periodic-coset budget tests:',count)

if __name__=='__main__':
    tests(); rows=[]; examples=[]; by_excess={}
    for a in range(3,11):
        M=2**(a-1); totals=[0]*6
        for x in range(1,M+1):
            y=2*M-x; L=C[x]+C[y]; A=T[x]; B=T[y]
            P=pruning(('+',A,B)); exact=P.get(M,INF)<=L-2
            repair=min((c+C[M-v] for v,c in P.items() if 0<v<=M),default=INF)
            best,ex=window(A,B,M,L)
            assert best[0]>=repair,(a,x,best,repair)
            assert ex[0]>=P.get(M,INF),(a,x,ex,P.get(M,INF))
            w_exact=ex[0]<=L-2; w_repair=best[0]<=L-2
            totals[0]+=exact; totals[1]+=repair<=L-2; totals[2]+=w_exact; totals[3]+=w_repair
            totals[4]+=w_repair and not w_exact; totals[5]+=w_repair and not exact
            assert best[0]>=2*(a-1) # exact small C(2^(a-1)) verified by DP
            bucket=by_excess.setdefault(L-2*a,[0]*5)
            bucket[0]+=1; bucket[1]+=exact; bucket[2]+=w_exact; bucket[3]+=w_repair; bucket[4]+=repair<=L-2
            if w_repair and not w_exact:examples.append((a,x,L,best,ex,repair,exact))
        rows.append([a,M,*totals]); print(rows[-1],flush=True)
    with open(Path(__file__).with_suffix('.csv'),'w',newline='') as f:
        w=csv.writer(f); w.writerow(['a','splits','exact_half_saves_2','exact_repair_saves_2','window_exact','window_repair','window_gain_over_window_exact','window_repair_without_any_half_saving_2']);w.writerows(rows)
    print('totals',[sum(r[i] for r in rows) for i in range(1,8)])
    print('examples',examples[:20])
    with open(Path(__file__).with_name('cost_filtered_pruning_by_excess.csv'),'w',newline='') as f:
        w=csv.writer(f); w.writerow(['cost_excess_over_2a','splits','exact_half_saves_2','window_exact','window_repair','exact_positive_repair']);w.writerows([e,*vals] for e,vals in sorted(by_excess.items()))
    print('by excess',sorted(by_excess.items()))
