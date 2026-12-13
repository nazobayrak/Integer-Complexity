"""Exact rational comparisons used in the ternary-loss proof."""

from fractions import Fraction
from math import isqrt


def v3(n):
    exponent = 0
    while n % 3 == 0:
        n //= 3
        exponent += 1
    return exponent


def gate_ratio(x, y, cost):
    loss = v3(y) - v3(x + y)
    return Fraction(9, 8) ** loss * Fraction(x + y, y) ** 2 / 2**cost


def check_thresholds():
    base = Fraction(9, 8)
    for x, end in ((1, 5), (2, 11), (3, 17), (4, 17)):
        for loss in (1, end):
            y_min = 3 ** (v3(x) + loss)
            assert base**loss * (1 + Fraction(x, y_min)) ** 2 <= 2**x
    assert 4 * base**17 < 32
    # 2**P_d is the maximal positive unit-gate ratio at loss d.
    gain = {d: base**d * (1 + Fraction(1, 3**d)) ** 2 / 2 for d in (6, 7, 8, 11)}
    assert 1 < gain[6] and gain[6] ** 42 < 2 <= gain[6] ** 43
    three_to_h = 3 * Fraction(729, 730) ** 3
    assert base**408 < 3 * three_to_h**43 <= base**409
    assert three_to_h**100 > 3**99
    assert base**100 < 2**17

    n = 2**141
    assert 4 * 3**87 < n // 2 and 3**5 == 243
    assert n % 729 == 341 and v3(n - 2) == 1 and v3(n - 3) == 0
    ratio = Fraction(n, n - 243)
    assert ratio**200 < 2
    assert (base**141 * ratio**3) ** 4 < 3**61
    for d, count, bound in ((7, 12, 282), (8, 11, 399), (8, 10, 414), (11, 7, 714), (11, 8, 699)):
        assert gain[6] < gain[d]
        assert gain[d] ** (100 * count) < 2**bound
    # At a unit or two exterior, t >= 9 suffices for the divisibility corollary.
    for cost, exponent in ((1, 11), (2, 17)):
        assert base**exponent < 2 ** (1 + cost) * Fraction(511, 512) ** 2


def check_recurrence(limit=256):
    # 2**G(n) = n**2 / (2**C(n) * (9/8)**v3(n)).
    costs = [0, 1]
    potentials = [0, Fraction(1, 2)]
    checked = 0
    for n in range(2, limit + 1):
        sums = [(a, n - a) for a in range(1, n // 2 + 1)]
        products = [(a, n // a) for a in range(2, isqrt(n) + 1) if n % a == 0]
        cost = min(costs[a] + costs[b] for a, b in sums + products)
        costs.append(cost)
        potential = Fraction(n**2, 2**cost) / Fraction(9, 8) ** v3(n)
        potentials.append(potential)
        if n in (2, 3):
            assert potential == 1
        for a, b in products:
            if costs[a] + costs[b] == cost:
                assert potential == potentials[a] * potentials[b]
                checked += 1
        if n >= 5:
            for x, y in sums:
                if costs[x] + costs[y] == cost:
                    assert potential == potentials[y] * gate_ratio(x, y, costs[x])
                    checked += 1
    # These formulas exercise the strict threshold even beyond the small DP.
    assert gate_ratio(1, 243, 1) < 1 < gate_ratio(1, 729, 1)
    assert gate_ratio(2, 3**11, 2) < 1 < gate_ratio(2, 3**12, 2)
    return checked


if __name__ == "__main__":
    check_thresholds()
    print(f"Exact threshold comparisons and {check_recurrence()} optimal splits passed.")
