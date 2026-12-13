"""Exact integer tables for the defect-three certificate checker."""
from pathlib import Path


def root3(z):
    lo, hi = 0, 1 << ((z.bit_length() + 2) // 3)
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if mid**3 <= z:
            lo = mid
        else:
            hi = mid
    return lo


def maximum(i):
    if i < 5:
        return i
    return (1, 4, 2)[i % 3] * 3**(i // 3 - (i % 3 == 1))


def catalogue(limit):
    """Generate representatives and keep minimum cost minus 3*v_3.
    A smaller stripped cost from a higher exponent is only a lower bound.
    The special entry 1:0 represents the empty product of threes.
    """
    reps = [[] for _ in range(limit + 1)]
    atoms = [[] for _ in range(limit + 1)]
    price = {1: 0}
    for m in range(2, limit + 1):
        threshold = root3(3**max(m-3, 0) - 1) + 1
        adds = {m} if m <= 4 else set()
        # At a retained sum A+B with A<=B, C(A)<=4 so A=C(A).
        for a in range(1, min(4, m//2) + 1):
            j = m - a
            if j % 3 == 0 and 3**(j//3) + a >= threshold:
                adds.add(3**(j//3) + a)
            for i in range(j, 1, -3):
                scale = 3**((j-i)//3)
                for x in reps[i]:
                    if x*scale + a < threshold:
                        break
                    adds.add(x*scale + a)
        # A product without an extractable 3 splits off one irreducible.
        prods = set()
        for i in range(2, m-1):
            xs, ys = atoms[i], reps[m-i]
            if not xs or not ys:
                continue
            for x in xs:
                if x*ys[0] < threshold:
                    break
                for y in ys:
                    if x*y < threshold:
                        break
                    prods.add(x*y)
        for n in sorted(adds | prods, reverse=True):
            c, r = m, n
            while r % 3 == 0:
                c -= 3
                r //= 3
            if price.get(r, limit+1) <= c:
                continue
            price[r] = c
            reps[m].append(n)
            if n not in prods:
                atoms[m].append(n)
    return price


def write_tables(path, limit):
    with open(Path(path)/'bounds', 'w') as f:
        for i in range(301):
            print(maximum(i), root3(3**i), file=f)
    table = catalogue(limit)
    with open(Path(path)/'catalog.dat', 'w') as f:
        for n, c in table.items():
            if 1 < n < 2**128:
                print(n, c, file=f)
    print(f'Defect catalogue through {limit} leaves, {len(table):,} cores including 1.', flush=True)


if __name__ == '__main__':
    import sys
    write_tables('.', int(sys.argv[1]))
