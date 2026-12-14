set -eu
: > metrics.jsonl
for b in 607 608; do
 for j in 1 2 3; do
  if [ "$j" = 2 ]; then modes='threshold-hoist threshold baseline'; else modes='baseline threshold threshold-hoist'; fi
  for m in $modes; do
   node bench.js "$m" "$b" > "$b.$m.$j.json" 2>> metrics.jsonl
  done
  cmp "$b.baseline.$j.json" "$b.threshold.$j.json"
  cmp "$b.baseline.$j.json" "$b.threshold-hoist.$j.json"
 done
done
