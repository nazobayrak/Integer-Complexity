# Prime-power interaction orders of cost-preserving tree edits

Work with general positive arithmetic trees and arbitrary positive leaf labels. Charge the declared leaf weights and separate addition and multiplication fees, independent of the depth or position. No literal-one complexity or specialized target is used. This complements the [single repeated-subtree lift](https://github.com/nazobayrak/Integer-Complexity/tree/4991fef5539e1ffd338e5682e878cdbea48a9b99/arithmetic-trees/general-prime-filter-polynomial-lifts): here the edited subtrees occupy distinct disjoint holes.

## Exact interaction rule

Let the holes have original values a_i and changes Δ_i. Since each hole occurs once, the tree's output is an integral multilinear polynomial in the holes. Expanding about the original assignment, the root change is
```
sum over nonempty S of c_S · product_{i in S} Δ_i.
```
Compute c_S from the tree by routing only the selected holes. If S enters both arms of an addition node, c_S=0. If it enters one arm of an addition, continue there without a factor. At multiplication, multiply the two child coefficients; when one child has no selected hole, its coefficient with empty selection is its original numeric value. At a selected hole the coefficient is 1. This follows inductively from distributivity in the expansion. In particular, for a nonzero coefficient its value is exactly the product of the original sibling values attached where the selected routes pass through only one child of a multiplication; no factors come from forks where both children are selected. As labels are positive, the criterion for nonzero coefficients is exactly that every fork joining two selected routes is a multiplication.

For prime p, the nominal order of S is therefore the sum of its edit valuations plus the valuations of these original multiplication siblings. The final order is at least the minimum of nominal orders; when the minimum is unique it is exact. If several terms tie, their normalized unit sum decides the next order, not their valuations alone. If no term is nonzero the change vanishes. This rule distinguishes orders of interaction (number of edits) from p-adic orders and from the order in which edits are executed. For repeated holes with forced equality, use separate occurrence variables for the expansion and then impose the synchronization; tied terms may coalesce, so do not infer the single-hole rule without that step.

## When operation order changes a prime profile at unchanged cost

A local rotation a+(bc) ↔ (a+b)c uses the same labels and one addition and one multiplication, so preserves every such declared cost. Its signed forward change is a(c−1).

- With two disjoint rotates 7→9 and 3→4 below a multiplication, the root goes from 21 to 36. Editing left then right produces increments 6,9 (2-adic orders 1,0); right then left gives 7,8 (orders 0,3). The final root is identical, but the prime-power behavior of the intermediate steps isn't. Here 7→9 is the rotation of (1,2,3) and 3→4 is the rotation of (1,1,2).
- For any prime p and h≥1 take t=p^h. Let the left rotation be t+(2·2) → (t+2)·2 and retain an extra fixed +t in both versions of that subtree. At the right use the reverse rotation without the extra +t. Both original child values are then 2t+4, and changes are +t and −t at unchanged declared expense. At an addition fork the total change is zero; at a multiplication fork the first-order terms cancel and a pure second-order term −t² remains, with valuation exactly 2h. This exhibits a genuine interaction at arbitrarily high prime-power order on general trees, not a numerical coincidence.

    node replay.js | cmp - results.json

Checked 3,620 mixed coefficients independently by inclusion–exclusion evaluations on 260 heterogeneous shapes, 267 uniquely lowest-order comparisons, and 20 exact cancellation families. Position-sensitive fee models need an explicit cost comparison for each move; equal operation counts alone do not preserve them.
