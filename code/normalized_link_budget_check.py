from fractions import Fraction as F
from math import isqrt, log
import sys
N=int(sys.argv[1]) if len(sys.argv)>1 else 1800
C=[0]*(N+1); C[1]=1
roots=[[] for _ in C]
for n in range(2,N+1):
    best=n; R=[]
    for a in range(1,n//2+1):
        b=n-a; k=C[a]+C[b]
        if k<best: best=k; R=[]
        if k==best:R.append(('+',a,b))
    for a in range(2,isqrt(n)+1):
        if n%a:continue
        b=n//a;k=C[a]+C[b]
        if k<best:best=k;R=[]
        if k==best:R.append(('*',a,b))
    C[n]=best;roots[n]=R
pow3={1}; x=1
while x<=N:x*=3;pow3.add(x)
E=F(9,8); W5=F(6,5)**3; W7=3*F(6,7)**3
# tau, pi = min size of arbitrary/nonempty face with ternary-power link
states=[set() for _ in C];states[1]={(0,1)}
def is_power3(n):
    if n<1:return False
    while n%3==0:n//=3
    return n==1
def weight(n):
    if n<5:return F(1)
    if n==5:return W5
    assert n!=6
    return 3*F(n-1,n)**3/(E if is_power3(n-1) else 1)
def potential(n,t):return F(3**C[n],n**3)/E**t
checks=0;eq=[];counts={}; maxstates=0
for n in range(2,N+1):
    for op,a,b in roots[n]:
        if n==4 and op=='+':continue # canonicalize four
        for ta,pa in states[a]:
            for tb,pb in states[b]:
                if op=='*':t=ta+tb;p=min(pa+tb,ta+pb); w=F(1)
                else:
                    p=min(pa,pb);t=0 if n in pow3 else p;w=weight(n)
                states[n].add((t,p))
                # For n=2,3 the children can include literal 1, whose defect is 1.
                # Base cases check directly rather than charge those leaf defects twice.
                if n<=3:continue
                if op=='+':
                    if a==1:
                        # ignore the unit leaf's potential; charge its full cost via local q
                        ratio=potential(n,t)/potential(b,tb)
                    else:ratio=potential(n,t)/(potential(a,ta)*potential(b,tb))
                    assert ratio>=w,(n,a,b,t,ta,tb,ratio,w)
                    assert w>=W5
                    if n!=5:assert w>=W7
                    if ratio==w: eq.append((n,a,b,t,ta,tb))
                else:assert potential(n,t)==potential(a,ta)*potential(b,tb)
                checks+=1
    assert states[n]
    maxstates=max(maxstates,len(states[n]))
assert states[2]=={(1,1)} and states[3]=={(0,1)} and states[4]=={(2,2)}
print('N',N,'normalized local transitions',checks,'distinct state pairs',sum(map(len,states)),'max states per n',maxstates)
print('equality examples',eq[:30]); print('total local additive equalities',len(eq))
for n in [5,7,10,28,82,244,730]:
    if n<=N:print(n,C[n],sorted(states[n]),'weight',float(log(float(weight(n)),3)))
eps=log(9/8,3);c=log(float(W5),3);d=log(float(W7),3);D=141*eps-1
print('eps,c,d,frontier defect',eps,c,d,D)

# Exact frontier caps (no numerical logarithms in comparisons).
def max_count(budget,price):
    k=0
    while price**(k+1)<=budget:k+=1
    return k
M=1024; wH=3*F(M-1,M)**3/E; wU=F(2*(M-2),M)**3
Q=(2**141-1)//7
for n,t,rootadd in [(2**141,281,True),(Q,274,True),(Q-1,273,False),(Q-2,272,False)]:
    budget=F(3**t,n**3)/E # tau>=1 for these nonternary targets
    total=max_count(budget,W5)
    if rootadd:total=1+max_count(budget/weight(n),W5)
    print('exact cap',n,t,'B',total,'H',max_count(budget,wH),'U',max_count(budget,wU))
