from itertools import combinations
from math import factorial, lcm
from random import Random

def determinant(M):
    if not M: return 1
    return sum((-1)**i*x*determinant([row[:i]+row[i+1:] for row in M[1:]])
               for i,x in enumerate(M[0]) if x)

def sub(A,rr,cc): return [[A[i][j] for j in cc] for i in rr]
def times(A,u): return [sum(x*y for x,y in zip(row,u)) for row in A]

def lift(A,b,r,u):
    d=len(u);p=len(b)
    assert all((x-y)%r==0 for x,y in zip(times(A,u),b))
    best=None
    for s in range(min(d,p),0,-1):
        for I in combinations(range(p),s):
            for J in combinations(range(d),s):
                M=sub(A,I,J);a=determinant(M)
                if a:
                    best=(I,J,M,a);break
            if best: break
        if best: break
    if not best:
        assert b==[0]*p
        return [0]*d
    I,J,M,a=best
    D=factorial(d); B=max(map(abs,b),default=0)
    assert r%abs(a)==0 and r>(d+1)*D*B
    out=u[:]; residue=[y-x for x,y in zip(times(A,u),b)]
    for j,k in enumerate(J):
        Mj=[row[:j]+[residue[I[i]]]+row[j+1:] for i,row in enumerate(M)]
        delta=determinant(Mj)
        assert delta%a==0
        out[k]+=delta//a
    assert times(A,out)==b
    # Compress free columns and re-solve the same nonsingular submatrix.
    for j in range(d):
        if j not in J: out[j]%=abs(a)
    rhs=[b[i]-sum(A[i][j]*out[j] for j in range(d) if j not in J) for i in I]
    for j,k in enumerate(J):
        v=determinant([row[:j]+[rhs[i]]+row[j+1:] for i,row in enumerate(M)])
        assert v%a==0
        out[k]=v//a
    assert times(A,out)==b and max(map(abs,out))<=d*D*(B+d)
    return out

def clusters(terms,r):
    # terms are (exponent residue, sign).
    L=len(terms);g=L.bit_length()+1
    assert terms and r>L*(g+1)
    exponents=sorted(set(e%r for e,c in terms))
    gap=None
    for a,b in zip(exponents,exponents[1:]+[exponents[0]+r]):
        if b-a>g:
            gap=b%r;break
    assert gap is not None
    rotated=sorted(((e-gap)%r,c) for e,c in terms)
    assert rotated[-1][0]<r-g
    m=(1<<r)-1
    S=sum(c*(1<<e) for e,c in rotated)
    assert S%m==0 and abs(S)<m and S==0
    bags=[]
    for e,c in rotated:
        if not bags or e-bags[-1][-1][0]>g: bags.append([])
        bags[-1].append((e,c))
    for B in bags:
        f=B[0][0]
        assert B[-1][0]-f<=(L-1)*g
        assert sum(c*(1<<(e-f)) for e,c in B)==0
    return len(bags)

def single_gate(r,n):
    m=(1<<r)-1
    # fix a global shift/sign so the sole gate is 1 ± 2^j.
    values={(1+(1<<i))%m for i in range(r)}
    values|={(1-(1<<i))%m for i in range(r)}
    x=n
    for _ in range(r):
        if x==1 or x in values or (-x)%m in values:return True
        x=x*2%m
    return False

def main():
    rng=Random(141)
    # Check integer lift and compression on 300 random consistent systems.
    for _ in range(300):
        d=rng.randint(1,4)
        p=rng.randint(1,6)
        A=[[rng.choice((-1,0,1)) for j in range(d)] for i in range(p)]
        x=[rng.randrange(-50,51) for i in range(d)]
        b=times(A,x)
        D=factorial(d);gate=lcm(*range(1,D+1))
        r=gate*((d+1)*D*max(map(abs,b),default=0)//gate+1)
        lift(A,b,r,[j%r for j in x])
    # A bad choice of period can hide the torsion.
    A=[[1,1],[1,-1]];b=[1,0]
    assert all((v-w)%7==0 for v,w in zip(times(A,[4,4]),b))
    assert not any(all((v-w)%8==0 for v,w in zip(times(A,[x,y]),b))
                   for x in range(8) for y in range(8))
    nclusters=0
    for _ in range(500):
        r=4093;terms=[]
        for k in range(rng.randint(1,8)):
            start=rng.randrange(r);sign=rng.choice((-1,1));j=rng.randint(1,3)
            terms.extend([(start, -sign)]*(1<<j)+[(start+j,sign)])
        # Keep r>L(g+1), but force rotations and collisions.
        nclusters+=clusters(terms,r)
    count=0
    for n in range(1,256):
        if not n%2:continue
        d=3;D=factorial(d); L=2+n.bit_length();g=L.bit_length()+1
        B=(L-1)*g+n.bit_length()-1
        h=max((d+1)*D*B+1,L*(g+1)+1)
        period=lcm(*range(1,D+1));r=period*((h+period-1)//period)
        expect=n==1 or any(n in ((1<<j)-1,(1<<j)+1) for j in range(1,10))
        assert single_gate(r,n)==expect,(r,n)
        count+=1
    print(f'300 integer lifts; 500 modular zero-sums split into {nclusters} zero clusters; {count} exact one-gate comparisons.')
    print('Determinant-2 counterexample: passes exponent period 7, fails period 8.')
if __name__=="__main__":main()

