# Factor 5199: T−2 reduces to two roots and one shared obligation

Let T=(R−2)/5199=1063846660765168474360135184758151441 and N=T−2. At trial 231 the [pinned +3 predecessor](https://github.com/nazobayrak/Integer-Complexity/tree/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three) leaves five products for N, with smaller factors 3, 9, 17, 51, 153. This pass closes the last three of those and leaves exactly 3 and 9 under the replayed screen. The T+0 obligation at budget 233 still has its +1 and +2 cases; the top 26 R−2 product roots and exponent 141 remain open.

The two modulus tables 225 and 729 suffice. A fresh audit additionally covers factor 38403 (already excluded in the inherited proof); 12801 has lower bound 29 at modulus 225, while its complement has lower bound 203. The three new closures proceed bottom-up through complements of 153 (trial 216), 51 (219), and 17 (222). The full factorization of N is the predecessor's, with explicit recursive prime witnesses in seed.json. Every new product census uses complete certified factors; every sum uses the exact growth-derived cap and exact costs for the small operand.

The only inherited numerical bound invoked as an import by the executable is C(T−3)>=231, the predecessor's checked budget-230 row. It removes N's unit sum at 231. It also implies C(N/3−1)>=228, since T−3=3*(N/3−1) and multiplication by three adds at most three ones. After the three product closures, N/3 at 228 has only the factor-three root with complement at 225. N/9 at 225 has only its unit sum. Thus **one sufficient next obligation for both roots** is ruling out budget 224 for 118205184529463163817792798306461270 = N/9−1. No certificate for that last child is included here.

## Replay

First replay the predecessor to establish the imported bound. Fetch [the pinned GMP residue-envelope generator](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) as bound-table.cpp, then run:

    g++ -O3 bound-table.cpp -lgmpxx -lgmp -o bound
    ./bound 729 231 2 > m729
    ./bound 225 231 2 > m225
    python replay.py | cmp - results.json

Mode 0 is a slower unpruned independent recurrence with the same table output. No probable-prime assumption or external factor search is required for this replay.
