"""Exhaustive finite check of gate-count stability; no external dependencies."""
from functools import cache
from math import prod

# A leaf is (), an internal node is (operator, left, right).
@cache
def trees(n):
    if n == 1:
        return ((),)
    out = []
    for i in range(1, n // 2 + 1):
        for a in trees(i):
            for b in trees(n - i):
                if i == n - i and a > b:
                    continue
                out.append(('+', a, b))
                # Only a single literal leaf has value one.
                if i >= 2:
                    out.append(('*', a, b))
    return tuple(out)

@cache
def value(t):
    if not t:
        return 1
    op, a, b = t
    return value(a) + value(b) if op == '+' else value(a) * value(b)

@cache
def pcount(t):
    if not t:
        return 1
    op, a, b = t
    return pcount(a) + pcount(b) - (op == '+')

@cache
def prunings(t):
    """All possible retained block-size lists by the allowed pruning."""
    if not t:
        return frozenset({(1,)})
    op, a, b = t
    if pcount(t) == 1:
        return frozenset({(value(t),)})
    if op == '+':
        return prunings(a) | prunings(b)
    return frozenset(tuple(sorted(x + y)) for x in prunings(a)
                     for y in prunings(b))

@cache
def normalizations(t):
    """All distinct size profiles produced by arbitrary block merges."""
    if not t:
        return frozenset({(1,)})
    op, a, b = t
    out = set()
    for x in normalizations(a):
        for y in normalizations(b):
            if op == '*':
                out.add(tuple(sorted(x + y)))
            else:
                for i, u in enumerate(x):
                    for j, v in enumerate(y):
                        out.add(tuple(sorted(x[:i] + x[i+1:] + y[:j] + y[j+1:] + (u+v,))))
    return frozenset(out)

def balance(s):
    s = list(s)
    b = 0
    while max(s) - min(s) >= 2:
        i, j = s.index(min(s)), s.index(max(s))
        s[i] += 1
        s[j] -= 1
        b += 1
    return prod(s), b

def main(cap=13):
    total_trees = total_profiles = nonblocks = 0
    for n in range(1, cap+1):
        profiles = 0
        for t in trees(n):
            v, p = value(t), pcount(t)
            q, r = divmod(n, p)
            e = q**(p-r) * (q+1)**r
            # Independently enumerate the pruning outcomes, rather than
            # evaluating the minimum-deletion recursion from the proof.
            retained = max(sum(x) for x in prunings(t))
            d = n - retained
            nonblocks += d > 0
            if d:
                assert 2*(q+1)*v <= (2*q+1)*e
            if v < e:
                assert (q+1)**2*v <= q*(q+2)*e
            if n > 1:
                assert any(sum(x) == retained and min(x) >= 2 for x in prunings(t))
            for s in normalizations(t):
                profiles += 1
                m, P = max(s), prod(s)
                assert len(s) == p and sum(s) == n and v <= P <= e
                assert n == 1 or min(s) >= 2
                # (P/v)^m >= (6/5)^d: exact integer comparison.
                assert P**m * 5**d >= v**m * 6**d
                # Stronger uniform gap for any non-block tree.
                if d:
                    assert 2*m*v <= (2*m-1)*P
                eb, b = balance(s)
                assert eb == e
                # E/P >= (1+1/m^2)^b: exact integer comparison.
                assert e * m**(2*b) >= P * (m*m+1)**b
        total_trees += len(trees(n))
        total_profiles += profiles
        print(n, len(trees(n)), profiles)
    print('totals:', total_trees, total_profiles, 'nonblocks:', nonblocks)

if __name__ == '__main__':
    main()
