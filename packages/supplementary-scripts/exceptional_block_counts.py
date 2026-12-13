"""Necessary congruences for products of t exceptional blocks, for t <= 27."""
from itertools import combinations

MODULI = (7, 13, 19, 37, 757)
RESIDUES = (1, 5, 7, 11, 13, 17)
PERIOD = 756
assert pow(2, PERIOD, 81) == 1
assert all(pow(2, PERIOD, q) == pow(3, 18, q) == 1 for q in MODULI)


def multiplicities(total):
    for bars in combinations(range(total + 5), 5):
        ends = (-1,) + bars + (total + 5,)
        yield tuple(b-a-1 for a, b in zip(ends, ends[1:]))


def survivors(t):
    indices = [m for m in range(1, PERIOD, 12)
               if m % 7 and pow(4, t, 81)*(pow(2, m, 81)-1) % 81 == 1]
    targets = {tuple((pow(2, m, q)-1) % q for q in MODULI) for m in indices}
    allowed = [{v[i] for v in targets} for i in range(len(MODULI))]
    masks = [[[pow((pow(3, r, q)+1)*pow(4,-1,q) % q, j, q)
               for j in range(t+1)] for r in RESIDUES] for q in MODULI]
    for counts in multiplicities(t):
        # Each class 5 modulo 6 contributes 5 modulo 7, of order six.
        if sum(counts[1::2]) % 6:
            continue
        values = []
        for q, row, possible in zip(MODULI, masks, allowed):
            product = 1
            for powers, count in zip(row, counts):
                product = product * powers[count] % q
            if product not in possible:
                break
            values.append(product)
        else:
            if tuple(values) in targets:
                yield counts


if __name__ == "__main__":
    for t in range(3, 28, 3):
        hits = list(survivors(t))
        print(t, len(hits), hits)

    # For t=27, both surviving histograms give product 1 modulo 757.
    assert all(pow(2, 756//p, 757) != 1 for p in (2, 3, 7))
    m, step = 1, 756
    for j in range(1, 18):
        q = 3**j
        period = step if pow(2, step, q) == 1 else 3*step
        assert pow(2, period, q) == 1
        lifts = [v for v in range(m, period, step)
                 if pow(4, 27, q)*(pow(2, v, q)-1) % q == 1]
        assert len(lifts) == 1
        m, step = lifts[0], period
    print("Index at 27 blocks:", m, "modulo", step)
