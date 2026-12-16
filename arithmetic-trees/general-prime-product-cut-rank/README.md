# Exact rectangle cost and Smith rank of a product residue cut

The [two-slot obstruction at a single prime power](https://github.com/nazobayrak/Integer-Complexity/tree/5c32332dd913db533031ce95a0171ad245378e43/arithmetic-trees/general-prime-repeated-slot-degree-bound) concerns xy=0 mod p^q. This synthesis handles every residue and composite modulus, and separates global cut structure from individual weighted queries.

For fixed modulus M≥2 and residue t, take the 0/1 cut matrix with rows x and columns y over all residues and entry 1 iff xy=t mod M. Factor M=∏p^q. For each prime-power component let h=min(q,v_p(t)). Then the minimum number of all-1 rectangles that cover its 1 entries, and its matrix rank over **every** field, both equal
```
∏ R(p,q,h),   R(p,q,q)=q+1,   R(p,q,h)=(h+1) φ(p^(q−h)) when h<q.
```
The integer matrix has only 1 as nonzero Smith invariant factors. This holds for the full residue universe: restricting to an actual finite option menu preserves the upper bounds but can lose equality.

**Local reduction to Ferrers blocks.** Apply the [canonical nested-prefix cut lemma](../general-prime-budgeted-cut-ferrers-rank/README.md). For h<q, a feasible row has i=v_p(x)≤h and x=p^i u. Its matching y=p^(h−i)v must satisfy uv=t/p^h mod p^(q−h). Thus (i,u mod p^(q−h)) selects exactly one disjoint all-one block, giving (h+1)φ(p^(q−h)) nonempty blocks. For h=q the condition is i+j≥q with capped valuations i,j. In decreasing right valuation order this is a single Ferrers block with q+1 distinct positive prefix lengths. Its triangular witnesses are x=p^i, y=p^(q−j), with entry 1 iff i≥j (p^q represents zero). Both local cases therefore have a partition into R rectangles and a unit lower triangular R-minor.

**Tensor closure of triangular certificates.** Whenever binary matrices have a partition into R_i all-one rectangles and a unit lower triangular R_i-minor, their Kronecker product has the Cartesian partition and the lexicographic tensor minor, of size ∏R_i. The partition bounds ordinary rank over every field and Boolean cover number above; the triangular minor bounds rank below and its diagonal is a fooling set for covers. Its determinant 1 forces unit nonzero Smith factors. CRT reindexes the full product residue cut as exactly this Kronecker product. Total unimodularity of the local factors need not survive this operation. For the elementary congruence criterion see [Venema](https://sites.calvin.edu/tmk5/courses/m256/S15/VenemaNotes2015.pdf#page=38).

**Costs and scope.** For M=144=16·9, the cut sizes at t=0,12,1 are respectively 15,24,48. Yet for any fixed x the admissible y is always empty or a single congruence class per prime, by the affine criterion. Thus the [prior weighted range index](https://github.com/nazobayrak/Integer-Complexity/tree/4b19599d5e20d1fe9dcafd7a024b94a386adf3db/arithmetic-trees/general-prime-two-factor-rectangle-join) can query one rectangle per row in the two-prime case without building the whole cut. This is a result about prime levels, exact Boolean rectangle partitions and ordinary rank, not signed approximate wire cost. No transfer to arbitrary additive mixed trees or minimum literal-one formulas is claimed.

**Replay.** `node replay.js | cmp - results.json`. Exact enumeration covers 219 local target/level instances, 926,859 local cells, 321,184 local core entries, and 35,205 CRT core entries.
