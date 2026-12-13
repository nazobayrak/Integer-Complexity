"""Check atom-degree and token bounds on all normalized optimal states through 256."""
from fractions import Fraction
from math import isqrt

def add(a,b):
    return tuple((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0)
                 for i in range(max(len(a),len(b))))

def mul(a,b):
    out=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            out[i+j]+=x*y
    return tuple(out)

def check(limit=256):
    cost=[0,1]
    # U,V,Z,Betti,full compressed polynomial
    states=[set(),{(0,0,1,0,(1,))}]
    count=0
    for n in range(2,limit+1):
        splits=[(a,n-a,False) for a in range(1,n//2+1)]
        splits += [(a,n//a,True) for a in range(2,isqrt(n)+1) if n%a==0]
        value=min(cost[a]+cost[b] for a,b,_ in splits)
        if n in (2,3,4):
            current={ {2:(1,0,0,1,(0,1)),3:(0,1,0,2,(1,1)),
                       4:(2,0,0,1,(0,0,1))}[n] }
        else:
            current=set()
            for a,b,product in splits:
                if cost[a]+cost[b]!=value:
                    continue
                for u,v,z,beta,f in states[a]:
                    for x,y,w,gamma,g in states[b]:
                        current.add((u+x,v+y,z+w,beta*gamma if product else beta+gamma+1,
                                     mul(f,g) if product else add(f,g)))
        for u,v,z,beta,f in current:
            degree=len(f)-1
            assert value==2*u+3*v+z
            assert sum(c*2**i for i,c in enumerate(f))==n
            assert degree<=u+v<=(value+u)//3
            assert sum(f)<=beta
            if f[0]:
                cap=(value+u)//3
                h,remainder=divmod(n-1,2**cap)
                assert beta>=1+h+remainder.bit_count()
        count+=len(current)
        states.append(current)
        cost.append(value)
    for e,d in ((1,24),(2,34),(3,43)):
        target=3**e*Fraction(192,125)**4
        assert Fraction(9,8)**(d-1)<target<=Fraction(9,8)**d
    print(f'{count} full-polynomial normalized optimal states through {limit} passed.')

if __name__=='__main__':
    check()
