from order_graph_solver import Solver
from sympy import primerange
from itertools import combinations
from random import Random
from time import monotonic
import ast
P=list(primerange(5,400)); s=Solver(P); rng=Random(811)
seeds=[]
with open('/mnt/data/order_graph_solver.log') as f:
    for line in f:
        if line.startswith('replayed maximal-size witness '):seeds.append(ast.literal_eval(line.split('witness ')[1]))
# For each feasible four-prime deletion, find pairs of extensions for which
# all six five-prime deletions are feasible, but the union is not.
bases=sorted({tuple(x for x in A if x!=p) for A in seeds for p in A});rng.shuffle(bases)
start=monotonic(); tested=0; complete=0; checks=0
for B in bases:
    if monotonic()-start>8:break
    extensions=[p for p in P if p not in B and s.feasible(tuple(sorted(B+(p,))))]
    pairs=list(combinations(extensions,2));rng.shuffle(pairs)
    for p,q in pairs:
        if monotonic()-start>8:break
        S=tuple(sorted(B+(p,q))); checks+=1
        if not all(s.feasible(tuple(x for x in S if x!=r)) for r in B):continue
        tested+=1
        if not s.feasible(S):
            print('SIX PRIME WITNESS',S,flush=True)
            assert not s.direct(S) and all(s.feasible(S[:i]+S[i+1:]) for i in range(6));raise SystemExit
    else:complete+=1
print('completed bases',complete,'of',len(bases),'candidate pairs',checks,'all deletions feasible',tested,'no six-prime witness in tested candidates','seconds',round(monotonic()-start,3),flush=True)
