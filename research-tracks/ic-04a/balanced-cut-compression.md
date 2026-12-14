# IC 04A — balanced-cut compression obstruction

Conventions: addition = disjoint union, multiplication = join. Sources: dyadic-theory/graph-theory-incidence-and-matroid-framework.md (complete cuts and incidence); arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md (complement convention).

Theorem. Let G be a nonempty cograph with L vertices and N maximal cliques. Let I be a maximal independent set of t>=2 vertices with equal clique incidence w. For i in I let H_i=G[N_G(i)] and let h_i=|V(H_i)|. If w>1 and G is numerically optimal, then L-h_i <= C(t) for every i. In particular L-min h_i <= t. If w=1 then N=t and optimality implies L=C(t)<=t, hence L=t and G is edgeless.

Proof. Every maximal clique meets I exactly once, by induction on union/join, so N=tw. Maximal cliques containing i correspond bijectively to maximal cliques of its open neighborhood (empty clique convention for empty neighborhood). For w>1 this neighborhood is nonempty and is a cograph, giving C(w)<=h_i. Thus C(N)<=C(t)+h_i. Optimality gives the claimed inequalities. For w=1, C(t)<=t and L>=t; equality forces I=V(G).

Joint-envelope refinement: for w>1, write p_i=1+sum(arity-1) over join nodes in the canonical cotree of H_i, and s_i the size of any maximal clique of H_i. Let J be the unrestricted joint envelope in the cited note, translated by complementation. If G is optimal then h_i>=L-C(t), and w<=J(h_i,p_i,s_i) (the latter holds even without optimality). Moreover if h_i=L-C(t), H_i must itself be optimal, since a cheaper quotient would contradict optimality of G. In that equality case it is unit-free and the unit-free joint envelope applies. More generally, replace H_i by any known cheaper numerical quotient to strengthen the test. No claim that H_i is unit-free in the strict-slack case.

Example: G is disjoint union of two copies of K_{2,2}. Each has four maximal cliques, so N=8, L=8. A complete cut consists of one bipartition side from each component, t=4, w=2, h_i=2. Then L-h_i=6> C(4)=4. Replacement 4*2 uses six leaves. This is an exact hand check, not an exhaustive computation. The existing exposed-factor theorem also excludes this example; novelty of the general balanced-cut criterion relative to the entire repository is not established.

Sharp example: K_{2,2} has L=4, t=2, w=2, h_i=2, equality. Four is optimal since at most three leaves give value at most three.

Open: find balanced cuts with neighborhood compression not already detected by exposed-factor exclusion, especially at odd+odd dyadic roots. No power-of-two conjecture proved.
