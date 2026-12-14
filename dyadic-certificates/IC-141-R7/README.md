# Exponent 141: exact exclusion of the outer R−7 split

Integer Complexity Verification, 2026-12-14 UTC.

Let Q=(2^141−1)/7, R=(Q−1)/72, and W=R−7. The replay proves **C(W)≥256**. Since C(7)=6, the additive split 7+W costs at least 262 and cannot occur at budget 261. With the previous exclusions, only smaller addends 1–6 remain **in this R additive branch**. This does not close exponent 141.

## What changed from the project chat's partial certificate

[IC-S11](https://github.com/nazobayrak/Integer-Complexity/blob/8c81b4d637c4721db513431c16859c24b76bf283/research-tracks/ic-s11/r7-partial.md) found W=2·31·p·q, p=377993698109173099 and q=236005760404308727433. Its growth-only product screen retained all seven unordered pairs. We independently validate the complete factorization via recursively certified p−1 witnesses. Replaying the predecessor mod-128 and mod-243 magnitude-conditioned tables (not the ordinary residue-cost DP) and importing the checked predecessor bounds excludes **every additive split** at budget 255, and leaves only product smaller factors 2,31,62. The exact costs of these small factors are 2,11,13; the preliminary complementary lower bounds are 251,244,242.

The five new rows, listed in checked operand order, certify:

| Node | Lower bound | Complete additive cap | Proper unordered product pairs checked |
|---|---:|---:|---:|
| W/62=pq | 243 | 6 | 1 |
| W/31−1 | 244 | 4 | 7 |
| W/31=2pq | 245 | 6 | 3 |
| W/2=31pq | 254 | 9 | 3 |
| W | 256 | 9 | 7 |

To certify a negative budget row the replay checks every possible smaller additive operand through the sound cap, and every unordered proper divisor from the validated factorization. The cap need not be sharp; IC-S11's cost-ordered cap used a different formula. New rows cover 34 additive candidates and 21 product pairs. The certificate checks 22 newly introduced prime nodes, bringing the verified pool to 313. The discovery commands `factor` and SymPy only proposed factors and witnesses; neither is a verification dependency. No new modulus is used.

## Replay

Put these files in an empty directory, keeping exact bytes:

- This directory's [replay.js](replay.js) and [r7-certificate.json](r7-certificate.json).
- Pinned [R−8 checker](https://github.com/nazobayrak/Integer-Complexity/blob/e2ed909b871e29fa525c9f54d2055b85ff6aca8d/dyadic-certificates/IC-141-R8/replay.js) as `r8.js` and [R−8 data](https://github.com/nazobayrak/Integer-Complexity/blob/e2ed909b871e29fa525c9f54d2055b85ff6aca8d/dyadic-certificates/IC-141-R8/r8-certificate.json).
- Pinned [R−9+ checker](https://github.com/nazobayrak/Integer-Complexity/blob/9e18d35f3331be882a805b95b252834c33d3c68e/dyadic-certificates/IC-141-R9-plus/replay.js) as `base.js` and [R−9+ data](https://github.com/nazobayrak/Integer-Complexity/blob/9e18d35f3331be882a805b95b252834c33d3c68e/dyadic-certificates/IC-141-R9-plus/certificate.json).
- Pinned [screen.cpp](https://github.com/nazobayrak/Integer-Complexity/blob/c8c0dfb98f99133d85fb090b66c80816b2fc0af4/dyadic-certificates/IC-141-R9/screen.cpp).

```sh
g++ -O3 -std=c++17 screen.cpp -lgmpxx -lgmp -o screen
./screen 128 > m128.txt
./screen 243 > m243.txt
node replay.js
```

The new checker verifies the pinned Git blobs and table SHA-256 values before running both predecessor replays and then the new rows. Executed with g++ 14.2.0 and Node 24.24.0. It replayed 64 R−9+ rows (49,963 product checks), 26 R−8 rows (35,828 product checks), then the five new rows. Its final JSON returns CY=256 and outer7=262. The already documented R−10/11/12 complexity bounds and the R−14+ bound C((R−14)/3)≥251 are inherited premises; those separate certifiers were not rerun for this pass. The R−14+ replay was separately checked for the preceding R−8 pass.

SHA-256 of `replay.js`: `a4cd6744d59acb19a89e43e09eeac6cc907e677a199a5b76bf261d9cf52f50c1`. SHA-256 of `r7-certificate.json`: `612d117ec2df7fa0254c6e54f45ad7a155c36bc8cc978b9ab938ec4e1c4292ca`.

Compared the canonical Drive proof register with this exact packet and the private Git migration ledger; the register records different R descendants and does not duplicate these five rows or their dependencies. No source was edited or removed. The next outer split is 6 and requires C(R−6)≥257 because C(6)=5; budget 255 alone cannot close it.
