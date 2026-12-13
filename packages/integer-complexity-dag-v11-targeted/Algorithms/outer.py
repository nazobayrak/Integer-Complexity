"""Only the top product at 2^129-A needs arithmetic above 128 bits."""
from math import prod
from tables import maximum


def need(x, why):
    if not x:
        raise ValueError(why)


def check_frontier(source, dest, prime):
    n = 1 << 129
    t = 257
    width = max(maximum(i) for i in range(1, t)
                if maximum(i) + maximum(t-i) >= n and 2*maximum(t-i) >= n)
    need(width == 81, 'unexpected exterior bound')
    cost = [0, 1]
    for a in range(2, width+1):
        options = [cost[j]+cost[a-j] for j in range(1,a)]
        options += [cost[j]+cost[a//j] for j in range(2,a) if a%j == 0]
        cost.append(min(options))
    candidates = {a for a in range(1,width+1) if maximum(t-cost[a])>=n-a}
    roots, pairs = 0, 0
    with open(source) as inp, open(dest,'w') as out:
        for line in inp:
            a, *factors = map(int, line.split())
            need(a in candidates, 'extraneous root')
            candidates.remove(a)
            roots += 1
            need(prod(factors) == n-a and all(prime(p) for p in factors),
                 'invalid root factorization')
            ds = {1}
            for p in factors:
                ds |= {p*d for d in ds}
            for x in ds:
                y = (n-a)//x
                if 1 < x <= y:
                    need(y < 2**128, 'large child')
                    print(x,y,t-cost[a],file=out)
                    pairs += 1
    need(not candidates, 'missing root')
    print(f'Checked {roots} possible exteriors and generated {pairs:,} product pairs.',flush=True)
