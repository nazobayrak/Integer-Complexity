from old import *
from hashlib import sha256
from pathlib import Path
d=json.loads(Path('solved.json').read_text())
for n,F in d['factors'].items():
 n=int(n);F=list(map(int,F))
 assert n not in fact or fact[n]==F
 fact[n]=F
for p,c in d['cert'].items():
 assert p not in cert or cert[p]==c
 cert[p]=c
def inherit_part(n):
 f=[];z=n
 for p in fact[N]:
  if z%p==0:f.append(p);z//=p
 assert z==1 and f
 fact[n]=f
for a,b in [(38403,200),(153,216),(51,219),(17,222)]:
 inherit_part(N//a);rule(N//a,b)
known[N-1]=231  # predecessor, T−3 was ruled out at 230
known[N//3-1]=228  # N−1=3*(N/3−1)
base=splits(N,231)
assert base==([],[ (3,228,4),(9,225,7)])
for a in (3,9):inherit_part(N//a)
K=N//9-1
before=splits(K,224)
assert [x[0] for x in before[1]]==[2,3,5,6,10,15,30] and not before[0]
for n,b in d['proof']:rule(int(n),b)
assert lower(K)==225 and splits(K,224)==([],[])
for n,b in [(N//9,225),(N//3,228),(N,231)]:rule(n,b)
assert lower(N)==232
print(json.dumps(dict(firstOldRows=4,newRows=proof[4:],sharedBefore=before,sharedAfter=splits(K,224),NBefore=base,NAfter=splits(N,231),NBound=lower(N),hashes={str(m):sha256(Path(f'm{m}').read_bytes()).hexdigest() for m in M}),separators=(',',':')))
