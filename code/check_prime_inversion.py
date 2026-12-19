"""Exact checks for arithmetic-trees/finite-prime-inversion.md."""
from collections import Counter
from fractions import Fraction as F
from functools import lru_cache
from math import comb, prod

LEAF = ("x", ())


def multisets(pool, budget, start=0):
    if not budget:
        yield ()
    for i in range(start, len(pool)):
        cost, value = pool[i]
        if cost > budget:  # callers supply a pool sorted by cost
            break
        for tail in multisets(pool, budget - cost, i):
            yield (value,) + tail


def shapes(limit):
    # Charge one per product child, refund one per product vertex.
    sums = [(1, LEAF)]
    products = []
    for m in range(1, limit + 1):
        new = [("*", c) for c in multisets(sums, m + 1) if len(c) >= 2]
        products.extend((m, t) for t in new)
        adds = [("+", c) for c in multisets(products, m) if len(c) >= 2]
        sums.extend((m + 1, t) for t in adds)
        for tree in new + adds:
            yield m, tree


def multiply(a, b, size):
    result = [0] * size
    for i, x in enumerate(a[:size]):
        if x:
            for j, y in enumerate(b[:size - i]):
                result[i+j] += x * y
    return result


@lru_cache(None)
def depth(tree, p, size):
    op, children = tree
    if op == "x":
        return [1] + [0] * (size - 1)
    parts = [depth(t, p, size) for t in children]
    if op == "*":
        series = parts[0]
        geom = [F(p-1, p**(i+1)) for i in range(size)]
        for child in parts[1:]:
            series = multiply(multiply(series, child, size), geom, size)
        return series
    tails = [1] * (size + 1)
    for part in parts:
        remaining = 1
        for i, mass in enumerate(part):
            remaining -= mass
            tails[i+1] *= remaining
    return [x-y for x, y in zip(tails, tails[1:])]


@lru_cache(None)
def counts(tree, modulus):
    # Direct residue arithmetic, with no use of Haar or depth formulas.
    op, children = tree
    if op == "x":
        return [1] * modulus
    a = counts(children[0], modulus)
    for child in children[1:]:
        b = counts(child, modulus)
        out = [0] * modulus
        for x, u in enumerate(a):
            for y, v in enumerate(b):
                out[(x+y if op == "+" else x*y) % modulus] += u*v
        a = out
    return a


def check_tree(tree, m, p):
    length = m*(m+1)//2
    size = length + 5
    d = depth(tree, p, size)
    v = multiply(d, [F(p-1, p**(i+1)) for i in range(size)], size)
    assert v[0].denominator == p**(m+1)
    q = 3 if p <= 3 else 2
    hist = counts(tree, p**q)
    tails = [sum(hist[::p**j]) for j in range(q+1)]
    assert [F(x-y, tails[0]) for x, y in zip(tails, tails[1:])] == v[:q]

    den = [1]
    for j in range(1, m+1):
        for _ in range(m-j+1):
            den = multiply(den, [1, F(-1, p**j)], len(den)+1)
    h = max(1, length-1)
    initial = multiply(v[:h], [F(p, p-1), F(-1, p-1)], h)
    num = multiply(den, initial, h)
    if h < length:
        num.append(sum(den)-sum(num))
    assert multiply(den, d, size) == num + [0]*(size-length)
    # Cancel denominator factors to read the smallest pole from the recovered law.
    for j in range(1, m+1):
        order = m-j+1
        while order and sum(c*p**(j*i) for i, c in enumerate(num)) == 0:
            for i in range(1, len(num)):
                num[i] += num[i-1] * F(1, p**j)
            assert num.pop() == 0
            order -= 1
        if order:
            break
    op, children = tree
    assert order and j == (1 if op == "*" else len(children))
    if op == "+":
        flat = all(t == LEAF for _, group in children for t in group)
        assert (j+order-1 == m) == flat
    return j, order


def check_large_prime():
    # Recover leading tail coefficients by centered digit extraction.
    p = 2**61-1
    total = 0
    for m, tree in shapes(9):
        total += 1
        op, children = tree
        h = max(1, m-2)
        assert p > 2*(2*h+1)**m
        tail = 1
        for q, mass in enumerate(depth(tree, p, h), 1):
            tail -= mass
            scaled = tail * p**(q*m)
            assert scaled.denominator == 1
            n, digits = int(scaled), []
            for _ in range(q*m+1):
                digit = (n + p//2) % p - p//2
                digits.append(digit)
                n = (n-digit)//p
            assert not n
            if op == "*":
                order = q
                leading = comb(q+len(children)-2, len(children)-2)
            else:
                order = q*len(children)
                leading = prod(comb(q+len(c)-2, len(c)-2) for _, c in children)
            assert digits[::-1][:order+1] == [0]*order+[leading]
    print(f"Leading tail coefficients at p=2^61-1: {total} reduced nonleaves")
    depth.cache_clear()


def check_mod8_example():
    x = LEAF
    p, q = ("*", (x, x)), ("*", (x, x, x))
    r = ("+", (p, p, p))
    a = ("*", (r, r))
    b = ("*", (x, ("+", (p, q, ("*", (x, ("+", (p, p))))))))
    for tree, num in ((a, 24180), (b, 24179)):
        hist = counts(tree, 8)
        assert [F(sum(hist[::m]), sum(hist)) for m in (2, 4, 8)] == [
            F(207, 256), F(583, 1024), F(num, 65536)]
    print("Seven gates: match modulo 4, zero probabilities differ by 1/65536 modulo 8")


def check_pairs(p, max_h):
    def times(*trees):
        return "*", trees

    def plus(*trees):
        return "+", trees

    def block(left, right):
        return plus(times(left, right), two)

    x = LEAF
    two, three = times(x, x), times(x, x, x)
    a = times(x, plus(times(plus(two, two), x, x), three))
    b = times(plus(three, two), plus(three, two))
    u, w = F(1, p), F(p-1, p)
    pairs = {1: (a, b, u**4*w**5*(1+2*u))}
    for h in range(1, max_h+1):
        if h > 1:
            left, right, d1 = pairs[h//2]
            top, bottom, d2 = pairs[h-h//2]
            a = times(block(left, top), block(right, bottom))
            b = times(block(left, bottom), block(right, top))
            pairs[h] = a, b, w**3*u**(h+1)*d1*d2
        a, b, delta = pairs[h]
        m = p**h
        ha, hb = counts(a, m*p), counts(b, m*p)
        assert sum(ha) == sum(hb) == (m*p)**[10, 44, 112, 180][h-1]
        assert all(sum(ha[r::m]) == sum(hb[r::m]) for r in range(m))
        gap = F(hb[0]-ha[0], sum(ha))
        assert gap == w*delta > 0
        if p == 2:
            assert gap == F(1, 2**[9, 23, 38, 53][h-1])
        print(f"p={p}, h={h}: zero-residue probability gap at next level {gap}")
        counts.cache_clear()


def check_flat(p, limit):
    # Index by the scaled tail numerator and its denominator exponent.
    first, second = {}, set()
    parts = [(i, i) for i in range(1, limit+1)]
    for m in range(2, limit+1):
        for es in multisets(parts, m):
            if len(es) < 2:
                continue
            a = prod(p**e - (p-1)**e for e in es)
            b = prod(p**(e+1) - (p-1)**e*(p+e) for e in es)
            key = m, a
            normalized = Counter(es)
            if p == 2:
                sixes = normalized.pop(6, 0)
                normalized.pop(1, None)
                if sixes:
                    normalized.update((2, 2, 3)*sixes)
            assert first.setdefault(key, normalized) == normalized
            pair = key, F(b, p**(m+len(es)))
            assert pair not in second
            second.add(pair)
    assert (len(first) < len(second)) == (p == 2)
    print(f"p={p}: {len(second)} flat trees, {len(first)} distinct unit probabilities")


if __name__ == "__main__":
    check_mod8_example()
    check_large_prime()
    trees = list(shapes(6))
    assert len(set(t for _, t in trees)) == len(trees)
    for prime in (2, 3, 5):
        realized = {(m, *check_tree(t, m, prime)) for m, t in trees}
        assert all((m, j, m-j+1) in realized for m in range(1, 7) for j in range(1, m+1))
        print(f"p={prime}: {len(trees)} reduced nonleaves through M=6")
        check_pairs(prime, 4 if prime < 5 else 2)
        depth.cache_clear()
        counts.cache_clear()
    for prime in (2, 3, 5, 7):
        check_flat(prime, 24)
