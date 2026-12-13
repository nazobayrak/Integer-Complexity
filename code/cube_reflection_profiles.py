#!/usr/bin/env python3
"""Enumerate all ternary carry-tree leaf-depth profiles through 9 internal nodes."""

def check(x,msg):
    if not x:raise AssertionError(msg)

def is_power3(n):
    while n%3==0:n//=3
    return n==1

def trim(p):
    i=0
    while p[i]==0:i+=1
    return p[i:]

def independent(t):
    # Internal-node counts by depth; leaf slots left after placing internal nodes.
    out=set()
    def rec(slots,left,leaves):
        if left==0:
            out.add(leaves+(slots,));return
        for internal in range(1,min(slots,left)+1):
            rec(3*internal,left-internal,leaves+(slots-internal,))
    rec(1,t,())
    return out

def main():
    P={(1,)};first=None
    for t in range(10):
        check(P==independent(t),('profile enumeration mismatch',t))
        good=[]
        for p in P:
            check(sum(p)==2*t+1,('token count',p))
            # Original root normalized at exponent 0 has Kraft sum 1.
            check(sum(m*3**(len(p)-1-i) for i,m in enumerate(p))==3**(len(p)-1),('Kraft',p))
            q=trim(p)
            if len(q)>1 and is_power3(sum(m*3**i for i,m in enumerate(q))):good.append(q)
        if good and first is None:first=t
        print(t,2*t+1,len(P),len(good),sorted(good))
        Q=set()
        for p in P:
            for i,m in enumerate(p):
                if m:
                    q=list(p)+[0];q[i]-=1;q[i+1]+=3
                    while q[-1]==0:q.pop()
                    Q.add(tuple(q))
        P=Q
    check(first==9,('first reflected multiexponent profile',first))
if __name__=='__main__':main()
