"""Exact modular leading coefficient counts and limiting law (q coprime to 3)."""
from math import comb, factorial, exp, e
from fractions import Fraction
import csv

def subgroup(q):
    if q<2 or q%3==0: raise ValueError('q>=2, coprime to 3')
    h=[1]; a=3%q
    while a!=1:
        h.append(a); a=a*3%q
    return h

def mul(x,y,q):
    out=[0]*q
    for a,u in enumerate(x):
        if u:
            for b,v in enumerate(y):
                if v: out[a*b%q]+=u*v
    return out

def shift(x,H,q):
    out=[0]*q
    for a,u in enumerate(x):
        for h in H:out[(a+h)%q]+=u
    return out

def counts(q,D):
    H=subgroup(q); F=[[int(a==1) for a in range(q)]]; T=[[0]*q]
    for n in range(1,D+1):
        T.append([n*a for a in shift(F[n-1],H,q)])
        f=[0]*q
        for s in range(1,n+1):
            c=comb(n-1,s-1)
            for r,x in enumerate(mul(T[s],F[n-s],q)): f[r]+=c*x
        expected=len(H)**n*(n+1)**(n-1)
        if sum(f)!=expected:raise RuntimeError(('Cayley',q,n,sum(f),expected))
        F.append(f)
    return F

def exp_mul(t,q,tol=1e-17):
    # Nonnegative convolution exponential; total mass <= 1 in fixed-point iteration.
    a=[float(r==1) for r in range(q)]; out=a[:]
    for j in range(1,60):
        a=[x/j for x in mul(a,t,q)]
        out=[x+y for x,y in zip(out,a)]
        if sum(a)<tol:break
    return out

def limit(q,iterations=30000):
    H=subgroup(q); p=len(H); t=[0.]*q
    for _ in range(iterations):t=[x/(e*p) for x in shift(exp_mul(t,q),H,q)]
    # t approaches mass 1 from below; renormalization is numerical only.
    mass=sum(t); t=[x/mass for x in t]
    P=[x/e for x in exp_mul(t,q)]; pi=[float(r==1) for r in range(q)]
    for i in range(100000):
        nxt=[x/p for x in shift(mul(pi,P,q),H,q)]
        if sum(abs(a-b) for a,b in zip(nxt,pi))<1e-14:
            pi=nxt; break
        pi=nxt
    return mul(P,pi,q), mass, P[0]

def prime_formula(q,d):
    a=q-1; n=d+1
    return sum((Fraction((-1)**j*(j+1)**j*factorial(d), factorial(j)*factorial(d-j)*(a*n)**j) for j in range(d+1)),Fraction(0))

if __name__=='__main__':
    from prior_forests import coeff
    comparisons=0
    for q in (2,4,5,7,8,10,11,13):
        H=subgroup(q); F=counts(q,4)
        for d in (2,3):
            for phase in range(min(len(H),2)):
                old=coeff(d,q,phase)
                for r in range(q):
                    z=r*pow(pow(3,phase,q),-1,q)%q
                    new=Fraction(F[d][z],len(H)**d*factorial(d)**2)
                    if old[r]!=new:raise RuntimeError(('brute',q,d,phase,r,old[r],new))
                    comparisons+=1
    print('independent labelled-exponent enumeration comparisons:', comparisons)
    rows=[]; form_checks=0
    for q in (2,4,5,7,8,10,11,13,17,19,25,31):
        F=counts(q,80); h=subgroup(q)
        if q in (2,5,7,17,19,31) and len(h)==q-1:
            for d in range(1,81):
                if Fraction(sum(F[d])-F[d][0],sum(F[d]))!=prime_formula(q,d):raise RuntimeError(('prime formula',q,d))
                form_checks+=1
        # bounded iteration count for fast experiments; estimates not certificates
        lim,mass,reset=limit(q,iterations=2500)
        for d in (2,3,5,10,20,40,80):
            for r,x in enumerate(F[d]): rows.append((q,len(h),d,r,str(x),str(sum(F[d])),float(Fraction(x,sum(F[d]))),lim[r],mass,reset))
        print('q, order, P_d80(0), limit estimate, fixed-point mass:',q,len(h),float(Fraction(F[80][0],sum(F[80]))),round(lim[0],8),round(mass,8))
    print('closed formula checks:',form_checks)
    with open('residue_distributions.csv','w') as f:
        w=csv.writer(f);w.writerow(['q','order','d','normalized_r','count','total','probability','limit_estimate','iteration_mass','reset_probability_estimate']);w.writerows(rows)
