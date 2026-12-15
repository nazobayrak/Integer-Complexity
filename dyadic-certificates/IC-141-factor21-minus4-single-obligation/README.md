# Factor 21, additive ID +4: one exact descendant at budget 237

In the [thirteen-case consolidated frontier](https://github.com/nazobayrak/Integer-Complexity/blob/72bd256f04790ef2b5d797a95effd6553ca64f28/dyadic-certificates/IC-141-additive-only-consolidation/README.md), take W=(R−2)/21 and only its smaller additive ID 4. Put T=W−4=263378037586576709438016325026553778175. The exact target trial is 246, since C(4)=4.

At T, the ten-table screen leaves no additive root and 23 proper-product roots. The supplied complete factorization, recursive Lucas witnesses, and 49 ordered rows independently close 20 of those products, leaving **3,5,15**. The local replay imports no previously accepted complexity lower bounds. The exact additive screens for their respective complementary children are:

| Smaller product ID | Complement | Its maximum budget | Surviving smaller sums |
|---:|---:|---:|---|
| 3 | 87792679195525569812672108342184592725 | 243 | None |
| 5 | 52675607517315341887603265005310755635 | 241 | None |
| 15 | 17558535839105113962534421668436918545 | 238 | 1, with child budget 237 |

## Regroup the surviving products

The complete target prime factors are 3³·5²·7·239·701554263227339·332444058480117383. Flatten the top product of a hypothetical budget-246 formula after removing value-one factors. Exactly one atom contains the large prime factors: any part containing one of these primes exceeds 15, and two such parts would make a forbidden complementary root ID greater than 15. Every nonempty subset of the other atoms likewise gives a root split, with the side not containing these primes necessarily at most 15. Thus the only possible small-atom arrangements are (3), (5), (15), or (3,5). For example two atoms of value 3 would expose forbidden root 9, and three or more small atoms always expose a product not in {3,5,15}.

The first two arrangements are impossible because their large atom would need an additive root and the corresponding lists are empty. The remaining arrangements require an additive root of T/15 at budget at most 238, since C(3)+C(5)=C(15)=8. The only such additive root is 1+(T/15−1). Conversely, a formula for T/15−1 at budget 237 can be lifted to T at budget 246 using a factor 15 and one added unit. Therefore:
```
C(T) ≤ 246   iff   C(17558535839105113962534421668436918544) ≤ 237.
```
The displayed descendant has no additive candidate under the same moduli at 237. Its proper-product census is not part of this packet; that descendant and the outer +4 case are **not closed** here. This is a smaller exact obligation, not a reduction of the 13 outer IDs or a certification of k=141.

## Replay

Use the [pinned GMP table generator and the ten exact tables at horizon 258](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier). Generate the tables in this directory and match their pinned checksums. Then run:

    python verify.py 64,81,125,128,169,243,256,343,625,729 21 | cmp - results.json

The command checks all 49 proof rows and the three additive lists from full budget splits, without factoring discovery. The original fully certified dyadic endpoint remains 140.
