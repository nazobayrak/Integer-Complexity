# Mixed powers after the a = 77 certificate

This extension depends on the project's earlier result through a = 77 for all b, and the pure equalities through 80. The earlier paper is included for its expansion lemma and carry argument. The new scripts use exact integer arithmetic including gmpy2 integer roots. Run check.py separately in each directory in order, mixed79 then fast80. The logs and filters are comparison data. Neither run loads earlier filters. Only a successful final pass counts.

## Reduction to a finite rectangle

Write λ(n) = 3 log₃ n and η = 2 − λ(2). Choose the numerically least failure through the proposed row. A product root would split into smaller smooth numbers and cannot save. A saving has defect at most ηa − 1, below 7.48 through 79 and below 7.58 through 80. The first script covers rows 78 and 79 together. The second assumes those have passed and treats 80. The pure case disposes of b = 0.

By Lemma 1 of the background paper there are q retained additions above 512, with 1 ≤ q ≤ 7. The expansion has a level-zero term, at most R = 1 + 2^(q−1) terms and maximum coefficient below 2^h, where h is the q-th entry below.

| Rows | h | Maximum b checked |
|---|---|---|
| 78–79 | 61,52,43,33,24,15,6 | 310 |
| 80 | 62,53,44,34,25,16,7 | 325 |

The scripts check ηh > D − .99q for the respective defect cap D, and R 2^h < 2^75. Some term therefore reaches level b. The prefix divisibility argument (3) gives 3^b < 2^(h 2^(q−1)), which implies the listed bounds. At a sum with smaller value x the cost of x is at most the budget defect plus λ(2). Hence at the endpoint x costs at most nine and x ≤ 27. Every endpoint request tests the budget one below the canonical cost.

## Recursive exclusion

| Rows | Small table T | Layer defect L | Ordinary atom F | Query cap Q | Special atom W | Child cap Y |
|---|---:|---:|---:|---:|---:|---:|
| 78–79 | 512 | 1.98 | 2.97 | 6.49 | 3.52 | 2.53 |
| 80 | 4096 | 1.99 | 2.989 | 6.58 | 3.60 | 2.61 |

Use the exact small table through T. Larger sums pay at least .99 for adding one, or .999 for T = 4096, since the charge is 1 − λ(1+1/T). At layer defect L the smaller side costs at most three. Induction gives complete layers by adding 1, 2 or 3 or splitting off an irreducible factor in an optimal product. If the budget defect is at most L then only the last three costs can be feasible by growth.

An irreducible factor of defect ≤ F above T opens with a sum. Its smaller side costs at most four. Adding three or four costs at least 3 − λ((T+1)/(T−3)), exceeding F in each run. Adding one or two leaves defect ≤ L. Thus the ordinary list covers the needed atoms. At budget defect ≤ 2F every optimal product has at least one such atom.

Above 2F the code requires a unit complement congruent to 5 modulo 6. If no ordinary atom occurs then there are exactly two factors since 3F > Q. One is 5 modulo 6 and has defect below Q − F or equal to that bound, at most W. For this special factor above T the smaller child costs at most five. Adding four or more costs at least 4 − λ((T+1)/(T−4)) > W. Adding two or three leaves defect at most L. Adding one leaves a child coprime to three of defect ≤ Y. Such a child above T splits as a product of coprime-to-three factors or adds one or two to a layer entry, since adding three or more costs more than Y. This proves completeness of the special list.

Every recursive sum has smaller side of cost ≤ 8 and value ≤ 18. Ordinary factors of defect ≤ L are grouped by conservative threshold gates. The special list and the extra ordinary list are screened by divisibility into a product of targets, which cannot lose any actual divisor. The first pass records all high queries reached without the extra ordinary list. New queries in the final pass must satisfy an explicit guard of 4.52 or 4.60, respectively, and are checked with all extra factors through half that guard. This handles descendants introduced by the filtered factors. The query cap and residue restrictions are enforced at runtime. A failed guard aborts the proof.

## Results

Both final passes succeeded. Rows 78–79 used 16,740 root requests and 239,259 distinct recursive requests, including 300 direct checks. Row 80 used 8,775 root requests and 261,214 distinct requests, including 361 direct checks. Thus no least violation exists through 80 given the prior results. The local conclusion is C(2^a 3^b) = 2a + 3b for a ≤ 80 and every nonnegative b, excluding the unit. This awaits independent verification.

Run with Python 3.12 and gmpy2 2.3.2 in a working copy. The scripts overwrite the filter tables. The word VERIFIED refers to the stated rectangle and the proof above supplies the implication for every height.
