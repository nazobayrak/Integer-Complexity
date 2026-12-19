"""Exact checks of mixed-branch-inversion.md using only the standard library."""
from collections import defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import combinations
from math import comb, factorial, prod

from check_prime_inversion import LEAF, depth, multisets, multiply, shapes


@lru_cache(None)
def flat_polynomial(ns):
    # Return the bivariate polynomial scaled by total-degree factorial.
    if not ns:
        return {(0, 0): 1}
    n = ns[-1]
    d = sum(ns)
    out = defaultdict(int)
    rising = [1]
    for a in range(n+1):
        scale = factorial(d)//(factorial(d-n)*factorial(a))
        for (i, j), v in flat_polynomial(ns[:-1]).items():
            for r, c in enumerate(rising):
                if c:
                    out[i+r, j+a] += scale*v*c
        rising = multiply(rising, [a, 1], a+2)
    return out


def check_flat(limit):
    pairs = tied = 0
    for m in range(2, limit+1):
        by_k = defaultdict(list)
        for ns in multisets([(n+1, n) for n in range(m)], m):
            if len(ns) >= 2:
                by_k[len(ns)].append(flat_polynomial(ns))
        for k, polys in by_k.items():
            for a, b in combinations(polys, 2):
                unequal = {(i, j) for i, j in a.keys() | b.keys()
                           if a.get((i, j), 0) != b.get((i, j), 0)}
                high = max(i for i, _ in unequal)
                assert {j for i, j in unequal if i == high} == {m-k}
                pairs += 1
                tied += high < m-k
    print(f"{pairs} flat pairs, including {tied} tied highest coefficients")


@lru_cache(None)
def rates(limit, u):
    # Interpolate every tail coefficient directly from the first L samples.
    basis = [(j, a) for j in range(1, limit+1) for a in range(limit-j+1)]
    n = len(basis)
    mat = [[Fraction(u**(q*j) * q**a) for j, a in basis] +
           [Fraction(i == q) for i in range(n)] for q in range(n)]
    for i in range(n):
        pivot = next(r for r in range(i, n) if mat[r][i])
        mat[i], mat[pivot] = mat[pivot], mat[i]
        mat[i] = [x/mat[i][i] for x in mat[i]]
        for r in range(n):
            if r != i and mat[r][i]:
                mat[r] = [x-mat[r][i]*y for x, y in zip(mat[r], mat[i])]
    return [(j, a, row[n:]) for (j, a), row in zip(basis, mat)]


def interpolate(tree, limit, u):
    rows = rates(limit, u)
    tails = [1]
    for mass in depth(tree, Fraction(1, u), len(rows)-1):
        tails.append(tails[-1]-mass)
    result = defaultdict(list)
    for j, a, row in rows:
        value = sum(x*y for x, y in zip(row, tails))
        if value:
            result[j].append((a, value))
    return result


def leading_sequence(sums, k, size):
    seq = [1]
    for _, products in sums:
        if len(products) == k:
            term = [prod(comb(q+len(c)-2, len(c)-2) for _, c in products)
                    for q in range(size)]
            seq = multiply(seq, term, size)
    return seq


def value(poly, q):
    return sum(c*q**a for a, c in poly)


def check_tails(limit):
    # u=101 is a formal substitution. Reducing regular rational functions
    # modulo 101 after extracting a power of u tests their constant term.
    u = 101
    seen = simple = 0
    for m, (op, children) in shapes(limit):
        sums = [t for t in children if t != LEAF]
        if op != "*" or not sums:
            continue
        e = len(children)-1
        k = min(len(t[1]) for t in sums)
        sequence = leading_sequence(sums, k, limit+e+1)
        polynomials = interpolate((op, children), limit, u)
        assert min(j for j in polynomials if j > 1) == k
        for q in range(-1, limit+1):
            b = value(polynomials[k], q) / u**(e*(k-1))
            assert b.denominator % u
            assert (b.numerator - b.denominator*(-1)**e*sequence[q+e]) % u == 0
        for a in range(e+1):
            assert sum(value(f, -a)/u**(a*j) for j, f in polynomials.items()) == 1
        flat = all(len(t[1]) == k and all(all(x == LEAF for x in c) for _, c in t[1])
                   for t in sums)
        assert (max(polynomials) == k) == flat
        seen += 1
        simple += flat
    print(f"{seen} nonpure products, {simple} with just two rates")


if __name__ == "__main__":
    check_flat(16)
    check_tails(8)
