from itertools import product
from fractions import Fraction
from random import Random

def vp(x):
    if not x: return 999
    def v(n):
        n=abs(n);return (n&-n).bit_length()-1
    x=Fraction(x);return v(x.numerator)-v(x.denominator)

def smith(A):
    A=[list(map(Fraction,row)) for row in A]; out=[]
    while A and A[0]:
        v,i,j=min((vp(x),i,j) for i,row in enumerate(A) for j,x in enumerate(row))
        if v==999:break
        A[0],A[i]=A[i],A[0]
        for row in A:row[0],row[j]=row[j],row[0]
        a=A[0][0];out.append(v)
        A=[[A[i][j]-A[i][0]*A[0][j]/a for j in range(1,len(A[0]))] for i in range(1,len(A))]
    return out

def test_lifts():
    rng=Random(20261215); checks=0
    for _ in range(300):
        c=rng.randint(1,3); n=c+rng.randint(1,3)
        # identity columns guarantee normalized surjectivity; shuffle them
        cols=[[int(i==j) for i in range(c)] for j in range(c)]
        cols += [[rng.randint(-5,5) for i in range(c)] for j in range(n-c)]
        rng.shuffle(cols); a=[rng.randrange(4) for j in range(n)]
        B=[[col[i]*2**w for col,w in zip(cols,a)] for i in range(c)]
        e=smith(B);assert len(e)==c
        for h in range(1,4):
            q=2**h; rows=set(); count=0
            for u in product(range(q),repeat=c):
                if all(sum(x*y for x,y in zip(u,col))%2**max(0,h-w)==0 for col,w in zip(cols,a)):
                    count+=1;rows.add(tuple(x%2 for x in u))
            assert count==2**sum(min(h,x) for x in e)
            assert len(rows)==2**sum(x>=h for x in e)
            checks+=1
    assert smith([[4,2]])==[1] and smith([[4,4]])==[2]
    print('all-page modular lift checks:',checks)

# Chapter 87 basis, with column 1 replaced by column 1-column 0 (Chapter 91).
def test_sections():
    basis=[(4,0,0,-1,0,-1,-1,0),(0,1,1,1,1,1,1,0),(0,0,2,1,0,0,1,0),(0,0,0,0,2,1,1,0),(0,0,0,0,0,0,0,1)]
    basis[1]=tuple(a-b for a,b in zip(basis[1],basis[0]))
    def evaluate(a,u):return sum(v*(-2)**j.bit_count() for j,v in enumerate(a) if j&u==j)
    U=(1,2,4,7)
    h=[]
    for a in basis:
        minus=sum((1 if u!=7 else -1)*evaluate(a,u) for u in U)
        plus=sum(evaluate(a,u) for u in U)
        assert minus%4==0 and plus%2==0
        h.append(minus//4-plus//2)
    assert [x%2 for x in h]==[1,0,0,0,0]
    records=[]
    for k in range(2,6):
        for i in range(1,k):
            active=[s for s in product(range(5),repeat=k) if s.count(0)>i]
            # For the selected B coordinate of s, the complementary exact
            # coordinate functional kills u unless all other coordinates match.
            # Check all pairs with potentially nonzero coefficient; other pairs are zero by construction.
            active_set=set(active)
            for s in active:
                j=s.index(0)
                for b in range(5):
                    u=s[:j]+(b,)+s[j+1:]
                    if u in active_set:assert h[b]%2==int(s==u)
            tails=[2*sum(s.count(0)-i>=j for s in active) for j in range(1,k-i+1)]
            length=sum(tails);records.append((k,i,tails,length))
    print('local section values:',h)
    print('certified direct-summand tails (k,i,tails,length):',records)

if __name__=='__main__':
    test_lifts();test_sections()
