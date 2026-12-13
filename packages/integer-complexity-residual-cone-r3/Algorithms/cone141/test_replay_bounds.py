"""Run in a prepared R3 directory after make prepare-r3."""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from r3 import MappedCore

# Compare hits and adjacent misses across block boundaries and the partial tail.
core = MappedCore()
keys = {0, 1, (1 << 160) - 1, 1 << 160}
for i in (0, 63, 64, 65, 127, 128, len(core)-1):
    key = int.from_bytes(core[i], 'big')
    keys.update((key-1, key, key+1))
expected = {}
with open('catalog.dat') as rows:
    for line in rows:
        n, cost = map(int, line.split())
        if n in keys:
            expected[n] = cost
for n in keys:
    assert core.get(n, -1) == expected.get(n, -1), n

# 2+2 attains cost four. Equality in the growth test cannot prune it.
with tempfile.TemporaryDirectory() as directory:
    proof = Path(directory) / 'proof.json'
    witness = Path(directory) / 'empty.lucas'
    witness.touch()
    for h in (4, 5):
        proof.write_text(json.dumps(dict(seedless=True, rows=[], addrows=[[4,h]])))
        run = subprocess.run([sys.executable, 'replay_r3.py', proof, witness, '4', '4'],
                             capture_output=True, text=True)
        if h == 4:
            assert run.returncode == 0, run.stderr
        else:
            assert run.returncode and 'open sum' in run.stderr, run.stderr
print('PASS catalogue boundaries and additive replay')
