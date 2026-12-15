# Exact factor-4137 closure at the k=141 frontier

Let R=((2^141−1)/7−1)/72 and T=(R−2)/4137=1336944353231353855015311294551034407. The inherited R−2 product census at budget 259 is pinned in [6f7de7f, results.json, parentFinal.P](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json). The [factor-5199 closure](https://github.com/nazobayrak/Integer-Complexity/blob/95384e22ccef541e44e26b080f644565a1019f8f/dyadic-certificates/IC-141-factor5199-Tminus1-closed/README.md) had left 25 product roots open there.

The literal-one recurrence gives C(4137)=26. A product using factor 4137 at parent budget 259 needs C(T)≤233. At budget 233, six exact residue bounds and the exact small recurrence leave three additive candidates (smaller operands 1, 2, 3) and three proper-product candidates (1733, 4664509977443441, 165389807681234219). All six vanish after proof replay. The final difficult product uses 1733; C(1733)=23, and its complementary child 771462408096568871907277146307579 has empty additive and product lists at budget 210. Its bound is proved in this packet. This is not the S58 factor-1733 branch of R−2 itself, and does not close that branch. Conclude C(T)≥234 and exclude factor 4137. Within the inherited audited census the residual count goes 25→24. No new exponent is certified: k=140 is still the highest full check, and k=141 remains open.

## Replay and proof dependencies

Use the pinned [exact GMP table builder](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) as bound.cpp. Save both blocks below as replay.py and pack.json. Then run:

```sh
g++ -O3 bound.cpp -lgmpxx -lgmp -o bound
for m in 125 128 169 243 343 256; do ./bound "$m" 258 2 > "m$m"; done
python replay.py verify 125,128,169,243,343,256
```

The additive cap examines all unordered root cost splits using the exact maximum E. Where that cap is small, the recurrence gives exact costs for each candidate smaller addend. The product census enumerates all divisors from certified complete prime factorizations, with recursive Lucas primality checks; the allocation test uses exact at-most-budget tables and previously replayed child proofs. No factor discovery program is invoked in verify mode. The replay checks the inherited row order, the exact baseline on the new local target, the empty final lists, and all 45 independently replayed proof rows. No hashes stand in for recurrence verification; hashes identify the regenerated pinned table outputs:

```
7c43c2492858533adab3970ebba7a1bf49fca7f2c52b290002227bb66621e7e0  m125
6dad90380124e5c3c3247f33496ff1ab1d4fdf0bc9f99422eddc63bc488e102c  m128
646ca8eb0fbaca1a9eec8b6492defb6c8edf32aa38f097dff9c951a5f7d78908  m169
aea773a8a490079bed3fa4649648570322963ab7ca5ed4c9b2e86e48ffe1e824  m243
ac9433e8a93f488f301d0bebce3cfcbf44dd332d00078d09c04b2a2a6ce01f67  m343
6c8237291b3d61ab198b7d3c57cb4b1e0886182160cc8f3d334db781a6189df4  m256
```

```python
import sys,math,json,itertools,subprocess,functools,time
from pathlib import Path
B=259
target=5530938789318110898198342825557629341761-2
factor=4137
assert target%factor==0
target//=factor
mods=tuple(map(int,sys.argv[2].split(',')))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,B+1)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,B+1))
D={m:[list(map(int,l.split())) for l in Path('m'+str(m)).read_text().splitlines()] for m in mods}
assert all(len(tab)==B and all(len(row)==m and max(row)==E[b] and all(v==0 or v%m==j for j,v in enumerate(row)) for b,row in enumerate(tab)) and all(all(x<=y for x,y in zip(a,b)) for a,b in zip(tab,tab[1:])) for m,tab in D.items())
S=4137; C=[0,1]
for n in range(2,S+1):
 C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
known={}; proof=[]; F={}; cert={}
def islow(n,b,ms=mods):
 if n<=S:return C[n]<=b
 if b<1 or E[b]<n or known.get(n,0)>b:return False
 assert b<B
 return all(n<=D[m][b][n%m] for m in ms)
def fullalloc(a,y,b,ms=mods):
 return [i for i in range(1,b) if islow(a,i,ms) and islow(y,b-i,ms)]
def capped(n,b):
 return min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0))
def addroots(n,b):
 cap=capped(n,b)
 if cap>S:return None
 return [(a,b-C[a]) for a in range(1,cap+1) if islow(n-a,b-C[a])]
@functools.cache
def factors(n):
 if n==target:return [1733,4664509977443441,165389807681234219]
 if n==target//1733:return [4664509977443441,165389807681234219]
 try:
  out=subprocess.check_output(['factor',str(n)],timeout=3,text=True)
  pp=list(map(int,out.partition(':')[2].split()))
  return pp if math.prod(pp)==n else None
 except subprocess.TimeoutExpired:return None
@functools.cache
def prime(p):
 if p<=1000:return p>=2 and all(p%d for d in range(2,math.isqrt(p)+1))
 if p in cert:
  data=cert[p]
 else:
  if sys.argv[1]!='search':return False
  pp=factors(p-1)
  if not pp:return False
  data=None
  for a in range(2,400):
   if pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(pp)):
    data=[pp,a];break
  if not data:return False
 pp,a=data
 yes=math.prod(pp)==p-1 and all(prime(q) for q in pp) and pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(pp))
 if yes:cert[p]=data
 return yes
def products(n,b):
 if n not in F:
  if sys.argv[1]!='search':return None
  pp=factors(n)
  if pp is None or not all(prime(p) for p in pp):return None
  F[n]=pp
 pp=F[n]
 assert math.prod(pp)==n and all(prime(p) for p in pp)
 from collections import Counter
 ds=sorted(math.prod(z) for z in itertools.product(*([p**i for i in range(e+1)] for p,e in Counter(pp).items())))
 return [(a,min(alloc)) for a in ds if 1<a<=math.isqrt(n) and (alloc:=fullalloc(a,n//a,b))]
def row(n,b):
 A=addroots(n,b);P=products(n,b)
 return A,P
todo={}
@functools.cache
def close(n,b,dep):
 if not islow(n,b):return True
 if dep<=0 or n<=S or time.time()>stop:return False
 A,P=row(n,b)
 if A is None or P is None:return False
 todo[(n,b)]=[A,P]
 for a,c in sorted(A,key=lambda op:op[1]):
  close(n-a,c,dep-1)
 for a,k in reversed(P):
  if a<=S:close(n//a,b-C[a],dep-1)
  else:
   rem=fullalloc(a,n//a,b)
   if rem and not close(n//a,b-min(rem),dep-1):close(a,max(rem),dep-1)
 if row(n,b)!=([],[]):return False
 assert row(n,b)==([],[])
 known[n]=max(known.get(n,0),b+1);proof.append([n,b]);return True
mode=sys.argv[1]; cap=B-C[factor]; tracked=[]
if mode=='search':
    baseline=row(target,cap)
    inherited=json.loads(Path('add-pack.json').read_text());cert.update({int(k):v for k,v in inherited['cert'].items()});F.update({int(k):v for k,v in inherited['factor'].items()})
    for n,b in inherited['proof']:
        assert row(n,b)==([],[])
        known[n]=max(known.get(n,0),b+1);proof.append([n,b])
    print("C(factor), child, cap, baseline",C[factor],target,cap,baseline,flush=True,file=sys.stderr)
    stop=time.time()+65
    close(target,cap,20)
    initial=set(n for n,b in proof)|{target}
    Path('pack.json').write_text(json.dumps({'baseline':baseline,'cert':cert,'factor':{n:F[n] for n in initial if n in F},'proof':proof},separators=(',',':')))
else:
    pack=json.loads(Path('pack.json').read_text());cert.update({int(k):v for k,v in pack['cert'].items()});F.update({int(k):v for k,v in pack['factor'].items()})
    assert json.loads(json.dumps(row(target,cap)))==pack['baseline']
    for n,b in pack['proof']:
        assert row(n,b)==([],[])
        known[n]=max(known.get(n,0),b+1)
        proof.append([n,b])
print('CHILD',target//1733,cap-C[1733],row(target//1733,cap-C[1733]),file=sys.stderr)
if mode=='verify':
 assert (target,cap) in [tuple(x) for x in proof] and row(target,cap)==([],[]) and len(proof)==45
print(json.dumps({'cost':C[factor],'child':str(target),'cap':cap,'final':row(target,cap),'closed':(target,cap) in [tuple(p) for p in proof],'rows':len(proof)},separators=(',',':')))

```

```json
{"baseline":[[[1,232],[2,231],[3,230]],[[1733,23],[4664509977443441,102],[165389807681234219,111]]],"cert":{"1733":[[2,2,433],2],"1511":[[2,5,151],11],"3023":[[2,1511],5],"4519":[[2,3,3,251],3],"18077":[[2,2,4519],2],"3145399":[[2,3,29,18077],3],"264213517":[[2,2,3,7,3145399],6],"4664509977443441":[[2,2,2,2,5,73,3023,264213517],3],"7549":[[2,2,3,17,37],2],"27697":[[2,2,2,2,3,577],5],"1433":[[2,2,2,179],3],"329591":[[2,5,23,1433],13],"273860457811":[[2,3,5,27697,329591],2],"10954418312441":[[2,2,2,5,273860457811],3],"165389807681234219":[[2,7549,10954418312441],2],"95791":[[2,3,5,31,103],3],"53259797":[[2,2,139,95791],2],"163109":[[2,2,11,11,337],2],"44039431":[[2,3,3,3,5,163109],6],"9776753683":[[2,3,37,44039431],2],"2741":[[2,2,5,137],2],"9898381":[[2,2,3,3,5,127,433],2],"1519361889977":[[2,2,2,7,2741,9898381],3],"1057475875423993":[[2,2,2,3,29,1519361889977],5],"3617":[[2,2,2,2,2,113],3],"587413":[[2,2,3,3,3,3,7,7,37],5],"2349653":[[2,2,587413],2],"11027":[[2,37,149],2],"380212371457":[[2,2,2,2,2,2,2,2,2,2,2,2,2,3,23,61,11027],5],"303553":[[2,2,2,2,2,2,3,3,17,31],5],"156633349":[[2,2,3,43,303553],2],"2758313275891":[[2,3,5,587,156633349],2],"27583132758911":[[2,5,2758313275891],7],"1663":[[2,3,277],3],"5431":[[2,3,5,181],3],"282413":[[2,2,13,5431],2],"15462111751":[[2,3,5,5,5,73,282413],3],"7853":[[2,2,13,151],2],"55931":[[2,5,7,17,47],6],"889171":[[2,3,5,107,277],3],"397857785609":[[2,2,2,55931,889171],3],"124975087615499081":[[2,2,2,5,7853,397857785609],3],"1161047":[[2,751,773],5],"12329":[[2,2,2,23,67],3],"42781631":[[2,5,347,12329],7],"1579":[[2,3,263],3],"2659037":[[2,2,421,1579],2],"148571033339":[[2,7,13,307,2659037],2],"1188568266713":[[2,2,2,148571033339],3],"138102531603764814911613821":[[2,2,5,229,593,42781631,1188568266713],2],"2777":[[2,2,2,347],3],"3307":[[2,3,19,29],2],"866996191":[[2,3,3,3,5,971,3307],3],"218483040133":[[2,2,3,3,7,866996191],5],"1693":[[2,2,3,3,47],2],"829841":[[2,2,2,2,5,11,23,41],6],"1659683":[[2,829841],2],"48481":[[2,2,2,2,2,3,5,101],17],"6690379":[[2,3,23,48481],3],"37597833469455803":[[2,1693,1659683,6690379],2],"100153":[[2,2,2,3,3,13,107],5],"4206427":[[2,3,7,100153],3],"28283":[[2,79,179],2],"14820293":[[2,2,131,28283],2],"29640587":[[2,14820293],2],"3037":[[2,2,3,11,23],2],"3187":[[2,3,3,3,59],2],"414311":[[2,5,13,3187],7],"25165250141":[[2,2,5,3037,414311],3],"2633":[[2,2,2,7,47],3],"1429":[[2,2,3,7,17],6],"5717":[[2,2,1429],2],"34303":[[2,3,5717],17],"9604841":[[2,2,2,5,7,34303],3],"19209683":[[2,9604841],2],"3923":[[2,37,53],2],"105214861":[[2,2,3,3,5,149,3923],2],"83119740191":[[2,5,79,105214861],11],"6386815440445877813":[[2,2,19209683,83119740191],2]},"factor":{"6752244208239160883915713608843608":[2,2,2,37,2777,218483040133,37597833469455803],"334236088307838463753827823637758600":[2,2,2,5,5,31,43,463,863,4206427,29640587,25165250141],"334236088307838463753827823637758601":[607,53259797,9776753683,1057475875423993],"844030526029895110489464201105451":[37,2777,218483040133,37597833469455803],"286620536711578901527":[1733,165389807681234219],"668472176615676927507655647275517201":[3,3,29,797,1663,15462111751,124975087615499081],"668472176615676927507655647275517202":[2,607,53259797,9776753683,1057475875423993],"7596274734269055994405177809949059":[3,3,37,2777,218483040133,37597833469455803],"20256732624717482651747140826530824":[2,2,2,3,37,2777,218483040133,37597833469455803],"668472176615676927507655647275517203":[11,379,1161047,138102531603764814911613821],"128577068016094811984546191051263":[3,7,13,17,23,83,863,2633,6386815440445877813],"1688061052059790220978928402210902":[2,37,2777,218483040133,37597833469455803],"121540395748304895910482844959184946":[2,379,1161047,138102531603764814911613821],"42859022672031603994848730350421":[7,13,17,23,83,863,2633,6386815440445877813],"222824058871892309169218549091839067":[3,29,797,1663,15462111751,124975087615499081],"1336944353231353855015311294551034404":[2,2,607,53259797,9776753683,1057475875423993],"1336944353231353855015311294551034405":[3,5,3617,2349653,380212371457,27583132758911],"2532091578089685331468392603316353":[3,37,2777,218483040133,37597833469455803],"15192549468538111988810355619898118":[2,3,3,37,2777,218483040133,37597833469455803],"1336944353231353855015311294551034406":[2,11,379,1161047,138102531603764814911613821],"1336944353231353855015311294551034407":[1733,4664509977443441,165389807681234219],"1763778830120519597645529412336457":[11,1161047,138102531603764814911613821],"3376122104119580441957856804421804":[2,2,37,2777,218483040133,37597833469455803],"89129623548756923667687419636735627":[3617,2349653,380212371457,27583132758911],"148549372581261539446145699394559378":[2,29,797,1663,15462111751,124975087615499081],"10128366312358741325873570413265412":[2,2,3,37,2777,218483040133,37597833469455803],"60770197874152447955241422479592472":[2,2,2,3,3,37,2777,218483040133,37597833469455803],"60770197874152447955241422479592473":[379,1161047,138102531603764814911613821],"267388870646270771003062258910206881":[3,3617,2349653,380212371457,27583132758911],"771462408096568871907277146307578":[2,3,3,7,13,17,23,83,863,2633,6386815440445877813],"771462408096568871907277146307579":[4664509977443441,165389807681234219],"74274686290630769723072849697279689":[29,797,1663,15462111751,124975087615499081],"445648117743784618338437098183678134":[2,3,29,797,1663,15462111751,124975087615499081],"445648117743784618338437098183678135":[5,3617,2349653,380212371457,27583132758911],"5064183156179370662936785206632706":[2,3,37,2777,218483040133,37597833469455803],"30385098937076223977620711239796236":[2,2,3,3,37,2777,218483040133,37597833469455803],"385731204048284435953638573153789":[3,3,7,13,17,23,83,863,2633,6386815440445877813],"257154136032189623969092382102526":[2,3,7,13,17,23,83,863,2633,6386815440445877813],"8083595790909483253":[1733,4664509977443441],"3527557660241039195291058824672914":[2,11,1161047,138102531603764814911613821],"104681718955653729703003276318":[2,379,138102531603764814911613821],"85718045344063207989697460700842":[2,7,13,17,23,83,863,2633,6386815440445877813],"52340859477826864851501638159":[379,138102531603764814911613821]},"proof":[[334236088307838463753827823637758601,226],[668472176615676927507655647275517202,228],[1336944353231353855015311294551034404,230],[89129623548756923667687419636735627,223],[267388870646270771003062258910206881,226],[74274686290630769723072849697279689,222],[148549372581261539446145699394559378,224],[222824058871892309169218549091839067,225],[445648117743784618338437098183678134,227],[445648117743784618338437098183678135,228],[1336944353231353855015311294551034405,231],[52340859477826864851501638159,183],[104681718955653729703003276318,185],[1763778830120519597645529412336457,212],[3527557660241039195291058824672914,214],[844030526029895110489464201105451,209],[1688061052059790220978928402210902,211],[2532091578089685331468392603316353,212],[3376122104119580441957856804421804,213],[5064183156179370662936785206632706,214],[6752244208239160883915713608843608,215],[7596274734269055994405177809949059,215],[10128366312358741325873570413265412,216],[15192549468538111988810355619898118,217],[20256732624717482651747140826530824,218],[30385098937076223977620711239796236,219],[60770197874152447955241422479592472,221],[60770197874152447955241422479592473,222],[121540395748304895910482844959184946,224],[668472176615676927507655647275517201,228],[334236088307838463753827823637758600,226],[334236088307838463753827823637758601,227],[668472176615676927507655647275517202,229],[668472176615676927507655647275517203,230],[1336944353231353855015311294551034406,232],[8083595790909483253,122],[286620536711578901527,131],[42859022672031603994848730350421,201],[85718045344063207989697460700842,203],[128577068016094811984546191051263,204],[257154136032189623969092382102526,206],[385731204048284435953638573153789,207],[771462408096568871907277146307578,209],[771462408096568871907277146307579,210],[1336944353231353855015311294551034407,233]]}
```
