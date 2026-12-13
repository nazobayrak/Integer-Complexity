"""Small exact certificates for the 2,3,5 staircase."""
from math import isqrt

cost = [0, 1]
for n in range(2, 3126):
    best = min(cost[i] + cost[n-i] for i in range(1, n//2 + 1))
    for d in range(2, isqrt(n) + 1):
        if n % d == 0:
            best = min(best, cost[d] + cost[n//d])
    cost.append(best)
print("Costs of the first five powers of five:", [cost[5**i] for i in range(1, 6)])

for c, first, last in [(1, 14, 18), (2, 7, 13), (3, 3, 7), (4, 0, 1)]:
    for a in range(first, last+1):
        n = 2**a * 5**c
        w = 2*a + 5*c
        assert 125 * 3**(w-7) < (n-1)**3
        assert 3**(w-3) < (n-2)**3
assert 1 + 72*(1+216) == 5**6
