"""Check the ternary prefix lemma and exact decoding of nested products."""
from itertools import product
from math import prod


def generic(weights):
    # A difference of two {0,1,2} vectors ranges over the required box.
    sums = {0}
    for w in weights:
        new = {x+j*w for x in sums for j in range(3)}
        if len(new) != 3*len(sums):
            return False
        sums = new
    return True


def positions(n):
    out = set()
    i = 0
    while n:
        n, digit = divmod(n, 3)
        assert digit != 2
        if digit:
            out.add(i)
        i += 1
    return out


def primitive(s):
    return s - {x+y for x in s for y in s}


def recover_product(residue, h):
    terms = positions(residue)
    terms.remove(0)
    remaining = primitive(terms)
    assert max(remaining) <= h
    result = 1
    while remaining:
        x = min(remaining)
        component = {y for y in remaining if x+y not in terms}
        assert x in component
        result *= 1+sum(3**y for y in component)
        remaining -= component
    return result


def recover_forest(value):
    digits = positions(value)
    gaps = {max(digits)-i for i in digits} - {0}
    weights = primitive(gaps)
    return {w: min((v for v in weights if v > w and w+v not in gaps), default=0)
            for w in weights}


def forests(n):
    # A parent of 0 is the external root. Discard every directed cycle.
    for parents in product(range(n+1), repeat=n):
        parent = (0,) + parents
        for v in range(1, n+1):
            for _ in range(n):
                v = parent[v]
            if v:
                break
        else:
            yield parent


def evaluate(parent, a):
    weights = {}

    def component(v):
        children = [i for i in range(1, len(a)) if parent[i] == v]
        factors = prod(component(i) for i in children)
        if v == 0:
            return factors
        weights[v] = a[v]+sum(weights[i] for i in children)
        return 1 + 3**a[v]*factors

    value = component(0)
    h = max(weights[i] for i in weights if parent[i] == 0)
    return value, h, weights


def strip(n):
    assert n > 0
    z = 0
    while n % 3 == 0:
        z += 1
        n //= 3
    return z, n


def check_nested(values, h):
    modulus = 3**(2*h+1)
    for left, right in product(values, repeat=2):
        y = 1 + modulus*right
        x = 1 + 3*modulus*left*y
        n = 3**5 * (1 + 3**2*x)
        for wanted in (5, 2):
            z, n = strip(n if wanted == 5 else n-1)
            assert z == wanted
        for wanted, original in ((2*h+2, left), (2*h+1, right)):
            z, n = strip(n-1)
            factor = recover_product(n % modulus, h)
            assert z == wanted and factor == original and n % factor == 0
            n //= factor
        assert n == 1


if __name__ == "__main__":
    total = truncated = recovered = 0
    for size in range(1, 6):
        trees = list(forests(size))
        assert len(trees) == (size+1)**(size-1)
        for offset in (0, 300):
            exponents = [0] + [offset+3**i for i in range(size)]
            assert generic(exponents[1:])
            for tree in trees:
                value, h, weights = evaluate(tree, exponents)
                residue = value % (3**(2*h+1))
                assert recover_product(residue, h) == value
                total += 1
                truncated += residue != value
                if generic(weights.values()):
                    assert recover_forest(value) == {
                        w: weights.get(tree[i], 0) for i, w in weights.items()}
                    recovered += 1
    blocks = []
    for j in range(20, 26):
        powers = (j, j+1, j+4)
        assert generic(powers)
        blocks.append(prod(1+3**i for i in powers))
    check_nested(blocks, 29)
    print(total, "prefixes,", truncated, "truncated,", recovered,
          "weighted forests,", len(blocks)**2, "nested pairs")
