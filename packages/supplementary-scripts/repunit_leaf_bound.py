"""Exact leaf-budget test. Default inputs and their subproblems are below 2**64."""
from bisect import bisect_left
from functools import cache
from math import isqrt
from sympy import divisors, isprime


def maximum(k):
    if k < 5:
        return k
    if k % 3 == 1:
        return 4 * 3 ** ((k - 4) // 3)
    if k % 3 == 2:
        return 2 * 3 ** ((k - 2) // 3)
    return 3 ** (k // 3)


capacity = [maximum(k) for k in range(201)]


@cache
def factor_choices(n):
    assert n < 2**64
    return [int(d) for d in divisors(n) if 1 < d <= isqrt(n)]


@cache
def residue_limits(modulus):
    """Largest value of each residue with at most b leaves; -1 means absent."""
    rows = [[-1] * modulus for _ in range(129)]
    rows[1][1] = 1
    for b in range(2, len(rows)):
        row = rows[b - 1].copy()
        for i in range(1, b // 2 + 1):
            for x in rows[i]:
                if x < 0:
                    continue
                for y in rows[b-i]:
                    if y < 0:
                        continue
                    for value in (x+y, x*y):
                        r = value % modulus
                        if row[r] < value:
                            row[r] = value
        rows[b] = row
    return rows


@cache
def fits(n, budget):
    if budget < 1 or n > capacity[budget]:
        return False
    if budget <= 128 and any(n > residue_limits(q)[budget][n % q] for q in (12, 32)):
        return False
    if n == 1:
        return True
    for d in factor_choices(n):
        for i in range(bisect_left(capacity, d),
                       budget - bisect_left(capacity, n // d) + 1):
            if fits(d, i) and fits(n // d, budget - i):
                return True
    for i in range(1, budget // 2 + 1):
        for x in range(max(1, n - capacity[budget - i]),
                       min(n - 1, capacity[i]) + 1):
            if fits(x, i) and fits(n - x, budget - i):
                return True
    return False


if __name__ == "__main__":
    for m in (5, 7, 13, 17, 19, 31):
        n = 4**m - 1
        p, l = 2**m - 1, (2**m + 1) // 3
        assert isprime(p) and isprime(l)
        budget = 4*m - 2
        assert not fits(n, budget)
        while not fits(n, budget + 1):
            budget += 1
        print(m, "exact complexity", budget + 1, flush=True)
        if m == 31:
            for x in range(1, 5):
                assert not fits(n-x, 122-x)
            assert not fits(n//3, 119)
            for factor, leaves in [(p, 66), (3*l, 63), (l, 63), (3*p, 69)]:
                assert fits(factor, leaves) and not fits(factor, leaves-1)

    # At index 61, two product splits have both operands below 2**64.
    p = 2**61 - 1
    l = (2**61 + 1) // 3
    assert isprime(p) and isprime(l)
    for n, insufficient in [(p, 120), (3*l, 121), (l, 117), (3*p, 124)]:
        assert not fits(n, insufficient)
    print("61: two product splits excluded at budget 242")
