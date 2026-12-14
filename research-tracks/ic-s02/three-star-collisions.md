# IC-S02 — Three-star collisions at fixed total exponents

Predecessor: [two-star inversion](README.md), read on default branch (blob 906863c7965b8a1816e6af74423c72c817c44dda).

## Counterexample (proved by exact identities)
Let x_i=2^j_i 3^u_i, j_i>=1, u_i>=0, W=sum j_i, J=sum u_i. The target N=prod(1+x_i)=1+e1+e2+e3 fixes e3=2^W 3^J and e1+e2, not e1 and e2 individually.

At W=10, J=7, the distinct triples of exponent pairs ((1,2),(2,4),(7,1)) and ((1,3),(3,1),(6,3)) yield monomials (18,324,384) and (54,24,1728). Both products of shifted monomials equal 2377375: 19*325*385=55*25*1729. Both have e3=2239488; the first has (e1,e2)=(726,137160), the second (1806,136080). Their common e1+e2 is 137886. All individual exponents are strictly positive and gcd(N,6)=1. Thus fixed-total three-star injectivity modulo permutation is false.

## Exhaustive bounded check
Python exact integers; all unordered triples with repetitions from 72 exponent pairs 1<=j<=8, 0<=u<=8. 64824 triples, 64820 distinct keys (W,J,N), four duplicate keys, each of multiplicity two. Full output (key: first triple; second triple):
- (10,7,2377375): ((1,2),(2,4),(7,1)); ((1,3),(3,1),(6,3))
- (5,9,739375): ((1,1),(2,4),(2,4)); ((1,7),(2,1),(2,1))
- (8,2,3185): ((1,1),(1,1),(6,0)); ((2,0),(2,1),(4,1))
- (10,4,93925): ((2,1),(3,1),(5,2)); ((2,4),(4,0),(4,0))

Replay (executed equivalent code):
```python
from itertools import combinations_with_replacement
from math import prod
seen = {}
collisions = []
n = 0
for t in combinations_with_replacement([(j,u) for j in range(1,9) for u in range(9)],3):
    key = (sum(j for j,u in t), sum(u for j,u in t),
           prod(1+2**j*3**u for j,u in t))
    n += 1
    if key in seen:
        collisions.append((key,seen[key],t))
    else:
        seen[key] = t
assert (n,len(seen),len(collisions)) == (64824,64820,4)
assert len({k for k,a,b in collisions}) == 4
for row in collisions:
    print(row)
```
No assertion of minimality outside this box or of collision frequency asymptotics.

## Restricted inverse and next step
Any shared monomial between two competing triples can be cancelled from N; subtract its exponents from W,J and apply the two-star theorem to the remaining pairs. Therefore distinct colliding triples must be disjoint as monomial multisets. In particular, knowing one monomial is sufficient for unique recovery up to permutation. Next: seek an arithmetic condition forcing a common monomial (e.g. a valuation constraint on the smallest weight), then use the two-star inverse. No integer-complexity optimality or witness-existence claim. No Drive changes.
