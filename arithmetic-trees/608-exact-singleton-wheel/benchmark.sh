#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
source_js=${1:-../608-mixed-parity-cofactor/replay.js}
for mode in base cap wheel wheel cap base base cap wheel; do
  node benchmark.js "$source_js" "$mode"
done
