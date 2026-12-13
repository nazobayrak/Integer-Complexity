from pathlib import Path
from math import isqrt
from bisect import bisect_left
# Read generated tables; every value is an exact residue-constrained maximum.
mods=[16,27,32,49,64,81,60,96,125,128]
F={};G={}
for m in mods:
 f=[[0]*280 for _ in range(m)];g=[[0]*280 for _ in range(m)]
 for line in Path(f'/tmp/mod{m}.txt').read_text().splitlines():
  c,r,u,v=map(int,line.split());f[r][c]=u;g[r][c]=v
 F[m]=f;G[m]=g
E=[max(F[16][r][c] for r in range(16)) for c in range(280)]
C=[0,1]
for n in range(2,10001):
 C.append(min(min(C[j]+C[n-j] for j in range(1,n//2+1)),min((C[j]+C[n//j] for j in range(2,isqrt(n)+1) if n%j==0),default=10**9)))
def lb(n):
 if n<len(C):return C[n]
 return max(bisect_left(F[m][n%m],n) for m in mods)
def ub(n):
 if n<len(C):return C[n]
 best=10**9
 for b in range(2,13):
  digs=[];x=n
  while x:digs.append(x%b);x//=b
  best=min(best,C[digs[-1]]+sum(C[b]+C[d] for d in digs[:-1]))
 return best
# For each modulus and target residue, compatible pairs of residues.
P={m:[[(x,y) for x in range(m) for y in range(m) if x*y%m==r] for r in range(m)] for m in mods}
for k in [135]:
 for s in [1,2]:
  N=2**k;L=2*k-s
  assert E[L-next(c for c,v in enumerate(E) if 3*v>2*N)] <= 243
  candidates=[a for a in range(1,244) if all(G[m][(N-a)%m][L-C[a]]>=N-a for m in mods)]
  rows=[]
  for a in candidates:
   B=N-a;t=L-C[a]; gain_a=C[a]-C[a//2] if a%2==0 else None
   divs=[d for d in range(2,10001) if B%d==0]
   # For at-most budget i, its paired budget is t-i. WLOG i<=t-i.
   split0=list(range(2,t//2+1)); split1=[]; split2=[]
   for i in split0:
    j=t-i
    if all(any(F[m][x][i]>=2 and F[m][y][j]>=2 and F[m][x][i]*F[m][y][j]>=B for x,y in P[m][B%m]) for m in mods):
     split1.append(i)
     if E[i]<=10000:
      if not any(C[d]<=i and lb(B//d)<=j and (gain_a is None or all(x%2 or lb(x)-ub(x//2)<=2-s-gain_a for x in (d,B//d))) for d in divs):continue
     split2.append(i)
   rows.append((a,len(split0),len(split1),len(split2),min(split2,default=-1),','.join(map(str,split2))))
  print(k,s,'candidates',len(candidates),'before splits',sum(r[1] for r in rows),'common budget splits',sum(r[2] for r in rows),'after exact small-factor divisors',sum(r[3] for r in rows),'eliminated roots',[r[0] for r in rows if not r[3]],flush=True)
  Path(f'shared_split_{k}_{s}.csv').write_text('A,budget_splits,common_modular_splits,after_small_factor,minimum_budget,remaining_budgets\n'+'\n'.join(','.join(map(str,r[:5]))+',"'+r[5]+'"' for r in rows)+'\n')
