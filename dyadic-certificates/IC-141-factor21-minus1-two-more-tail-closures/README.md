# Two more factor-21 minus-one tail closures; two inner tests remain

Starting from [the three earlier tail closures](https://github.com/nazobayrak/Integer-Complexity/tree/96e2cd88920c3dc0dc4312aa156080943adbe47d/dyadic-certificates/IC-141-factor21-minus1-three-tail-closures), certify C(T/2−2)>245 and C(T/489−1)>230, with T=263378037586576709438016325026553778178 as in the parent regrouping. The first has no remaining sum or product after imports; the second initially allowed product IDs 3,9,353,1059 and now has none. This independently certifies the d=489 test rather than relying on a chat claim.

The other two inner tests are still open. At d=2 +1 (246) the product list shrank from 1,440 to 964 (zero direct additions). At d=3 +1 (245) the product list shrank from 69 to IDs 3,5,7,9,15,45 (zero direct additions). Its remaining cubic-head additive children are exactly:
```
d=5:  17558535839105113962534421668436918544 at 239
d=7:  12541811313646509973238872620312084674 at 238
d=45: 1950948426567234884726046852048546504 at 233
```
The successful run uses 1,111 ordered proof rows overall; numerous rows narrow the two unresolved tests, not extra root closures. Neither T nor exponent 141 is proved. Certified frontier remains k=140.

## Replay
Reuse the byte-identical pinned table builder and hashes from the preceding closure packet in this directory (the files are included here). Then:
```
g++ -O3 -std=c++17 bound4.cpp -lgmpxx -lgmp -o bound4
for m in 64 81 125 128 169 243 256 343 625 729; do (./bound4 "$m" 258 4 >"m$m") & done
wait
sha256sum -c tables.sha256
cat parts/i* > prior.json
cat parts/p* > packet.json
python3 verify.py heads 64,81,125,128,169,243,256,343,625,729
```
This replays all ordered imports and new proofs, validates the final lists, and prints the three cubic-head obligations. The proof corpus was trimmed to the required factor and prime certificate lookups and replayed successfully with no factor-search access. The two closed targets and two open cases are distinguished by the `closed` flag, not raw screened product counts. All values are exact integers.
