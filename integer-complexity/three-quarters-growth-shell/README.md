# Exact grammar at the strict three-quarters growth threshold

The [four-fifths shell](https://github.com/nazobayrak/Integer-Complexity/blob/12f6596935accd6e52024194f05965b21319283c/integer-complexity/four-fifths-growth-shell/README.md) has bounded width. At the strict three-quarters threshold the width instead grows linearly along one residue class. Write E(b) for maximum value at b ones and H_b for integers attainable at b ones satisfying 4n>3E(b). The same shell results from at-most-b formulas, since E(b−1)≤3E(b)/4 for b≥2 (with cost zero unattainable); every member has exact complexity b.

## Grammar and proof

1. Take any multiset of pairs (b,n) from the exact shells H_1 through H_8, omitting ternary powers at their pure ternary cost n³=3^b.
2. Optionally take **one** additional pair (3j+1,3^j+1), j≥3.
3. Multiply by a ternary power 3^r at cost 3r, and retain the value if its total cost is b and it passes the strict threshold. Empty products are permitted as intermediates; the total cost must be positive.

Any product root in a shell forces both children into their shells, since E(i)E(b−i)≤E(b). Repeatedly split product roots. At an additive root with total b≥9 and smaller cost i≥3 the sum is bounded by E(b)/3+(3/4)^5 E(b); for i=2 it is at most 2+(3/4)^2 E(b). Neither enters the shell. For i=1 the maximal possible value is E(b−1)+1. This only exceeds the threshold if b≡1 mod 3, in which case the threshold is exactly E(b−1), and the additive root's value is forced to be 3^j+1. Thus the factors in the grammar are necessary, and each is attainable at the stated cost, proving sufficiency after filtering.

Every shell value has normalized value n/3^(b/3)>2/3 (check each of the three growth cases, or cube both sides). A large additive factor has normalized value ≤(1+1/27)/3^(1/3)<3/4. Two such factors give ratio at most 9/16, impossible because all other ratios are ≤1. Each of the finite remaining small nonpure factor types has normalized ratio ≤97/100, verified by exact cubes in the base census. Hence there are at most 13 such factors: (97/100)^14<2/3. The finite prefix list enumerates only multisets whose own normalized ratio exceeds 2/3. For each prefix and optional j, the remaining cost uniquely specifies r or fails the residue constraint. This gives O(b) candidates for every b (arithmetic counts, not bit complexity).

For b=3m+1, the m−2 values 3^m+3^r for 0≤r≤m−3 are distinct and all enter the shell: they arise from the large factor with j=m−r followed by ternary scaling. Thus the width along b≡1 mod 3 is Θ(b), not bounded as with four-fifths.

## Matched replay

Run `node replay.js`. An independent root-split recurrence with full exact small-value sets through cost 8 matches the grammar between 9 and 200: 2,908 member values in total, maximum width 68. The finite prefix generator has 13 nonpure types and 1,860 multisets. No new dyadic exclusion or assertion of novelty against the low-defect literature; this is a self-contained extension of the project's sharper threshold and a separate terminal growth check.
