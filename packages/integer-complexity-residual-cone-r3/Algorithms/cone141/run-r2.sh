#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
make all
if [[ ! -s atoms.dat || ! -s catalog.dat || ! -s residues.dat || ! -s small.bin ]]; then make prepare; fi
case "${1:-verify}" in
  verify) make verify ;;
  reference) make reference ;;
  test) make test ;;
  bench) make bench ;;
  power) shift; python3 bench_power.py "$@" ;;
  residual) shift; python3 search_run.py "$@" ;;
  *) echo 'usage: ./run.sh [verify|reference|test|bench|power VERSION K REP ...|residual --resume slice.json ...]' >&2; exit 2 ;;
esac
