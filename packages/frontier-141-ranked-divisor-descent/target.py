# Execute after generating residue and rank tables. Reuses scan's exact bounds.
from scan import *
from math import prod
# For A=1, enumerate all unordered additive-atom partitions at budget 271.
B=N-1;D=divisors(B);assert D is not None
paths={1:[(0,())]}
for d in D[1:]:
 paths[d]=[(cost+plus(f),path+(f,)) for f in D[1:] if f!=B and d%f==0 for cost,path in paths[d//f] if (not path or f>=path[-1]) and cost+plus(f)<=271]
assert len(paths[B])==1
print('A=1 surviving atom paths:',paths[B]); n1=paths[B][0][1][-1]
assert paths[B]==[(271,(7,398227592830903984670280683440149312606793))]
# A=2: the dominant product has valuation 1, hence a unique even atom.
B=N-2;D=divisors(B);assert D is not None
hits=[(f,B//f,plus(f),lb(B//f)) for f in D if f%2==0 and f<B and plus(f)<=cap(f,2,10) and plus(f)+lb(B//f)<=270]
print('A=2 surviving even atom:',hits);assert hits==[(185839543321088526179464318938736345883170,15,262,8)];n2=hits[0][0]
# At each additive atom, list ALL viable smaller children; only singleton remains.
proofs=[]
for n,c,proposal in [(n1,265,{2:3,3:2,47:1,139:1,178481:1,2796203:1,168749965921:1,10052678938039:1}),(n2,262,{3:3,1858081:1,3166129:1,377409678313:1,3100045615288331:1})]:
 j=bisect_left(E,(n+1)//2);w=min(n//2,E[c-j]);assert w<len(C)
 pairs=[(a,c-C[a]) for a in range(1,w+1) if C[a]+lb(n-a)<=c]
 assert pairs==[(1,c-1)];v=n-1
 assert prod(p**e for p,e in proposal.items())==v and all(prime(p) for p in proposal)
 D=sorted(prod(p**a for p,a in zip(proposal,exps)) for exps in product(*(range(e+1) for e in proposal.values())))
 # Unconditional lower bound on nontrivial product root via flattened additive atoms.
 dp={1:0}
 for d in D[1:]:dp[d]=min((dp[d//f]+plus(f) for f in D[1:] if f!=v and d%f==0),default=290)
 ap=plus(v);pp=dp[v];assert min(ap,pp)>c-1
 print('residual',v,'budget',c-1,'additive bound',ap,'product bound',pp)
 proofs.append({'atom':n,'atom_budget':c,'width':w,'surviving_sums':pairs,'residual':v,'factorization':proposal,'additive_bound':ap,'product_bound':pp})
Path('target-results.json').write_text(json.dumps({'proofs':proofs,'certs':certs},indent=2))
print('Saving >=10 excluded, conditional on prior equality through 140.')
