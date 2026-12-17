"""Necessary additive-root tests for C(2**k) < 2*k. No floating point bounds."""
import argparse
import json
import subprocess
import sys
from math import isqrt
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] /
                       "packages/integer-complexity-residual-cone-r3/Algorithms/cone141"))
from digit_bounds import digit_possible, digit_thresholds


def width(n, budget, maxima):
    # The smaller value cannot exceed the maximum at the smaller cost.
    for i in range(budget//2, 0, -1):
        if maxima[i] + maxima[budget-i] >= n:
            return min(n//2, maxima[i])
    return 0


def small_costs(limit, maxima):
    c = [0, 1]
    for n in range(2, limit+1):
        best = c[n-1] + 1
        for i in range(2, isqrt(n)+1):
            if n % i == 0:
                best = min(best, c[i] + c[n//i])
        # The incumbent already handles ties and the unit split.
        for i in range(2, width(n, best-1, maxima)+1):
            best = min(best, c[i] + c[n-i])
        c.append(best)
    return c


def candidates(first, last):
    maxima = [0, 1]
    for t in range(2, 2*last):
        maxima.append(max(max(maxima[i]+maxima[t-i], maxima[i]*maxima[t-i])
                          for i in range(1, t//2+1)))
    caps = {k: width(1 << k, 2*k-1, maxima) for k in range(first, last+1)}
    c = small_costs(max(caps.values()), maxima)
    for k, cap in caps.items():
        n = 1 << k
        for a in range(1, cap+1):
            budget = 2*k-1-c[a]
            if budget >= 1 and n-a <= maxima[budget]:
                yield k, a, n-a, budget


def apply_table(rows, stream, m, horizon, ranked):
    # Read only the cells needed for the current candidates.
    wanted = {}
    for _, _, n, b in rows:
        wanted.setdefault(b, set()).add(n % m)
    def read():
        values = {}
        for t in range(horizon+1):
            line = stream.readline()
            if not line:
                raise ValueError('incomplete residue table')
            if t in wanted:
                fields = line.split()
                if len(fields) != m:
                    raise ValueError('wrong modulus')
                values[t] = {r: int(fields[r]) for r in wanted[t]}
        return values
    high = read()
    low = read() if ranked else high
    return [(k, a, n, b) for k, a, n, b in rows
            if n == high[b][n % m] or n <= low[b][n % m]]


def screen(first, last, binary, tables):
    rows = list(candidates(first, last))
    stages = {'growth': len(rows)}
    thresholds = digit_thresholds(512)
    rows = [row for row in rows if digit_possible(row[2], row[3], thresholds)]
    stages['digits'] = len(rows)
    horizon = 2*last-1
    for m, kind in tables:
        if not rows:
            break
        cmd = [str(binary.resolve()), str(m), str(horizon), kind]
        with subprocess.Popen(cmd, stdout=subprocess.PIPE) as proc:
            rows = apply_table(rows, proc.stdout, m, horizon, kind == 'top2')
            if proc.stdout.read() or proc.wait():
                raise RuntimeError(f'invalid table from {cmd}')
        stages[f'{kind}-{m}'] = len(rows)
    survivors = {k: [] for k in range(first, last+1)}
    for k, a, _, _ in rows:
        survivors[k].append(a)
    return {'stages': stages, 'survivors': survivors}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--first', type=int, default=141)
    parser.add_argument('--last', type=int, default=200)
    parser.add_argument('--binary', type=Path, default=Path('./envelopes'))
    parser.add_argument('--tables', action='store_true',
                        help='also check the published fine and second-rank envelopes')
    args = parser.parse_args()
    if not 1 <= args.first <= args.last <= 256:
        parser.error('require 1 <= first <= last <= 256')
    if args.tables and args.last > 200:
        parser.error('the optional residue generators support budgets through 399')
    tables = [(m, 'max') for m in (49, 121, 125, 169, 512, 729)] + [(243, 'top2')]
    print(json.dumps(screen(args.first, args.last, args.binary, tables if args.tables else [])))
