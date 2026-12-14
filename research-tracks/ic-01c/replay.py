#!/usr/bin/env python3
"""Exact finite arithmetic for the IC 01C correction-cost partition.
No complexity oracle, factorization, or earlier dyadic certificate is used.
"""

from functools import lru_cache


def digit_sum3(n):
    assert n >= 0
    s = 0
    while n:
        n, r = divmod(n, 3)
        s += r
    return s


def E(l, p):
    assert 1 <= p <= l
    a, r = divmod(l, p)
    return a ** (p - r) * (a + 1) ** r


def M(l):
    return max(E(l, p) for p in range(1, l + 1))


def profiles(b, lower):
    # 3^delta >= (9/8)^U (192/125)^q; B >= lower.
    # Both right-side bases exceed 1, so loops can terminate monotonically.
    weights = [digit_sum3(2**u) for u in range(b // 2 + 1)]
    W = [max(weights[:u+1]) for u in range(len(weights))]
    rows = []
    for q in range(b):
        if 3**b * 125**q < lower**3 * 192**q:
            break
        us = [u for u in range(b//2+1)
              if 3**b * 8**u * 125**q >= lower**3 * 9**u * 192**q]
        assert us == list(range(max(us)+1))
        u = max(us)
        rows.append((q, u, 2**q * W[u]))
    return rows


@lru_cache(None)
def exponent_multisets(u, q):
    """All relaxed binary-exponent multisets with u X atoms and q sums.
    The other atoms are projected to 1, and multiplication by 1 is erased.
    Each monomial occurrence is retained, including duplicate exponents.
    """
    if q == 0:
        return {(u,)}
    out = set()
    if u:
        out.update(tuple(x+1 for x in p) for p in exponent_multisets(u-1,q))
    for a in range(u+1):
        for r in range(q):
            for p in exponent_multisets(a,r):
                for t in exponent_multisets(u-a,q-1-r):
                    out.add(tuple(sorted(p+t)))
        for r in range(1,q):
            for p in exponent_multisets(a,r):
                for t in exponent_multisets(u-a,q-r):
                    out.add(tuple(sorted(x+y for x in p for y in t)))
    return out


def q3_bound():
    weights = [digit_sum3(2**i) for i in range(19)]
    count = 0
    cap = 0
    for u in range(19):
        for p in exponent_multisets(u,3):
            if p[0] > 5:
                continue
            count += 1
            cap = max(cap, sum(weights[x] for x in p))
    assert count == 67745 and cap == 80
    assert (3,3,3,3,15,15,15,15) in exponent_multisets(15,3)
    print('q=3 projected profiles (counted by U):', count, '; max digit cap:', cap)
    return cap


def main():
    k = 141
    N = 2**k
    assert 3*M(265) < 2*N
    assert M(15) == 243
    lower = N-243
    assert M(266) < lower
    assert digit_sum3(N) == 96
    # d <= 3^5 gives w_3(d) <= 10, including d=243 itself.
    assert max(map(digit_sum3, range(1,244))) == 10
    required = 96-10
    # Independent direct digit-sum check; stronger, not used in the proof.
    actual = min(digit_sum3(N-d) for d in range(1,244))
    assert actual == 90
    expected = {
        267: [(0,1,2)],
        268: [(0,10,8),(1,6,8),(2,3,16)],
        269: [(0,19,16),(1,16,32),(2,12,40),(3,8,48),(4,5,64),(5,1,64)],
        270: [(0,29,22),(1,25,36),(2,21,72),(3,18,128),(4,14,160),(5,10,256),(6,7,384),(7,3,512)],
    }
    print('required digit mass:', required, '; actual interval minimum:', actual)
    for b, exp in expected.items():
        rows = profiles(b, lower)
        assert rows == exp
        print('B budget', b, ': (q, Umax, digit cap)', rows)
        survivors = [(q,u,cap) for q,u,cap in rows if cap >= required]
        if b < 270:
            assert not survivors
        else:
            assert [q for q,u,cap in survivors] == list(range(3,8))
            assert M(11)==54
            # l=12-e <=11; small-branch degree <=5.
            j = [k-max(5,(b+u)//3) for q,u,cap in survivors]
            assert j == [45,47,48,49,50]
            print('boundary (q, jmin, beta_min):',
                  [(row[0], J, k+2**J-J) for row,J in zip(survivors,j)])
            assert k+2**45-45 == 35184372088928
            assert q3_bound() < required
            assert k+2**47-47 == 140737488355422
    print('PASS: e + C(d) <= 12; boundary e + C(d) = 12 implies q_B >= 4, degree <= 94.')


if __name__ == '__main__':
    main()
