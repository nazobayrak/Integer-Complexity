from math import isqrt
from fractions import Fraction
N=1200
C=[0,1]+[0]*(N-1)
for n in range(2,N+1):
    C[n]=min(C[a]+C[n-a] for a in range(1,n//2+1))
    for a in range(2,isqrt(n)+1):
        if n%a==0: C[n]=min(C[n],C[a]+C[n//a])
# tau, all additions >=4, all additions >=5, binary atom count, buried binary count, min formal 2 exponent, min formal 3 exponent
# For unnormalized trees, u and buried not used; canonical 4 normalization is enforced separately.
powers3={1}
while max(powers3)*3<=N: powers3.add(max(powers3)*3)
def pp(b,e): return Fraction(b)**e
def check(n,R,Q,m=1):
    # m delta >= R epsilon + Q c0; exact via cubing base-3 logarithm
    return pp(3,m*C[n]-2*R-Q)*pp(2,3*R)*pp(Fraction(5,4),3*Q)>=n**(3*m)
def run(normalized):
    states=[set() for _ in range(N+1)]
    states[1].add((0,0,0,0,0,0,0))
    total=0; smooth_q1=[]; equal=[]
    for n in range(2,N+1):
        # Treat 2,3 as compressed atoms (same tau as their true optimal trees).
        if n in (2,3):
            states[n].add((int(n==2),0,0,int(n==2),0,int(n==2),int(n==3)))
        else:
            for a in range(2,isqrt(n)+1):
                if n%a or C[a]+C[n//a]!=C[n]: continue
                for t,b,q,u,c,i,j in states[a]:
                    for T,B,Q,U,D,I,J in states[n//a]:
                        states[n].add((t+T,b+B,q+Q,u+U,c+D,i+I,j+J))
            if not (normalized and n==4):
                for a in range(1,n//2+1):
                    if C[a]+C[n-a]!=C[n]: continue
                    for t,b,q,u,c,i,j in states[a]:
                        for T,B,Q,U,D,I,J in states[n-a]:
                            tau=0 if n in powers3 else min(max(1,t),max(1,T))
                            st=(tau,b+B+1,q+Q+(n>=5),u+U,u+U,min(i,I),min(j,J))
                            if normalized and n>=5: assert st[-2:]==(0,0),(n,st)
                            states[n].add(st)
        assert states[n],n
        for t,b,q,u,c,i,j in states[n]:
            total+=1
            if normalized:
                assert b==q
                assert check(n,t+q,q), (n,t,q)
                assert check(n,2*t+c-2*q,2*q,2),(n,t,q,c)
                z=n
                for p in (2,3):
                    while z%p==0:z//=p
                if z==1 and q==1:smooth_q1.append(n)
            else:
                assert check(n,t+b-q,q),(n,t,b,q)
    print('normalized',normalized,'states',total,'max states',max(map(len,states)))
    if normalized: print('smooth states with q=1:',smooth_q1)
run(False)
run(True)
print('all exact inequality checks passed')
