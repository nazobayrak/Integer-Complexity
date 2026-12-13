"""Independent IC18 certificate verifier. No discovery cache or seed is trusted."""
import argparse, math, subprocess, tempfile, sys, time
from collections import Counter
from pathlib import Path
from functools import cache
from bisect import bisect_left
here=Path(__file__).resolve().parent
sys.path.insert(0,str(here.parent/'heavy'/'attack135-lift'))
from hybrid_fast import maximum, catalogue

def check(ok,reason):
    if not ok:raise ValueError(reason)

@cache
def width(n,t):
    # Integer break, arranged by the cheaper child cost.
    return min(n//2,max((maximum(i) for i in range(1,t//2+1)
             if maximum(i)+maximum(t-i)>=n),default=0))

def exact(S):
    c=[0,1]+[0]*(S-1)
    for n in range(2,S+1):
        u=1+c[n-1]
        for d in range(2,math.isqrt(n)+1):
            if n%d==0:u=min(u,c[d]+c[n//d])
        for a in range(1,width(n,u-1)+1):u=min(u,c[a]+c[n-a])
        c[n]=u
    return c

def scan(hits,atoms):
    # v16's separate full prime signature + product tree implementation
    if not hits:return
    roots=list(hits)
    with tempfile.TemporaryDirectory() as tmp:
        p=Path(tmp)

        subprocess.run(['g++','-O3','-std=c++17',str(here.parent/'v16/tree16.cpp'),
                        '-lgmpxx','-lgmp','-o',str(p/'scan')],check=True)
        def part(k):
            batch=roots[k:k+4096];q=p/f'roots{k}';o=p/f'out{k}'
            q.write_text(''.join(f'{x}\n' for x in batch))
            with o.open('w') as out:
                proc=subprocess.Popen([str(p/'scan'),str(q),'tree'],stdin=subprocess.PIPE,
                                      stdout=out,text=True)
                for x,c in atoms:proc.stdin.write(f'{x} {c}\n')
                proc.stdin.close()
                check(proc.wait()==0,'full scan failed')
            got={n:[] for n in batch}
            for line in o.read_text().splitlines():
                j,x,c=map(int,line.split());got[batch[j]].append((x,c))
            check(all(sorted(got[n])==sorted(hits[n]) for n in batch),'cone mismatch')
        from concurrent.futures import ThreadPoolExecutor
        with ThreadPoolExecutor(max_workers=2) as pool:
            list(pool.map(part,range(0,len(roots),4096)))

@cache
def rebuilt(K):
    price,atoms=catalogue(K) if K else ({},[])
    return price,atoms,dict(atoms)

def replay(cert,queries,allow_unknown=False):
    st=time.monotonic()
    lines=iter(cert.read_text().splitlines())
    tag,S,K=next(lines).split();S,K=int(S),int(K)
    check(tag=='IC18' and 4<=S<=3000000 and (K==0 or 4<=K<=4096),'header')
    prime=set();F={};H={};N={};Y={};answers=[]
    def proved(p):
        return p in prime or (2<=p<100000 and all(p%d for d in range(2,math.isqrt(p)+1)))
    for line in lines:
        op,*rest=line.split()
        if op in ('N','Y','R'):
            mode=rest.pop(0);n,t,*v=map(int,rest)
            check(mode in ('A','C') and n>=1 and 1<=t<=4096,'invalid query')
            if op=='R':
                check(v in ([0],[1],[2]),'result');answers.append((mode,n,t,v[0]))
            elif op=='N':
                check(len(v)==1,'negative format')
                if (n,mode) not in N or N[n,mode][0]<t:N[n,mode]=t,v[0]
            else:
                check(len(v)==2,'positive format')
                if (n,mode) not in Y or Y[n,mode][0]>t:Y[n,mode]=t,*v
            continue
        n,*v=map(int,rest)
        check(n>=2,'nonpositive')
        if op=='P':
            check(len(v)%3==0,'prime format')
            f=1;seen=set()
            for q,e,w in zip(v[::3],v[1::3],v[2::3]):
                check(2<=q<n and proved(q) and q not in seen and 1<=e<=n.bit_length(),'prime dependency')
                f*=q**e;seen.add(q)
                check((n-1)%f==0 and pow(w,n-1,n)==1 and math.gcd(pow(w,(n-1)//q,n)-1,n)==1,'witness')
            check(f*f>n,'Pocklington threshold');prime.add(n)
        elif op=='F':
            check(math.prod(v)==n and all(proved(p) for p in v),'factorization')
            F[n]=v
        elif op=='H':
            check(K and len(v)%2==0 and n not in H,'cone format');H[n]=list(zip(v[::2],v[1::2]))
        else:raise ValueError('unknown line')
    check(queries and [a[:3] for a in answers]==queries,'wrong target list')
    c=exact(S)
    price,atoms,atom=rebuilt(K)
    scan(H,atoms)
    @cache
    def quote(n):
        u=10**8;j=0
        while True:
            u=min(u,j+price.get(n,10**8))
            if n%3:return u
            n//=3;j+=3
    def low(n,t):return t<=K and (4*t<=13 or n**12>=3**(4*t-13))
    def no(n,t):
        if t<1 or maximum(t)<n:return True
        if n<=S:return c[n]>t
        if low(n,t):return quote(n)>t
        return N.get((n,'C'),(0,))[0]>=t
    def yes(n,t):
        if t<1:return False
        if n<=S:return c[n]<=t
        if K and quote(n)<=t:return True
        return Y.get((n,'C'),(10**8,))[0]<=t
    def ano(n,t):return width(n,t)==0 or N.get((n,'A'),(0,))[0]>=t
    def ayes(n,t):return Y.get((n,'A'),(10**8,))[0]<=t
    def sums(n,t,positive):
        if n==1:return False if positive else True
        w=width(n,t)
        if positive:return any(yes(n-j,t-c[j]) for j in range(1,min(w,S)+1))
        return w<=S and all(no(n-j,t-c[j]) for j in range(1,w+1))
    def ds(n):
        d=[1]
        for p,e in Counter(F[n]).items():d=[a*p**i for a in d for i in range(e+1)]
        return [a for a in d if 1<a<n]
    def half(d,n,t,i):
        return d**6*3**max(t-2*i,0)>=n**3*3**max(2*i-t,0)
    M=[maximum(i) for i in range(4097)]
    @cache
    def floor_cost(n):
        j=bisect_left(M,n)
        if n<=S:return c[n]
        return max(j,1+N.get((n,"C"),(0,))[0])
    def product(n,t,p):
        if p<0:
            check(t<=K and n**6>=3**max(0,2*t-13),'light product domain')
            if p==-1:options=((d,atom[d]) for d in ds(n) if d in atom)
            else:
                check((-p)%n==0,'ancestor')
                options=((d,i) for d,i in H[-p] if d<n and n%d==0)
            for d,i in options:
                if i<=t-2 and half(d,n,t,i):check(no(n//d,t-i),('light factor',n,t,d,i))
            return
        check(p==0 or p in F[n],'prime choice')
        for d in ds(n):
            if p and d%p:continue
            b=n//d
            # Replay every feasible allocation, without native interval pruning.
            for i in range(max(2,floor_cost(d)),t-floor_cost(b)+1):
                if not p and not half(d,n,t,i):continue
                if no(d,i) or no(b,t-i) or ano(d,i):continue
                raise ValueError(('uncovered allocation',n,t,p,d,i))
    # Each reference strictly reduces n, except C -> A at the same n.
    for (n,m),(t,p) in sorted(N.items()):
        check(n>=2,'negative on one')
        if m=='A':check(sums(n,t,False),('sum',n,t))
        else:
            check(ano(n,t),('addition missing',n,t))
            product(n,t,p)
    for (n,m),(t,d,i) in sorted(Y.items()):
        if m=='A':check(1<=d<n and yes(d,i) and yes(n-d,t-i),'positive sum')
        elif d==0:check(ayes(n,t),'positive root')
        else:check(1<d<n and n%d==0 and (yes(d,i) or ayes(d,i)) and yes(n//d,t-i),'positive product')
    for m,n,t,z in answers:
        if z==2:check(allow_unknown,'unknown claim');continue
        if m=='A':check(sums(n,t,z),('root sum',n,t,z))
        else:check((yes if z else no)(n,t),('root cost',n,t,z))
    print('REPLAYED',len(answers),'unknown',sum(z==2 for *_,z in answers),'negative',len(N),'positive',len(Y),
          'factorizations',len(F),'cones',len(H),'seconds',round(time.monotonic()-st,3))
    width.cache_clear()
    return answers

def inputs(path):
    return [(m,int(n),int(t)) for m,n,t in (s.split() for s in path.read_text().splitlines() if s.strip())]
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('queries',type=Path);p.add_argument('certificate',type=Path)
    p.add_argument('--allow-unknown',action='store_true')
    a=p.parse_args();replay(a.certificate,inputs(a.queries),a.allow_unknown)
