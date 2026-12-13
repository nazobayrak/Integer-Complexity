#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
make all r3
if [[ ! -s atoms.dat || ! -s catalog.dat || ! -s residues.dat || ! -s small.bin || ! -s cone.json || ! -s factors.json ]]; then
  # cone.json ships with the verified fixture; preparation regenerates mathematical tables.
  make prepare
fi
if [[ ! -s core-r3.bin || ! -s core-r3.json ]]; then python3 r3.py; fi
export IC_R3_INDEX="${IC_R3_INDEX:-defect}"
case "${1:-verify}" in
  verify) make verify-r3 ;;
  reference) make reference ;;
  test) make test-r3 ;;
  power) shift; if [[ "$1" =~ ^[0-9]+$ ]]; then python3 bench_r3.py "${IC_R3_MODE:-r3heavy}" "$@" --replay defect; else python3 bench_r3.py "$@"; fi ;;
  residual) shift; python3 residual_r3.py "$@" ;;
  bench) shift; python3 benchmark_r3.py "$@" ;;
  *) echo 'usage: ./run.sh [verify|reference|test|bench REP|power K REP [--seconds S --states N]|residual --resume slice.json ...]' >&2; exit 2 ;;
esac
