from math import gcd
from random import Random

def order(m):
    while m%3==0:m//=3
    if m==1:return 1
    h=1;x=3%m
    while x!=1:h+=1;x=x*3%m
    return h

def ranked(m,L,K):
    V=[[[] for _ in range(m)] for _ in range(L+1)]
    A=[[[] for _ in range(m)] for _ in range(L+1)]
    P=[[[] for _ in range(m)] for _ in range(L+1)]
    V[1][1%m]=[1]
    for l in range(2,L+1):
        a=[set(x) for x in A[l-1]];p=[set(x) for x in P[l-1]]
        for i in range(1,l//2+1):
            j=l-i
            for r in range(m):
                for s in range(m):
                    aa=a[(r+s)%m];pp=p[r*s%m]
                    for x in V[i][r]:
                        for y in V[j][s]:
                            aa.add(x+y)
                            if x>1 and y>1:pp.add(x*y)
        for r in range(m):
            A[l][r]=sorted(a[r],reverse=True)[:K]
            P[l][r]=sorted(p[r],reverse=True)[:K]
            V[l][r]=sorted(set(V[l-1][r])|a[r]|p[r],reverse=True)[:K]
    return V,A,P

def comps(q,d):
    if d==1:
        yield (q,);return
    for i in range(q+1):
        for tail in comps(q-i,d-1):yield (i,)+tail

def test_concentration():
    rng=Random(904);checks=0
    for _ in range(300):
        d=rng.randrange(2,6);h=rng.randrange(1,4);q=rng.randrange(2,10);K=rng.randrange(1,5)
        coeff={i:rng.randrange(1,6) for i in range(1<<d) if rng.randrange(3)==0}
        if not coeff:coeff={0:1}
        groups={}
        for i in range(d):groups.setdefault(tuple(a for a in coeff if a>>i&1),[]).append(i)
        def value(e):return sum(c*3**(h*sum(e[i] for i in range(d) if a>>i&1)) for a,c in coeff.items())
        full=set();restricted=set()
        for s in range(q+1):
            for e in comps(s,d):
                n=value(e);full.add(n)
                gs=[sum(e[i] for i in g) for key,g in groups.items() if key]
                if not gs or q-max(gs)<=K-1:restricted.add(n)
        if sorted(full,reverse=True)[:K]!=sorted(restricted,reverse=True)[:K]:raise RuntimeError('concentration failure')
        checks+=1
    print('random multilinear rank concentration cases:',checks)

def main():
    test_concentration()
    total=0;K=4;L=75
    print('m h last_failure_V last_failure_A last_failure_P (all 4 ranks; missing entries skipped)')
    for m in range(1,11):
        h=order(m);D=3*h;z=3**h;last=[]
        for tab in ranked(m,L,K):
            f=-1
            for l in range(1,L-2*D+1):
                for r in range(m):
                    a,b,c=(tab[i][r] for i in (l,l+D,l+2*D))
                    for i in range(min(len(a),len(b),len(c))):
                        total+=1
                        if c[i]-(z+1)*b[i]+z*a[i]:f=l
            last.append(f)
        print(m,h,*last,flush=True)
    print('rank recurrence scalar checks:',total)
    # Number of binary strings of total trailing digit cost <= R-1.
    # Exact cost recurrence for trailing strings: 0 costs 2, 1 costs 3.
    f=[0]*101;f[0]=1
    for r in range(1,len(f)):f[r]=(f[r-2] if r>=2 else 0)+(f[r-3] if r>=3 else 0)
    for R in (10,20,40,80,100):print('binary Horner budget',R,'distinct integers',sum(f[:R]))
if __name__=='__main__':main()
