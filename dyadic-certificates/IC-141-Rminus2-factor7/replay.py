import math,json,io,contextlib,runpy,sys
from pathlib import Path
from functools import cache
from bisect import bisect_left
from hashlib import sha256
from types import SimpleNamespace

argv=sys.argv[:];sys.argv=['base.py']
try:
    with contextlib.redirect_stdout(io.StringIO()) as out:
        k=runpy.run_path('base.py',run_name='pinned_base')
finally:
    sys.argv=argv
assert json.loads(out.getvalue())==json.loads(Path('baseline.json').read_text())
g=k['split'].__globals__
q=SimpleNamespace(**g)
R=q.R; N=(R-2)//7; B=253
assert 7*N==R-2 and q.C[7]==6 and B+q.C[7]==259
original= q.split(N,B,'all')
for m,p in [(256,128),(729,243)]:
    data=Path(f'm{m}').read_bytes()
    T=[list(map(int,row.split())) for row in data.splitlines()]
    W=[list(map(int,row.split())) for row in Path(f'w{m}').read_bytes().splitlines()]
    assert len(T)==260 and len(W)==26 and W==T[:26]
    assert all(len(row)==m and max(row)==q.E[b] and all(x==0 or x%m==r for r,x in enumerate(row)) for b,row in enumerate(T))
    assert all(all(x<=y for x,y in zip(a,b)) for a,b in zip(T,T[1:]))
    for t,row in enumerate(T):
        assert all(max(row[r::p])==q.S[p][r][t] for r in range(p))
    q.S[m]=list(zip(*T));q.hashes[m]=sha256(data).hexdigest()
    g['M']=(*g['M'],m)
q.mod.cache_clear()
after_mod=q.split(N,B,'all')
assert N in q.factor and q.factor[N]==[p for p in q.factor[R-2] if p!=7]
before= q.split(R-2,259,'all')
old_factors=set(q.factor);old_certs=set(q.cert);proof=[]
def verify_row(n,b):
    assert q.lo(n,'all')<=b
    z=q.split(n,b,'all')
    assert not z['A'] and not z['P'],(n,b,z)
    q.known[n]=b+1
    proof.append([str(n),b,z['cap'],len(q.pairs(n))])

def finish(blockers):
    post=q.split(N,B,'all')
    parent=q.split(R-2,259,'all')
    # If the local trial is closed, the parent root 7 must disappear.
    assert ((any(p[0]==7 for p in parent['P'])) == (q.lo(N,'all')<=B))
    ids=lambda r:dict(A=[str(row[0]) for row in r['A']],P=[str(row[0]) for row in r['P']])
    result=dict(n=str(N),b=B,hashes=q.hashes,baseline=original,newtables=after_mod,final=post,L=q.lo(N,'all'),
                localCounts=[(len(z['A']),len(z['P'])) for z in (original,after_mod,post)],removedLocal={t:sorted(set(ids(original)[t])-set(ids(post)[t]),key=int) for t in ('A','P')},
                parentBefore=before,parentFinal=parent,parentRemoved=sorted(set(p[0] for p in before['P'])-set(p[0] for p in parent['P'])),proofRows=proof,blockers=blockers)
    print(json.dumps(result,separators=(',',':')))

if sys.argv[1]=='verify':
    d=json.loads(Path('ext.json').read_text())
    for p,c in d['cert'].items():
        assert p not in q.cert
        q.cert[p]=c
    for n,f in d['factor'].items():
        assert int(n) not in q.factor
        q.factor[int(n)]=list(map(int,f))
        q.pairs(int(n)) # complete prime-witness and unordered-product replay
    for n,b in d['ver']:verify_row(int(n),b)
    # Exact smaller frontier: replay identified unresolved nodes, not tool discovery status text.
    blockers=[]
    for n,b in d['frontier']:
        n=int(n)
        if q.lo(n,'all')>b:continue
        if n<=q.EXACT:
            blockers.append([str(n),b,{'exactSmallCost':q.C[n]}])
        elif n in q.factor:
            z=q.split(n,b,'all')
            if z['A'] or z['P']:blockers.append([str(n),b,z])
        else:blockers.append([str(n),b,q.split(n,b,'all',products=False)])
    finish(blockers)
else:
    from sympy import factorint,isprime
    from time import monotonic
    import subprocess
    start=monotonic(); attempted=set(); nodes=0; factors_attempted=set(); limit=430
    if Path('resume.json').exists():
        d=json.loads(Path('resume.json').read_text())
        q.cert.update(d['cert'])
        q.factor.update({int(n):list(map(int,F)) for n,F in d['factor'].items()})
        for n,b in d['ver']:verify_row(int(n),b)
    offered={}
    for path in Path('.').glob('f[0-9]*'):
        s=path.read_text().strip()
        if s:
            n,f=s.split(':',1);offered[int(n)]=list(map(int,f.split()))
    def external_f(n):
        try:
            s=subprocess.check_output(['factor',str(n)],text=True,timeout=4)
            z=list(map(int,s.strip().split(':',1)[1].split()))
            return z if math.prod(z)==n else []
        except (subprocess.SubprocessError,FileNotFoundError,ValueError,IndexError):return []
    def establish_prime(p):
        if p<1000000 or str(p) in q.cert:
            return q.prime(p)
        if not isprime(p):return 0
        f=factorint(p-1,limit=15000)
        if math.prod(int(k)**int(e) for k,e in f.items())!=p-1:return 0
        ps=sorted(map(int,f))
        if any(not isprime(k) for k in ps):
            alt=external_f(p-1)
            if not alt:return 0
            ps=sorted(set(alt))
        if not all(establish_prime(k) for k in ps):return 0
        for a in range(2,1000):
            if pow(a,p-1,p)==1 and all(math.gcd(pow(a,(p-1)//k,p)-1,p)==1 for k in ps):
                q.cert[str(p)]={'factors':list(map(str,ps)),'witness':str(a)}
                return q.prime(p)
        return 0
    def discover(n):
        if n in q.factor:return True
        if n in factors_attempted:return False
        factors_attempted.add(n)
        if n in offered:F=sorted(offered[n])
        else:
            f=factorint(n,limit=22000)
            F=sorted(int(p) for p,e in f.items() for _ in range(e))
        if math.prod(F)!=n or not all(establish_prime(p) for p in sorted(set(F))):return False
        q.factor[n]=F;q.pairs(n)
        return True
    def halfsplit(n,b):
        cap=min(n//2,max([0]+[q.E[i] for i in range(1,b//2+1) if q.E[i]+q.E[b-i]>=n]))
        if cap>1000:return None
        return [(a,b-q.C[a]) for a in range(1,cap+1) if q.C[a]+q.lo(n-a,'all')<=b]
    def close(n,b,d):
        global nodes
        if q.lo(n,'all')>b:return True
        if n<=q.EXACT:return False # exact small DP has a witness
        key=(n,b)
        if d<=0 or nodes>=limit or monotonic()-start>65 or key in attempted:return False
        attempted.add(key);nodes+=1
        A=halfsplit(n,b)
        if A is None:return False
        if not discover(n):return False
        if nodes%50==0:print('discovery',nodes,len(proof),file=sys.stderr,flush=True)
        for a,t in A:
            if not close(n-a,t,d-1) and d>=3:
                for v in range(q.lo(n-a,'all'),t):
                    if not close(n-a,v,d-2):break
        for a,_,_ in q.split(n,b,'all')['P']:
            v=n//a
            if q.lo(a,'all')+q.lo(v,'all')>b:continue
            # Test dominant complement capacity, then tighten both children if needed.
            if close(v,b-q.lo(a,'all'),d-1):continue
            if close(a,b-q.lo(v,'all'),d-1):continue
            for x,y in [(a,v),(v,a)]:
                if d<3:break
                for t in range(q.lo(x,'all'),b-q.lo(y,'all')+1):
                    if not close(x,t,d-2):break
        z=q.split(n,b,'all')
        if not z['A'] and not z['P']:
            verify_row(n,b)
            return True
        return False
    for t in range(q.lo(N,'all'),B+1):
        close(N,t,5)
        print('root',t,q.lo(N,'all'),len(proof),nodes,file=sys.stderr,flush=True)
    local=q.split(N,B,'all')
    work=[(N-a,t) for a,t in local['A']]
    for a,t,u in local['P']:work.extend([(a,u),(N//a,t)])
    work=sorted({(n,t) for n,t in work if q.lo(n,'all')<=t},key=lambda e:(e[1],e[0]))
    ext=dict(cert={p:c for p,c in sorted(q.cert.items(),key=lambda x:int(x[0])) if p not in old_certs},factor={str(n):list(map(str,F)) for n,F in sorted(q.factor.items()) if n not in old_factors},ver=[[n,b] for n,b,*_ in proof],frontier=[[str(n),b] for n,b in work])
    # Keep complete factor metadata for immediate open obligations and actual proof rows only.
    needed={int(n) for n,b in ext['ver']+ext['frontier']}
    ext['factor']={n:F for n,F in ext['factor'].items() if int(n) in needed}
    used=set()
    def use(p):
        if p in ext['cert'] and p not in used:
            used.add(p)
            for z in ext['cert'][p]['factors']:use(z)
    for l in ext['factor'].values():
        for p in l:use(p)
    ext['cert']={p:c for p,c in ext['cert'].items() if p in used}
    Path('ext.json').write_text(json.dumps(ext,separators=(',',':'))+'\n')
    print('new',len(proof),len(ext['factor']),len(ext['cert']),len(work),file=sys.stderr)
