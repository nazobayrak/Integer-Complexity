"""Exhaustive small-value residue checks and weighted graph comparisons."""
from pathlib import Path
import tempfile,random
from itertools import product
from math import prod
from bounds import Residues
from pivot import Pivot,full_distance

def test():
 K=11;mods=(2,3,4,5,7,8,9,12,16,27,32)
 exact=[[set() for _ in range(3)] for _ in range(K+1)];exact[1][0]={1}
 for l in range(2,K+1):
  for i in range(1,l):
   for a,b in product(exact[i][0],exact[l-i][0]):
    exact[l][1].add(a+b)
    if a>1 and b>1:exact[l][2].add(a*b)
  exact[l][0]=exact[l][1]|exact[l][2]
 with tempfile.TemporaryDirectory() as d:
  r=Residues(K,Path(d),mods=mods);ref=Residues(K,Path(d),True,mods=mods);assert r.tables==ref.tables
  count=0
  for m in mods:
   for t in range(3):
    vals=set()
    for l in range(K+1):
     vals|=exact[l][t]
     for z in range(m):
      assert r.tables[m][t][z][l]==max((v for v in vals if v%m==z),default=0);count+=1
 rng=random.Random(81);graphs=0
 for _ in range(200):
  fs=[p for p in (2,3,5,7) for _ in range(rng.randrange(4))]
  if not fs:continue
  n=prod(fs);g=Pivot(n,fs);w={f:rng.randrange(1,100) for f in g.ds[1:-1]};assert g.solve(w.__getitem__)[0]==full_distance(n,fs,w.__getitem__)[0];graphs+=1
 print('PASS',count,'exhaustive residue comparisons;',graphs,'weighted graph comparisons')
if __name__=='__main__':test()
