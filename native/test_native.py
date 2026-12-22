"""Differential, integrity and native entry-point checks, in a temporary directory."""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

here = Path(__file__).resolve().parent
root = here.parent
data = root / "dyadic-certificates"
launcher = root / "dyadic"
binary = here / "bin"

with tempfile.TemporaryDirectory() as tmp:
    work = Path(tmp)

    def output(*args, **kwargs):
        return subprocess.check_output(args, cwd=work, **kwargs)

    assert output(sys.executable, here / "generate_thresholds.py") == (here / "charges.inc").read_bytes()
    expected = output(sys.executable, data / "IC-residue-delta-and-multiplication-fibers/screen.py",
                      "--first", "1", "--last", "256")
    assert json.loads(output(launcher, "screen", "1", "256")) == json.loads(expected)
    sys.path.insert(0,str(root / "packages/integer-complexity-residual-cone-r3/Algorithms/cone141"))
    from digit_bounds import costs, digit_possible, digit_thresholds
    raw = json.loads(expected)["survivors"]
    prices = costs(max(a for row in raw.values() for a in row))
    charges = digit_thresholds(512)
    actual = json.loads(output(launcher,"screen","1","256","--regroup"))["survivors"]
    for key, row in raw.items():
        k = int(key)
        assert actual[key] == [
            a for a in row if (a == 1 or prices[a] != 1+prices[a-1])
            and all(digit_possible(m*((1<<k)-a), 2*k-1-prices[a]+prices[m], charges)
                    for m in (2,4,8,16))
        ]
    regrouped = json.loads(output(launcher, "screen", "140", "140", "--regroup"))
    assert regrouped == {
        "survivors": {"140": [1, 6, 8, 9, 12, 14, 15, 16, 18, 20, 21, 24, 27]},
        "stages": {"growth": 80, "digits": 23, "regroup": 13},
    }
    frontier = data / "IC-141-additive-only-consolidation/check_reduction.py"
    assert output(launcher, "frontier") == output(sys.executable, frontier)
    output(binary / "catalogue", "32", work / "index", os.devnull)
    assert json.loads(output(launcher,"refine","16","9",work / "index"))["survivors"] == []
    shallow = subprocess.run([launcher,"refine","17","9",work / "index"],capture_output=True)
    assert shallow.returncode and b"insufficient" in shallow.stderr
    tables = work / "envelopes"
    tables.write_bytes(output(binary / "envelopes", "roots", "32", "64", "81", "125", "243"))
    output(binary / "bounds_test", work / "index", env={**os.environ, "DYADIC_ENVELOPES": str(tables)})
    for k in (1, 2, 40, 80):
        assert f"VERIFIED C(2^{k}) = {2*k} ".encode() in output(launcher, "prove", str(k))
    run, = (work / "dyadic-runs").glob("k80.*")
    proof = (run / "proof.ic18").read_text().splitlines()
    assert any(r.startswith("N ") for r in proof)
    damaged = work / "damaged.ic18"
    for mutation in (
        [r for r in proof if not r.startswith("N ")],
        [r.replace(f"R C {1<<80} ", f"R C {(1<<80)-1} ") for r in proof],
    ):
        damaged.write_text("\n".join(mutation) + "\n")
        proc = subprocess.run([binary / "replay", "80", run / "index", damaged],
                              capture_output=True, env={**os.environ, "DYADIC_ENVELOPES": str(run / "envelopes")})
        assert proc.returncode == 1 and b"REJECTED" in proc.stderr
print("Native screen, bounds, frontier, proof and damaged-certificate tests passed.")
