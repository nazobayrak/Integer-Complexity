"""Exact thin-ray congruence transitions and finite relaxed-state closure (§103).
Run: python3 thin_carry_exact_replay.py. No numerical conjecture target.
"""
from math import gcd
from collections import deque, Counter
import json,sys

def system(h,m,u):
    D=3**h; K=D//3; U=-u
    T=sum((j+1)*U**j*D**(m-j) for j in range(m+1))
    g=gcd(T,D)
    assert g==gcd(m+1,D)
    d=D//g
    inverse=pow(T//g,-1,d) if d>1 else 0
    return D,K,U,T,g,d,inverse

def fast(S,m,c,p,first):
    D,K,U,T,g,d,inv=S
    n=U*c+K*p*U**m
    if n%g:return set()
    q0=(n//g*inv)%d
    if first and q0==0:q0=d
    return {(n-T*q)//D for q in range(q0,K+1,d)}

def slow(S,m,c,p,first):
    D,K,U,T,*_=S
    n=U*c+K*p*U**m
    return {(n-T*q)//D for q in range(int(first),K+1) if (n-T*q)%D==0}

def closure(h,m,u,match=False,guard=100000):
    S=system(h,m,u); states={0}; work=0; forced=[]; maxstate=1
    def f(c,p,first):
        nonlocal work
        a=fast(S,m,c,p,first)
        assert len(a)<=S[4]//3+1
        if match: assert a==slow(S,m,c,p,first)
        work+=1
        return a
    for i in range(m+1):
        states={v for c in states for v in f(c,1,i==0)}
        forced.append(len(states));maxstate=max(maxstate,len(states))
        if not states:return "empty",work,maxstate,len(forced)
    if 0 in states:return "accepted",work,maxstate,0
    todo=deque(states);seen=set(states)
    while todo:
        c=todo.popleft()
        for p in (0,1):
            for v in f(c,p,False):
                if v==0:return "accepted",work,maxstate,len(seen)
                if v not in seen:seen.add(v);todo.append(v)
        if len(seen)>guard:return "unresolved",work,maxstate,len(seen)
    return "exhausted",work,maxstate,len(seen)

def run(H):
    controls=0
    # Independent arbitrary carry transitions, including negative carries.
    for h in range(1,5):
        D=3**h
        for m in range(2,10):
            for u in range(1,D):
                if u%3==0:continue
                S=system(h,m,u)
                for c in range(-15,16):
                    for p in (0,1):
                        for first in (False,True):
                            a=fast(S,m,c,p,first);b=slow(S,m,c,p,first)
                            assert a==b
                            assert len(a)<=S[4]//3+1
                            controls+=1
    report=[]
    for m in range(2,9):
        count=Counter();work=0;largest=0;maxforced=0
        for h in range(1,H+1):
            for u in range(1,3**h):
                if u%3==0:continue
                tag,n,b,k=closure(h,m,u,h<=4)
                count[tag]+=1;work+=n;largest=max(largest,k);maxforced=max(maxforced,b)
                if tag in ("accepted","unresolved"):raise AssertionError((h,m,u,tag))
        report.append(dict(m=m,cases=sum(count.values()),emptied=count["empty"],graph_exhausted=count["exhausted"],transition_calls=work,max_path_or_graph=largest,max_forced_layer=maxforced))
        print(json.dumps(report[-1]),flush=True)
    print("FINAL "+json.dumps(dict(H=H,transition_controls=controls,report=report)),flush=True)

if __name__=="__main__":run(int(sys.argv[1]) if len(sys.argv)>1 else 10)
