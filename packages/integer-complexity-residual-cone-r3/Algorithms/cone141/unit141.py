"""Certify the allowable top-product groupings of 2^141-1."""
import argparse
import json
import os
from math import prod
from pathlib import Path
import subprocess
import sys
from power_split import HERE, generate

sys.path.insert(0, str(HERE.parent / 'dag5'))
from primes4 import lucas

PRIMES = (2351, 4513, 13264529, 7, 4375578271, 646675035253258729)
B = (1 << 141) - 1
# Mask i selects the indicated primes, with the low bit selecting 2351.
# Each entry is a proof demand on the smaller divisor. Replay checks it
# and the complementary demand on the larger divisor independently.
SPLITS = {
    30:140, 29:139, 22:135, 21:133, 23:123, 31:118, 28:119, 27:119,
    20:114, 19:113, 15:102, 7:96, 26:96, 25:95, 18:91, 17:89,
    14:80, 13:78, 6:74, 5:72, 24:72, 16:67, 12:55, 11:55, 4:52, 3:50,
    9:31, 2:27, 1:25,
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--generate', action='store_true')
    args = parser.parse_args()
    if prod(PRIMES) != B or len(set(PRIMES)) != 6:
        raise ValueError('factorization mismatch')
    # One side of each unordered pair omits the last prime.
    pairs = {}
    for mask in range(1, 32):
        x = prod(p for i,p in enumerate(PRIMES) if mask & (1 << i))
        pairs[mask] = sorted((x, B//x))
    goals = {}
    for mask, cost in SPLITS.items():
        a,b = pairs[mask]
        goals[a], goals[b] = cost, 281-cost
    goals.update({7:6, 31591:31, B//7:271, B//31591:249})
    if args.generate:
        generate(goals, 'unit141', PRIMES)
    prime = lucas('unit141.lucas', 'unit141-prime.tmp')
    if not all(prime(p) for p in PRIMES):
        raise ValueError('unproved prime')
    proof = json.loads(Path('unit141.json').read_text())
    claims = {n:h for n,h,_,_ in proof['rows']}
    if not proof.get('seedless') or any(claims.get(n,0)<h for n,h in goals.items()):
        raise ValueError('missing unrestricted claim')
    n = max(goals)
    subprocess.run([sys.executable, str(HERE/'replay_opt.py'), 'unit141.json',
                    'unit141.lucas', str(n), str(goals[n])], check=True,
                   env={**os.environ, 'IC_SCANNER':'defect'})
    remaining = sorted(a for mask,(a,b) in pairs.items() if mask not in SPLITS)
    if remaining != [7,31591]:
        raise ValueError(remaining)
    print('Certified', len(SPLITS), 'pair exclusions. Remaining small sides:', remaining)
    print('Minimum forced large factor:', B//max(remaining))


if __name__ == '__main__':
    main()
