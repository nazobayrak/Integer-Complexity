"""Exact cutoff-based ternary digit lower bounds for positive formulas."""
import math
from fractions import Fraction


def costs(limit):
    c = [0, 1]
    for n in range(2, limit + 1):
        best = min(c[i] + c[n-i] for i in range(1, n//2+1))
        for i in range(2, math.isqrt(n)+1):
            if n % i == 0:
                best = min(best, c[i] + c[n//i])
        c.append(best)
    return c


# 3**8 fits in one small division. The sum is additive across chunks.
CHUNK = 3**8
DIGITS = [0]
for i in range(1, CHUNK):
    DIGITS.append(DIGITS[i//3] + i%3)


def digits(n):
    total = 0
    while n:
        n, d = divmod(n, CHUNK)
        total += DIGITS[d]
    return total


def digit_thresholds(cutoff=90):
    """Minimum multiplicative charge 3**cost / n**3 for each digit demand.

    Above the enumerated range use the range endpoint as a lower bound.
    A maximal coefficient can use any submultiset of the original atoms.
    Discarding the others can only decrease the charge.
    """
    c = costs(cutoff)
    limit = 3**5
    atoms = [(x, 3**c[x]) for x in range(2, cutoff+1) if x != 3 and
             all(x % i or c[i] + c[x//i] > c[x] for i in range(2, math.isqrt(x)+1))]
    atoms.sort(key=lambda pair: Fraction(pair[1], pair[0]**3))
    # Each residual addition costs at least log_3(3 * (M/(M+1))**3).
    step_num, step_den = 3 * cutoff**3, (cutoff+1)**3
    assert step_num > step_den and (2*(cutoff-1))**3 >= step_num
    thresholds = {}

    def visit(start, x, power):
        s, num, den = digits(x), power, x**3
        while num < limit * den:
            if s not in thresholds or num * thresholds[s][1] < den * thresholds[s][0]:
                thresholds[s] = num, den
            num *= step_num
            den *= step_den
            s *= 2
        for j in range(start, len(atoms)):
            p, price = atoms[j]
            if power * price >= limit * (x*p)**3:
                break
            visit(j, x*p, power*price)

    visit(0, 1, 1)
    best = Fraction(limit)
    result = [best] * (max(thresholds)+2)
    for s in range(len(result)-2, 0, -1):
        if s in thresholds:
            best = min(best, Fraction(*thresholds[s]))
        result[s] = best
    return [(x.numerator, x.denominator) for x in result]


def digit_possible(n, budget, thresholds):
    power, cube = 3**budget, n**3
    if power >= thresholds[-1][0] * cube:
        return True
    num, den = thresholds[min(digits(n), len(thresholds)-1)]
    return power * den >= cube * num


def strengthen(n, bound, powers, thresholds):
    """Raise a known lower bound only while the digit test rules it out."""
    if bound >= len(powers):
        return bound
    cube = n**3
    if powers[bound] >= thresholds[-1][0] * cube:
        return bound
    num, den = thresholds[min(digits(n), len(thresholds)-1)]
    while bound < len(powers) and powers[bound] * den < cube * num:
        bound += 1
    return bound
