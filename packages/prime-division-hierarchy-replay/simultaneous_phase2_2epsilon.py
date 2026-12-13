"""Extension from 2+delta(2) through 2+2delta(2), two unresolved pair cases.
Depends on published AZ Theorem 31 (delta < 12 delta(2)).
"""
from pathlib import Path
# Use definitions without expensive prior calculations; boundary script defines
# log_table, local_classes, allowed above the 'rows=' line, and helper
# allowed_classes in its second part.
s=Path(__file__).with_name('simultaneous_phase2_boundary.py').read_text()
exec(s.split('rows=list')[0]);exec(s[s.index('def local_rhs'):s.index("print('Boundary two nested")])
from math import lcm
import csv
# cutoff 1+2epsilon: compare exact 3^(cost-5) * 64 <= n^3.
def small_enough(n,cost):
    e=cost-5
    return 64*3**max(e,0)<=n**3*3**max(-e,0)
newcore={1:0}
for r in range(1,12):newcore[2**r]=2*r
for p,c,m in [(5,5,6),(7,6,5),(19,9,3),(13,8,2),(55,12,2),(37,11,1),(25,10,0),(17,9,0),(73,13,0)]:
    for r in range(m+1):newcore[p*2**r]=c+2*r
for a in range(3):
    for b in range(3-a):
        for h in range(0,8):
            if b==h==0:continue
            n=2**a*(1+2**b*3**h);c=2*(a+b)+3*h+1
            newcore[n]=min(c,newcore.get(n,c))
newcore={n:c for n,c in newcore.items() if small_enough(n,c)}
ordered=sorted(newcore.items(),key=lambda nc:Fraction(3**nc[1],nc[0]**3))
print('finite new catalogue:',ordered)
rows=list(csv.DictReader(open('simultaneous_phase2_epsilon.csv')))
# Exact order compare tail candidates using symbolic comparison when necessary.
# Within each a+b=1 tail increasing with h. Compare rational defect price
# 3^cost/n^3 for modest h, or certified cutoff by monotonicity.
for row in rows:
    if row['status']!='>=2+epsilon':continue
    p,q=int(row['p']),int(row['q']);P=lcm(ord3(p,2),ord3(q,2))
    finite=next(((c,k) for c,k in ordered if allowed(p,q,c,c)),None)
    tails=[]
    for a,b in [(0,2),(1,1),(2,0)]:
        rp=pow(3,8,p*p);rq=pow(3,8,q*q);hit=None
        for h in range(8,8+P):
            cp=(2**a*(1+2**b*rp))%(p*p);cq=(2**a*(1+2**b*rq))%(q*q)
            if allowed(p,q,cp,cq):hit=h;break
            rp=rp*3%(p*p);rq=rq*3%(q*q)
        if hit is not None: tails.append((a,b,hit))
    # a+b=0 exhausted in prior pass; for a+b=2 beyond 7, exact cutoff impossible.
    # both lower-weight binomial tails already excluded in the preceding pass
    print('One-correction upper candidates',p,q,'finite',finite,'tails',tails)
    # if finite candidate strictly cheaper than all tail possibilities, use exact rational check against first possible h=8;
    # otherwise actual tail comparisons (possibly huge integers, but hits in practice small).
    candidates=[]
    if finite:
        c,k=finite;candidates.append((Fraction(3**k,c**3),str(c),k,c))
    for a,b,h in tails:
        c=2**a*(1+2**b*3**h);k=3*h+5
        candidates.append((Fraction(3**k,c**3),f'2^{a}(1+2^{b}3^{h})',k,c))
    if candidates:
        _,name,k,c=min(candidates)
        print('Exact threshold',p,q,1+k-3*log(c,3),'c',name,'offset',k+1)
        row['status']='EXACT_ONE_EXT';row['h']='1';row['c']=name;row['cost_offset']=str(k+1);row['joint_threshold']=str(1+k-3*log(c,3));continue
    # No W=1 option. Try W=2 with one factor two in an interior region.
    # Product: find independent exponent residues giving distinct designated prime births.
    # Note outer factor 2 irrelevant for odd primes, cannot help with p=2 hard division.
    def factor_class(c,prime,other):
        A,A1=local_classes(prime,c);B,_=local_classes(other,c)
        if A is None:return None
        period=lcm(A[1],A1[1] if A1 else 1,B[1] if B else 1)
        for v in range(A[0],period,A[1]):
            if (A1 is None or v%A1[1]!=A1[0]) and (B is None or v%B[1]!=B[0]):return v,period
        return None
    hit=None
    for c,d in [(1,4),(2,2),(4,1)]:
        v=factor_class(c,p,q);w=factor_class(d,q,p)
        if v and w:hit=f'(1+{c}*3^u)(1+{d}*3^v), exponent classes {v},{w}';break
    # Both prime births in the same factor: if c=2 or c=1 could satisfy both,
    # would already give a one-correction threshold below 2, hence not here.
    if not hit:
        # Nested shape 1+c3^u(1+d3^v), cd=2.
        for c,d in [(1,4),(2,2),(4,1)]:
            a=b=1
            for u in range(P):
                # c3^u must be invertible mod p and q for the sum to be divisible by them.
                # d must be invertible to solve for 3^v, except when prime=2.
                # If d divisible by p, exact valuation constraints still use brute local residues at p^2.
                def local(p,t):
                    m=p*p;t=c*t%m
                    # determine class mod p, p^2 by direct local power enumeration;
                    # if d divisible by p, solutions may be all exponents or none.
                    # p=2 exceptional: ord3(2)=1, ord3(4)=2; local scan yields <=1 class or all.
                    def cl(k):
                        M=p**k
                        if gcd(t,M)==1 and gcd(d,M)==1:
                            x=(-(1+pow(t,-1,M))*pow(d,-1,M))%M
                            e=log_table(p,k).get(x)
                            return None if e is None else (e,ord3(p,k))
                        if p!=2:return None
                        L=ord3(p,k);sol=[e for e in range(L) if (1+t*(1+d*pow(3,e,M)))%M==0]
                        if not sol:return None
                        if len(sol)==L:return (0,1)
                        assert len(sol)==1;return (sol[0],L)
                    return cl(1),cl(2)
                w=allowed_classes(*local(p,a),*local(q,b))
                if w:hit=f'1+{c}*3^u(1+{d}*3^v), u={u} mod {P}, v={w[0]} mod {w[1]}';break
                a=a*3%(p*p);b=b*3%(q*q)
            if hit:break
    if hit:
        row['status']='EXACT_TWO_2EPS';row['c']=hit;row['joint_threshold']='2+2epsilon';print('Exact boundary 2+2epsilon',p,q,hit)
    else:
        row['status']='>=2+2epsilon';print('No constructed upper at boundary',p,q)
with open('simultaneous_phase2_2epsilon.csv','w') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
