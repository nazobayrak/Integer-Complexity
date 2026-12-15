# Invert the 75%-growth shell without enumerating candidate exponents

Use the [exact shell grammar](https://github.com/nazobayrak/Integer-Complexity/blob/6dc0328f2ba73d85d6c72a0a870b40df2e243d2d/integer-complexity/three-quarters-growth-shell/README.md). It covers b≥9 and values with 3E(b)<4n≤4E(b). Outside that interval this particular checker makes no membership claim. The 1,860 finite small-factor multisets may be reused across budgets.

## Exact inverse

Represent a finite prefix by value c and cost k. Write c=a·3^v0 with 3∤a and store (v0,k−3v0) keyed by a. Write the target n=u·3^v similarly. The possible large factor 3^j+1 is prime to 3, so for a given key:
- Require v≥v0 and a|u.
- If u/a=1, there is no large factor; otherwise u/a−1 must be exactly 3^j for some j≥3.
- The remaining pure ternary power is forced: r=v−v0. Test the exact witness budget k−3v0+3v+(3j+1 if present) ≤ b.

There is no free exponent left to enumerate. Both directions follow by reconstructing the three factors from the keyed witness; the exact shell accepts at-most as well as exact cost because lower budgets are strictly below the target. At a fixed key, a state with no larger v0 and no larger reduced cost dominates a second state in every query. This reduces the actual prefix inventory to 20 keys with one retained state each. A finite power lookup needs only the certified range; outside a prebuilt horizon, repeatedly divide by 3 or use an exact power test.

## Matched controls

Replay with `node replay.js`. Compared against cached explicit grammar enumeration, including 266 total operand/target requests, 172 in the open shell, and 52 positive controls. The explicit generator made 1,308,296 admissible-cost candidate visits and held 1,414 cached shell members; inverse queries used 2,468 key probes and the 20-state index plus the power lookup. One local V8 run measured about 6 ms setup, 528 ms explicit generation/lookups, and 1 ms inverse lookups (coarse clock, fixed order, tables for the final independent check excluded). These are scoped diagnostic times, not solver or heap measurements.

Real control: original fourteen factor IDs at T−1 trial 232 from [6f7de7f](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json). The benchmark deliberately restricts to scalar-feasible allocations with both child budgets ≥9, so 110 operand requests correspond to 55 matched splits. Sixteen operands are in the shell and all are ruled out there. However exact magnitude maxima per residue modulo 8, 27, 32 already remove every one of these as an allocation: 29 allocations survive those tables, and still 29 after shell inversion. This tests a cheap alternative, not a new exclusion or a replacement for the [latest factor-5199 proof packet](https://github.com/nazobayrak/Integer-Complexity/blob/74b920f2fc959978b0a4ff9269f904348ad8642f/dyadic-certificates/IC-141-factor5199-Tminus1-eight-roots/README.md).
