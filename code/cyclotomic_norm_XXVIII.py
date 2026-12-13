from collections import Counter
from itertools import combinations
from math import prod
from sympy import factorint, totient, n_order

# Exact verification: r is an odd prime power, Q=Phi_r(3).
# All factors p have order r, and order mod p^e remains r.
orders=[(3,1),(3,2),(3,3),(3,4),(5,1),(5,2),(7,1),(7,2),(11,1),(13,1),(17,1),(19,1)]
total=0
for q,t in orders:
    r=q**t; h=r//q; phi=int(totient(r)); Q=(3**r-1)//(3**h-1)
    fs={int(p):int(e) for p,e in factorint(Q).items()}
    assert prod(p**e for p,e in fs.items())==Q
    assert all(n_order(3,p)==r and n_order(3,p**e)==r for p,e in fs.items())
    powers=[pow(3,i,Q) for i in range(r)]
    expected=set(); observed=set()
    for u in range(r):
        for v in range(r):
            counts=Counter((0,u,v)); E=sum(x*x for x in counts.values())
            assert E<=9 and Q*Q>E**phi
            fiber=all(len({counts[i+k*h] for k in range(q)})==1 for i in range(h))
            modular=(1+powers[u]+powers[v])%Q==0
            assert fiber==modular
            if fiber:expected.add((u,v))
            if modular:observed.add((u,v))
            total+=1
    # For a proper subset, energy <=5 unless all three terms coincide,
    # which is excluded immediately modulo any divisor of Q > 1.
    packets=[]; guaranteed=[]
    for k in range(1,len(fs)+1):
        for ps in combinations(fs,k):
            M=prod(p**fs[p] for p in ps)
            roots={(u,v) for u in range(r) for v in range(r) if (1+powers[u]+powers[v])%M==0}
            if M*M>5**phi:
                assert roots==expected
                guaranteed.append(ps)
            if roots==expected:packets.append(ps)
    print(f'r={r:2} factorization={fs} roots={len(observed)} min_exact_packet={min(packets,key=len)} min_energy_certificate={min(guaranteed,key=len)}',flush=True)
print('total full-packet exponent pairs',total)
# Verify the fixed-core linear templates against a small mixed cyclotomic example.
# Orders 9 and 27: nonlinear roots require distinct 3-adic levels.
Y=sorted(set([2**a for a in range(10)]+[5*2**a for a in range(4)]+[7*2**a for a in range(3)]+[13,19]))
for r in (9,27):
    Q=(3**r-1)//(3**(r//3)-1)
    linear=[(y,b) for y in Y for b in range(r) if (1+y*pow(3,b,Q))%Q==0]
    other=[b for b in range(r) if (2+pow(3,b,Q))%Q==0]
    print('order',r,'fixed linear roots',linear,'correction two roots',other)
# Synthetic finite catalogue: check lattice-residue prediction in a central chamber.
N=120
F=[[0]*(N+1) for _ in range(N+1)]
cols=[(1,0,5),(0,1,6),(2,1,14),(1,2,15)]
checks=0
for x in range(N+1):
    for y in range(N+1):
        if x+y:
            F[x][y]=min(F[x-a][y-b]+c for a,b,c in cols if a<=x and b<=y)
        # In chamber 2x>=y, 2y>=x, and away from boundaries by 4.
        if 2*x-y>=4 and 2*y-x>=4:
            assert 3*F[x][y]-(13*x+16*y)==2*((x+y)%3)
            checks+=1
print('synthetic chamber checks',checks)
# Independently check the singleton threshold certificates.
for p in (8209,1190701,8951,3851):
    r=int(n_order(3,p)); e=1
    while pow(3,r,p**(e+1))==1:e+=1
    M=p**e; pw=[pow(3,i,M) for i in range(r)]
    linear=[(y,b) for y in Y for b in range(r) if (1+y*pw[b])%M==0]
    correction=[b for b in range(r) if (2+pw[b])%M==0]
    tri=[(a,b) for a in range(r) for b in range(r) if (1+(1+pw[a])*pw[b])%M==0]
    assert not linear and not correction and r%2
    if p in (8209,1190701):assert tri==[(r//3,r//3),(2*r//3,2*r//3)]
    else:assert not tri
    print('singleton',p,'r',r,'e',e,'linear',linear,'nested',tri)
