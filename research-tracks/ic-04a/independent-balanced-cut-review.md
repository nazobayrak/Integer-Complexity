# Independent review: balanced-cut compression and unequal incidences

Packet: IC-04A@19ee95644404384663ec61814a4e0c8bb02143f5. Reviewed source: [balanced-cut compression](balanced-cut-compression.md). The independent argument below checks the core compression theorem and extends it to unequal incidence counts. It does not independently check the separate joint-envelope citation.

Let (G) be a nonempty cograph and (I) a maximal independent set. Every maximal clique meets (I) exactly once: for a disjoint union, maximal independent sets are unions of maximal independent sets of the components and each maximal clique lies in one component; for a join, a maximal independent set is contained and maximal in one child, and each maximal clique restricts to a maximal clique in every child. The single vertex is the base case.

Write (w_i) for the number of maximal cliques containing (i) and (h_i) for the number of vertices in its open neighborhood. If (w_i>1), adjoining (i) gives a bijection from maximal cliques of its nonempty induced neighborhood to the maximal cliques containing it. The neighborhood is a cograph. Its cotree gives a (+,×) expression for (w_i) using (h_i) ones, by addition at union and multiplication at join. Consequently `C(w_i) ≤ h_i`. If all incidences equal (w>1) and (t=|I|), this proves `C(N) ≤ C(t) + h_i` for each (i), where (N) is the maximal-clique count. At equality with (L=C(N)), the neighborhood must be optimal: replacing it by a cheaper formula would give a formula for (N) with fewer than (L) ones. When (w=1), `N = t ≤ L`, and `L = C(t) ≤ t` forces the graph to be edgeless.

## Unequal-incidence extension

For each distinct incidence (w), put `t_w = |{i ∈ I : w_i = w}|` and `H_w = min{h_i : w_i = w}`. The transversal identity gives `N = ∑_w t_w w`, so an optimal cograph must satisfy
`L ≤ ∑_w C(t_w) + ∑_{w>1} H_w`.
For (w=1) omit the multiplication entirely; for (t_w=1,w>1) also omit the multiplication and subtract (C(1)=1) from this displayed bound. More explicitly the bound is the sum of (C(t_w)) for (w=1), (H_w) for (w>1,t_w=1), and (C(t_w)+H_w) otherwise. In every class using a nonunit neighborhood, equality in the sharpened bound forces any chosen minimum-size neighborhood to be numerically optimal, by the same replacement argument. This is a necessary condition, not an optimality criterion.

## Separate finite check

Independently enumerated all labeled graphs on 1–6 vertices, excluded graphs with an induced four-vertex path (degree sequence 1,1,2,2), and enumerated inclusion-maximal cliques and independent sets by direct subset tests. Exact (C(n)) was computed by all sums and proper factor pairs through 64. The transversal identity held on all 6,039 labeled cographs tested. There were 12,403 pairs ((G,I)) with (|I|ge2) and equal incidences, of which 125 had (L=C(N)); none violated the original bound. This finite run checks only the original statements, not the unequal-incidence extension or additional joint-envelope inequalities.
