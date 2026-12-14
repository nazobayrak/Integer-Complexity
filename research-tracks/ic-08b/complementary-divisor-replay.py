from itertools import product
from math import isqrt, prod


def factor(n):
    fs = []
    p = 2
    while p*p <= n:
        e = 0
        while n % p == 0:
            n //= p
            e += 1
        if e:
            fs.append((p, e))
        p += 1
    if n > 1:
        fs.append((n, 1))
    return fs


def pairs(fs):
    es = tuple(e for p, e in fs)
    n = prod(p**e for p, e in fs)
    for a in product(*(range(e+1) for e in es)):
        b = tuple(e-x for e, x in zip(es, a))
        if not any(a) or a > b:
            continue
        d = prod(p**x for (p, e), x in zip(fs, a))
        yield tuple(sorted((d, n//d)))


def directed(pairs):
    for d, q in pairs:
        yield d, q
        if d != q:
            yield q, d


def main():
    sym = direct = accepts = 0
    for n in range(2, 10001):
        ref = [(d, n//d) for d in range(2, isqrt(n)+1) if n%d == 0]
        opt = list(pairs(factor(n)))
        assert sorted(opt) == ref
        ordered = [(d, n//d) for d in range(2, n) if n%d == 0]
        assert sorted(directed(opt)) == ordered
        for bad in [None, *ref]:
            assert all(x != bad for x in ref) == all(x != bad for x in opt)
            sym += 1
        for bad in [None, *ordered]:
            assert all(x != bad for x in ordered) == all(x != bad for x in directed(opt))
            direct += 1
        accepts += 1
    print(f'symmetric={sym}, directed={direct}, accepts_per_mode={accepts}')


if __name__ == '__main__':
    main()
