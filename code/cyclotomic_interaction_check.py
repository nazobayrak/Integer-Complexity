"""Exact finite checks for Chapter XX; proof is independent of these tests."""
from math import log

def digit_sum(n, base=3):
    s=0
    while n:
        n,r=divmod(n,base)
        s+=r
    return s

# Exhaust every nonzero cyclic residue that is a multiple of Q_t.
checks=0
for t in range(1,10):
    m=2**t
    N=3**m-1
    assert N%2**(t+2)==0 and N%2**(t+3)!=0
    Q=N//2**(t+2)
    values=[digit_sum(j*Q) for j in range(1,2**(t+2)+1)]
    checks+=len(values)
    assert min(values)==m//2
    assert (N//8)%Q==0 and digit_sum(N//8)==m//2
    print(f't={t:2d} m={m:4d} residues={len(values):4d} minimum={min(values):4d}')
print('Total cyclic residue checks:',checks)

# Test exact orbit means for every odd numerator, without large ternary integers.
orbit_checks=0
for s in range(3,13):
    mod=2**s
    H={pow(3,i,mod) for i in range(2**(s-2))}
    assert H=={a for a in range(mod) if a%8 in (1,3)}
    for a in range(1,mod,2):
        # An odd orbit consists of two congruence classes modulo eight.
        classes={a%8,3*a%8}
        orbit_sum=sum(sum(range(c,mod,8)) for c in classes)
        assert orbit_sum>=len(H)*(mod//2-2)
        orbit_checks+=1
    assert sum(H)==len(H)*(mod//2-2)
print('Orbit mean checks:',orbit_checks)
eps=2-3*log(2,3)
for D in (1,2,3,5,10):
    t=int(D/eps)+2
    assert eps*(t-1)>D
    print(f'D={D}: sufficient t={t}, minimal obstruction >= {D+1} primes')
