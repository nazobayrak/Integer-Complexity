"""Independent GF(2) column reduction against exact cycle walk predictions."""
from itertools import combinations
from math import comb

def multiplication_rank(n, terms):
    pivots = {}
    for mask in range(1 << n):
        column = 0
        for term in terms:
            if not term & mask:
                column ^= 1 << (term | mask)
        while column:
            pivot = column.bit_length() - 1
            if pivot not in pivots:
                pivots[pivot] = column
                break
            column ^= pivots[pivot]
    return len(pivots)

def kernel_twice(r):
    period = 1 << r.bit_length()
    def active(j):
        return int(not ((j % period) & r))
    kernel = []
    for site in range(2*period):
        j, parity = divmod(site-r, 2)
        kernel.append(2*active(j) if parity else active(j)+active(j-1))
    return kernel

def cycle_rank(n, r, lazy=False):
    row = kernel_twice(r)
    for _ in range(n):
        row = [row[j-1]+row[(j+1) % len(row)]+(2*v if lazy else 0)
               for j,v in enumerate(row)]
    assert row[0] % 2 == 0
    return row[0] // 2

def wilson_rank(n,r):
    total = 0
    for d in range(n-r+1):
        t = min(d,n-r-d)
        for i in range(t+1):
            if not (t-i) & r:
                total += comb(n,i) - (comb(n,i-1) if i else 0)
    return total

if __name__ == '__main__':
    for n in range(11):
        for r in range(1,n+3):
            monomials = [sum(1 << j for j in s) for s in combinations(range(n),r)]
            assert multiplication_rank(n,monomials) == cycle_rank(n,r)
    for n in range(65):
        for r in range(1,35):
            assert wilson_rank(n,r) == cycle_rank(n,r)
    for s in range(6):
        for r in range(1,s+3):
            pairs = [sum(3 << (2*j) for j in subset) for subset in combinations(range(s),r)]
            assert multiplication_rank(2*s,pairs) == cycle_rank(s,r,lazy=True)
    print('Direct inclusion ranks through n=10, Wilson ranks through n=64, and paired ranks through s=5 passed.')
