"""Exact finite checks for the smooth-boundary affine-chain note. Python 3."""
from fractions import Fraction
from math import gcd

P = 9881527843552324
Q = 6234549927241963
HEIGHT = 10**14


def log_interval(n, terms=100):
    """Bound ln(n) by the positive atanh series and a geometric tail."""
    z = Fraction(n - 1, n + 1)
    total = Fraction(0)
    power = z
    for j in range(terms):
        total += 2 * power / (2*j + 1)
        power *= z*z
    tail = 2 * power / ((2*terms + 1) * (1 - z*z))
    return total, total + tail


def smooth(n):
    if n < 1:
        return False
    for prime in (2, 3):
        while n % prime == 0:
            n //= prime
    return n == 1


def verify_gap():
    low2, high2 = log_interval(2)
    low3, high3 = log_interval(3)
    approx = Fraction(P, Q)
    error = max(abs(low3/high2 - approx), abs(high3/low2 - approx))
    assert gcd(P, Q) == 1 and Q > HEIGHT and error * HEIGHT < Fraction(1, 2*Q)
    assert 2**100 > 2*Q * 8*101
    hits = {}
    for a in range(1, 100):
        n = 2**a
        hits[a] = [h for h in range(1, min(n-1, 2*a+2) + 1) if smooth(n-h)]
    assert max(a for a, hs in hits.items() if hs) == 8 and hits[8] == [13]
    print("Verified the rational log interval and all gap cases below exponent 100.")


def verify_chains():
    repeated = []
    paired = []
    for a in range(1, 9):
        z = 2**a
        length = 0
        while z > 1 and z % 3 == 1:
            z = (z-1)//3
            length += 1
            if smooth(z):
                repeated.append((a, length, z))
        m = 3
        while m < 2**a:
            n = 2**a
            if (n-1) % m == 0:
                carrier = (n-1)//m - 1
                if smooth(carrier):
                    paired.append((a, m, carrier))
            m *= 3
    assert repeated == [(2, 1, 1), (8, 3, 9)]
    assert paired == [(4, 3, 4), (6, 9, 6)]
    print("Repeated (binary exponent, steps, smooth start):", repeated)
    print("Paired (binary exponent, last multiplier, smooth carrier):", paired)


def verify_digit_grammar(limit):
    # Hypothetical prefix cost for a smooth prefix is its displayed canonical
    # cost. Strip powers of 2 and look up the remaining odd factor.
    powers3 = {}
    value = 1
    while value <= 2**limit:
        powers3[value] = len(powers3)
        value *= 3
    candidates = 0
    ties = []
    minimum = None
    for a in range(1, limit + 1):
        prefix = 2**a
        digit_cost = 0
        places = 0
        while prefix >= 3:
            prefix, digit = divmod(prefix, 3)
            digit_cost += digit
            places += 1
            u = (prefix & -prefix).bit_length() - 1
            v = powers3.get(prefix >> u)
            if v is None:
                continue
            # Prefix 1 is absorbed into the first multiplication by 3.
            cost = 2*u + 3*v + 3*places + digit_cost
            excess = cost - 2*a
            candidates += 1
            if excess == 0:
                ties.append((a, places, prefix))
            if minimum is None or excess < minimum:
                minimum = excess
    assert minimum is not None and minimum >= 0
    print(f"Smooth-prefix ternary chains: exponents 1 through {limit}, {candidates:,} proper cuts.")
    print(f"Minimum displayed cost minus 2a: {minimum}. Ties (a, places, prefix): {ties}")


if __name__ == "__main__":
    verify_gap()
    verify_chains()
    verify_digit_grammar(2048)
