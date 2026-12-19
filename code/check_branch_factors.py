"""Multiplicative independence at p=2. Requires python-flint (tested with 0.9.0)."""
from collections import defaultdict
from functools import lru_cache

from flint import fmpz_mod_poly_ctx, nmod_mat as Matrix, nmod_poly as Poly

from check_prime_inversion import LEAF, shapes

BOUND = 13
FIELD = 998244353
RING = fmpz_mod_poly_ctx(FIELD)
HALF = (FIELD + 1) // 2
L = BOUND * (BOUND + 1) // 2
X = Poly([0, 1], FIELD)
ONE = X**0
GEOMETRIC = Poly([pow(HALF, k+1, FIELD) for k in range(L)], FIELD)
LINEAR = [ONE - pow(HALF, j, FIELD)*X for j in range(1, BOUND+1)]


def tail_projection(c):
    """Recover the coefficients of S(c,Y)/Y from S(q,2^-q) for 0 <= q < L."""
    basis = [(j, k) for j in range(1, BOUND+1) for k in range(BOUND-j+1)]
    samples = Matrix([[pow(HALF, q*j, FIELD)*pow(q, k, FIELD) % FIELD
                       for j, k in basis] for q in range(L)], FIELD)
    evaluate = Matrix([[pow(c, k, FIELD) if j == i else 0 for j, k in basis]
                       for i in range(1, BOUND+1)], FIELD)
    projection = evaluate * samples.inv()
    assert projection * samples == evaluate
    return projection


@lru_cache(None)
def data(tree):
    """Depth mass series through degree L-1 and tails at levels 0..L."""
    op, children = tree
    if tree == LEAF:
        return ONE, [1] + [0]*L
    if op == "*":
        mass = data(children[0])[0]
        for branch in children[1:]:
            mass = (mass * GEOMETRIC * data(branch)[0]).truncate(L)
        tail = [1]
        for v in mass.coeffs():
            tail.append((tail[-1] - int(v)) % FIELD)
        tail += [tail[-1]] * (L+1-len(tail))
    else:
        tail = data(children[0])[1]
        for branch in children[1:]:
            tail = [a*b % FIELD for a, b in zip(tail, data(branch)[1])]
        mass = Poly([(a-b) % FIELD for a, b in zip(tail, tail[1:])], FIELD)
    return mass, tail


def separate():
    denominator = ONE
    for i, factor in enumerate(LINEAR):
        denominator *= factor**(BOUND-i)
    projection = tail_projection(2337)
    rows = {op: defaultdict(set) for op in "+*"}
    sizes = {op: 0 for op in "+*"}
    binary = ("*", (LEAF, LEAF))
    for _, tree in shapes(BOUND):
        op, children = tree
        if op == "+":
            if all(child == binary for child in children):
                continue
            f = (data(tree)[0] * denominator).truncate(L)
            for factor in LINEAR:
                while f and not f % factor:
                    f //= factor
        else:
            if all(child == LEAF for child in children):
                continue
            tail = Matrix(L, 1, data(tree)[1][:L], FIELD)
            f = Poly((projection * tail).entries(), FIELD)
            assert f[0] != 0
        assert f.degree() > 0
        index = sizes[op]
        sizes[op] += 1
        unit, factors = f.factor()
        check = ONE * unit
        for factor, multiplicity in factors:
            coeffs = tuple(map(int, factor.coeffs()))
            assert RING(list(coeffs)).is_irreducible()
            check *= factor**multiplicity
            rows[op][coeffs].add(index)
        assert check == f

    assert sizes == {"+": 49328, "*": 38527}
    for op, table in rows.items():
        remaining = set(range(sizes[op]))
        print(op, "unresolved", len(remaining))
        while remaining:
            isolated = {next(iter(ids)) for ids in table.values() if len(ids) == 1}
            assert isolated, "no private factor, separation inconclusive"
            remaining -= isolated
            for ids in table.values():
                ids -= isolated
            print(op, "unresolved", len(remaining))


if __name__ == "__main__":
    separate()
