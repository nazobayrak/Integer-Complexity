from functools import lru_cache
from fractions import Fraction as F
from itertools import combinations

def xorprod(a,b):
    out=0
    while a:
        bit=a&-a; a-=bit; i=bit.bit_length()-1
        bb=b
        while bb:
            bit=bb&-bb;bb-=bit;out^=1<<(i^(bit.bit_length()-1))
    return out

def bits(p):
    return [i for i in range(p.bit_length()) if p>>i&1]

def rank(cols):
    piv={}
    for c in cols:
        while c:
            k=c.bit_length()-1
            if k in piv:c^=piv[k]
            else:piv[k]=c;break
    return len(piv)

def h(p,d):
    inds=bits(p); D=1<<d
    return F(D-2*rank(sum(1<<(i^j) for i in inds) for j in range(D)),D)

def centroid(p):
    s=0
    for i in bits(p):s^=i
    return s

def quotient(p,d,s):
    if not s:return p,d
    k=s.bit_length()-1;out=0
    for i in bits(p):
        if i>>k&1:i^=s
        i=(i&((1<<k)-1))|((i>>(k+1))<<k)
        out^=1<<i
    return out,d-1

def theta(p,n):
    out=((n-n*n)//2)&1
    for i,j in combinations(bits(p),2):out^=1<<(i^j)
    return out

@lru_cache(None)
def trees(L):
    if L==1:return [(1,0,1,F(1),None,None)]
    out=[]
    for l in range(1,L):
        for A in trees(l):
            for B in trees(L-l):
                a,d,p,ha,ja,sa=A;b,e,q,hb,jb,sb=B
                prod=sum(1<<(i|(j<<d)) for i in bits(p) for j in bits(q))
                add=p|sum(1<<((j<<d)|(1<<(d+e))) for j in bits(q))
                if a%2 and b%2: hp=ha*hb;jp=sp=None
                elif a%2 or b%2:
                    hp,jp,sp=(ha,ja,sa) if a%2==0 else (hb,jb,sb)
                else: hp=1-(1-ha)*(1-hb)/2;jp=hp;sp=False
                out.append((a*b,d+e,prod,hp,jp,sp))
                if a%2 and b%2: hs=F(0);js=ha*hb;ss=True
                elif a%2 or b%2:
                    ho,he,je,se=(ha,hb,jb,sb) if a%2 else (hb,ha,ja,sa)
                    hs=ho*(je/2 if se else he);js=ss=None
                else: hs=ha*hb;js=ja*jb/(2 if sa and sb else 1);ss=sa or sb
                out.append((a+b,d+e+1,add,hs,js,ss))
    return out

if __name__=='__main__':
    counts=[];odd=even=0
    for L in range(1,8):
        tt=trees(L);counts.append(len(tt))
        for n,d,p,hp,jp,sp in tt:
            s=centroid(p)
            if n%2:
                odd+=1;g=xorprod(p,1<<s)^1
                assert h(g,d)==hp,(L,n,d,p,hp,h(g,d))
                assert h(theta(p,n),d)==hp,(L,n,d,p,hp,h(theta(p,n),d))
            else:
                even+=1;assert bool(s)==sp
                assert h(p,d)==hp
                pq,dq=quotient(p,d,s)
                assert h(pq,dq)==jp,(L,n,d,p,jp,h(pq,dq))
        print(L,len(tt))
    print('total',sum(counts),'odd',odd,'even',even)
