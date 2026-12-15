# Close the factor-2389807 branch of R−2 at k=141

Set R=((2^141−1)/7−1)/72 and T=(R−2)/2389807=2314387224289706615721831438922737. The inherited [R−2 root census](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json) contains 2389807. This pass excludes it: the six regenerated tables plus scalar growth bounds leave possible small-factor allocations {43,44,45,46,47} at the parent budget 259, so the complementary child has budget at most 216. At 216 the local baseline has +1,+2,+3 and product divisors 3, 4664509977443441, and 13993529932330323, all excluded by the proof packet. Thus C(T)≥217. This upper capacity of 216 is deliberately at least as generous as the sharper inherited screen. The packet proves its own capacity and replays all dependencies internally; it does not import the earlier proof of the lower bound on T/3.

Within the audited inherited census, after the [factor-5199](https://github.com/nazobayrak/Integer-Complexity/blob/95384e22ccef541e44e26b080f644565a1019f8f/dyadic-certificates/IC-141-factor5199-Tminus1-closed/README.md) and [factor-4137](https://github.com/nazobayrak/Integer-Complexity/blob/6d00a3a42ffefa7ce7b0ebe9242211ba02bdbaae/dyadic-certificates/IC-141-factor4137-closed/README.md) closures, 24 product roots go to **23**. Exponent 141 remains open.

Use the [pinned GMP table builder](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) as bound.cpp. Run:

```sh
g++ -O3 bound.cpp -lgmpxx -lgmp -o bound
for m in 125 128 169 243 256 343; do ./bound "$m" 218 2 > "m$m"; done
python replay.py verify 125,128,169,243,343,256
```

Only scalar bounds are used beyond the table horizon of 218. At all budgets, unknown operands are retained, not ruled out. Each replay row checks every possible additive small-child ID under the proved scalar cap and every proper product using complete prime factorizations with recursive Lucas checks. The verifier uses no factor discovery. Expected 944 verified rows and empty final additive/product lists. Table output SHA-256:

```
a0a0218dfa23c8984f652a410f7ce24400f09e236919fd570bcb170d7754bc6c  m125
6daf50a7060460fbea44cd23480df9b8c703de69dac38ec5b6f35373dc0497eb  m128
c9f256643d70e78e65d894cf3085573012043383586ebcc7d8736f8568eee909  m169
eb0bd0860911f48fccdfbb7849dc3663030c2271af6437de5d44f8ab8ffb0c50  m243
f1140fe598de9b1303ba9ff84d7f120d887cf7c7e50cc72047f26458e11ffae1  m256
718d0eb1ccb78cc13e810304eb1d4a72d86b69516365e20027b40d45a0e645ac  m343
```
