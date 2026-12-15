"""S58: factor-1733 Z-1 at trial 232, conditional on pinned imports.

Fetch ext.json from 238170bf91ec728618267092e7a99d1058966c5f,
  dyadic-certificates/IC-141-Rminus2-factor1733/ext.json.
Fetch bound-table.cpp from da0a69f24987c82f2c20bab2eb5be035d6475fc9,
  dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp.
Build with g++ -O3 -std=c++17 bound-table.cpp -lgmpxx -lgmp -o bound.
For m in 125 128 169 243 343 256 729, run ./bound "$m" 232 2 > "m$m".
Run python peer-check-Zminus1-232.py; output is the exact scoped census.
Imported proof rows are not re-proved by this script. No Y or endpoint claim.
"""
import hashlib, itertools, json, math
from collections import Counter
from functools import cache
from pathlib import Path

Z=1595769991147752711540202777137227161
X=Z-1
M=[125,128,169,243,343,256,729]
H=['5bec1c9e0663865f878b2e574dfb0933e576afec7c68c0b8a3215804b685e35e','1dece2a246f859bea6a278c6c8ca638f3893404573647fc2195088b4e515a991','a93fc7e1dad549b1117a34b92da56ca76898a8100199b69dbfc41ab805a8011f','26272498276c5f943275e0bce91cb66ad58e06cc6dbb2138745e82898e2c19f9','863bd92430a6ee7afe1d74d887ce31cad04d438ef1683af90396ad42637eb5c9','98a9a23318c2d1d3c2610f996e936cb104a0efc6282a2d5540eb0e723b2c2ba1','5623a371cd221d1bbdcfab90d80bed4ad3e2fc157baf8168a222706821d38a9c']
cert={"2081":[[2,2,2,2,2,5,13],3],"41570057":[[2,2,2,11,227,2081],3],"1570427":[[2,11,13,17,17,19],2],"12563417":[[2,2,2,1570427],3],"175887839":[[2,7,12563417],7],"2110654069":[[2,2,3,175887839],2],"84426162761":[[2,2,2,5,2110654069],3],"692347":[[2,3,23,29,173],2],"4154083":[[2,3,692347],2],"564955289":[[2,2,2,17,4154083],3],"132199537627":[[2,3,3,13,564955289],3],"766757318236601":[[2,2,2,5,5,29,132199537627],3],"8627":[[2,19,227],2],"18617":[[2,2,2,13,179],3],"1229":[[2,2,307],2],"9833":[[2,2,2,1229],3],"196661":[[2,2,5,9833],2],"3269685787":[[2,3,17,163,196661],3],"5355745319107":[[2,3,3,7,13,3269685787],2],"7689618456814257391":[[2,3,3,5,7,43,53,5355745319107],6],"3821":[[2,2,5,191],3],"924683":[[2,11,11,3821],2],"1409":[[2,2,2,2,2,2,2,11],3],"2819":[[2,1409],2],"575077":[[2,2,3,17,2819],2],"160592705528483":[[2,151,575077,924683],2],"963556233170899":[[2,3,160592705528483],2],"1259":[[2,17,37],2],"50291":[[2,5,47,107],2],"120397":[[2,2,3,79,127],2],"481589":[[2,2,120397],2],"5779069":[[2,2,3,481589],6],"2396708307587019551":[[2,5,5,131,1259,50291,5779069],11]}
@cache
def prime(p):
    if p<=1000:return p>=2 and all(p%d for d in range(2,math.isqrt(p)+1))
    F,a=cert[str(p)]
    return math.prod(F)==p-1 and all(2<=q<p and prime(q) for q in F) and pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//q,p)-1,p)==1 for q in set(F))
E=[0,1]+[3**(i//3) if i%3==0 else 4*3**(i//3-1) if i%3==1 else 2*3**(i//3) for i in range(2,234)]
assert all(E[k]==max(max(E[i]+E[k-i],E[i]*E[k-i]) for i in range(1,k//2+1)) for k in range(2,234))
D={}
for m,h in zip(M,H):
    raw=Path('m'+str(m)).read_bytes()
    assert hashlib.sha256(raw).hexdigest()==h
    T=D[m]=[list(map(int,l.split())) for l in raw.splitlines()]
    assert len(T)==233 and all(len(r)==m and max(r)==E[b] and all(v==0 or v%m==j for j,v in enumerate(r)) for b,r in enumerate(T))
    assert all(all(x<=y for x,y in zip(a,b)) for a,b in zip(T,T[1:]))
C=[0,1]
for n in range(2,1001):
    C.append(min(min(C[i]+C[n-i] for i in range(1,n//2+1)),min((C[i]+C[n//i] for i in range(2,math.isqrt(n)+1) if n%i==0),default=n)))
known={}
@cache
def low(n):
    if n<=1000:return C[n]
    return next((b for b in range(1,233) if n<=E[b] and all(n<=D[m][b][n%m] for m in M)),233)
def lo(n):return max(low(n),known.get(n,0))
def screen(n,b,F):
    assert 1<=b<=233 and math.prod(F)==n and all(prime(p) for p in F)
    cap=min(n//2,max((E[i] for i in range(1,b//2+1) if E[i]+E[b-i]>=n),default=0))
    assert cap<=1000
    A=[(a,b-C[a]) for a in range(1,cap+1) if lo(n-a)<=b-C[a]]
    ds=sorted(math.prod(s) for s in itertools.product(*[[p**j for j in range(e+1)] for p,e in Counter(F).items()]))
    P=[];count=0
    for a in ds:
        if 1<a<=math.isqrt(n):
            count+=1
            l,w=lo(a),lo(n//a)
            if l+w<=b:P.append((a,l,b-w,b-l,w))
    return dict(cap=cap,A=A,P=P,factor_pairs=count)
F=[593,41570057,84426162761,766757318236601]
FX=[2]*3+[3,5]+[13]*5+[29,8627,18617,7689618456814257391]
F2=[691,963556233170899,2396708307587019551]
assert screen(Z,233,F)==dict(cap=6,A=[(1,232),(2,231)],P=[],factor_pairs=7)
assert screen(Z-2,231,F2)==dict(cap=3,A=[],P=[],factor_pairs=3)
known[Z-2]=232
assert screen(Z,233,F)==dict(cap=6,A=[(1,232)],P=[],factor_pairs=7)
raw=screen(X,232,FX)
assert raw['cap']==4 and raw['A']==[] and raw['factor_pairs']==767 and len(raw['P'])==39
imports=[row for row in json.loads(Path('ext.json').read_text())['ver'] if X%int(row[0])==0]
assert len(imports)==37 and hashlib.sha256(json.dumps(imports,separators=(',',':')).encode()).hexdigest()=='5855b223d87df5dbc225bffce8aa7706807a88fca86f9ba29df3658028344df0'
for n,b in imports:
    n=int(n);known[n]=max(known.get(n,0),b+1)
prior=screen(X,232,FX)
assert prior['cap']==4 and prior['A']==[]
assert [r[0] for r in prior['P']]==[2,3,4,5,6,8,10,12,13,15,20,24,26,30,52,65,145,290,580,2197,4394,125850920,130095160,27649447124,28581906652,55298894248,107182149945,165896682744,214364299890]
def subf(n):
    f=[]
    for p in FX:
        if n%p==0:f.append(p);n//=p
    assert n==1
    return f
# Replay new rows only. Each row is a divisor of X and uses inherited prime data.
rows=[(30687884445149090606542361098792830,220,52),(24550307556119272485233888879034264,219,65),(2751327570944401226793453064029702,213,580),(363170230120107581142513149098140,207,4394),(12679843668586234503015176823,179,125850920),(125850920,53,125850920),(12266174938005016570487347701,179,130095160),(130095160,53,130095160),(27649447124,68,27649447124),(55831474456099301640816330,164,28581906652),(28581906652,68,28581906652),(55298894248,70,55298894248),(107182149945,72,107182149945),(9619059071905806784262765,159,165896682744),(7444196594146573552108844,158,214364299890),(214364299890,74,214364299890)]
proof=[]
for n,b,a in rows:
    assert n in (a,X//a) and X%a==0 and lo(n)<=b
    r=screen(n,b,subf(n));assert not r['A'] and not r['P'],(n,b,r)
    known[n]=b+1
    proof.append([str(n),b,a,r['cap'],r['factor_pairs']])
final=screen(X,232,FX)
ids=lambda r:[row[0] for row in r['P']]
assert final['A']==[] and ids(final)==[2,3,4,5,6,8,10,12,13,15,20,24,26,30,145,290,2197]
print(json.dumps(dict(target=str(X),budget=232,table_horizon=232,hashes=dict(zip(M,H)),inherited_import_count=len(imports),raw=raw,prior=prior,proof=proof,removed=sorted(set(ids(prior))-set(ids(final))),final=final,Z_frontier=screen(Z,233,F)),separators=(',',':')))
