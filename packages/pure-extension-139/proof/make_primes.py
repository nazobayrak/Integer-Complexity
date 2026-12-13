"""Prepare Lucas certificates. Only the generator needs python-flint."""
from flint import fmpz
import sys
from math import prod
from collections import Counter


def generate(proof, out, *seeds):
    todo = set()
    with open(proof) as f:
        for row in f:
            todo.update(p for p in map(int, row.split()[2:]) if p >= 2**32)
    witnesses = {}
    for seed in seeds:
        with open(seed) as f:
            for line in f:
                p,base,*primes=map(int,line.split())
                if prod(primes)==p-1:
                    witnesses[p]=(base,primes)
                else:
                    todo.add(p)
    todo.difference_update(witnesses)
    while todo:
        p = todo.pop()
        factors = Counter()
        for q, e in fmpz(p-1).factor():
            factors[int(q)] += e
        if prod(q**e for q,e in factors.items()) != p-1:
            raise ValueError("incomplete factorization")
        for a in range(2, 10000):
            if all(pow(a, (p-1)//q, p) != 1 for q in factors):
                break
        else:
            raise ValueError(p)
        witnesses[p] = (a, [q for q in factors for _ in range(factors[q])])
        todo.update(q for q in factors if q >= 2**32 and q not in witnesses)
    with open(out, 'w') as f:
        for p in sorted(witnesses):
            a, factors = witnesses[p]
            print(p, a, *factors, file=f)
    print('Lucas certificates', len(witnesses))


if __name__ == '__main__':
    generate(*sys.argv[1:])
