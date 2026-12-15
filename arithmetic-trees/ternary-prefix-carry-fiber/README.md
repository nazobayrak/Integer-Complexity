# Prefix-carry-conditioned digit mass for arithmetic trees

This combines **the exact residue fiber** and **the ternary digit bound** on the *same* exponent choices. It is an elementary analogue of keeping magnitude and local arithmetic information synchronized, not an application of the OpenAI tensor-wire theorem. It avoids replacing exact integer constraints by an invalid scalar 2-adic surcharge (S63).

## The rule

Fix a positive polynomial expanded as a multiset of monomials c_j b^(w_j dot e), with positive integral coefficients and nonnegative degree vectors. Let e_i>=l_i, sum e_i<=B, target N, and let s_b be the base-b digit sum. Partition slots by the truncated exponent min(e_i,H). Every fixed truncated vector determines exactly the integer A contributed by monomials whose exponent sum is less than H. All other monomials are multiples of b^H; their divided sum has digit sum at most D=sum s_b(c_j) over these other monomials. Let N=b^H N_hi+N_lo. Necessarily

    A mod b^H = N_lo,
    U=N_hi-floor(A/b^H) >= 0,
    s_b(U) <= D.

Here the carry floor(A/b^H) is exact, even when one coefficient alone spills across the prefix cut. To see this, subtract A from N and divide by b^H; the high terms have coefficients c_j and nonnegative powers of b, so digit-sum subadditivity bounds their sum. No assumption that a modular match is a formula. For each slot, list exponents l_i,...,H-1 followed by the overflow class e_i>=max(l_i,H), checking the sum of the minimum representatives against B. This gives complete coverage of all possibly feasible truncated vectors and is valid with repeated variables. The argument also allows nonunit sums and is not restricted to b=3.

## Checked comparison

The baseline tests both exact prefix residue attainability and whole-polynomial coefficient digit mass, but does not compute the residual high digit sum at the specific prefix. In the example P=2x+2y, base 3, budget 2 and N=3, the setting (1,1) in exponent coordinates gives 12, so the target residue 3 mod 9 is reachable; the unrestricted maximum is 20 and whole coefficient digit mass is 4. On that prefix cell, A=12 and U=-1, excluding the target. The point of this example is strict separation from the stated baseline, not that a modulus-2 screen could not also reject it.

The complete synthetic corpus compares 18,630 target/shape/budget/prefix states with exact value enumeration. All 789 positive states survive, and 2,436 states passing the baseline are rejected. Targets range from 2 to min(600, exact maximum), budgets 2..6, prefix lengths 1..3, and four explicit two-slot polynomials.

Real comparison: all 11 final matched assignments in the eight-two scope at trial 608 for 3^200−2^200. Exact fingerprints and residual data are embedded from [the pinned extraction and linear-fold audit](https://github.com/nazobayrak/Integer-Complexity/tree/117ffc39fec95580844a23caadd4d0229f4e99e1/arithmetic-trees/linear-read-once-vertex-fold). At H=3, modulus 27, 176 truncated phase vectors are admissible by minimum cost, and four assignments have one passing vector each for the baseline. The prefix carry rule eliminates all four. Modulus 81 already excludes all eleven by itself; the original magnitude result independently excludes them. This is a gain at a **fixed shorter modulus**, not a new frontier exclusion, not a solver speed claim, and not a proof above the inherited lower bounds. H=4..7 share zero baseline survivors. Next: integrate only where low-prefix phase counts stay small, and benchmark against the larger-modulus oracle on independent real rows.

    node replay.js | cmp - results.json
