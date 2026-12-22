#!/usr/bin/env python3
"""Measure fresh processes against the pinned dyadic reference, on Linux/WSL."""
import argparse
import datetime
import hashlib
import json
import os
from pathlib import Path
import platform
import re
import shutil
import statistics
import subprocess
import sys
import tempfile
from time import perf_counter

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
BASE = HERE / "a90014c.json"
SCREEN = Path("dyadic-certificates/IC-residue-delta-and-multiplication-fibers/screen.py")
R3 = Path("packages/integer-complexity-residual-cone-r3/Algorithms")
FLAGS = "-O3 -std=c++17"
PROTOCOL = 1
# mode, first/target exponent, last exponent or refinement depth
CASES = {
    "screen-low": ("screen", 1, 64), "screen-high": ("screen", 141, 256),
    "regroup-low": ("regroup", 1, 64), "regroup-high": ("regroup", 141, 256),
    "python-low": ("python", 1, 64), "python-high": ("python", 141, 256),
    "laptop-24": ("laptop", 24), "laptop-256": ("laptop", 256),
    "proof-40": ("proof", 40), "proof-100": ("proof", 100), "proof-140-limit": ("proof", 140),
    "refine-140-0": ("refine", 140, 0), "refine-140-12": ("refine", 140, 12),
    "r3-40": ("r3", 40), "r3-100": ("r3", 100),
}


def digest(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def call(args, *, cwd, env, data=None, out=subprocess.PIPE, allow=(0,)):
    start = perf_counter()
    p = subprocess.run(list(map(str, args)), input=data, stdout=out, stderr=subprocess.PIPE,
                       cwd=cwd, env=env, timeout=360)
    elapsed = perf_counter() - start
    if p.returncode not in allow:
        raise RuntimeError(f"{args[0]} exit {p.returncode}: {p.stderr[-2000:].decode()}")
    return p, elapsed


def machine():
    cpu = next((s.split(":", 1)[1].strip() for s in Path("/proc/cpuinfo").read_text().splitlines()
                if s.startswith("model name")), platform.machine())
    quota = Path("/sys/fs/cgroup/cpu.max")
    return dict(cpu=cpu, arch=platform.machine(), kernel=platform.release(),
                quota=quota.read_text().strip() if quota.exists() else None,
                python=platform.python_version(),
                compiler=subprocess.check_output(["g++", "--version"], text=True).splitlines()[0],
                cxxflags=FLAGS, thread_count=1)


def prepare(root, work, cases, env, r3data):
    modes = {CASES[key][0] for key in cases}
    bins = work / "bin"
    needed = set()
    if modes & {"screen", "regroup"}:
        needed.add("screen")
    if "laptop" in modes:
        needed.add("laptop")
    if "proof" in modes:
        needed.update(("engine", "catalogue", "envelopes", "replay"))
    if "refine" in modes:
        needed.update(("catalogue", "refine"))
    if needed:
        call(["make", "-s", "-j2", "-C", root / "native", f"BIN={bins}", "CXX=g++",
              f"CXXFLAGS={FLAGS}", "CPPFLAGS=", *[bins/n for n in sorted(needed)]], cwd=work, env=env)
    info = {"binaries": {n: digest(bins/n) for n in sorted(needed)}, "tables": {}}
    for k in sorted({CASES[key][1] for key in cases if CASES[key][0] in ("proof", "refine")}):
        target = work / str(k)
        target.mkdir()
        depth = max(4, 2*k-1)
        _, setup = call([bins/"catalogue", depth, target/"index", os.devnull], cwd=work, env=env)
        item = {"index_sha256": digest(target/"index"), "generate_index_s": setup}
        if any(CASES[key][:2] == ("proof", k) for key in cases):
            with (target/"envelopes").open("wb") as f:
                _, t = call([bins/"envelopes", "roots", depth, 64, 81, 125, 243], cwd=work, env=env, out=f)
            item.update(generate_envelopes_s=t, envelopes_sha256=digest(target/"envelopes"))
        info["tables"][str(k)] = item
    if "r3" in modes:
        dest = work / "Algorithms"
        shutil.copytree(root/R3, dest, ignore=shutil.ignore_patterns("bench", "__pycache__", "*.dat", "*.bin"))
        rdir = dest / "cone141"
        call(["make", "-Bs", "-j2", "CXX=g++", f"CXXFLAGS={FLAGS}", "all", "r3"], cwd=rdir, env=env)
        files = ("catalog.dat", "core-r3.bin", "core-r3.json", "atoms.dat", "residues.dat", "small.bin", "factors.json")
        for name in files:
            shutil.copyfile(r3data/name, rdir/name)
        info["r3_tables"] = {n: digest(rdir/n) for n in files}
    return info


def measure(case, rep, root, work, env):
    mode, k, *extra = CASES[case]
    bins, target = work / "bin", work / str(k)
    if mode in ("screen", "regroup", "python"):
        end, = extra
        cmd = ([sys.executable, root/SCREEN, "--first", k, "--last", end] if mode == "python"
               else [bins/"screen", k, end] + (["--regroup"] if mode == "regroup" else []))
        p, t = call(cmd, cwd=work, env=env)
        data = json.loads(p.stdout)
        ids = data["survivors"]
        if set(ids) != {str(i) for i in range(k, end+1)}:
            raise ValueError("missing exponent or extra screen output")
        canonical = json.dumps(ids, separators=(",", ":"), sort_keys=True).encode()
        return dict(wall_s=t, outcome=dict(status="SCREEN", stages=data["stages"],
                    ids_sha256=hashlib.sha256(canonical).hexdigest(), last_count=len(ids[str(end)])))
    if mode == "refine":
        depth, = extra
        p, t = call([bins/"refine", k, depth, target/"index"], cwd=work, env=env)
        d = json.loads(p.stdout)
        if (d["k"], d["depth"], d["budget"]) != (k, depth, 2*k-1):
            raise ValueError("wrong refinement query")
        return dict(wall_s=t, outcome=dict(status="REFINED", survivors=d["survivors"]),
                    failed_factor_lists=d["failed_factor_lists"])
    if mode == "laptop":
        p, t = call([bins/"laptop", k, 30, 2000000, 256], cwd=work, env=env, allow=(0, 2))
        answer = p.stdout.decode().strip()
        if p.returncode == 2 and answer == "UNKNOWN (resource limit)":
            return dict(wall_s=t, outcome=dict(status="UNKNOWN"))
        m = re.fullmatch(rf"C\(2\^{k}\) = {2*k} \(work (\d+)\)", answer)
        if not m or p.returncode:
            raise ValueError(answer)
        return dict(wall_s=t, outcome=dict(status="EXACT", value=2*k), work=int(m[1]))
    if mode == "r3":
        rdir = work/"Algorithms/cone141"
        engine = "r3heavy" if k < 96 else "r3digits"
        p, t = call([sys.executable, "bench_r3.py", engine, k, rep, "--seconds", 90,
                     "--states", 300000, "--replay", "defect"], cwd=rdir, env=dict(env, IC_R3_INDEX="defect"))
        d = json.loads(p.stdout.splitlines()[-1])
        if d["status"] not in ("VERIFIED", "UNKNOWN") or d["k"] != k:
            raise RuntimeError(f"R3 failed: {d['status']}")
        return dict(wall_s=t, outcome={"status": d["status"]}, search_s=d["search_s"],
                    replay_s=d.get("replay_s"), negative_rows=d["rows"])
    seconds, nodes, rounds = (60, 12000, 1) if k == 140 else (90, 300000, 100)
    env = dict(env, DYADIC_ENVELOPES=str(target/"envelopes"))
    cert = target/"proof.ic18"
    command = [bins/"engine", "--index", target/"index", "--seconds", seconds, "--nodes", nodes,
               "--small", 200000, "--rho", 30000, "--rounds", rounds, "--cheap-bits", 64]
    with cert.open("wb") as f:
        p, t = call(command, cwd=work, env=env, data=f"C {1<<k} {2*k-1}\n".encode(), out=f, allow=(0, 2))
    log = p.stderr.decode()
    states = re.search(r"\bstates=(\d+)", log)
    sample = dict(wall_s=t, search_s=t, states=int(states[1]) if states else 0, certificate_bytes=cert.stat().st_size)
    if p.returncode == 2 and f"RESULT C {1<<k} {2*k-1} UNKNOWN" in log:
        return dict(sample, outcome=dict(status="UNKNOWN"))
    p, replay = call([bins/"replay", k, target/"index", cert], cwd=work, env=env)
    match = re.fullmatch(rf"VERIFIED C\(2\^{k}\) = {2*k} \((\d+) negative rows\)\s*", p.stdout.decode())
    if not match:
        raise RuntimeError("missing verified target")
    return dict(sample, wall_s=t+replay, replay_s=replay, negative_rows=int(match[1]),
                outcome=dict(status="VERIFIED"))


def table_signature(report, case):
    mode, k, *_ = report["cases"][case]
    if mode == "r3":
        return report["setup"]["r3_tables"]
    if mode in ("proof", "refine"):
        table = report["setup"]["tables"][str(k)]
        result = {"index": table["index_sha256"]}
        if mode == "proof":
            result["envelopes"] = table["envelopes_sha256"]
        return result
    return None


def compare(report, baseline):
    if baseline["protocol"] != PROTOCOL:
        raise ValueError("incompatible benchmark protocols")
    same_host = report["machine"] == baseline["machine"]
    if not same_host:
        print("Host or toolchain differs. Re-run the pinned revision locally for timing comparisons.")
    changed = False
    for key, samples in report["samples"].items():
        old = baseline["samples"].get(key)
        if not old:
            print(f"{key}: no reference samples.")
            continue
        if list(report["cases"][key]) != list(baseline["cases"][key]):
            raise ValueError(f"{key}: different case parameters")
        current = [s["outcome"] for s in samples]
        reference = [s["outcome"] for s in old]
        same = all(o == reference[0] for o in current + reference)
        if not same:
            print(f"{key}: OUTCOME CHANGED or variable; timing unscored.")
            print("  reference:", reference[0], " current:", current[0])
            changed = True
        elif current[0]["status"] == "UNKNOWN":
            print(f"{key}: still UNKNOWN; no proof speedup scored.")
        elif table_signature(report, key) != table_signature(baseline, key):
            print(f"{key}: matching outcome with different precomputed inputs; timing unscored.")
        elif same_host:
            before = statistics.median(s["wall_s"] for s in old)
            after = statistics.median(s["wall_s"] for s in samples)
            print(f"{key}: {after:.5f}s vs {before:.5f}s, baseline/current {before/after:.3f}x")
        else:
            print(f"{key}: matching outcome; {statistics.median(s['wall_s'] for s in samples):.5f}s here")
        if same and "certificate_bytes" in samples[0] and "certificate_bytes" in old[0]:
            size = statistics.median(s["certificate_bytes"] for s in samples)
            previous = statistics.median(s["certificate_bytes"] for s in old)
            print(f"  emitted bytes (median): {size:g} vs {previous:g}")
    return changed


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=ROOT, help="checkout to compile and measure")
    parser.add_argument("--cases", nargs="+", choices=CASES, help="default: all except optional R3")
    parser.add_argument("--reps", type=int, default=3)
    parser.add_argument("--output", type=Path, required=True, help="new JSON file; never overwritten")
    parser.add_argument("--baseline", type=Path, default=BASE)
    parser.add_argument("--record-only", action="store_true")
    parser.add_argument("--r3-data", type=Path, help="prepared cone141 directory; adds both R3 cases by default")
    args = parser.parse_args()
    cases = args.cases or [key for key in CASES if args.r3_data or CASES[key][0] != "r3"]
    if args.reps < 1 or len(set(cases)) != len(cases) or args.output.exists():
        parser.error("use positive repetitions, distinct cases and a new output filename")
    if any(CASES[key][0] == "r3" for key in cases) and not args.r3_data:
        parser.error("R3 needs --r3-data pointing to prepared K282 tables")
    baseline = None if args.record_only else json.loads(args.baseline.read_text())
    root = args.source.resolve()
    env = {k: v for k, v in os.environ.items() if not k.startswith(("IC_", "DYADIC_", "OMP_", "PYTHON"))}
    env.update(OMP_NUM_THREADS="1", PYTHONDONTWRITEBYTECODE="1", LC_ALL="C")
    def git(*cmd):
        return subprocess.check_output(["git", "-C", root, *cmd], text=True).strip()
    report = dict(protocol=PROTOCOL, revision=git("rev-parse", "HEAD"), machine=machine(),
                  start_utc=datetime.datetime.now(datetime.timezone.utc).isoformat(), reps=args.reps,
                  dirty_tracked_files=git("diff", "--name-only", "HEAD").splitlines(),
                  cases={key: CASES[key] for key in cases}, samples={key: [] for key in cases})
    with tempfile.TemporaryDirectory(prefix="dyadic-benchmark-") as tmp:
        work = Path(tmp)
        report["setup"] = prepare(root, work, cases, env, args.r3_data)
        print("Build and table generation complete.", flush=True)
        for i in range(args.reps):
            for key in (cases if i % 2 == 0 else reversed(cases)):
                sample = measure(key, i+1, root, work, env)
                report["samples"][key].append(sample)
                print(f"{i+1}/{args.reps} {key}: {sample['wall_s']:.5f}s {sample['outcome']['status']}", flush=True)
    report["medians_s"] = {k: statistics.median(s["wall_s"] for s in v) for k, v in report["samples"].items()}
    with args.output.open("x") as f:
        json.dump(report, f, indent=2)
        f.write("\n")
    for size in ("low", "high"):
        a, b = (report["samples"].get(f"{mode}-{size}") for mode in ("screen", "python"))
        if a and b and any(s["outcome"] != a[0]["outcome"] for s in a+b):
            raise ValueError(f"C++ and Python {size} candidate outputs differ")
    return 1 if baseline and compare(report, baseline) else 0


if __name__ == "__main__":
    sys.exit(main())
