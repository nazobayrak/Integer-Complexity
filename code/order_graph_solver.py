from math import gcd,lcm
from itertools import combinations
from functools import lru_cache
from random import Random
from sympy import primerange,n_order
import argparse,time

def vp(n,p):
    k=0
    while n%p==0:k+=1;n//=p
    return k

def orbit(a,b,m):
    return min((x%m,y%m) for x,y in ((a,b),(b,a),(-a,b-a),(b-a,-a),(-b,a-b),(a-b,-b)))

class Solver:
    def __init__(self,P):
        self.P=tuple(sorted(P)); self.r={p:int(n_order(3,p)) for p in P}
        self.E={p:vp(3**self.r[p]-1,p)+max([vp(self.r[q],p) for q in P if q!=p]+[0]) for p in P}
        self.R={p:int(n_order(3,p**self.E[p])) for p in P}
        self.Y=sorted(set([2**a for a in range(10)]+[5*2**a for a in range(4)]+[7*2**a for a in range(3)]+[13,19]))
        self.forms=[(y,1) for y in self.Y]+[(1,2)]
        self.lin={};self.roots={};self.stats={'calls':0,'nodes':0,'arc_removed':0,'tree_components':0}
        for p in P:
            mod=p**self.E[p];R=self.R[p]; v=[pow(3,i,mod) for i in range(R)];rev={x:i for i,x in enumerate(v)}
            self.lin[p]=tuple(rev.get(-c*pow(a,-1,mod)%mod) if a%p else None for a,c in self.forms)
            self.roots[p]=tuple((i,rev[(-1-x)%mod]) for i,x in enumerate(v) if (-1-x)%mod in rev)
        for p,q in combinations(P,2):assert gcd(self.R[p],self.R[q])==gcd(self.R[p]*p**3,self.R[q]*q**3)
    @lru_cache(maxsize=100000)
    def projected(self,p,m):return tuple(sorted({(a%m,b%m) for a,b in self.roots[p]}))
    def graph(self,S):
        adj={p:{} for p in S}
        for p,q in combinations(S,2):
            g=gcd(self.R[p],self.R[q])
            if g>1:adj[p][q]=g;adj[q][p]=g
        return adj
    def variable(self,S,use_orbits=True):
        self.stats['calls']+=1
        if not S:return True
        adj=self.graph(S); D={p:self.projected(p,lcm(*adj[p].values())) for p in S}
        if any(not v for v in D.values()):return False
        remaining=set(S)
        while remaining:
            start=min(remaining);comp={start};stack=[start]
            while stack:
                p=stack.pop()
                for q in adj[p]:
                    if q not in comp:comp.add(q);stack.append(q)
            remaining-=comp
            if len(comp)==1:continue
            if use_orbits and sum(len(adj[p]) for p in comp)==2*(len(comp)-1):
                self.stats['tree_components']+=1
                def msg(p,parent):
                    children=[q for q in adj[p] if q!=parent]
                    M={q:msg(q,p) for q in children}
                    good=[(a,b) for a,b in D[p] if all(orbit(a,b,adj[p][q]) in M[q] for q in children)]
                    if parent is None:return bool(good)
                    return {orbit(a,b,adj[p][parent]) for a,b in good}
                if not msg(start,None):return False
                continue
            # exact constraint propagation on cyclic components; bitset compatibility
            values={p:D[p] for p in comp}; masks={p:(1<<len(values[p]))-1 for p in comp}
            supports={}
            for p in comp:
                for q,g in adj[p].items():
                    lookup={}
                    for i,(a,b) in enumerate(values[q]):
                        key=(a%g,b%g);lookup[key]=lookup.get(key,0)|(1<<i)
                    supports[p,q]=[lookup.get((a%g,b%g),0) for a,b in values[p]]
            def solve(M,queue):
                self.stats['nodes']+=1
                while queue:
                    p,q=queue.pop(); old=M[p]; v=old; keep=0;sup=supports[p,q]
                    while v:
                        bit=v&-v;v-=bit
                        if sup[bit.bit_length()-1]&M[q]:keep|=bit
                    if keep!=old:
                        self.stats['arc_removed']+=old.bit_count()-keep.bit_count()
                        if not keep:return False
                        M[p]=keep
                        queue.extend((z,p) for z in adj[p] if z!=q)
                cand=[p for p in comp if M[p].bit_count()>1]
                if not cand:return True
                p=min(cand,key=lambda q:(M[q].bit_count(),-len(adj[q]),q));v=M[p]
                while v:
                    bit=v&-v;v-=bit; N=M.copy();N[p]=bit
                    if solve(N,[(q,p) for q in adj[p]]):return True
                return False
            if not solve(masks,list(supports)):return False
        return True
    @lru_cache(maxsize=200000)
    def feasible(self,S):
        classes={vp(self.r[p],2) for p in S}
        if 0 not in classes and len(classes)<=2:return True
        for i in range(len(self.forms)):
            if any(self.lin[p][i] is None for p in S):continue
            if all((self.lin[p][i]-self.lin[q][i])%gcd(self.R[p],self.R[q])==0 for p,q in combinations(S,2)):return True
        return self.variable(S)
    def direct(self,S):
        adj=self.graph(S);D={p:self.projected(p,lcm(*adj[p].values())) for p in S};S=sorted(S,key=lambda p:len(D[p]))
        def dfs(i,C):
            if i==len(S):return True
            p=S[i]
            for a,b in D[p]:
                if all((a-x)%adj[p][q]==(b-y)%adj[p][q]==0 for q,x,y in C if q in adj[p]):
                    if dfs(i+1,C+[(p,a,b)]):return True
            return False
        return dfs(0,[])

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--limit',type=int,default=400);ap.add_argument('--trials',type=int,default=1000);args=ap.parse_args()
    P=list(primerange(5,args.limit));s=Solver(P);rng=Random(1729);t=time.monotonic()
    # Small, independent backtracking comparisons, including acyclic instances.
    trees=0
    for i in range(1200):
        S=tuple(sorted(rng.sample(P,rng.randrange(1,6))))
        assert s.variable(S)==s.direct(S),S
    print('1200 exact direct comparisons passed',s.stats,flush=True)
    known=[(17,19,29,37,67),(17,19,37,67,293)]
    known=[S for S in known if set(S)<=set(P)]
    for S in known:
        assert not s.feasible(S) and all(s.feasible(S[:i]+S[i+1:]) for i in range(len(S)))
    seen=set(known);best=max(map(len,known),default=0);seeds=list(known)
    for i in range(args.trials):
        S=()
        if seeds and i%3:
            seed=rng.choice(seeds);omit=rng.choice(seed);S=tuple(p for p in seed if p!=omit)
        perm=P[:];rng.shuffle(perm)
        for p in perm:
            if p in S:continue
            A=tuple(sorted(S+(p,)))
            if not s.feasible(A):S=A;break
            S=A
        else:continue
        order=list(S);rng.shuffle(order)
        for p in order:
            A=tuple(q for q in S if q!=p)
            if not s.feasible(A):S=A
        if S not in seen:
            seen.add(S)
            if len(S)>=5:seeds.append(S)
            if len(S)>best:best=len(S);print('record',S,'trial',i,flush=True)
        if (i+1)%250==0:print('progress',i+1,'distinct',len(seen),'best',best,'elapsed',round(time.monotonic()-t,2),flush=True)
    print('complete',args.trials,'prime universe',len(P),'minimal counts',{k:sum(len(S)==k for S in seen) for k in range(1,best+1)},s.stats,flush=True)
    for S in sorted(seen):
        if len(S)==best:
            assert not s.direct(S) and not s.feasible(S) and all(s.feasible(S[:i]+S[i+1:]) for i in range(len(S)))
            print('replayed maximal-size witness',S,flush=True)
    print('seconds',round(time.monotonic()-t,2),flush=True)
if __name__=='__main__':main()
