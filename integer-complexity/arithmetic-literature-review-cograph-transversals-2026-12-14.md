# Literature audit: cograph transversals and arithmetic compression

2026-12-14 UTC. Scope: provenance boundary for the cograph argument, not a priority claim.

## Classical ingredients

- V. Guruswami and C. P. Rangan, [Algorithmic aspects of clique-transversal and clique-independent sets](https://doi.org/10.1016/S0166-218X(99)00159-6), Discrete Applied Mathematics 100 (2000), §3.3, p. 195, text following Theorem 3.4: every maximal independent set of a cograph is a clique transversal. At most one intersection point follows because an independent set cannot contain two vertices of a clique. Theorem 3.5 is about minimum weighted clique transversals; its vertex weights are not integer-complexity costs.
- D. V. Andrade, E. Boros, and V. Gurvich, [On graphs whose maximal cliques and stable sets intersect](https://archive.dimacs.rutgers.edu/TechnicalReports/abstracts/2006/2006-16.html), DIMACS TR 2006-16; [authors' published chapter](https://www.researchwithrutgers.org/en/publications/on-graphs-whose-maximal-cliques-and-stable-sets-intersect/). The condition is the classical CIS property, and the authors identify the P4-free case as known. The CIS property alone does not give a cotree arithmetic expression for each induced neighborhood.
- M. C. Golumbic, A. Mintz and U. Rotics, [An improvement on the complexity of factoring read-once Boolean functions](https://doi.org/10.1016/j.dam.2008.02.011), abstract and introduction. Their problem is factoring or recognizing a supplied symbolic Boolean function. This is a close structural analogy, not a lower bound on the minimum leaf count when only a numerical output is given.
- [Altman, The integer defect, Theorem 1.1](https://doi.org/10.2140/moscow.2019.8.193) states the classical numerical growth benchmark. [He, Improved Algorithms for Integer Complexity](https://arxiv.org/abs/2308.10301) addresses exact numerical complexity and gives algorithmic baselines. Neither numerical benchmark should be described as a cograph transversal theorem.

## What the current project uses

The arithmetic encoding is exact: a literal one gives a single vertex, a sum takes a disjoint union, and a product takes a join. Maximal-clique counts then obey exactly the corresponding arithmetic operations, and the number of vertices equals the number of leaves. Both directions follow by recursive decomposition, so numerical optimality means minimizing vertices over cographs of the same maximal-clique count, not minimizing a formula that realizes a prescribed Boolean function.

For a maximal independent set I, let w_i be the number of maximal cliques through i. The classical transversal identity partitions the maximal cliques, giving N = Σ_i w_i. In the [current project review](../research-tracks/ic-04a/independent-balanced-cut-review.md), this is combined with positive integer-complexity subadditivity for sums and products, and with cotree expressions for the open-neighborhood counts. Grouping equal w_i turns a numerical sum into products of counts, furnishing a necessary inequality for minimal vertex number. This arithmetic use is the portion to compare with prior work; do not describe the transversal lemma or the existence of a graph representation for positive read-once supports as novel. This audit did not establish priority for the grouped cost inequality.

Concrete boundary: a connected CIS graph need not be a cograph. Consequently an extension to all CIS graphs requires an independent construction bounding the integer complexity of its neighborhood clique counts. The classical transversal theorem alone proves the partition, not that cost bound.

## Project sources and scope

Compared the current IC-04A thread and its Git review with the previous [defect-two literature entry](arithmetic-literature-review-complete-defect-two-cover-benchmark.md) and the [joint gate/maximal-face growth note](../arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md). Both corresponding Drive notes are already pointers to the canonical Git research, so there was no new eligible Drive duplicate in this lane. No Drive write or deletion. No computational replay is claimed in this literature pass.

Next check: search earlier numerical work under the equivalent formulations minimum-order cograph with a prescribed number of maximal cliques, and positive AND/OR tree with a prescribed number of minterms.
