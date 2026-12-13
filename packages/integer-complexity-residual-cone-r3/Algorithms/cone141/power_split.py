"""Conditional power-split exclusions. Run in a prepared R3 directory."""
import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
from math import gcd, isqrt

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from tables import root3, maximum


def cases(k, C, degree):
    N = 1 << k
    # A(N-A) <= 3^((2k-1)/3), and N-A > N/2.
    cap = 2 * root3(3**(2*k-1)) // N
    if cap >= len(C):
        raise ValueError('small table too short')
    for a in range(1, cap+1):
        if maximum(2*k-1-C[a]) < N-a:
            continue
        h = (a & -a).bit_length()-1
        t = (isqrt if degree == 2 else root3)(a >> h)
        if (t**degree << h) != a or (k-h)%degree:
            continue
        r = (k-h)//degree
        for u in range(h+1):
            v = h-u
            y = (N-a) // (((1 << r)-t) << u)
            goal = 2*((degree-1)*r+v) + C[t << u] - C[a]
            yield degree, k, a, u, y, goal


def generate(goals, stem='power', extra_primes=()):
    from r3 import R3Tables
    from r3_heavy import R3Heavy
    from prepare import witnesses
    os.environ['IC_R3_INDEX'] = 'defect'
    s = R3Heavy(R3Tables(), [], .1, 180, 500000)
    try:
        for y, goal in sorted(goals.items(), reverse=True):
            if not s.prove(y, goal):
                raise RuntimeError(('unresolved', y, goal, s.low(y)))
        # Include base-only targets explicitly so replay checks every demand.
        rows = dict(goals)
        for n, cost in s.rows.items():
            rows[n] = max(cost, rows.get(n, 0))
        proof = []
        for n, cost in sorted(rows.items()):
            method = s.methods.get(n, 'atom')
            fs = [] if method == 'atom' else s.fs[n]
            proof.append([n, cost, method, fs])
        ws = witnesses({p for _,_,_,fs in proof for p in fs}.union(extra_primes))
        Path(stem+'.lucas').write_text(''.join(' '.join(map(str,w))+'\n' for w in ws))
        Path(stem+'.json').write_text(json.dumps(dict(seedless=True, rows=proof,
                                              addrows=sorted(s.addrows.items()))))
    finally:
        s.close()


def check_mixed_factor(C):
    """Least possible mixed factor in a maximally split unit display."""
    x = (1 << 47)-1
    y = (1 << 94)+(1 << 47)+1
    if x*y != (1 << 141)-1 or gcd(x,y) != 1:
        raise ValueError('bad cube decomposition')
    for f in range(2, 31592):
        if (x*y)%f:
            continue
        a, b = gcd(x,f), gcd(y,f)
        if min(a,b) == 1:
            continue
        if C[f] < C[a]+C[b]:
            if f != 31591:
                raise ValueError(('unexpected mixed factor',f))
            return
    raise ValueError('missing boundary case')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--generate', action='store_true')
    args = parser.parse_args()
    C = Path('small.bin').read_bytes()
    check_mixed_factor(C)
    demands = [row for d in (2,3) for k in range(141,145)
               for row in cases(k,C,d)]
    if len(demands) != 181 or (3,141,1,0,(1 << 94)+(1 << 47)+1,188) not in demands:
        raise ValueError('unexpected case list')
    goals = {}
    for _,_,_,_,y,goal in demands:
        goals[y] = max(goal, goals.get(y,0))
    if args.generate:
        generate(goals)
    proof = json.loads(Path('power.json').read_text())
    claims = {n:h for n,h,_,_ in proof['rows']}
    if not proof.get('seedless') or any(claims.get(y,0)<g for y,g in goals.items()):
        raise ValueError('missing power-split claim')
    # R2 checks all merged claims in ascending order before its final target.
    y = max(goals)
    subprocess.run([sys.executable, str(HERE/'replay_opt.py'), 'power.json',
                    'power.lucas', str(y), str(goals[y])], check=True,
                   env={**os.environ, 'IC_SCANNER':'defect'})
    for d in (2,3):
        for k in range(141,145):
            exteriors = [a for i,j,a,_,_,_ in demands if i==d and j==k]
            print(d, k, sorted(set(exteriors)), len(exteriors), 'excluded allocations')
    print(len(goals), 'distinct verified plus-side bounds')


if __name__ == '__main__':
    main()
