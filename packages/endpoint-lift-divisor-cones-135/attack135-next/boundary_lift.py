"""Exact endpoint lift at theta=13/4, d=17/4. No factor oracle.
The boundary strips are a superset; only include verified witnesses when
claiming feasibility. They can be used directly for negative certificates.
"""
from hybrid_fast import catalogue,ceil_root,maximum
import math,time
C=open('small-costs.bin','rb').read(); N=len(C)-1

def cut(t,p):
    return ceil_root(3**max(0,4*t-p),12)

def boundary(t):
    for a in range(1,10):
        j=t-C[a]
        if j<1:continue
        lo=max(2*a,cut(t,17));hi=min(maximum(t),cut(j,13)+a-1)
        for f in range(lo,hi+1):yield (f,a,j)

def main():
    start=time.monotonic();B={t:list(boundary(t)) for t in range(2,244)}
    print('budget rows',len(B),'boundary entries',sum(map(len,B.values())), 'last multi-entry budget',max(t for t,v in B.items() if len(v)>1))
    assert all(len(v)<=1 and all(a==1 for f,a,j in v) for t,v in B.items() if t>=25)
    print('at most one exceptional value per budget t>=25; exact integer inequalities')
    cap=next(t for t in range(1,70) if cut(t,13)>N)-1
    reps,_=catalogue(cap); light={1:1}
    for v,c in reps.items():
        if v==1:v,c=3,3
        while v<=N and c<=cap:
            if v>=cut(c,13):light[v]=min(light.get(v,100),c)
            v*=3;c+=3
    assert light=={n:C[n] for n in range(1,N+1) if n>=cut(C[n],13)}
    lift={}
    def record(f,t):
        if f<=N and f>=cut(t,17):lift[f]=min(lift.get(f,100),t)
    # Exact constructive candidates.
    for b,c in light.items():
        for a in range(1,min(9,b)+1):record(b+a,c+C[a])
    from_light=len(lift); boundary_witness=[]
    for t,rows in B.items():
        for f,a,j in rows:
            if f<=N and C[f-a]<=j:
                if f not in lift or t<lift[f]:boundary_witness.append((f,a,j,t))
                record(f,C[a]+C[f-a])
    ref={}
    for f in range(2,N+1):
        # Smaller addend <=9 for ANY additive-root cost within defect 17/4.
        t=min(C[a]+C[f-a] for a in range(1,min(f//2,9)+1))
        if f>=cut(t,17):ref[f]=t
    assert lift==ref,(len(lift),len(ref),list(set(lift)^set(ref))[:20])
    for f in range(2,2001):
        t=min(C[a]+C[f-a] for a in range(1,f//2+1))
        assert lift.get(f)==(t if f>=cut(t,17) else None)
    print('exact table',N,'light',len(light),'lifted before boundary',from_light,'after boundary',len(lift),'improving witnesses',boundary_witness,'seconds',round(time.monotonic()-start,3))
    # Divisibility-only boundary test at the two stubborn targets. Does not
    # certify entire product query: ordinary lifted candidates also needed.
    for n in (3951387368763505699293472716253862927,219521520486861427738526262014103495):
        ds=[(t,f,a,j) for t,v in B.items() for f,a,j in v if 1<f<n and n%f==0]
        print('boundary divisors',n,ds)
if __name__=='__main__':main()
