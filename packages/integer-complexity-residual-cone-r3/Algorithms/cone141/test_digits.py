"""Independent charge enumeration and exact small-cost controls."""
from fractions import Fraction
from math import isqrt
from digit_bounds import costs, digits, digit_possible, digit_thresholds, strengthen


def ternary_sum(n):
    return n % 3 + ternary_sum(n//3) if n else 0


def reference(m, c):
    # Build up unordered products one atom type at a time. Keep the least
    # charge per coefficient, then expand the possible addition counts.
    products = {1: Fraction(1)}
    for p in range(m, 1, -1):
        if p == 3 or any(p % d == 0 and c[d]+c[p//d] == c[p]
                         for d in range(2, isqrt(p)+1)):
            continue
        price = Fraction(3**c[p], p**3)
        assert price > 1
        for x, value in list(products.items()):
            while value * price < 243:
                x *= p
                value *= price
                if value < products.get(x, 243):
                    products[x] = value
    charge = Fraction(3*m**3, (m+1)**3)
    best = {}
    for x, value in products.items():
        d = ternary_sum(x)
        while value < 243:
            best[d] = min(value, best.get(d, 243))
            d *= 2
            value *= charge
    return [min([243] + [v for s, v in best.items() if s >= d])
            for d in range(1, max(best)+2)]


if __name__ == '__main__':
    exact = costs(3500)
    powers = [3**i for i in range(64)]
    for m in (45, 90, 512):
        thresholds = digit_thresholds(m)
        assert [Fraction(*v) for v in thresholds[1:]] == reference(m, exact)
        for n in range(1, len(exact)):
            assert digits(n) == ternary_sum(n)
            assert digit_possible(n, exact[n], thresholds)
            b = strengthen(n, 1, powers, thresholds)
            assert b <= exact[n] and digit_possible(n, b, thresholds)
            assert b == 1 or not digit_possible(n, b-1, thresholds)
        for j in range(1, 128):
            assert digit_possible(3**j, 3*j, thresholds)
            assert not digit_possible(3**j, 3*j-1, thresholds)
            assert digits(3**j-1) == 2*j
        print('PASS cutoff', m, 'all charge thresholds and 3500 exact costs')
