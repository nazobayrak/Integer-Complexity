import sys,math,json,itertools,subprocess,functools,time
from pathlib import Path
B=259
target=5530938789318110898198342825557629341761-2
factor=int(sys.argv[2])
assert target%factor==0
target//=factor
mods=tuple(map(int,sys.argv[1].split(',')))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,260)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,260))
D={m:[list(map(int,l.split())) for l in Path('m'+str(m)).read_text().splitlines()] for m in mods}
assert all(len(tab)==B and all(len(row)==m and max(row)==E[b] and all(v==0 or v%m==j for j,v in enumerate(row)) for b,row in enumerate(tab)) and all(all(x<=y for x,y in zip(a,b)) for a,b in zip(tab,tab[1:])) for m,tab in D.items())
S=1000; C=[0,1]
for n in range(2,S+1):
 C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))

def allowed(n,b):
 if b<1:return False
 if n<=S:return C[n]<=b
 return E[b]>=n and all(n<=D[m][b][n%m] for m in mods)
def additive(n,b):
 cap=min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0))
 assert cap<=S
 return cap,[[a,b-C[a]] for a in range(1,cap+1) if allowed(n-a,b-C[a])]
caps={3:256,7:253,21:250,1733:236,12131:230}
b=caps[factor];lim,raw=additive(target,b)
if factor in (3,21):
 old=json.loads(Path(f"factor{factor}-child.json").read_text())
 assert old['cap']==b and old['alloc'][0]==259-b
 imported=old['final'][0]
elif factor in (7,1733):
 old=json.loads(Path(f"factor{factor}-prior.json").read_text())
 assert int(old['n'])==target and old['b']==b
 imported=old['final']['A']
else:
 old=json.loads(Path("factor1733-prior.json").read_text())
 assert int(old['n'])*1733==target*12131 and old['b']==236
 found=[data['A'] for n,t,data in old['blockers'] if int(n)==target and t==b]
 assert len(found)==1;imported=found[0]
matched=[a for a in raw if a in imported]
assert matched==imported
print(json.dumps({'factor':factor,'target':str(target),'cap':b,'smallAddendCap':lim,'tableOnly':raw,'merged':matched},separators=(',',':')))
