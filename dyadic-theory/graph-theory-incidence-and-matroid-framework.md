# Integer complexity: cographs, incidence partitions, and matroid connectivity

**Research working note — 12 December 2026**  
**Scope:** General expression trees and least-counterexample obstructions.  
**Status:** Proofs below are elementary derivations within the model; independent mathematical review and literature/novelty review remain outstanding. No proof of the power-of-two or mixed-power conjecture is claimed.

## 0. Context and notation

Write $C(n)$ for the minimum number of literal ones needed to construct $n$ using positive addition and multiplication. In particular $C(1)=1$. The targets are $C(2^k)=2k$ and $C(2^a3^b)=2a+3b$ for nonunit endpoints. The Drive project guide reports local certificates through $k=134$ and mixed binary exponent $a=77$ (all $b\ge0$, excluding the unit), with partial bounds beyond these ranges. These archived claims are not independently replicated here.

Let $T$ be a read-once binary expression tree with $L$ leaves and value $N$. Distinguish its leaves by variables, yielding a multilinear positive polynomial $P_T$. Its monomial supports are distinct, nonempty sets, each of coefficient one. Substituting all variables by one recovers $N$. Use $\mathcal K(T)$ for the support family and $w_T(S)=\#\{K\in\mathcal K(T):S\subseteq K\}$ for incidence counts; thus $w_T(\varnothing)=N$. Set $v_p(0)=+\infty$.

The primary distinction in this note is between symbolic realization (preserving monomial supports) and numerical realization (preserving only evaluation at one). A symbolic lower bound is not a lower bound on ordinary integer complexity.

## 1. The cotree and graph packing duality

Join two distinct leaves precisely when their lowest common ancestor is a multiplication node. The leaf graph is a cograph, with recursive operations

$$G_{A+B}=G_A\sqcup G_B,\qquad G_{AB}=G_A\vee G_B.$$

Maximal cliques are precisely monomial supports. Every maximal independent set meets every maximal clique in exactly one vertex: at disjoint union, the independent set combines both children while the clique chooses one; at join the roles reverse. Induction proves the claim. Flattening consecutive equal operations recovers the canonical cotree by connected components or complement components. Its automorphisms are the graph automorphisms and preserve leaf counts and corresponding context multipliers. Conversely every nonempty finite cograph has such a cotree, so

$$C(N)=\min\{|V(G)|:G\text{ a nonempty cograph},\ \#\operatorname{MaxCliques}(G)=N\}.$$

### Theorem 1 (integral packing-covering duality)

For integer vertex capacities $c(v)\ge0$, let $\nu_c(G)$ be the maximum size of a multiset of maximal cliques respecting all capacities. Then

$$\nu_c(G)=\min_{I\in\operatorname{MaxInd}(G)}\sum_{v\in I}c(v).$$

**Proof.** At a leaf both quantities equal its capacity. At union, clique packings concatenate and maximal independent sets unite, so both quantities add. At join, clique packings from each side can be truncated to the smaller size and paired, while an independent set stays in one side; both quantities take the minimum. Induct. The dual follows by complementation. In particular the maximum number of pairwise disjoint maximal independent sets equals the minimum maximal-clique cardinality (minimum monomial degree). This is a structural packing theorem, not a divisibility theorem. □

### Equivalent Newton-polytope and fractional packing statements

Write $P=\operatorname{conv}\{\mathbf1_C:C\in\operatorname{MaxCliques}(G)\}$. Theorem 1 implies the same optimum for fractional clique packings with arbitrary real nonnegative capacities: every independent-set row bounds the mass, rational capacities reduce to integer capacities by scaling, and downward rational approximation and compactness give attainment for real capacities.

Consequently, for every real $q>0$,

$$qP+\mathbb R_{\ge0}^{V}=\{x\ge0:\sum_{v\in I}x_v\ge q\ \forall I\in\operatorname{MaxInd}(G)\}.$$

Indeed the left side satisfies the inequalities by exact-one intersection, and the right side has a fractional packing of mass at least $q$, which can be scaled down to $q$. Conversely this polyhedral identity at all $q$ gives the fractional packing optimum. At $q=1$, imposing equality in every independent-set row removes the nonnegative remainder (each vertex lies in some maximal independent set). Thus

$$P=\{x\ge0:\sum_{v\in I}x_v=1\ \forall I\in\operatorname{MaxInd}(G)\}.$$

For integral $q$ and capacities $x$, Theorem 1 makes the packing integral; if $x\in qP$, the leftover capacity vanishes by the same saturation argument. Hence the Newton polytope has integer decomposition and its support semigroup is saturated in its real cone. Conversely, the **integral** covering assertion that every integer point in $qP+\mathbb R_{\ge0}^{V}$ dominates a sum of $q$ clique indicators recovers Theorem 1 by taking $q$ equal to the minimum independent-set weight (zero is trivial). The equality slice alone is not claimed to imply integral packing for arbitrary capacities. All statements dualize by complementation.

## 2. Simultaneous cuts and rank-one blocks

Call a maximal independent set a complete cut. For disjoint complete cuts $I,J$ form

$$M_{ij}=w_T(\{i,j\}),\qquad i\in I,\ j\in J.$$

### Theorem 2 (rank-one block decomposition)

The positive support of $M$ is a disjoint union of complete bipartite blocks. Each block has the form $M^{(b)}=m_b u_b v_b^\top$, with positive integer context multiplier and local incidence vectors. Hence $\operatorname{rank}_{\mathbb Q}M$ equals the number of blocks.

**Proof.** A union node restricts both cuts to complete cuts in each child; process children separately. At a join node each cut lies in one child. If both are in the same child, recurse, multiplying incidence counts by the other child's value. If they lie in opposite children, every pair is adjacent, and counts factor into the corresponding local carrier weights. This stops the recursion on that region. Since cuts are disjoint, they cannot both reach the same singleton. The resulting disjoint blocks have positive rank one. □

For retained subsets $I'\subseteq I$, $J'\subseteq J$, set the other marked variables to zero and simplify the positive tree. The surviving value is exactly

$$N'=\sum_b m_b\left(\sum_{i\in I'_b}u_i\right)\left(\sum_{j\in J'_b}v_j\right).$$

When $N'>0$ the simplification produces a legal expression with at most $L-D$ leaves, where $D$ is the number explicitly deleted (more may disappear). This yields an exact descent obstruction: if $N=2^k$ is a numerically least counterexample with saving $e=2k-L>0$, and $N'=2^{k-h}>1$, then $D\le2h-e$. For the least mixed-power counterexample, the corresponding bound for $N'=2^{a-h}3^{b-j}>1$ is $D\le2h+3j-e$ when the target is smaller. The nonunit condition is necessary because $C(1)=1$.

Example: in $1+3\cdot5=16$, two local cuts in the product branch permit $3\cdot5\mapsto2\cdot4=8$ and removing the external one gives a three-leaf deletion. A single complete cut of the entire tree cannot achieve 8 by deletion: the product branch can only be changed to a multiple of 3 or 5, with an optional exterior one. This is a local simultaneous-cut example, not an example of two globally disjoint cuts (the exterior singleton belongs to every global complete cut).

## 3. Arbitrary-modulus balanced first-order partitions

Let $g(T)=\gcd_{v\in V}w_T(\{v\})$. Since summing the weights over any complete cut gives $N$, $g(T)\mid N$. The recursions are

$$g(A+B)=\gcd(g(A),g(B)),\qquad g(AB)=\gcd(Bg(A),Ag(B)).$$

### Theorem 3 (exact balanced partition criterion)

For positive integer $q$, the monomial set admits a partition into $q$ classes of equal size and equal individual vertex-incidence counts if and only if $q\mid g(T)$.

**Proof.** Necessity follows by summing class incidences. At a leaf $g=1$. At a sum the criterion holds in both children; unite corresponding classes. At a product put

$$u=q/\gcd(q,B),\quad v=q/\gcd(q,A),\quad s=q/(uv).$$

Here $A,B$ are child values. Because $q\mid AB$, prime valuations show $uv\mid q$. Also $us=q/v=\gcd(q,A)\mid A$ and $vs=q/u\mid B$. The hypotheses give $u\mid g(A)$ and $v\mid g(B)$. By induction partition child A into $u$ balanced classes and B into $v$ balanced classes. Split each class arbitrarily into $s$ equally sized pieces (allowed by the divisibility just established). A pair of monomials from refined groups $(i,h)$ and $(j,k)$ gets label $(i,j,h+k\bmod s)$. Every output class has size $AB/q$. For a fixed leaf on the A side, every A monomial in class $i$ has exactly $B/(vs)$ eligible B partners for any output label with first index $i$. Its incidence is therefore $(w_A/u)(B/(vs))=Bw_A/q$, independent of label. The B side is symmetric. □

This is a partition of distinct monomials, not a multiset. In a product of two 3-sums a Latin-square labeling realizes three balanced classes.

## 4. Prime incidence depth and perturbation equivalence

For any prime $p$ put $d_p(T)=\min\{|S|:p\nmid w_T(S)\}$ and $R_p(T)=\min_S(|S|+v_p(w_T(S)))$. The former is precisely the formal multiplicity at the all-one residue, and the latter the valuation of the coefficient ideal of $P_T(1+pz)$. By the [canonical perturbation and multiplicity equivalences](../arithmetic-trees/joint-prime-robustness-and-finite-core-audit.md#2-prime-adic-perturbation-theorem-proved), both equal the uniform robustness $r_p(T)$; in particular $v_p(w_T(S))\ge d_p-|S|$. The same source proves the signed-grid equivalence at $p=2$ and the product/sum recurrence. All are finite since a maximal clique has incidence one.

If $4\mid N$, $r_2\ge2$ iff $2\mid g(T)$, by the incidence-depth definition; Theorem 3 makes this equivalent to a balanced two-class partition of individual incidences. For a canonical $2^a3^b$ product, $d_2=a$ and $d_3=b$. For $1+3\cdot5=16$, $d_2=1$: ordinary valuation can greatly exceed structural depth.

## 5. Higher-order partitions and coding theory

A partition is t-balanced when every subset $S$ of at most t leaves (including empty) occurs in the same number of monomials in each class.

### Theorem 4 (compatible vector labeling)

For $r=d_p(T)$, there exists a map $\lambda:\mathcal K(T)\to\mathbb F_p^r$ such that for every nonzero $h\in\mathbb F_p^r$, the labels $h\cdot\lambda(K)$ are uniformly distributed among monomials containing any fixed $S$ with $|S|<\operatorname{wt}(h)$.

**Proof.** At a leaf the dimension is zero. At a product concatenate labels of the children. If $|S|<\operatorname{wt}(h_A)+\operatorname{wt}(h_B)$ then some child has $|S_i|<\operatorname{wt}(h_i)$, so its scalar labels are uniform by induction; sums with the other labels preserve uniformity. This remains true for empty incidence families. At a sum of two p-divisible children, truncate both label vectors to the smaller dimension. For a nonempty $S$ only one child's family can contribute (or none), and for empty $S$ both families are uniform. At a sum creating divisibility, the dimension is one and the only required balance is for empty $S$; distribute the monomials equally among p labels. At a sum destroying divisibility use dimension zero. □

**Corollary.** A t-balanced p-class partition exists iff $d_p\ge t+1$. Necessity is divisibility of incidences; sufficiency takes the all-ones vector $h$. More generally, any linear code of dimension m, length r, minimum Hamming distance D, with generator matrix H, gives a partition via $H\lambda$ into $p^m$ classes balanced through degree $D-1$. Every nontrivial Fourier character is a nonzero codeword, so Fourier inversion gives the joint uniformity. In particular $\lambda$ itself is uniform and $p^r\mid N$.

Example for binary r=7: the full space gives 128 equally sized classes; the even-weight code gives 64 classes balanced at degree 1; the [7,4,3] Hamming code gives 16 classes balanced at degree 2; the repetition code gives two classes balanced through degree 6.

## 6. Limits of symbolic lifting

### Theorem 5 (read-once obstruction)

A class of a nontrivial t-balanced partition with $t\ge2$ cannot be represented by a read-once positive formula on the original variable set. First-order balance forces every original variable to appear. Second-order balance forces every original edge to appear in the co-occurrence graph of the class; no new edge can appear. The reconstructed cograph is therefore the original graph. But its maximal cliques must be all original monomials, contradicting a proper class. First-order balance alone already prevents pure leaf-deletion realization. □

This does not prevent numerical realization: a parity class of a canonical binary product has half the numerical value, which is constructible by removing one entire binary factor even though the resulting monomials differ.

## 7. Exact monotone formula complexity via matroid rank

Take the canonical product $\prod_{i\in S}\sum_{a\in\mathbb F_p}x_{i,a}$, with independent variables. Given a matrix H over $\mathbb F_p$ (columns indexed by S) and an attainable syndrome b, define

$$P_{S,b}=\sum_{\epsilon\in\mathbb F_p^S:H_S\epsilon=b}\prod_{i\in S}x_{i,\epsilon_i}.$$

Each class has $p^{|S|-\rho(S)}$ monomials, where $\rho(U)=\operatorname{rank}H_U$. Here symbolic formula cost counts variable leaf occurrences; repetitions are allowed, operations are + and ×, coefficients are one, no subtraction or sharing is allowed. Zero and unit constants, if allowed, may be simplified away for these nonconstant polynomials. The following theorem does not claim a circuit lower bound.

For $U=A\sqcup B$ put

$$\ell(A,B)=\rho(A)+\rho(B)-\rho(U)=\dim(\operatorname{im}H_A\cap\operatorname{im}H_B).$$

### Theorem 6 (exact subset recurrence)

The minimum formula leaf cost F(U) of any attainable syndrome (all costs agree by coordinate translations) is

$$F(\{i\})=p^{1-\rho(\{i\})},$$
$$F(U)=\min_{A\sqcup B=U;\ A,B\ne\varnothing}p^{\ell(A,B)}(F(A)+F(B)).$$

**Proof, upper bound.** Decompose $P_{U,b}=\sum_{u+v=b}P_{A,u}P_{B,v}$ over attainable child syndromes. The fiber of the sum map has $p^\ell$ pairs, and syndrome translations preserve minimum leaf costs. Construct all terms separately. Minimize over splits.

**Proof, lower bound.** Define F first by the displayed recurrence. In any formula producing the target, every subtree Q has a fixed nonempty coordinate scope U and fixed syndrome: choose one exterior context monomial, then positivity forces every monomial of Q to extend it to a valid root monomial. Each coordinate occurs exactly once at the root, so scopes at products are disjoint and scopes at additions agree. No subtree monomial can have coefficient greater than one. Define density $\theta(Q)=\#\operatorname{supp}(Q)/p^{|U|-\rho(U)}\in(0,1]$. Induct to show $L(Q)\ge F(U)\theta(Q)$. At a leaf density is $1/p^{1-\rho(\{i\})}$. At a sum, supports are disjoint and densities add. At a product, $\theta=p^{-\ell}\theta_A\theta_B$, so

$$L(Q)\ge F(A)\theta_A+F(B)\theta_B\ge(F(A)+F(B))\theta_A\theta_B\ge F(U)\theta.$$

At the root density is one. This proves the equality. □

### Tree expansion and conservation law

For a full binary decomposition tree $\tau$ on S, write $\ell_v$ for the connectivity of the split at v. Expanding the recurrence gives

$$F(S)=\min_\tau\sum_{i\in S}p^{1-\rho(\{i\})+\sum_{v\prec i}\ell_v}.$$

Telescoping ranks yields $\sum_v\ell_v=\sum_i\rho(\{i\})-\rho(S)$. For nonzero columns and rank m this is $|S|-m$, independent of the decomposition tree. The placement of connectivity charges controls cost; the total alone does not.

### Exact parity-class cost

For a single all-nonzero parity row, every split has connectivity one. Thus $F_p(r)=\min_\tau\sum_i p^{\operatorname{depth}(i)}$. If a shallow leaf at depth a and a deepest sibling pair at depth b satisfy $b\ge a+2$, replacing the shallow leaf with a pair and the deepest pair with their parent reduces cost by $(2p-1)(p^{b-1}-p^a)>0$. Optimal depths differ by at most one. Kraft's equality then gives, for $h=\lfloor\log_2 r\rfloor$,

$$F_p(r)=(2^{h+1}-r)p^h+(2r-2^{h+1})p^{h+1}.$$

Also $F_p(r)\ge r^{1+\log_2p}$ by Jensen applied to the Kraft weights $2^{-\operatorname{depth}(i)}$; equality for powers of two. For binary parity this is a quadratic symbolic cost, versus $2r$ leaves in the original product and an arithmetic class value $2^{r-1}$ constructible with $2(r-1)$ leaves for $r\ge2$. For other primes the numerical construction uses $(r-1)C(p)$ ones (for $r=1$, the class value is 1 and costs one leaf). In particular $C(7)=6$.

## 8. Arithmetic extraction and common-factor conflicts

### Theorem 7 (basis extraction)

Suppose a displayed product has factor values $N_1,\ldots,N_r$ all divisible by p. Uniform p-labels exist on their monomial sets (arbitrary equal-sized classes suffice). A rank-m syndrome constraint H selects $N/p^m$ monomials. For any column basis B of H,

$$N/p^m=\prod_{i\in B}(N_i/p)\prod_{i\notin B}N_i.$$

Let $s_i=C(N_i)-C(N_i/p)$. A numerical construction has cost at most

$$\sum_i C(N_i)-\max_{B\text{ basis}}\sum_{i\in B}s_i.$$

A maximum-weight matroid basis is obtained by greedy selection. Unit factors may be omitted when other factors remain, improving the bound. This is an upper bound, not an equality for numerical complexity. Indeed for the numerical target alone, any m factors can be divided; the matroid restriction is relevant only if retaining a link to the original linear constraints or selecting pivot coordinates. It does not supply a stronger arithmetic bound than unrestricted m-factor selection.

### Theorem 8 (exposed-factor exclusion)

Every subtree of a minimum expression is itself minimum. Flatten an additive region into branches $B_i$, each a product of displayed factors (a singleton product is allowed). If two distinct branches expose the same nonunit factor value D as a subset product, write them DX and DY. Factoring $DX+DY=D(X+Y)$ saves at least $C(D)$ leaves for X,Y>1; at least $C(D)-1$ if exactly one is 1; at least $C(D)-2$ if both are 1. Thus the only possible exception in an optimal tree is two branches both of value 2. The factorization uses values, not graph-isomorphic modules; equal-valued different modules can conflict. □

### Theorem 9 (hidden-divisor exposure budget)

If d>1 divides t selected additive branches, put $\kappa_i(d)=C(d)+C(B_i/d)-C(B_i)$. Optimality and the legal expression $d\sum_i(B_i/d)$ give

$$\sum_i\kappa_i(d)\ge(t-1)C(d).$$

In particular, for an even additive root A+B=$2^k$ of a least counterexample, any common $2^h$, $1\le h<k$, satisfies $\kappa_A(2^h)+\kappa_B(2^h)\ge2h$. (Minimality gives $C(2^h)=2h$.) The cost for a unit quotient is correctly accounted for by $C(1)=1$. The corresponding mixed-power statement applies to any common smaller nonunit smooth divisor. □

## 9. Reproducible computations

The companion `graph-incidence-verification.py` is a standalone Python 3 script. It enumerates all ordered binary tree shapes and both operations up to six leaves, plus 200 fixed-seed random trees with 7–14 leaves. For each tree it verifies the constructed first-order partitions for all divisors of g, and compares prime-depth and character balance with direct monomial incidence counts for p=2,3,5. It also evaluates the matroid subset recurrence via modular Gaussian elimination. Actual output of the run:

```
trees=1819; first-order partitions=1964; nontrivial=145; character-incidence checks=6606
parity p=2 r=4: 16
parity p=2 r=7: 52
parity p=2 r=8: 64
parity p=3 r=8: 216
parity p=5 r=8: 1000
two parity pairs: 8
simplex row space: 56
Hamming row space: 42
```

The simplex example uses the seven nonzero columns of $\mathbb F_2^3$; the Hamming example uses a generator of its orthogonal complement. These are finite consistency checks and evaluations of the proved recurrence, not exhaustive searches of unrestricted formulas or independent proofs of the original conjectures. Earlier chat claims of random test counts lacked execution evidence and are superseded by this run.

## 10. Research frontier

- Prove an arithmetic (not symbolic) lifting inequality: for a least counterexample with saving e, a graph operation producing a smaller $2^{k-h}>1$ must save at most $2h-e$ ones. To contradict minimality one must exhibit a legal expression saving at least $2h-e+1$.
- Use the rank-one simultaneous-cut blocks to compute target subset sums with leaf-removal budget. Handle trees where global disjoint cuts do not exist by local edits plus an explicit exterior context.
- Compare exposure penalties with incidence depth, ordinary valuation, and defect $C(N)-3\log_3N$. A bound that forces cheap common divisor extraction at an optimal additive node would be directly useful. An unconditional high-valuation-to-cheap-division inference is not established.
- Study graph rewrites preserving clique count rather than monomial support. The parity symbolic lower bound proves that exact support preservation can be unnecessarily costly. Neither balanced partitions nor matroid connectivity alone guarantee an efficient numerical quotient.
- Determine whether the packing, partition and exact matroid formula recurrence are already known in cograph theory, orthogonal arrays, or monotone formula complexity. No publication novelty claim is made.

## 11. Provenance and audit notes

This note consolidates the graph-theory branch of the current conversation. Existing background was retrieved from the Drive folder `Integer Complexity — Research and Algorithms/05 Research notes and transcripts`, in particular `Research guide.md` (sections on signed convolution and antichain structure) and `Integer-complexity-research-dump.txt` (graph automorphism, coordinate folding, complete cuts, and other least-counterexample discussions). `START HERE.txt` supplies the archived certificate scope. No changes to prior notes or certificate files are necessary.

The compilation corrects a misleading disjoint-union drawing in the first chat, clarifies the simultaneous-cut example is local, explicitly excludes unit descent endpoints, clarifies the formula model and basis-selection limitation, and replaces unsupported computation claims with the reproducible run. All new mathematical statements are presented with their hypotheses and proofs; they have not been independently peer-reviewed.
