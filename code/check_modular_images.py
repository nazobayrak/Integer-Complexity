"""Exact small cases for arithmetic-trees/modular-images.md. Standard library only."""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import gcd, inf, prod


def factors(m):
    for p in range(2, m + 1):
        if m % p == 0:
            power = 1
            while m % p == 0:
                power *= p
                m //= p
            yield p, power


def fold(tree, leaves, r):
    """Base and minimum costs indexed by the truncated difference gcd."""
    if isinstance(tree, int):
        a, d, w = leaves[tree]
        return a % r, {gcd(d, r): w, r: 0}
    op, left, right = tree
    a, x = fold(left, leaves, r)
    b, y = fold(right, leaves, r)
    prices = {}
    for s, u in x.items():
        for t, v in y.items():
            key = gcd(r, s, t) if op == "+" else gcd(r, b*s, a*t, s*t)
            prices[key] = min(prices.get(key, inf), u+v)
    return (a+b if op == "+" else a*b) % r, prices


def evaluate(tree, leaves, z):
    if isinstance(tree, int):
        a, d, _ = leaves[tree]
        return a + d*z[tree]
    op, left, right = tree
    a, b = (evaluate(child, leaves, z) for child in (left, right))
    return a+b if op == "+" else a*b


def coefficients(f, n):
    # Boolean inversion independent of the gcd fold.
    b = [f([(mask >> i) & 1 for i in range(n)]) for mask in range(1 << n)]
    for i in range(n):
        for mask in range(1 << n):
            if mask & (1 << i):
                b[mask] -= b[mask ^ (1 << i)]
    return b


def check_image(f, b, mask, n, m, powers, counts):
    terms = {i: a for i, a in enumerate(b) if i and i & mask == i and a}
    g = gcd(*terms.values())
    assert set(counts) == {(b[0]+g*t) % m for t in range(m)}
    u, v = [0]*n, [0]*n
    bound = 1
    size = bin(mask).count("1")
    for p, power in powers:
        scale = gcd(g, power)
        if scale == power:
            bound *= power**size
            continue
        lowest = [i for i, a in terms.items() if a % (p*scale)]
        lowest.sort(key=lambda i: bin(i).count("1"))
        low, high = lowest[0], lowest[-1]
        degree = bin(high).count("1")
        bound *= power**(size-1) * scale * Fraction(p-1, p)**(degree-1)
        h = low.bit_length()-1
        z = [(low >> i) & 1 for i in range(n)]
        top = f(z)
        z[h] = 0
        base = f(z)
        inverse = pow((top-base)//scale, -1, power//scale)
        z[h] = inverse*((b[0]-base)//scale)
        crt = (m//power) * pow(m//power, -1, power)
        for i, x in enumerate(z):
            u[i] += crt*x
        v[h] += crt*inverse*(g//scale)
    assert min(counts.values()) >= bound
    for t in range(m):
        z = [(a+t*d) % m for a, d in zip(u, v)]
        assert all(mask & (1 << i) or not x for i, x in enumerate(z))
        assert (f(z)-b[0]-t*g) % m == 0


def check(f, weights, m, tree=None, leaves=None):
    n = len(weights)
    powers = list(factors(m))
    b = coefficients(f, n)
    counts = [Counter() for _ in b]
    best = [inf]*m
    for z in product(range(m), repeat=n):
        mask = sum(1 << i for i, x in enumerate(z) if x)
        y = f(z) % m
        counts[mask][y] += 1
        best[y] = min(best[y], sum(w for w, x in zip(weights, z) if x))
    # Convert exact supports to allowed supports.
    for i in range(n):
        for mask in range(1 << n):
            if mask & (1 << i):
                counts[mask].update(counts[mask ^ (1 << i)])
    for mask, hist in enumerate(counts):
        check_image(f, b, mask, n, m, powers, hist)

    for y, expected in enumerate(best):
        delta = y-b[0]
        thresholds = [p*gcd(q, delta) for p, q in powers if delta % q]
        unions = {0}
        for limit in thresholds:
            unions = {a | i for a in unions for i in range(1, len(b)) if b[i] % limit}
        price = min((sum(w for i, w in enumerate(weights) if a & (1 << i))
                     for a in unions), default=inf)
        assert price == expected
        if tree is not None:
            for r in {m, prod(thresholds)}:
                base, costs = fold(tree, leaves, r)
                assert base == b[0] % r
                assert min((w for s, w in costs.items() if delta % s == 0),
                           default=inf) == expected
    return best


if __name__ == "__main__":
    menus = [(1, 1, 2), (2, 3, 1), (3, 2, 3), (6, 0, 0)]
    cases = 0
    for a, b in product("+*", repeat=2):
        tree = (a, (b, 0, 1), 2)
        for leaves in product(menus, repeat=3):
            for m in (4, 6, 9, 12):
                check(lambda z: evaluate(tree, leaves, z),
                      [w for _, _, w in leaves], m, tree, leaves)
                cases += 1
    print(f"{cases} tree/modulus cases, each with all 8 support sets and all targets")
    assert check(lambda z: 2+2*z[0]+3*z[1], [1, 1], 6)[3] == 2
    assert check(lambda z: 3*(6+z[0])*(6+z[1])+2*(6+z[2])*(6+z[3]),
                 [1]*4, 6)[1] == 4
    for m in (8, 12, 18, 30):
        check(lambda z: -3+6*z[0]*z[1]-10*z[1]*z[2]+15*z[2]*z[0], [2, 0, 3], m)
    print("Passed joint-support, sharp degree bound and signed polynomial cases")
