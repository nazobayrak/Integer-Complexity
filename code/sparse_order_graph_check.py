from order_graph_solver import Solver
from sympy import primerange,factorint
from math import gcd,lcm
from itertools import combinations
from random import Random

class SparseSolver(Solver):
    def __init__(self,P):
        super().__init__(P);self.factors={p:factorint(self.R[p]) for p in P}
    def graph(self,S):
        adj={p:{} for p in S}; groups={}
        for p in S:
            for ell,k in self.factors[p].items():groups.setdefault(ell,[]).append((k,p))
        for ell,vertices in groups.items():
            _,a=max(vertices)
            for k,p in vertices:
                if p==a:continue
                g=lcm(adj[a].get(p,1),ell**k);adj[a][p]=adj[p][a]=g
        return adj

P=list(primerange(5,200));dense=Solver(P);sparse=SparseSolver(P);rng=Random(20261213)
for i in range(600):
    S=tuple(sorted(rng.sample(P,rng.randrange(1,8))))
    assert dense.variable(S)==sparse.variable(S),S
print('600 dense/sparse comparisons passed')
print('dense solver stats',dense.stats,'sparse solver stats',sparse.stats)
for bound in (100,200):
    S=tuple(p for p in P if p<bound)
    print('universe',bound,'vertices',len(S),'dense edges',sum(map(len,dense.graph(S).values()))//2,'sparse edges',sum(map(len,sparse.graph(S).values()))//2)
# Independently certify a fresh witness in its own prime universe.
S=(5,29,31,127,353);s=Solver(list(S))
assert not s.feasible(S) and not s.direct(S)
for p in S:
    T=tuple(q for q in S if q!=p);assert s.feasible(T)
    # print first linear template or partition; otherwise local nonlinear witness
    classes={int((s.r[q]&-s.r[q]).bit_length()-1) for q in T}
    if 0 not in classes and len(classes)<=2:print('remove',p,'partition',classes);continue
    for i,(a,c) in enumerate(s.forms):
        if all(s.lin[q][i] is not None for q in T) and all((s.lin[q][i]-s.lin[w][i])%gcd(s.R[q],s.R[w])==0 for q,w in combinations(T,2)):
            print('remove',p,'linear',a,c);break
    else:
        assert s.direct(T);print('remove',p,'nonlinear CRT feasible')
print('new witness replay passed',S)
