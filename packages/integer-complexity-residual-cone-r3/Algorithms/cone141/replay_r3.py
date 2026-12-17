"""Independent ascending-value replay. Regenerate all tables via prepare.py.
No archived inequalities, dyadic anchors, or discovery caches are trusted.
The complete defect-three catalogue theorem is an explicit mathematical premise.
"""
from pathlib import Path
import sys,math,time,json,subprocess,os,tempfile
from collections import Counter
from itertools import product
from functools import cache
from bisect import bisect_left,bisect_right
ROOT=Path(__file__).resolve().parents[1];sys.path[:0]=[str(ROOT),str(ROOT/'dag5')]
from tables import maximum
from primes4 import lucas
K=282;Q=((1<<141)-1)//7;LIMIT=2**141

def need(b,msg):
    if not b:raise ValueError(msg)

def main():
    t0=time.monotonic();M=[maximum(i) for i in range(K+1)];p3=[3**i for i in range(K+1)];C=Path('small.bin').read_bytes();need(len(C)==2000001,'small table length')
    from r3 import MappedCore, SmoothAtoms
    cat=MappedCore();res={};ares={}
    for m,t,r,v,a,b in (map(int,s.split()) for s in open('residues.dat')):
        if m not in res:res[m]=[[0]*(K+1) for _ in range(m)];ares[m]=[[0]*(K+1) for _ in range(m)]
        res[m][r][t]=v;ares[m][r][t]=a
    from digit_bounds import digit_thresholds, digits
    @cache
    def base(n):
        need(1<=n<LIMIT,('base domain',n))
        if n<len(C):return C[n]
        v=n;z=0
        while v%3==0:v//=3;z+=3
        b=bisect_left(M,n)
        if v==1:b=max(b,z)
        else:b=max(b,min(K+1,bisect_right(p3,n**3)+3,cat.get(v,K+1)+z))
        for m,R in res.items():
            if b>K:break
            row=R[n%m]
            # Monotone at-most-budget maxima can only raise the current bound.
            if row[b]<n:b=bisect_left(row,n,b+1)
        if thresholds and b <= K:
            numerator, denominator = thresholds[min(digits(n), len(thresholds)-1)]
            # Independently invert the exact charge inequality by ceiling division.
            required = (numerator * n**3 + denominator - 1) // denominator
            b = bisect_left(p3, required, b)
        return b
    path=sys.argv[1] if len(sys.argv)>1 else 'search.json';witness=sys.argv[2] if len(sys.argv)>2 else 'all.lucas';data=json.load(open(path));prime=lucas(witness,'replay-prime.tmp');factors={} if data.get('seedless') else {int(n):fs for n,fs in json.load(open('factors.json')).items()};need(data.get('seedless') or set(factors)=={Q-1,Q-2},'target factor domains')
    need('digit_cutoff' not in data or data['digit_cutoff'] == 90, 'unknown digit rule')
    thresholds = digit_thresholds() if 'digit_cutoff' in data else None
    for n,fs in factors.items():need(math.prod(fs)==n and all(prime(p) for p in fs),'ancestor factor proof')
    claims={};seed_count=0
    def add(n,h,m,fs):
        need(2<=n<LIMIT and 1<=h<=K and m in ('factor','atom','heavy','pivot'),('claim domain',n,h,m))
        if m in ('factor','heavy','pivot'):need(fs and math.prod(fs)==n and all(prime(p) for p in fs),('factor proof',n))
        else:need(not fs,'unexpected atom factors')
        if h>claims.get(n,(0,None,None))[0]:claims[n]=(h,m,fs)
    for r in ([] if data.get('seedless') else json.load(open('cone.json'))):
        N=r['n'];need(N in factors,'unknown ancestor')
        for n,h,*_ in r['labels']:
            need(N%n==0,'nondivisor label');x=n;fs=[]
            for p in sorted(set(factors[N])):
                while x%p==0:x//=p;fs.append(p)
            need(x==1,'ancestor mismatch');add(n,h,'factor',fs);seed_count+=1
    for n,h,m,fs in data['rows']:add(n,h,m,fs)
    print('prime closure and input validated',len(claims),'merged claims, seed rows',seed_count,'search rows',len(data['rows']),flush=True)
    mode=os.getenv('IC_SCANNER','smooth')
    scanner=None
    if mode=='smooth':
        # Every atom hit has f <= n//2. Include all merged claims, even
        # those above the requested target. prepare.py emits increasing f.
        cap=max((n//2 for n,(_,method,_) in claims.items()
                 if method in ('atom','heavy')),default=0)
        atoms=[]
        with open('atoms.dat') as src, tempfile.NamedTemporaryFile(mode='w') as tmp:
            for line in src:
                f,c=map(int,line.split())
                if f>cap:continue
                atoms.append((f,c))
                tmp.write(line)
            need(atoms or cap<2,"missing eligible atom catalogue prefix")
            tmp.flush()
            # READY is emitted after the native process consumes the file.
            if atoms:scanner=SmoothAtoms(atoms,path=tmp.name)
    else:
        atoms=[tuple(map(int,s.split())) for s in open('atoms.dat')]
    if mode=='native':
        from nativeatoms import NativeAtoms
        scanner=NativeAtoms(atoms)
    elif mode=='defect':
        from nativeatoms import DefectAtoms
        scanner=DefectAtoms(atoms)
    elif mode=='gcd':
        from atoms import Atoms
        scanner=Atoms()
    elif mode not in ('smooth','linear','legacy'):raise ValueError('unknown scanner')
    if mode=='legacy':
        queries=[(n,h-1) for n,(h,m,fs) in sorted(claims.items()) if m in ('atom','heavy') and base(n)<h]
        lookup={n:[] for n,t in queries}
        with tempfile.TemporaryFile(mode='w+') as inp:
            inp.write(f'{len(atoms)} {len(queries)}\n')
            for f,c in atoms:inp.write(f'{f} {c}\n')
            for n,t in queries:inp.write(f'{n} {t}\n')
            inp.seek(0)
            raw=subprocess.check_output([str(Path(__file__).resolve().with_name('legacy_linear6'))],stdin=inp,text=True)
        for line in raw.splitlines():
            j,f,c=map(int,line.split());need(0<=j<len(queries),'legacy query index');n,t=queries[j]
            need(f>1 and f<=n//2 and n%f==0 and c<=t-2,'legacy invalid hit');lookup[n].append((f,c))
    done={};adone={};stats=Counter()
    def lb(n):return max(base(n),done.get(n,0))
    def sumcheck(n,h):
        budget=h-1
        w=0
        j=bisect_left(M,(n+1)//2)
        for i in range(min(budget-1,budget-j),0,-1):
            if M[i]+M[budget-i]>=n:
                w=min(n//2,M[i]);break
        need(w<len(C),('width',n,h,w))
        for a in range(1,w+1):
            # A saving leaves at most h-1-C[a] ones for the other child.
            remaining=budget-C[a]
            b=n-a
            if remaining<1 or M[remaining]<b:continue
            bound=lb(b)
            stats['sum_checks']+=1
            need(bound>remaining,('open sum',n,h,a,C[a],bound))
    addclaims={}
    for n,h in data.get('addrows',[]):
        need(2<=n<LIMIT and 1<=h<=K,('add claim domain',n,h));addclaims[n]=max(addclaims.get(n,0),h)
    for n in sorted(set(claims)|set(addclaims)):
        if n in addclaims:
            sumcheck(n,addclaims[n]);adone[n]=addclaims[n];stats['add_root_rows']+=1
        if n not in claims:continue
        h,m,fs=claims[n]
        if base(n)>=h:stats['base_rows']+=1;done[n]=h;continue
        sumcheck(n,h)
        if m=='pivot':
            from pivotlogic import pivot,upper
            ds=sorted(math.prod(x) for x in product(*(tuple(p**j for j in range(e+1)) for p,e in Counter(fs).items())))
            need(len(ds)==len(set(ds)) and ds[0]==1 and ds[-1]==n,'pivot divisor enumeration')
            p=pivot(fs)
            for f in ds[1:-1]:
                if f%p:continue
                a=max([lb(f),adone.get(f,0)]+[bisect_left(R[f%m],f) for m,R in ares.items()]);b=n//f
                stats['pivot_checks']+=1;need(a>upper(f,C) or a+lb(b)>=h,('open pivot',n,h,f,a,lb(b)))
        elif m=='factor':
            # Independent Cartesian factor enumeration, no lattice pointer or search scheduling.
            ds=sorted(math.prod(x) for x in product(*(tuple(p**j for j in range(e+1)) for p,e in Counter(fs).items())))
            need(len(ds)==len(set(ds)) and ds[0]==1 and ds[-1]==n,'divisor enumeration')
            for a in ds[1:]:
                if a*a>n:break
                stats['product_checks']+=1;need(lb(a)+lb(n//a)>=h,('open product',n,h,a,lb(a),lb(n//a)))
        else:
            t=h-1;cap=9 if m=='heavy' else 6;need(t<=cap or 3**(t-cap)<=n**3,('catalogue coverage guard',n,t));need(m!='heavy' or (t>6 and 3**(t-6)>n**3),('heavy lower guard',n,t))
            stats['atom_rows']+=1
            candidates=lookup[n] if mode=='legacy' else atoms if scanner is None else (scanner.raw(n,t-2) if mode=='native' else scanner.hits(n,t,m=='heavy'))
            for f,c in candidates:
                if f>n//2:break
                if c>t-2 or n%f:continue
                # exact eligibility; independent cross-multiplication
                if n**3*3**(2*c)>f**6*3**t:continue
                stats['atom_checks']+=1;need(c+lb(n//f)>=h,('open atom',n,h,f,c,lb(n//f)))
            if m=='heavy':
                ds=sorted(math.prod(x) for x in product(*(tuple(p**j for j in range(e+1)) for p,e in Counter(fs).items())))
                for a in ds[1:]:
                    if a*a>n:break
                    b=n//a
                    stats['heavy_checks']+=1
                    # A heavy atom has strict defect > 3 and is optimal.
                    # Exact small costs below that floor exclude it altogether.
                    left=bisect_right(p3,a**3)+3
                    if a<len(C):
                        if C[a]<left:continue
                        left=C[a]
                    right=bisect_right(p3,b**3)+3
                    if b<len(C):
                        if C[b]<right:continue
                        right=C[b]
                    left=max(left,adone.get(a,0))
                    right=max(right,adone.get(b,0))
                    # Intersect the feasible cost interval with each additive
                    # residue constraint before consulting unrestricted bounds.
                    for m,R in ares.items():
                        if left+right>=h:break
                        ra,rb=R[a%m],R[b%m]
                        if ra[left]<a:left=bisect_left(ra,a,left+1)
                        if rb[right]<b:right=bisect_left(rb,b,right+1)
                    if left+right>=h:continue
                    stats['heavy_full_checks']+=1
                    need(max(left,lb(a))+max(right,lb(b))>=h,('open heavy pair',n,h,a,b))
        done[n]=h;stats['expanded']+=1
    targets=[(Q-2,271),(Q-1,270)] if len(sys.argv)<5 else [(int(sys.argv[3]),int(sys.argv[4]))]
    for n,h in targets:need(lb(n)>=h,('unproved target',n,h));print('VERIFIED unrestricted C(n)>=',h,'n=',n,'bound',lb(n),flush=True)
    if 'add_target' in data:
        n,h=data['add_target'];need(n==Q and h==275,'wrong additive target');sumcheck(n,h);print('VERIFIED additive C_+(Q)>=',h,flush=True)
    if mode in ("smooth", "native", "defect") and scanner is not None:scanner.close()
    print('PASS',dict(stats),'seconds',time.monotonic()-t0,flush=True)
if __name__=='__main__':main()
