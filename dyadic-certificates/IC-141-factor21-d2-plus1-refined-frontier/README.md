# Factor-21 d=2 +1 inner test: 964 → 92 product roots

For T=263378037586576709438016325026553778178, the only remaining inner test under T is N=T/2−1=131689018793288354719008162513276889088 at budget 246. The [preceding d=3 closure](https://github.com/nazobayrak/Integer-Complexity/tree/4b19599d5e20d1fe9dcafd7a024b94a386adf3db/dyadic-certificates/IC-141-factor21-minus1-d3-closed) left 964 product IDs and no additive roots. Exact additional residue maxima at moduli 49,121,289,361,512,1024 reduce the product list to 953. Individually the first three remove none at this parent; 361,512,1024 remove 2,4,11 respectively. These are overlapping counts; do not sum. Using all sixteen tables after replay of the original proofs, 896 new ordered exclusions reduce the current product list from 953 to 92. There are still no additive roots. The `frontier.tsv` columns are divisor ID and inclusive minimum/maximum viable cost assigned to that divisor after necessary bounds on both children; these are not constructions. The exact dyadic endpoint remains k=140 (k=141 remains open). This packet does not close any of the eight outer additive cases.

## Dependency and plain replay

In this directory copy `bound4.cpp`, `tables.sha256`, and the original part files from the [two-tail packet](https://github.com/nazobayrak/Integer-Complexity/tree/8b2d483f281fdf67285306475a7b3291172dec29/dyadic-certificates/IC-141-factor21-minus1-two-more-tail-closures), and `merge-prior.py` and `delta.json` from the preceding d=3 closure. Then:
```sh
cat parts/i* > i.json
cat parts/p* > p.json
python3 merge-prior.py i.json p.json
cat fresh-?? > fresh.json
g++ -O3 -std=c++17 bound4.cpp -lgmpxx -lgmp -o bound4
for m in 49 64 81 121 125 128 169 243 256 289 343 361 512 625 729 1024; do
  (./bound4 "$m" 258 4 >"m$m") &
done
wait
sha256sum -c tables.sha256
sha256sum -c added.sha256
python3 run.py verify 64,81,125,128,169,243,256,343,625,729 | cmp - verify.log
```
All previously verified roots are replayed with only their original tables; six new tables are loaded afterward. Replay then certifies new factorizations by recursive Lucas certificates and checks each ordered exclusion before adding it to the knowledge table. It recomputes the full product list and every surviving allocation interval and compares them to the saved rows. No factoring command or timed search is used in this replay. The reduction concerns this exact cost horizon only; no end-to-end timing claim.
