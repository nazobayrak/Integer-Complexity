# Two factor-21 additive cases closed without factoring their descendants

The [four remaining W−3 additive descendants](https://github.com/nazobayrak/Integer-Complexity/tree/302b4cde83b929c459a88550af42f514390e2568/dyadic-certificates/IC-141-factor21-minus3-atom-frontier) all fail at their trial budgets. The new checker uses no factorization or primality assumption for these descendants. It verifies ten ordered exclusions and closes the four required targets:
```
65844509396644177359504081256638444543 at 242
32922254698322088679752040628319222271 at 240
32922254698322088679752040628319222270 at 239
16461127349161044339876020314159611135 at 238
```
Here W=(R−2)/21. The prior atom census now proves C(W−3)>247, and the [matching-budgets reduction](https://github.com/nazobayrak/Integer-Complexity/tree/ce86ded53067a8633fdaccb5f9e2c62ed8d5e848/dyadic-certificates/IC-141-factor21-minus2-merged) proves C(W−2)>248. Thus +2 and +3 are closed; +4 was previously closed. **+1 remains open.** The outer additive frontier moves from 11 to 9 (four at factor 3, three at factor 7, one at factor 21, one at factor 12131). The certified endpoint remains **140**.

## Factorization-free complete product test

For each budget split i+j=b, a root product n=xy with C(x)≤i,C(y)≤j has E(i)E(j)≤E(b). If n>θ² E(b) then at least one child lies strictly above θ of its own budget maximum. Enumerate that child in the exact strict shell in **both orientations**; only a shell value dividing n can be a product factor. Check the complementary budget, exact small costs, same-shell membership where applicable, and residue maxima. This gives a complete list of possible product IDs without having to factor n. All used thresholds (4/5,2/3,8/15,1/2,7/15) are checked at finite horizons by exact root recursion. For products the ratio must be inherited by both children when the parent lies in one of the strict shells, since E(i)E(j)≤E(b); for sums the checker verifies the additive cap and inheritance before enumerating the small child's full value list. No approximate factorization or sub-budget extrapolation is used.

Each nonterminal row either has no live product, or all surviving smaller product IDs are ≤D≤1000 with n>D³. Apply the [cubic-head criterion](https://github.com/nazobayrak/Integer-Complexity/tree/ce86ded53067a8633fdaccb5f9e2c62ed8d5e848/integer-complexity/cubic-head-criterion) to limit the live products to one large additive atom times an exact small-cost divisor. Check the complete additive complement budgets for those atoms. Any row outside supported cases is unavailable, not declared closed. The new ten proof rows do not import any other numerical lower bounds: the old atom-reduction packet is needed to connect these four targets to W−3, and the old matching-budgets packet is needed to connect W−3 to W−2.

    sha256sum -c tables.sha256
    node verify.js | cmp - results.json

Use the [pinned ten exact residue tables](https://github.com/nazobayrak/Integer-Complexity/tree/e5d8530f9540f82178b6b50b7e0a278dbcde8570/dyadic-certificates/IC-141-factor3-and21-inner-frontier) through 258. Recomputed and checked with the [mode-4 builder](https://github.com/nazobayrak/Integer-Complexity/tree/46cf0a3cd506a650b8a717e9793312a2e646dd0c/dyadic-certificates/IC-residue-delta-and-multiplication-fibers). Replay validates the complete shell and root horizons through use, checks the ten rows in order, and asserts all required targets are excluded. No claim that this test covers lower-magnitude W−1 or all of exponent 141.
