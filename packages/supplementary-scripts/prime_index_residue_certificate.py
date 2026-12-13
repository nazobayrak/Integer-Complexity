"""Verify the local exponent exclusions for 2**m + 1 = 3 * ell**s."""
from math import isqrt


def prime(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n) + 1))


def surviving_classes(t):
    # Bennett excludes 1,2. Distinct primes m > t exclude 0.
    remaining = set(range(3, t))
    moduli = []
    for k in range(1, 2001):
        q = k * t + 1
        if not prime(q):
            continue
        order = 1
        value = 2
        while value != 1:
            value = 2 * value % q
            order += 1
        if order % t:
            continue
        allowed = set()
        inverse_three = pow(3, -1, q)
        value = 1
        for a in range(order):
            if order % 2 or a % 2:
                residue = (value + 1) * inverse_three % q
                if pow(residue, k, q) == 1:
                    allowed.add(a % t)
            value = 2 * value % q
        new = remaining & allowed
        if new != remaining:
            moduli.append(q)
            remaining = new
        if not remaining:
            break
    return remaining, moduli


if __name__ == "__main__":
    certificates = {}
    for exponent in range(11, 998):
        if prime(exponent):
            remaining, moduli = surviving_classes(exponent)
            if remaining:
                raise ArithmeticError((exponent, remaining))
            certificates[exponent] = moduli
    print("Primes excluded:", len(certificates))
    print("Moduli used:", sum(map(len, certificates.values())))
    print("Largest modulus:", max(map(max, certificates.values())))
