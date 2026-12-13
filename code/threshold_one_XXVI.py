from math import gcd,lcm
from itertools import combinations
from sympy import primerange,n_order

def vp(n,p):
    z=0
    while n%p==0:
        n//=p; z+=1
    return z

def order(p,j):
    r=int(n_order(3,p)); e=vp(3**r-1,p)
    return r*p**max(0,j-e)

P=list(primerange(5,100))
count=brute=lift=0
for size in (1,2,3):
    for S in combinations(P,size):
        classes={vp(order(p,1),2) for p in S}
        pred=len(classes)==1 and 0 not in classes
        for j in (1,2,3):
            R=[order(p,j) for p in S]; L=lcm(*R)
            compat=all(r%2==0 for r in R) and all((r//2-s//2)%gcd(r,s)==0 for r,s in combinations(R,2))
            assert compat==pred
            if pred:
                assert all(pow(3,L//2,p**j)==p**j-1 for p in S)
            if L<=3000:
                sol=next((a for a in range(1,L+1) if all(pow(3,a,p**j)==p**j-1 for p in S)),None)
                assert sol==(L//2 if pred else None)
                brute+=1
            count+=1
        J=max(vp(3**order(p,1)-1,p)+max(vp(order(q,1),p) for q in S) for p in S)
        from math import prod
        for j in (J,J+1):
            assert lcm(*(order(p,j+1) for p in S))==prod(S)*lcm(*(order(p,j) for p in S))
            lift+=1
print('prime universe',P)
print('CRT compatibility cases',count,'direct exhaustive exponent checks',brute,'eventual period-ratio checks',lift)
for S in [(5,), (7,), (7,19),(5,41),(79,157),(5,7)]:
    print(S,'orders',[order(p,1) for p in S], 'half-periods',[lcm(*(order(p,j) for p in S))//2 if len({vp(order(p,1),2) for p in S})==1 and all(order(p,1)%2==0 for p in S) else None for j in range(1,5)])
