"""Enumerate all optimal profiles through 256 and check the two exact constants."""
from fractions import Fraction
from math import isqrt

# A state records minimum/maximum binary exponent, total Betti number,
# and one plus the number of product gates.
def check(limit=256):
    costs = [0, 1]
    profiles = [set(), {(0, 0, 0, 1)}]
    checked = 0
    for n in range(2, limit + 1):
        splits = [(a, n-a, False) for a in range(1,n//2+1)]
        splits += [(a, n//a, True) for a in range(2,isqrt(n)+1) if n%a==0]
        cost = min(costs[a]+costs[b] for a,b,_ in splits)
        states = set()
        for a,b,product in splits:
            if costs[a]+costs[b] != cost:
                continue
            for l,d,x,p in profiles[a]:
                for m,f,y,q in profiles[b]:
                    if n==2:
                        row = (1,1,1,1)
                    elif product:
                        row = (l+m,d+f,x*y,p+q)
                    else:
                        row = (min(l,m),max(d,f),x+y+1,p+q-1)
                    low, degree, betti, blocks = row
                    assert degree <= blocks
                    if low==0:
                        h,u = divmod(n-1,2**degree)
                        assert betti >= 1+h+u.bit_count()
                    if not product:
                        small = min(a,2)
                        assert n-small <= 2**blocks*Fraction(3,2)**(cost-small-2*blocks)
                    states.add(row)
        profiles.append(states)
        costs.append(cost)
        checked += len(states)
    assert Fraction(63,64)*Fraction(3,2)**2 > Fraction(9,8)**6
    assert Fraction(62,64)*Fraction(3,2)**3 > Fraction(9,8)**10
    print(f'{checked} distinct optimal profiles for values 2 through {limit} passed.')

if __name__ == '__main__':
    check()
