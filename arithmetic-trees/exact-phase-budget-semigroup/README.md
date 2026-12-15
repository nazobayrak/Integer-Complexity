# Exact cost caps within fixed arithmetic phase cells

Use the residue-aware ancestor cut at [98d95eeb](https://github.com/nazobayrak/Integer-Complexity/blob/98d95eeb4a2d6d3edb6d626f51e6993da3eb084c/arithmetic-trees/residue-aware-ancestral-cut-frontier/README.md) and the [matched S60 phase control](https://github.com/nazobayrak/Integer-Complexity/blob/a6f7ee8bd1675ad9f032dcee1ab334424763c10c/research-tracks/ic-s60/residue-cut-peer.json). This derived rule is about the charged formula costs of a fixed positive template, not the minimum integer complexity of a represented value, or the metric wire cost of a shared index.

## Use the semigroup, not only its gcd

In a matched common cell fix the base exponent of every slot. A frozen preperiod slot adds no further cost, while a periodic slot i can advance by p_i per step. If one global exponent occurs several times, first aggregate its exact charge per unit exponent increase into w_i (for literal ternary chunks this includes a factor of 3 per occurrence). The cell has costs
```
c0 + sum_i (w_i p_i) z_i,  z_i≥0 integer.
```
If all nonnegative increments are freely allowed, the following gives exactly the greatest attainable template cost at most B. If actual target constraints allow a subset, it is a safe upper cap, not a completeness claim. Any entire-cell rejection remains sound. If an ancestral cut removes only paid constants, a saved cost d can now be subtracted from this exact cell cap before looking up the projected residue maximum.

Let h_i=w_i p_i>0, g=gcd(h_i), and let m=min_i h_i/g. Consider the directed residues mod m with an edge of cost h_i/g for one use of coin i. The shortest distance D_r from zero is the least representable cost of residue r. Adding m is available as another coin; hence a nonnegative integer t of residue r is representable iff t≥D_r. For b=floor((B−c0)/g), use the largest t≤b in any residue class for which D_r≤b, and return c0+g t. When no slot is available, use c0 exactly if within B. The least distances are compiled once per weight/stride type and reused across budgets. This strictly strengthens rounding down by g in the presence of semigroup gaps. For example, increments 6 and 10 at residual budget 14 give cap 12, not 14. Conversely, charging two separately selectable increments of 3 in place of a single shared-slot increment of 6 would admit residual cost 3 wrongly.

## Real phase control and exact replay

The S55-1 catalogue placement at trial 608 charges a fixed 22 and 3 per exponent unit across the seven separate positions. The 128 exact parity cells in S60 fix each exponent mod 2, so each step has cost 6. Of those cells, **64 have cap 604 and 64 have cap 607**. This is sharper per cell than the global cap 607. The already verified S60 bound rejected all 128 cells at 607; the new floor does not claim additional exclusions, and S55 verified that this is an alternative proof of a previously settled placement. Neither the full five-two lane nor the k=200 bound changes.

For the replay, save the pinned S60 JSON as peer.json:

    node replay.js peer.json | cmp - results.json

The synthetic test uses a dense exact reachability recurrence as oracle on 507 weighted families and 122,187 budgets; 11,500 caps are strictly sharper than gcd rounding. The real check confirms the exact phase IDs, local weights, and old bound comparisons; it does not rerun the old residue envelope computation. The arithmetic-only result has no implication for a pure dyadic frontier.
