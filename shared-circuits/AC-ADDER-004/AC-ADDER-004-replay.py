from functools import lru_cache
from itertools import combinations_with_replacement, permutations

T = (21, 49, 61, 71)
M = 2**14 - 1
SH = tuple(2**i for i in range(14))

@lru_cache(None)
def rep(value):
    return min(sign * s * value % M for s in SH for sign in (-1, 1))

@lru_cache(None)
def gate(a, b):
    return frozenset(rep(s*a + sign*t*b) for s in SH for t in SH for sign in (-1, 1))

def outputs(available):
    return set().union(*(gate(a,b) for a,b in combinations_with_replacement(available,2)))

H = sorted(gate(1,1) - {0,1})
assert H == [3,5,7,9,15,17,31,33,63,65,127,129]
assert all(rep(t) == t and t not in H for t in T)
checked=0
for h in H:
    for order in permutations(T):
        A = [1,h]
        for t in order:
            if t not in outputs(A):
                break
            A.append(t)
        else:
            raise AssertionError("found a five-gate modular solution")
        checked += 1
assert checked == 288

# Each row is (output, shift exponent on first input, first input, second input, sign).
W = (
    ((3,2,1,1,-1),(61,6,1,3,-1),(49,4,3,1,1),(21,3,3,3,-1)),
    ((7,3,1,1,-1),(71,6,1,7,1),(21,1,7,7,1),(49,3,7,7,-1)),
    ((5,2,1,1,1),(21,4,1,5,1),(61,3,5,21,1),(71,1,5,61,1)),
    ((15,4,1,1,-1),(49,6,1,15,-1),(61,2,15,1,1),(71,3,15,49,-1)),
)
def verify_witness(seq):
    A={1}
    for z,k,a,b,sign in seq:
        assert a in A and b in A and (2**k)*a+sign*b==z
        A.add(z)
    return set(T) & A
assert len({frozenset(verify_witness(seq)) for seq in W}) == 4
assert all(len(verify_witness(seq)) == 3 for seq in W)
assert verify_witness(W[0]+((7,3,1,1,-1),(71,6,1,7,1))) == set(T)
print("Verified: 288 modular schedules excluded; every triple costs four gates, all four cost six.")
