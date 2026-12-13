# Category theory of integer complexity: faces, automorphisms, and equivariant descent

**Status:** Symbolic arguments and a reproducible finite computation. The general dyadic and mixed-power conjectures remain open. Publication novelty has not been established. This note consolidates the two categorical developments from the current conversation, with explicit hypotheses and proof details.

## 1. Setup and the least counterexample

Let $C(n)$ be the minimum number of ones in an expression using addition and multiplication. An expression is *reduced* if no multiplication has a factor of value 1. Flatten adjacent equal operations and disregard the ordering of siblings. The resulting alternating tree has leaves of value 1; all nonleaf vertices have at least two children. Every subtree of an optimal expression is optimal.

For $N=2^a3^b>1$, write $w(N)=2a+3b$. A least smooth counterexample means one with $C(N)=w(N)-s$, $s\ge1$, under numerical minimality among smooth integers greater than 1, or another order guaranteeing the canonical complexity of proper smooth divisors. The pure dyadic case takes $b=0$. Such a tree has an additive root: a product root would split it into smaller smooth factors of canonical complexity. All descent statements below concern divisors greater than 1. The Drive project guide reports local certificates through $a=134$ for pure powers and through $a=77$ for mixed powers with arbitrary $b$; these are project-reported results, not independently audited here.

## 2. Expression polytopes and reconstruction

Give each leaf its own variable, expand the resulting multilinear read-once polynomial $F_T$, let $S_T\subseteq\{0,1\}^{L(T)}$ be its monomial support, and put $P_T=\operatorname{conv}(S_T)$. Distinct monomials have coefficient 1, and each support point is a vertex (a binary point cannot be a convex combination of other distinct binary points).

At a sum, the two supports lie in disjoint coordinate blocks, and their affine hulls form a geometric join: each child has an affine functional equal to 1 on its support, by induction (sum the child functionals at a sum and use one at a product). At a product the supports form a Cartesian product. Consequently

$$P_{A+B}\cong P_A*P_B,\qquad P_{AB}\cong P_A\times P_B.$$

Let $f(P)$ count facets, with the empty face counted as the unique facet of a point. Join adds facet counts, as does the product of positive-dimensional polytopes. No product with a point occurs in a reduced tree. Induction proves:

$$|V(P_T)|=\operatorname{val}(T),\quad f(P_T)=L(T),\quad \dim P_T=d(T),$$

where $d(T)$ counts binary addition gates (a flattened gate of arity $m$ counts as $m-1$). The binary multiplication count is $L-d-1$. Thus $C(n)=\min\{f(P):P\in\mathcal P,\ |V(P)|=n\}$, where $\mathcal P$ is the class of polytopes generated from a point by joins and products (unit products suppressed).

**Reconstruction theorem.** For a reduced nontrivial tree, the facets are precisely the distinct coordinate-zero faces. This follows by induction from the join and product facet rules, including joins with points. In particular, all coordinates are nonconstant. From facet-vertex incidence we recover the binary support: coordinate $i$ equals 0 exactly on its corresponding facet. Define a graph on the facets/leaves by connecting $i,j$ when some vertex has both coordinates 1. A sum produces disjoint union of the child graphs; a product produces graph join. These graphs are cographs. Their canonical alternating decomposition is unique: if disconnected, use connected components; otherwise, for a nontrivial cograph, use the connected components of its complement. Recurse to single vertices. This recovers the entire reduced alternating tree. Every affine isomorphism permutes facets and induces a support-coordinate permutation, hence a tree isomorphism; conversely tree isomorphisms induce affine maps. Thus the tree groupoid and the intrinsic affine-isomorphism groupoid of expression polytopes are equivalent (including the singleton case). This incidence proof replaces the longer affine-matroid/edge-square reconstruction in the conversation. The affine matroid still detects top joins; product rectangles connect the matroid of every nontrivial Cartesian product.

## 3. Face category and exact cost

The nonempty faces of a product are products of nonempty faces; a nonempty face of a join is a join of faces, allowing an empty component. Hence the class is closed under nonempty faces, and face embeddings give a category of expression subobjects. For a face $F$, let $z(F)$ and $o(F)$ be the numbers of leaf coordinates identically 0 and 1. Recursively choose the child faces, discard empty additive branches and suppress multiplicative unit factors. If $|V(F)|>1$, this gives a reduced expression with cost

$$L_F=f(F)\le L(T)-z(F)-o(F).$$

Proof: in a product a point factor is discarded, while its entire block is constant. In a join of two or more retained branches, coordinates that were identically 1 on an individual retained child become nonconstant globally. Each retained singleton has at least one such coordinate (every original monomial is nonempty), so its point cost 1 is covered. For a retained nontrivial child use induction; empty branches have all coordinates 0. If just one branch is retained, use its reduced expression. This proves the inequality. A one-vertex face has complexity 1, not 0. Since every face is an intersection of its containing facets, $\operatorname{codim}F\le z(F)$.

**Correction to the conversational claim of equality.** Equality is false: in $(1+1)(1+1)+1$, take the face joining one vertex of the square to the extra point. The face is a segment with two facets, but three original coordinates are nonconstant (two from the selected square vertex and one from the extra point). This is caused by duplicate coordinates after restriction. The inequality above is enough for every descent obstruction below.

For a least smooth counterexample and a face with $|V(F)|=M=2^u3^v>1$ a proper divisor of $N$, minimality yields

$$z(F)+o(F)\le w(N)-w(M)-s.$$

In the pure case $M=2^{k-j}$, this is $z+o\le 2j-s$.

**Half-face exclusion.** If $N/2>1$, no face of a least smooth counterexample can have $N/2$ vertices. Otherwise $z+o\le1$. A proper face lies in a facet, so it must be a coordinate-zero facet $x_i=0$. The opposite nonempty face $x_i=1$ has exactly the complementary half of the vertices. Every selected leaf lies directly below some additive gate (unit product factors are forbidden). Forcing its coordinate to 1 forces at least one leaf in a competing branch to 0. This opposite face has $z+o\ge2$, a contradiction.

**Balanced coordinate projections.** For $t$ distinct coordinates $I$ with a nonempty all-ones fiber $F_I$, we have $z(F_I)+o(F_I)\ge2t$. The selected leaves cooccur, so the competing branches at their immediate additive parents are disjoint, providing distinct forced-zero leaves. If this face has $2^{k-j}>1$ vertices in a least pure counterexample, then $2t+s\le2j$. In particular no projection onto $1\le t<k$ coordinates has every fiber of equal size. For a uniform monomial, when the all-ones fiber has a nontrivial dyadic cardinality, its probability is at most $2^{-t-\lceil s/2\rceil}$. If all selected leaves lie in the child $B$ of a binary root $A+B$, and the fiber is nontrivial, the entire $A$ block is additionally excluded; therefore $C(A)+2t+s\le2j$.

Define $\sigma(P)=2\log_2|V(P)|-f(P)$. For a nontrivial face,

$$\sigma(F)-\sigma(P)\ge z(F)+o(F)-2\log_2(|V(P)|/|V(F)|).$$

The exact ledger uses $f(P)-f(F)$ in place of $z(F)+o(F)$; the latter gives a certified lower bound on the saving.

## 4. Face-spectrum semiring and computational check

For each tree define $\mathcal V(T)=\{|V(F)|:F\le P_T\}$ including the empty face. Then

$$\mathcal V(1)=\{0,1\},\quad \mathcal V(A+B)=\mathcal V(A)+\mathcal V(B),\quad \mathcal V(AB)=\mathcal V(A)\mathcal V(B).$$

On the right are Minkowski sum and setwise product. These operations make finite subsets of nonnegative integers a commutative semiring. The face spectrum is an invariant of the join/product structure; no expansion into monomials is required.

The included Python program exhausts spectra of reduced trees of each value $n$ by taking all additive splits and proper factor pairs. For each spectrum it retains the minimum leaf cost; deduplication is exact since the spectrum operations depend only on the two input spectra, and leaf cost is additive. Bit $j$ encodes membership of $j$. The run through 96 completed; the 128 attempt was stopped after a 10-second limit and is not a result. The power-of-two rows verified are:

| Value | Distinct spectra | Missing half | Minimum cost among missing-half spectra |
|---:|---:|---:|---:|
| 2 | 1 | 0 | — |
| 4 | 2 | 0 | — |
| 8 | 4 | 0 | — |
| 16 | 11 | 0 | — |
| 32 | 49 | 0 | — |
| 64 | 465 | 2 | 13 |

For 64 the expression $1+3\cdot3\cdot(1+2\cdot3)$ costs 13. Its spectrum is $S\cup(1+S)$ with $S=\{xyz:0\le x,y\le3,0\le z\le7\}$ (integer variables). Neither 31 nor 32 is in $S$: 31 is prime, and the maximum possible sum of binary valuations of the three nonzero factors is 4. Thus half is absent. This disproves the unconditional half-face property.

Define $H(k)$ as the minimum leaf cost of a reduced expression of value $2^k$ missing half from its spectrum, with infinity if none exists. The conjecture follows if $H(k)\ge2k$ for all $k\ge2$. This is an equivalent global target (the converse follows trivially from the conjecture), not an established bound. The finite data cannot justify an extrapolation.

## 5. Automorphisms and free prime-order descent

Let $G_T=\operatorname{Aut}(T)$ act on $S_T$ by coordinate permutations. Group isomorphic children into types $U_i$ with multiplicities $m_i$; the group is a product of wreath products $\operatorname{Aut}(U_i)\wr S_{m_i}$. The same group is the affine automorphism group of $P_T$ by reconstruction.

**Facial fundamental domain theorem.** If $g\in G_T$ has prime order $p$ and acts freely on vertices, then some face meets each orbit exactly once. For an additive root, each orbit of children has length 1 or $p$. Retain one complete child in a length-$p$ orbit; in each fixed child the restricted action must be free, so recurse. Join the retained faces. At a product, each orbit of $p$ permuted factors has a fixed tuple (propagate one value around the cycle; $g^p=1$). If all fixed factors also had a fixed vertex, the product would have a fixed vertex. Hence at least one individually fixed factor has a free action. Choose a fundamental domain there and retain the other factors whole. This meets each global orbit exactly once.

**Cost lemma.** If the whole value is $N>p$, the face can be chosen with reduced expression cost at most $L(T)-p$, hence at most $L(T)-C(p)$. Proof by induction with the following stronger bookkeeping: a free action at value $p$ has at least $p$ leaves (nonidentity action on leaves has a $p$-cycle), and its representative point eliminates at least $p-1$ leaves if retained as a singleton. At a sum, each child orbit contributes a reduction of at least $p-1$: a permuted orbit drops $(p-1)L(U)$ leaves; a fixed free child uses the induction hypothesis or the point case. If there are two or more orbit components, the saving is at least $2(p-1)\ge p$. If there is just one component, it must be a $p$-cycle of children (a single fixed child cannot fill an additive gate); as $N>p$, each child has at least two leaves, giving the same bound. At a product, a free fixed factor of value greater than $p$ saves at least $p$ by induction; a factor of value $p$ reduces to a point and can be omitted entirely, saving at least $p$. The root fundamental domain is nontrivial because $N>p$.

**Optimal extraction.** For an optimal tree with such a free action and $N>p$,

$$C(N/p)\le C(N)-p\le C(N)-C(p).$$

The reverse bound follows by multiplication. In particular $C(p)=p$ is necessary, and $C(N)=C(N/p)+C(p)$. For $p=2,3$ the converse holds in the existential sense: if the equality holds, the canonical $p$-leaf sum times an optimal tree for $N/p$ is optimal and has a free cyclic permutation of the $p$ leaves. This does not assert that every optimal expression exhibits the action.

**Additive-root classification for $p=2,3$.** An optimal flattened sum with a free involution has value 2 or 4; a free order-three action has value 3 only. For $N>p$, the cost lemma and optimality force the total saving in the constructed domain to be exactly $p$. For $p=2$, there can be two components each saving 1 (two cycles of singleton leaves; fixed nonleaf children of value 2 cannot be flattened children), or one permuted component of two children each of leaf cost 2 (impossible, since every reduced cost-2 tree is additive). A fixed nonleaf child has product root and free action, hence value greater than 2, costing at least two removed leaves; another component would force a strict saving. For $p=3$, two components save at least 4, and one permuted component at value greater than 3 also saves at least 4. The exceptional sums of 2, 3, and 4 ones give the claimed examples. Consequently no least smooth counterexample admits a free action of order 2 or 3 at a prime dividing its value.

## 6. Sylow fixed-point theorem

Write $P_p$ for a Sylow $p$-subgroup and $\Phi_p(T)=|S_T^{P_p}|$. The value is independent of the choice of Sylow subgroup. If $s_p(m)$ is the sum of base-$p$ digits of $m$, the wreath-product formula gives

$$\Phi_p(1)=1,$$
$$\Phi_p(T)=\sum_i(m_i\bmod p)\Phi_p(U_i)\quad\text{at sums},$$
$$\Phi_p(T)=\prod_i\Phi_p(U_i)^{s_p(m_i)}\quad\text{at products}.$$

Indeed a Sylow subgroup of $S_m$ has $m\bmod p$ singleton orbits and $s_p(m)$ total orbits. In the wreath product the base Sylow group acts independently in each copy, and one can choose a common fixed vertex for each orbit of factors. At a sum only singleton orbits contribute. All factors in these formulas have positive multiplicities.

**Theorem.** $\Phi_p(T)=0$ if and only if $G_T$ contains an order-$p$ element acting freely. One implication follows by Sylow conjugacy. For the converse induct on the above recursions. At a sum, every type with nonzero remainder must have $\Phi_p(U_i)=0$; cycle the copies in groups of $p$ and equip remaining copies with a free order-$p$ internal action. At a product, at least one child type has zero fixed count; apply its free element to one factor and leave the others unchanged. These actions have order exactly $p$ on a nonempty support. This equivalence is special to the recursive tree action; it does not hold for arbitrary permutation groups.

For a least smooth counterexample, $\Phi_p(T)>0$ for $p=2,3$ dividing $N$, and by the orbit-size congruence $\Phi_p(T)\equiv N\pmod p$, hence $\Phi_2\ge2$ and $\Phi_3\ge3$ whenever the respective prime divides $N$.

## 7. All subgroup fixed sets and a weighted table of marks

Let $H\le G_T$ and $Q_H=\operatorname{conv}(S_T^H)$ when the fixed set is nonempty. At a sum, only individually invariant children contribute, with their internally fixed monomials. At a product choose one child $U$ from each orbit of children. A fixed tuple is uniquely determined by a vertex in each representative child fixed by its stabilizer $H_U$. The other coordinates are obtained by transport. Thus

$$S_T^H\cong\bigsqcup_{U\text{ fixed}} S_U^H\quad(\text{sum}),\qquad S_T^H\cong\prod_{[U]}S_U^{H_U}\quad(\text{product}).$$

**Fixed-point realization theorem.** If nonempty, $Q_H$ is affinely isomorphic to a face of $P_T$. Apply induction to the child fixed hulls, take the corresponding join at a sum; at a product retain the representative faces and choose arbitrary singleton faces in omitted copies. Transport identifies the fixed hull with the product of representative hulls. The fixed hull is not necessarily itself a face (e.g. a diagonal of a square). No claim is made that these chosen face realizations are natural in $H$; the actual fixed-set assignments are contravariant under inclusion of subgroups and form the usual fixed-point diagram on the orbit category.

Let $r_H(T)$ count orbits of leaf coordinates under $H$ that are nonconstant on $S_T^H$. If $|S_T^H|>1$, the representative expression obtained by the recursion above has at most $r_H(T)$ leaves. Within an orbit coordinates agree, so only one representative is needed; constant 0 blocks are removed and constant 1 factors are suppressed. For a join of multiple retained children, a child singleton has at least one active orbit (its invariant monomial is nonempty), which becomes varying globally and pays for its single leaf. For nontrivial child hulls use induction; at a product a singleton factor is removed. Thus $C(|S_T^H|)\le f(Q_H)\le r_H(T)$. As with the face-cost inequality, equality is not asserted: distinct surviving orbits may carry duplicate coordinates.

If $M=|S_T^H|>1$ is a proper smooth divisor of a least counterexample $N$, then

$$L(T)-r_H(T)\le w(N)-w(M)-s.$$

**Nontrivial p-action cost bound.** If an order-$p$ element acts nontrivially on the tree and fixes more than one monomial, then $L(T)-r_{\langle g\rangle}(T)\ge p$. To see this, follow fixed child copies until reaching a gate with a moved child. Such a gate exists because a nontrivial tree automorphism must permute siblings somewhere. At an additive gate the cycle of $p$ children is absent from every fixed monomial: choosing any one member of the cycle would violate invariance (and a monomial avoiding that whole gate also uses none of these leaves). Thus at least $p$ leaf coordinates are identically zero. At a multiplicative gate the cycle of $p$ factors identifies the corresponding leaf orbits; each factor contains at least two leaves, so at least $2(p-1)\ge p$ leaf coordinates are lost to orbit merging, regardless of whether those orbits vary. This proves the bound without assuming exact face cost. A nontrivial $p$-subgroup contains an order-$p$ element, and further restriction and merging orbits cannot increase $r_H$. Therefore a least smooth counterexample has no nontrivial $p$-subgroup with $|S_T^H|=N/p>1$ for $p=2,3$.

The map $H\mapsto(|S_T^H|,r_H(T))$ is a complexity-weighted version of the fixed-point data in the Burnside table of marks. The first coordinate is an ordinary mark of the $G_T$-set; the second is additional leaf-incidence information, not claimed to factor through the Burnside ring. The obstruction is to find a subgroup or a face with a smooth proper-divisor cardinality and sufficient cost reduction.

## 8. Optimality restrictions on symmetry

At any flattened additive gate in an optimal tree, distinct nonleaf children have distinct values. Indeed if both equal $x$, their cost is $2C(x)$; factoring their sum as $2x$ costs at most $C(x)+2$, strictly less when $C(x)>2$. A flattened nonleaf child has product root and therefore $x\ge4$, $C(x)>2$. At most five unit summands can occur since six ones can be replaced by $2\cdot3$ costing five. If two summands have a common proper extractable factor $q>1$, with $C(qA)=C(q)+C(A)$ and $C(qB)=C(q)+C(B)$, then replacing their sum by $q(A+B)$ saves at least $C(q)$. This assertion is stated for $A,B>1$ to avoid the unit convention. Thus at most one nonleaf child at a flattened sum can admit a free order-2 action, and at most one a free order-3 action (their values exceed 3, so extraction applies). These restrictions simplify the additive wreath products and can be combined with the Sylow recursions.

## 9. Research agenda and limitations

- Prove a quantitative cost-restricted half-face theorem, or produce cheaper half-face-free constructions at larger powers to falsify proposed bounds. The $64$ example shows raw existence cannot be used unconditionally.
- Compute weighted marks via recursive child orbits; seek a proper smooth-divisor mark with enough leaf-orbit reduction. Symmetry alone cannot be assumed to exist: rigid trees may have trivial automorphism group.
- Combine face spectra with the earlier deficit and small-summand ledgers; use a joint invariant consisting of the least face cost at each cardinality instead of a Boolean spectrum. It is compositional under join and product with special handling of empty faces and singleton product units.
- Compare the fixed-point diagram with prior divisor presheaves, sign-code quotient spaces, Smith and phase-gluing invariants. These are distinct constructions; no equivalence or new arithmetic descent beyond the theorems above is claimed.

**Sources within the project:** `START HERE.txt`, `05 Research notes and transcripts/Research guide.md`, `Integer-complexity-research-dump.txt` (earlier divisor presheaves and affine-support work), and prior notes `quotient-spaces-and-balanced-automorphisms.md`, `dyadic-halving-context-obstruction.md`, `burnside-lifts-and-geometric-fixed-points.md`. This note adds the face and automorphism argument, and is not a substitute for independent review of the wider archive. Companion files: `face-spectrum-verification.py`, `face-spectrum-verification-results.txt`.
