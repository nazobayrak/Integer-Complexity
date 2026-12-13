import subprocess, math, itertools, time
from pathlib import Path
here=Path(__file__).resolve().parent

def run(m,L,K):
    out=subprocess.check_output([str(here/'rank'),str(m),str(L),str(K)],text=True)
    D={}
    for row in out.splitlines():
        b,r,t,*v=map(int,row.split()); D[b,r,t]=v
    return D

def check(ok,msg):
    if not ok: raise RuntimeError(msg)

def exact(L):
    D=[set() for _ in range(L+1)]; A=[set() for _ in D]; P=[set() for _ in D]; D[1]={1}
    for b in range(2,L+1):
        A[b]=A[b-1].copy(); P[b]=P[b-1].copy()
        for i in range(1,b//2+1):
            for x in D[i]:
                for y in D[b-i]:
                    A[b].add(x+y)
                    if min(x,y)>1:P[b].add(x*y)
        D[b]=D[b-1]|A[b]|P[b]
    return D,A,P

def oracle():
    L=19; S=exact(L); count=0
    for m in [1,2,3,5,7,11,13,16,31]:
        for k in [1,4,16,64]:
            D=run(m,L,k)
            for (b,r,t),v in D.items():
                check(v==sorted((x for x in S[t][b] if x%m==r),reverse=True)[:k],(m,k,b,r,t));count+=1
    print('oracle comparisons',count,flush=True)

def recurrence():
    count=0
    for m in range(1,16):
        m0=m
        while m0%3==0:m0//=3
        h=1
        if m0>1:
            while pow(3,h,m0)!=1:h+=1
        d=3*h; D=run(m,120,8); last=[0]*3
        for b in range(1,121-2*d):
            for r in range(m):
                for t in range(3):
                    vs=[D[b+j*d,r,t] for j in range(3)]
                    if min(map(len,vs))<8:continue
                    for a,c,e in zip(*vs):
                        count+=1
                        if e-(3**h+1)*c+3**h*a: last[t]=b
        print('recurrence',m,d,last,flush=True)
    print('scalar checks',count,flush=True)

def target():
    Q=(2**141-1)//7; N=[(Q,274),(Q-1,273),(Q-2,272)]
    L=274; E=[0,1]+[0]*(L-1)
    for b in range(2,L+1):E[b]=max(max(E[i]+E[b-i],E[i]*E[b-i]) for i in range(1,b))
    C=[0]+list(range(1,201))
    for a in range(2,201):
        C[a]=min(C[i]+C[a-i] for i in range(1,a));
        for i in range(2,math.isqrt(a)+1):
            if a%i==0:C[a]=min(C[a],C[i]+C[a//i])
    starts=[]
    for n,b in N:
        w=max(E[i] for i in range(1,b) if 2*E[b-i]>=n)
        check(w<=200,('width',w));starts.append({a for a in range(1,w+1) if E[b-C[a]]>=n-a})
    print('growth',[len(s) for s in starts],flush=True)
    Ks=[1,4,16,64]; remaining={k:[s.copy() for s in starts] for k in Ks}
    for m in [5,7,11,13,17,19,31,1,16,27,32,37,49,64,81]:
        t0=time.monotonic(); D=run(m,L,max(Ks))
        for k in Ks:
            for j,(n,b) in enumerate(N):
                for a in tuple(remaining[k][j]):
                    x=n-a; v=D[b-C[a],x%m,0][:k]
                    if x not in v and (len(v)<k or x>v[-1]): remaining[k][j].remove(a)
        print('target',m, {k:[len(s) for s in remaining[k]] for k in Ks},'sec',round(time.monotonic()-t0,2),flush=True)
        if m==31: print('seven modulus survivors', {k:[sorted(s) for s in remaining[k]] for k in Ks},flush=True)
    print('final survivors',{k:[sorted(s) for s in remaining[k]] for k in Ks},flush=True)

if __name__=='__main__':oracle();recurrence();target()
