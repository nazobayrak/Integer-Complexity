#!/usr/bin/env bash
# Rebuild the proposals from the archived prerequisites in a fresh directory.
# Set PYTHONPATH to include python-flint 0.9.0 and FLINT_LIB to the wheel's python_flint.libs directory.
set -eu
end=${1:-135}
prior=${2:-../output}
[[ $end -ge 135 && $end -le 140 ]]
mkdir old
python proof/tables.py 280
for prog in solver next; do
  g++ -std=c++17 -O3 -march=native "$prog.cpp" "$FLINT_LIB"/libflint*.so.* -Wl,-rpath,"$FLINT_LIB" -o "$prog"
done
# Build the exact small-value table for lift.py.
printf '#define main oldmain\n#include "solver.cpp"\n#undef main\nint main(){init();ofstream out("old/small",ios::binary);out.write((char*)small,S+1);return !out;}\n' > small.cpp
g++ -std=c++17 -O3 small.cpp "$FLINT_LIB"/libflint*.so.* -Wl,-rpath,"$FLINT_LIB" -o small
./small
(cd old; python ../lift.py "$end")
seeds=("$prior"/data132/{upper,base}.txt "$prior"/pure{134,140}/new.txt)
./solver old/pairs135 exact135.rows "${seeds[@]}"
parts=(0:exact135.rows)
if ((end>=136)); then
 RELAX=1 ./next old/pairs136 near136.rows "${seeds[@]}"
 ./next old/pairs136 exact136.rows "${seeds[@]}" near136.rows
 parts+=(0:near136.rows,exact136.rows)
fi
for ((k=137;k<=end;k++)); do
 extra=()
 if (( k==140 )); then extra=(exact136.rows exact137.rows); fi
 ./next old/pairs"$k" exact"$k".rows "${seeds[@]}" exact135.rows near136.rows "${extra[@]}"
 parts+=(0:exact"$k".rows)
done
python assemble.py regenerated "${parts[@]}"
python proof/check.py "$prior" regenerated $(printf '0 %.0s' "${parts[@]}")
