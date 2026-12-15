# Close the factor-21 outer +4 case by regrouping twice

The [certified factor-21 +4 reduction](https://github.com/nazobayrak/Integer-Complexity/blob/cb85ca2a99c531c188b5e5878a1331af5b338903/dyadic-certificates/IC-141-factor21-minus4-single-obligation/README.md) shows that W−4=(R−2)/21−4 has complexity at most 246 iff
```
U = 17558535839105113962534421668436918544
```
has complexity at most 237. This packet excludes U at that exact trial.

The proven factorization is U=2^4·984094458572588669·1115145482615399461, with complete recursive Lucas certificates. Exact positive-expression residue maxima give no additive root and only the proper-product IDs 2,4,8 at trial 237. These same tests give no additive root of U/2 at 235, U/4 at 233, or U/8 at 231.

## Why the empty additive lists suffice

An optimal nonunit product has no value-one factor in its top multiplication tree. Flatten the remaining top multiplications. The two odd primes must be in the same large atom; if they lay in different atoms, grouping one against the rest would give both factors larger than 8, contradicting the complete product census. Other atoms are powers of two. Their combined value must be 2,4, or 8, because regrouping all other atoms against the large atom exposes a top split with that smaller factor. (There is at least one other atom because U itself has no additive root.) Their total cost is at least the respective exact costs 2,4,6, so the large atom needs an additive root at one of the three tested budgets. There are none.

Thus C(U)≥238 and **C(W−4)≥247**, so additive ID 4 is closed at W's trial 250. The merged [13-case outer frontier](https://github.com/nazobayrak/Integer-Complexity/blob/72bd256f04790ef2b5d797a95effd6553ca64f28/dyadic-certificates/IC-141-additive-only-consolidation/README.md) is reduced to **12**; the remaining W IDs are 1,2,3. No parent product case or complete dyadic exponent is certified. The endpoint remains 140.

## Replay

Use the exact ten tables and hashes from the [factor-3 and factor-21 child packet](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier). First replay the factor-21 +4 reduction cited above, then run:

    python verify.py 64,81,125,128,169,243,256,343,625,729 21 | cmp - results.json

This verifier needs no earlier numerical complexity lower bounds, only the pinned residue tables and the local elementary exact small costs, proof data and prime certificates. It reproduces both the full root census of U and the additive lists of its three complementary children. Import the earlier reduction only for the final implication to W−4.
