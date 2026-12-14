# R−1 proper products: matched six-modulus and digit-bound matrix

At trial 260 for N=R−1=5530938789318110898198342825557629341760, the exact screens shrink the budget-allocation envelope from 141,795 to **61,147**, but all **14,335** proper product root IDs still survive. No additive root is tested, no new lower bound for this whole child is claimed, and exponent 141 remains open.

## Dependencies, proof and horizon

Regenerate [S47's certified complete factorization and exact initial root IDs](https://github.com/nazobayrak/Integer-Complexity/blob/fa8d7162ef6215477acb697bfe8d5c3ffa92dd6c/research-tracks/ic-s47/replay.py), which trial-divides all claimed primes and checks the exact product. Its growth and exact DP through 1000 give the matched starting intervals. The smaller operand a is the root ID and k is the *capacity* assigned to it; the complement N/a gets 260−k. A passing capacity pair is not a witness.

For each modulus m, let D_m[t,r] be the largest attainable positive value in residue r with at most t ones, with zero meaning no value. A formula root is a sum or product with positive child values, so for a fixed split and pair of residues the two respective maxima suffice. This gives an exact monotone recurrence by budget induction. The [pinned GMP generator](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) skips candidates only below the previous-row minimum or a lower threshold on achievable product residues; ordered-row early stops use the same monotone comparisons. Query the first row with D_m[t,x mod m]≥x as a necessary lower bound. All six tables are newly generated through **258**, and unpruned rows through 25 match; dimensions, residues, monotonicity, unconditional growth maxima and hashes are independently checked. No extrapolation: every operand capacity is at most 258 since both factors cost at least two. A missing match returns the lower bound 259 under this horizon.

The [validated cutoff-45 digit envelope](https://github.com/nazobayrak/Integer-Complexity/blob/61085e81f111cb7c2dd47034236f7f0437948c9f/integer-complexity/near-ternary-power-windows/README.md) bounds the ternary digit sum by (16,32,80,160,320) if the trial defect is at most e+.01 for e=2,3,4,5,6. This is the global digit-envelope bound, not the near-power corollary. For any child x whose digit sum exceeds the corresponding cap, every trial t with 3^(100t)≤x^300 3^(100e+1) is impossible. All comparisons are exact. The same transfer works for any target with a certified complete product census and the same positive literal-one cost model. It does not assume stability, and is not a generic weighted-tree bound without redoing the defect charges.

## Matched results

| Applied screen | Roots | Capacity allocations |
|---|---:|---:|
| S47 growth and small exact costs | 14,335 | 141,795 |
| Digit ceiling only | 14,335 | 67,224 |
| mod 128 and 243 only | 14,335 | 70,896 |
| all six moduli only | 14,335 | 70,317 |
| all six moduli and digit ceiling | 14,335 | 61,147 |

Compared with the common input, the six-modulus and digit exclusions overlap on 65,401 allocation IDs. Digit removes 9,170 after the six moduli; the six moduli remove 6,077 after digit. The four extra moduli remove 579 allocations beyond 128/243 alone, substantially fewer than the global digit screen. The two above-255 complements remain; for a=2 and a=4 the surviving capacity intervals for a are respectively [2,8] and [4,10]. In particular the complement obligations at 258 and 256 have not been closed. The result orders exact root IDs and interval endpoints, not just counts; each complete ordered list is hashed.

## Replay

Save the pinned S47 script as seed.py and the pinned generator as bound.cpp alongside this directory's replay.py. From that directory:

    python seed.py > frontier.json
    g++ -O3 -std=c++17 bound.cpp -lgmpxx -lgmp -o bound
    for m in 128 243 125 169 343 625; do
      ./bound "$m" 258 2 > "m$m"
      ./bound "$m" 25 0 > "w$m"
    done
    python replay.py | cmp - results.json

The checker writes the complete final interval list to survivors.json, whose compact serialization (without final newline) gives the final digest. This is an applicability and coverage comparison, not a wall-time or whole-solver speed claim.
