"""Integer and rational checks for integer-complexity/atom-series-density.md."""
from fractions import Fraction as F
from math import factorial, isqrt

SCALE = 10**15


def costs(limit):
    """Exact complexity and absence of a tie at a nontrivial product root."""
    # Maximum value of a formula with exactly j leaves, by root decomposition.
    # Binary expansion uses at most three ones per bit beyond the leading 1.
    maximum = [0, 1]
    for j in range(2, 3*limit.bit_length()+1):
        maximum.append(max(max(maximum[i]+maximum[j-i], maximum[i]*maximum[j-i])
                           for i in range(1, j)))
    cost = [0, 1] + [None]*(limit-1)
    atom = bytearray(limit+1)
    product = [limit+1]*(limit+1)
    for n in range(2, limit+1):
        best = min(product[n], cost[n-1]+1)
        # Any improvement costs <= budget. Its cheaper addend costs j,
        # and the smaller value is then <= maximum[j], even if it costs more.
        budget = best-1
        j = budget//2
        while j and maximum[j]+maximum[budget-j] < n:
            j -= 1
        for i in range(2, min(n//2, maximum[j])+1):
            candidate = cost[i]+cost[n-i]
            if candidate < best:
                best = candidate
        cost[n] = best
        atom[n] = best < product[n]
        for i in range(2, min(n, limit//n)+1):
            if best + cost[i] < product[n*i]:
                product[n*i] = best + cost[i]
    return cost, atom


def finite_bounds(cost, atom, limit, power, base):
    """Return a lower bound on F(limit-1) and an upper bound on A, rounded outwards."""
    p, q = base.numerator, base.denominator
    assert int(2*power) == 2*power
    factors = [(SCALE**2 * q**(2*j), p**(2*j)) for j in range(max(cost)+1)]
    prefix = euler = SCALE
    for n in range(2, limit+1):
        top, bottom = factors[cost[n]]
        lo = isqrt(n**int(2*power) * top // bottom)
        if n < limit:
            prefix += lo
        if atom[n]:
            denominator = SCALE - (lo+1)
            assert denominator > 0
            euler = (euler*SCALE + denominator-1)//denominator
    return F(prefix, SCALE), F(euler, SCALE)


def close(prefix, euler, h, remainder, delta, bound, cap):
    exponent = (h*(bound-prefix) + remainder*bound)/(1-delta)
    assert 0 < prefix <= euler < bound and 0 < exponent < cap < 1
    # Geometric majorant starting with the degree-ten term.
    exp_upper = sum(cap**j/factorial(j) for j in range(10))
    exp_upper += cap**10/factorial(10)/(1-cap/11)
    assert euler*exp_upper < bound
    print("exponent <", cap, "and final upper bound <", F(int(euler*exp_upper*10**6)+1, 10**6))


def check(cost, atom):
    small = F(85, 2)
    assert small**3 > 3**10 and small**161 < 3**550
    assert [n for n in range(2, 28) if atom[n]] == [2, 3, 5, 7, 11, 13, 17, 19, 23]
    prefix, euler = finite_bounds(cost, atom, 27, 10, small)
    assert 5 < prefix and euler < 12
    h, remainder, delta = F(34, 1000), F(44, 100000), F(35, 1000)
    assert F(28, 27)**10/small < h
    assert F(2**10, 9*4**9) < remainder and h+remainder < delta
    close(5, 12, h, remainder, delta, 29, F(86, 100))

    base = F(12381, 500)
    assert base**12 > 3**35
    # r(gamma) = gamma log_3(base) - 17/2
    for gamma, rho in [(F(813, 250), F(9999, 10000)), (F(13, 4), F(995, 1000)),
                       (F(16, 5), F(848, 1000))]:
        threshold = (rho+F(17, 2))/gamma
        assert base**threshold.denominator < 3**threshold.numerator

    n = 10**6
    prefix, euler = finite_bounds(cost, atom, n, F(17, 2), base)
    print("atoms", sum(atom), "prefix lower", prefix, "Euler upper", euler)
    assert prefix > F(13922, 1000) and euler < F(15963, 1000)
    h, remainder, delta = F(40385, 10**6), F(25, 10**7), F(16, 10000)
    assert F(n+1, n)**9/base < h
    assert 23*F(n+1, n-26)**9/base**5 + F(512, 7*27**7) < remainder
    assert 26**4 < n//2 and (h+remainder)/26 < delta
    close(F(13922, 1000), F(15963, 1000), h, remainder, delta, 25, F(4482, 10000))


if __name__ == "__main__":
    c, atoms = costs(10**6)
    # Independent comparison on a prefix, without pruning additive splits.
    for n in range(2, 5001):
        add = min(c[i]+c[n-i] for i in range(1, n//2+1))
        mul = min((c[i]+c[n//i] for i in range(2, isqrt(n)+1) if n % i == 0),
                  default=n+1)
        assert c[n] == min(add, mul) and atoms[n] == (add < mul)
    check(c, atoms)
