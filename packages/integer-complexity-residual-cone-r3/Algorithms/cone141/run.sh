#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
make all r3
if [[ ! -s atoms.dat || ! -s catalog.dat || ! -s residues.dat || ! -s small.bin || ! -s factors.json ]]; then
  make prepare
fi
if [[ ! -s cone.json ]]; then python3 cone.py; fi
if [[ ! -s core-r3.bin || ! -s core-r3.json ]]; then python3 r3.py; fi
export IC_R3_INDEX="${IC_R3_INDEX:-defect}"
case "${1:-verify}" in
  test|verify|reference|bench)
    # The editable checkout keeps these two inputs in the original archive.
    if [[ ! -s slice.json || ! -s slice.lucas ]]; then
      python3 - <<'END'
from pathlib import Path
from zipfile import ZipFile
with ZipFile('../../../../certificates/residual-cone-r3.zip') as archive:
    for name in ('slice.json', 'slice.lucas'):
        if not Path(name).exists():
            Path(name).write_bytes(archive.read('Algorithms/cone141/' + name))
END
    fi ;;
esac
case "${1:-verify}" in
  verify) make verify-r3 ;;
  reference) make reference ;;
  test) make test test-r3 ;;
  power)
    shift
    if [[ "${1:-}" =~ ^[0-9]+$ ]]; then
      mode=r3heavy
      if (( 10#$1 >= 96 )); then mode=r3digits; fi
      python3 bench_r3.py "${IC_R3_MODE:-$mode}" "$@" --replay defect
    else
      python3 bench_r3.py "$@"
    fi ;;
  residual) shift; python3 residual_r3.py "$@" ;;
  bench) shift; python3 benchmark_r3.py "$@" ;;
  *) echo 'usage: ./run.sh [verify|reference|test|bench REP|power K REP [--seconds S --states N]|residual --resume slice.json ...]' >&2; exit 2 ;;
esac
