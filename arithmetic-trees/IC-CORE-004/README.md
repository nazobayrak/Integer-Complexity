# IC-CORE-004 — Exact first two ternary-witness layers
General Arithmetic Theory | 2026-12-13 18:10 Central

**Proved.** Take a positive read-once +,× formula with no products by one. Let S be a nonempty independent-set witness of size s whose link consists of J>0 triangles, and put R=L−3J for the residual leaf count. If the value n is coprime to 3 and R=2s+1, the **exact** attainable values are
$
n=2^{s-j}(1+2^j3^J),\quad 1\le j\le s.
$
In particular an odd such n is forced to be 1+2^s3^J. At R=2s+2, the exact families below have at most two ternary slots. The result is about displayed formulas, not a characterization of all optimal formulas for a target.

## Forest and valuation

Use the no-unit projection and active product regions of [IC-CORE-003](../IC-CORE-003/README.md). Make a rooted forest whose vertices are active additions. The roots are the active additions in the root product region; the children of v are additions in the product region immediately after v on its active side. There are q vertices and exactly s leaves: a terminal active addition's active child region is a lone witness leaf, and every witness leaf has that form. Write b_v for the positive value of the inactive child. Its literal leaf counts sum to R−s over the forest; each needs at least one. For a terminal vertex the factor is 1+b_v. For a nonterminal vertex its recursively evaluated factor is
$
b_v+3^{e_v}\prod_{w\text{ child of }v} f_w.
$
Multiply the factors at the forest roots (the exterior exponent is zero for 3-free n). The e_v sum to J, and each is nonnegative. There are q−s internal vertices. This is constructive: a given forest with valid b_v subformulas and slot counts realizes the original witness by the inverse of IC-CORE-003.

Treat x_v=3^{e_v} as distinct variables. The monomial support is precisely the ancestor-closed subsets of the nonterminal forest. Indeed, choosing x_v requires that every parent term on its path was chosen, and all allowed choices have positive coefficients. For each vertex, the monomial on its ancestor path and the one extending that path by the vertex differ by its coordinate unit vector. Hence the exponent rows have full rank, so [IC-LIT-005](../../integer-complexity/IC-LIT-005/README.md) can recover every regional exponent assignment for a fixed skeleton without a composition scan. Filter its candidates by the exact sum J. It is not necessary to infer a bound on the number of skeletons.

## Exact first two layers

Coprimality to 3 and J>0 give q≥s+1. If R=2s+1, the other inequality q≤R−s gives q=s+1; every b_v=1. The unique nonterminal has j terminal children, and the other s−j terminals are forest roots, giving the claimed family. Each j is realizable.

If R=2s+2, there are two cases. In all formulas keep precisely the values coprime to 3.

1. **One internal vertex** (q=s+1). There is one extra leaf among the inactive children, so exactly one b_v=2 and all others are 1. Let the internal vertex have j terminal children and set h=s−j. Putting the extra leaf at the internal vertex or at a child gives, respectively,
   - 2^h(2+2^j3^J)
   - 2^h(1+3·2^{j−1}3^J).
   Putting it at an external terminal instead supplies an outer factor 3 and is excluded.
2. **Two internal vertices** (q=s+2). All b_v=1. If the two vertices are incomparable, take j,k≥1 terminal children, h=s−j−k≥0, and u+v=J; the value is 2^h(1+2^j3^u)(1+2^k3^v). If comparable, the first has j≥0 terminal children plus the second nonterminal, and the second has k≥1 terminal children; with the same h,u,v the value is 2^h[1+2^j3^u(1+2^k3^v)]. All choices not filtered out are realizable by the forest construction. Exponents u,v may be zero.

Consequently the very top of an odd high-core search is not just a digit-mass inequality: at R=2s+1 there is one candidate. At R=2s+2 the two-slot cases can use the valuation inversion above rather than scan all u. This does not show that an arbitrary target has a witness in either layer.

## Replay and next step

Run `python IC-CORE-004-replay.py` (standard library only). SHA-256 `c5254a94467da0b1ab67d97a4c1c2fae5b0a5d653f6cccb5e9b98f0952106094`. The exact original-binary-formula recurrence and product-region catalogue agree on 130,500 states through L=17, J≤3. On 27 smallest-layer profiles, the closed forms match all 222 values (73 odd) as exact sets. Next test this on specific high-core residuals after establishing their allowable R and s; no claim about the k=141 endpoint or runtime on the full certificate.
