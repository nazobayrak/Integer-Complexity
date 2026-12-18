"""Run dyadic screens, certificate searches and the consolidated k=141 check locally."""
import argparse
import json
from pathlib import Path
import subprocess
import sys
import time

ROOT = Path(__file__).resolve().parent
DYADIC = ROOT / "dyadic-certificates"
SEARCH = ROOT / "packages/integer-complexity-residual-cone-r3/Algorithms/cone141"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    scan = commands.add_parser("screen", help="enumerate surviving smaller addends")
    scan.add_argument("--first", type=int, default=141)
    scan.add_argument("--last", type=int, default=256)
    scan.add_argument("--output", type=Path)
    commands.add_parser("frontier", help="check the updated R-2 regrouping using archived exclusions")
    proof = commands.add_parser("prove", help="generate and replay a single power certificate")
    proof.add_argument("k", type=int)
    proof.add_argument("--seconds", type=int, default=90)
    proof.add_argument("--states", type=int, default=300000)
    args = parser.parse_args()
    if args.command == "frontier":
        subprocess.run([sys.executable, "-E", DYADIC / "IC-141-additive-only-consolidation/check_reduction.py"], check=True)
    elif args.command == "screen":
        if not 1 <= args.first <= args.last <= 256:
            parser.error("expected 1 <= first <= last <= 256")
        sys.path.insert(0, str(DYADIC / "IC-residue-delta-and-multiplication-fibers"))
        from screen import screen
        output = args.output or Path(f"candidates-{args.first}-{args.last}.json")
        if output.exists():
            parser.error(f"{output} already exists. Choose another --output path.")
        report = screen(args.first, args.last, None, [])
        with output.open("x", encoding="utf-8") as stream:
            json.dump(report, stream)
            stream.write("\n")
        print(f"{report['stages']['digits']} surviving splits across k={args.first}..{args.last}. Results in {output.resolve()}")
    else:
        if not 1 <= args.k <= 140 or min(args.seconds, args.states) < 1:
            parser.error("prove requires 1 <= k <= 140 and positive limits")
        rep = str(time.time_ns())
        subprocess.run(["bash", "run.sh", "power", str(args.k), rep, "--seconds",
                        str(args.seconds), "--states", str(args.states)], cwd=SEARCH, check=True)
        result, = (SEARCH / "bench").glob(f"*-{args.k}-{rep}.result.json")
        status = json.loads(result.read_text())["status"]
        print(f"{status}  {result}")
        return 0 if status == "VERIFIED" else 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
