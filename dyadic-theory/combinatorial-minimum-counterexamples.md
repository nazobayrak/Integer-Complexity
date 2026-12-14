# Combinatorial structure of minimum integer-complexity counterexamples

**Research note — December 12, 2026**  
Consolidation of the two research rounds in the combinatorics chat, with proofs checked and finite enumeration reproduced. This is an internal research note; neither the general conjectures nor publication novelty are established.

## 0. Context and notation

Let $C(n)$ denote the least number of ones in a positive expression using addition and multiplication. Let $T$ be a binary expression tree, $V(T)$ its value, and $L(T)$ its leaf count. The conjectures are $C(2^a)=2a$ for $a\ge1$ and $C(2^a3^b)=2a+3b$ for nonnegative $a,b$ not both zero. The canonical construction supplies the upper bounds. Throughout, a **least counterexample** means the numerically least counterexample within the chosen family (pure dyadic or mixed); for a mixed problem all smaller smooth values greater than one have their canonical complexity. Write $N=2^a3^b$, $K=2a+3b$, and $s=K-C(N)\ge1$. For the pure case set $b=0$ and use only pure-dyadic minimality. Every subtree of an optimal tree is optimal; no optimal tree multiplies by one. The root of an optimal least counterexample must be addition: a nontrivial product split has two smaller smooth factors in the chosen family and costs at least $K$.

Project context: [START HERE](https://drive.google.com/file/d/1uggzG334oU0OefIx_ijkQGFWjUSnRL9I/view?usp=drivesdk) and [Research guide](https://drive.google.com/file/d/1Rj6AA2IeogREcdHPXKn9DFy7_-G25moI/view). The project guide reports local certificates for the pure case through $a=134$ and the mixed case through $a=77$ for all $b\ge0$ (excluding $1$). Those computations were not independently replicated here. The earlier project develops signed evaluations, affine contexts, entropy and defect, and Smith layers. In contrast, the present note investigates **Boolean deletions, set systems, subset sums and deletion efficiency**. The results below do not rely on those reported certificate ranges.

## 1. Expression trees as set systems and cographs

Assign a distinct variable to each leaf. The positive read-once multilinear polynomial $F_T(x_1,\ldots,x_L)$ has coefficients one. Let $\mathcal M(T)$ be its monomial supports, so $|\mathcal M(T)|=V(T)$. For trees on disjoint leaf sets,

$$\mathcal M(A+B)=\mathcal M(A)\sqcup\mathcal M(B),\qquad \mathcal M(AB)=\{S\cup U:S\in\mathcal M(A), U\in\mathcal M(B)\}.$$

The monomials are nonempty and form an antichain under inclusion, by induction. They are exactly the maximal cliques of the cograph obtained by treating a leaf as a one-vertex graph, addition as disjoint union, and multiplication as join. This follows because maximal cliques of a disjoint union are maximal cliques of one component, while those of a join are unions of one maximal clique from each component. Two distinct leaves are compatible (some monomial contains both) iff their lowest common ancestor is multiplication. Thus one can formulate the conjecture as a restriction on the number of maximal cliques in small cographs. No claim is made that this cograph interpretation is novel.

## 2. Boolean restriction spectrum

Define

$$\mathcal R(T)=\{F_T(\varepsilon):\varepsilon\in\{0,1\}^{L(T)}\}.$$

Setting a leaf to zero deletes all monomials containing it. A restriction with positive value can be simplified to a valid expression by removing zero branches and multiplication by one; its complexity is at most the number of retained leaves. The exact recurrence is

$$\mathcal R(1)=\{0,1\},\quad \mathcal R(A+B)=\mathcal R(A)+\mathcal R(B),\quad \mathcal R(AB)=\mathcal R(A)\mathcal R(B),$$

where operations on sets denote all pairwise sums or products. In particular $0,V(T)\in\mathcal R(T)$, and $V(T)$ is its maximum. This invariant differs from signed-evaluation spectra: it describes all values reachable without introducing leaves.

### Theorem 2.1 (complete halving obstruction)

If $T$ is optimal for a least counterexample $N$ and $a\ge1$, then $N/2\notin\mathcal R(T)$.

**Proof.** The known lower bound $C(n)\ge3\log_3 n$ implies that a pure or mixed counterexample has $a\ge10$, so $N/2\ge2$ (or simply check the trivial smaller cases). If deleting $d\ge1$ leaves reaches $N/2$, minimality gives $K-2\le K-s-d$, so $s=d=1$. For one deleted leaf, its monomial incidence count equals the product $M$ of all multiplication-sibling values along the path to the root. This follows from the polynomial being affine in the variable, with coefficient $M$. The deletion removes exactly $M=N/2$ monomials. All multiplication siblings are therefore smaller smooth values (pure powers of two in the pure case), and by minimality their total cost is $K-2$. The deleted leaf costs one and the additive root contributes at least one further leaf in its opposite subtree. These disjoint regions imply $L(T)\ge K$, contradiction. ∎

## 3. Exact finite experiment and missing-half example

An unrestricted conjecture that every power-of-two expression admits a halving restriction is false. At 13 leaves,

$$64=1+3\cdot3\cdot(1+2\cdot3).$$

The factors $3,3,1+2\cdot3$ have spectra $\{0,1,2,3\},\{0,1,2,3\},\{0,1,\ldots,7\}$, respectively. If the outer singleton is retained, reaching 32 would require the product 31, prime and greater than every factor. If it is deleted, the largest dyadic factor values are $2,2,4$, with product 16. The complete spectrum is

```
0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,
24,25,27,28,29,30,31,36,37,42,43,45,46,54,55,63,64
```

In particular this expression exceeds the canonical cost 12; it is not a counterexample to integer complexity.

**Reproduced enumeration.** Group distinct spectra by exact leaf count. Generate both operations over every split and every pair of child spectra, deduplicating by immutable sets. This covers all binary trees by structural induction; using unordered split sizes is valid by commutativity. The following counts were recomputed during compilation:

| Leaves | Distinct spectra | Dyadic maxima missing their half |
|---:|---:|---|
|1|1|none (ignore 1)|
|2|2|none|
|3|3|none|
|4|5|none|
|5|7|none|
|6|12|none|
|7|19|none|
|8|32|none|
|9|54|none|
|10|94|none|
|11|164|none|
|12|300|none|
|13|547|64|

Reproduction code (Python 3, standard library only):

```python
S = [set() for _ in range(14)]
S[1].add(frozenset((0, 1)))
for n in range(2, 14):
    for i in range(1, n//2 + 1):
        for A in S[i]:
            for B in S[n-i]:
                S[n].add(frozenset(x+y for x in A for y in B))
                S[n].add(frozenset(x*y for x in A for y in B))
    hits = sorted({max(A) for A in S[n]
                   if max(A)>1 and max(A)&(max(A)-1)==0
                   and max(A)//2 not in A})
    print(n, len(S[n]), hits)
```

## 4. Complementary restrictions and independent deletions

A leaf collection $D$ is independent if no monomial contains two of its leaves; equivalently every pair has additive lowest common ancestor.

**Theorem 4.1.** If deleting an independent set $D$ leaves value $R$, then $N-R$ is also in $\mathcal R(T)$.

**Proof.** At a sum the removed monomial counts partition between children and the complementary restrictions add. At a product $AB$, independence forces every deleted leaf to lie on one side, say $A$; otherwise a monomial from each side combines to contain two deleted leaves. If the new value of $A$ is $A'$, then the removed value is $(A-A')B$, a restriction by induction. Empty deletion sets and leaves satisfy the claim directly. ∎

For a mixed least counterexample, if $q\in\{2,3,4,9\}$ divides $N$, an independent deletion cannot leave $N/q$. For $q=2$ use Theorem 2.1. Otherwise the complementary value is respectively $2N/3,3N/4,8N/9$, of canonical complexity $K-1,K-1,K$ by minimality. Any positive proper restriction has cost at most $K-s-1\le K-2$, contradiction. The complement is proper because $0<N/q<N$.

### Intermediate classification: ternary two-site descent

Before the stronger general theorem below, the only conceivable Boolean restriction to $N/3\ge2$ was $s=1$ with exactly two deleted leaves: minimality yields $s+d\le3$ and independent deletions are excluded. The leaves must be compatible, hence their common ancestor is multiplication, and both must lie in the larger root summand (otherwise they remove at most $N/2$, or are independent across the root). If the multiplication children have values $X,Y$ and leaf sensitivities $u,v$, and the ancestor has multiplicative context $M$, then

$$M(uY+vX-uv)=2N/3.$$

All multiplication siblings above that ancestor are smooth, since their product divides $2N/3$. This classification is retained for historical context but the entire case is ruled out by Theorem 7.1 below.

## 5. Transversals and the universal subset-sum gap

A transversal $I$ is a leaf set meeting each monomial exactly once. At a sum combine transversals of both children; at a product choose a transversal of either child. These rules give all transversals, by independence and coverage. For $i\in I$, let $w_i$ be the number of monomials containing $i$. The incidence classes partition the monomial family, so

$$\sum_{i\in I}w_i=N.$$

Selecting any subset of these classes is realized by zeroing its complement in $I$. The weights also equal the multiplicative contexts of the corresponding leaves. Let $g=\gcd_{i\in I}w_i$ and sort $u_i=w_i/g$ increasingly. The standard completeness condition $u_1=1$ and $u_j\le1+\sum_{i<j}u_i$ guarantees all integer subset sums from zero to $N/g$: prove inductively that the new interval overlaps or abuts the old one.

**Theorem 5.1 (universal transversal gap).** Every transversal of a least counterexample satisfies

$$\exists j:\quad u_j>1+\sum_{i<j}u_i.$$

**Proof.** The root is additive, so any transversal has at least two leaves, and the smooth integer $N/g$ is at least two. If the completeness condition held, an even normalized total would permit a subset of value $N/2$; if odd, it is divisible by three and a subset of value $N/3$ is reachable by independent deletion. Both are forbidden. In the pure case $N/g$ is necessarily even. ∎

The theorem is simultaneous over all transversals, not just one partition. A possible strategy is to charge gaps to structural defect, taking care not to double-count overlapping transversals.

## 6. Restriction-efficiency inequality

Put $q=3/2$, $\tau=\log q$, $\gamma=\log(9/8)$ (natural logarithms). For a positive Boolean restriction to $R\ge2$, fully simplify zeros and multiplication by one to get $L'$ leaves, and let $d=L-L'$ be the total leaf saving, including simplification.

**Theorem 6.1.** Every expression, optimal or not, satisfies

$$N/R\le q^d,\qquad d\ge\lceil\log_q(N/R)\rceil.$$

The constant is sharp by restricting $3^t$ to $2^t$ with $t$ deleted leaves.

**Proof.** For an original subtree with cost $c\ge1$ and value $X$, the elementary growth bound gives $X\le q^c$ and $(X+1)/2\le q^{c-1}$. Here one can use the sharper inequalities in section 8 and check $c=1,2$ directly. Also $1+X/2\le q^c$. Simplify a subtree restricted to one to a single leaf; a subtree restricted to zero contributes no leaves.

Induct at gates whose restricted result is at least two. At multiplication, a child remaining at least two is handled by induction, and a child becoming one is eliminated, charging all its original $c$ leaves and ratio $X\le q^c$. Ratios multiply and savings add.

At addition with both restricted children positive, change the children sequentially, keeping the other at some positive value $Z$. A change $X\to Y\ge2$ has ratio $(X+Z)/(Y+Z)\le X/Y$ and is covered by induction. A change to one has ratio at most $(X+1)/2\le q^{c-1}$. If one child becomes zero, first restrict the surviving child (whose final value is at least two) while the other remains positive. Then delete the zeroed child at ratio $1+X/Y\le1+X/2\le q^c$. Each stage pays for its own saved leaves; multiplication of the ratios gives the result. ∎

## 7. Global smooth-descent exclusion

**Theorem 7.1.** For a least mixed counterexample of saving $s$, if a Boolean restriction reaches $R=N/(2^i3^j)\ge2$, with $0\le i\le a$, $0\le j\le b$, $i+j>0$, then

$$i+j\ge h_s:=\left\lceil s\frac{\log(3/2)}{\log(9/8)}\right\rceil.$$

For the pure case take $j=0$.

**Proof.** Minimality gives $C(R)=K-2i-3j$, hence $d\le2i+3j-s$. Combine with Theorem 6.1:

$$2^i3^j\le(3/2)^{2i+3j-s}.$$

Since $(3/2)^2/2=(3/2)^3/3=9/8$, rearrangement yields $(3/2)^s\le(9/8)^{i+j}$. ∎

The coefficient is approximately 3.442474596. For savings 1,2,3,4,5 the thresholds are 4,7,11,14,18. At saving at least one, all divisors $2,3,4,6,8,9,12,18,27$ are forbidden when they divide $N$ and the quotient is at least two. In particular ternary descent is impossible even for dependent edits; the two-site classification of section 4 is superseded. For a pure least counterexample the forbidden divisors include $2,4,8$.

This is a restriction on reachable smooth values, not a theorem guaranteeing that any such value is reachable.

## 8. Quantitative stability and near-equality rigidity

Define the efficiency loss

$$\mathcal E=d\tau-\log(N/R)\ge0.$$

We now prove the rigidity statement with the minor boundary cases made explicit. The original tree is assumed optimal.

### 8.1 Local numerical bounds

For any subtree costing $c\ge2$ and value $X$, the maximum-product growth bound gives

$$X\le(8/9)q^c.$$

To see this, the maximum achievable value at cost $c$ is the maximum product of positive integer parts summing to $c$. Addition above multiplication can be rotated via $AB+C\le A(B+C)$, eventually producing a product of sums of ones; conversely all such products are legal. For $c\ge2$ an extremal partition consists of twos and threes (split any part at least five, replace four by two twos, and replace three twos by two threes). Each part $2$ or $3$ has ratio $X/q^c=8/9$; a nonempty product gives the inequality. The cost-one case is $X=1$. Consequently

$$ (X+1)/2\le(8/9)q^{c-1}\quad(c\ge3),\qquad 1+X/2\le(8/9)q^c\quad(c\ge2).$$

Both follow by substituting the first bound and using $q^{c-1}\ge9/4$ or $q^c\ge9/4$, respectively. For $c=2$ we have $(X+1)/2\le q$. These also prove the unsharpened numerical bounds of section 6, including the direct $c=1$ cases.

### 8.2 Rigidity theorem

**Theorem 8.1.** If $\mathcal E<\gamma$, then after simplification the restricted tree is obtained by changing exactly $d$ pairwise disjoint optimal value-three subtrees into value-two subtrees; no other edits are needed. Each such subtree consists of three additive leaves. The claim concerns the actual induced restriction, with the local grouping inherited from the original tree.

**Proof.** Use the sequential charging proof of Theorem 6.1. Every stage has nonnegative loss, and losses add. For a child remaining at least two, its own loss cannot decrease when its ratio is diluted by an additive sibling, so any child with loss at least $\gamma$ forces the same at the root.

At a product, an eliminated factor originally has $c\ge2$ (optimality excludes factors of one). Its loss is at least $\gamma$ by section 8.1, so none can be eliminated. Surviving child edits satisfy the theorem by induction.

At an addition, consider the stages when both children stay positive. A child becoming one with $c\ge3$ loses at least $\gamma$. If $c=2$, optimality gives $X=2$. With a sibling of value $Z\ge2$, its ratio is at most $4/3=q(8/9)$, again losing at least $\gamma$. The only remaining case is $Z=1$, in which the entire local sum changes $3\to2$. The sibling must have been one originally: if it had already changed to one from at least two, that earlier change, made in the presence of the original value-two child, would have incurred loss at least $\gamma$. A cost-one child remaining one is unchanged. All other positive edits are inside surviving children and satisfy the induction hypothesis.

If one additive child becomes zero, first restrict the surviving child to $Y\ge2$, then delete the other. A deleted subtree of cost $c\ge2$ incurs loss at least $\gamma$ by section 8.1. If $c=1$, its deletion has ratio $1+1/Y$ and loss at least $\gamma$ when $Y\ge3$. It remains to handle $Y=2$. If the surviving child originally had value $X>2$ and its own leaf saving is $e\ge1$, its preceding change in the presence of the singleton had ratio $(X+1)/3\le(2q^e+1)/3\le(8/9)q^e$; the last inequality follows from $q^e\ge3/2$. This again incurs loss at least $\gamma$. Thus the surviving child must originally have value two and remain unchanged. The whole local sum changes $3\to2$. These are precisely the permitted local modifications; each saves one leaf, and the induction makes the marked subtrees disjoint. ∎

Examples of configurations excluded below the gap include $4\to3$ (loss $\gamma$), removal of a value-two multiplicative factor (loss $\gamma$), removal of a larger additive branch (loss at least $\gamma$), or two edited additive children both remaining at least two (loss at least $\tau$: the combined ratio is at most the larger child ratio, but the savings add). Edits of compatible ternary blocks embedded in additions need not attain equality, because surrounding additive branches dilute their effect.

## 9. First admissible exponent layer

At the first possible layer $i+j=h_s$ of Theorem 7.1, the loss satisfies

$$0\le\mathcal E\le h_s\gamma-s\tau<\gamma.$$

Hence Theorem 8.1 applies. Moreover $d=2i+3j-s$: a deficit of even one relative to this maximum would decrease the upper bound by $\tau>\gamma$, yielding negative loss. The restricted tree therefore has exactly canonical complexity for the smaller smooth value and is optimal. Thus every such restriction is made entirely of disjoint $3\to2$ changes, in the following fixed number:

| Divisor at $s=1$ | Number of marked ternary blocks $d$ |
|---:|---:|
|16|7|
|24|8|
|36|9|
|54|10|
|81|11|

The conclusions are conditional on the existence of a restriction at this first admissible layer; no existence is asserted.

## 10. Monomial concentration and entropy connection

Contract the $d$ disjoint marked ternary blocks to variables $z_1,\ldots,z_d$. Evaluate all other leaves at one, giving a positive multilinear polynomial $P$ (now coefficients may exceed one after contraction/evaluation). Then $P(3,\ldots,3)=N$ and $P(2,\ldots,2)=R$. Sample monomials with probability proportional to their contributions at the all-three point. Let $J$ count the marked variables in the sampled monomial. We have the exact identity

$$R/N=\mathbb E[(2/3)^J],\qquad \mathbb E[(3/2)^{d-J}]=e^{\mathcal E}.$$

Since $q^{d-J}\ge1$ always and is at least $3/2$ when $J<d$,

$$\Pr(J=d)\ge3-2e^{\mathcal E}.$$

At the first layer, $e^{\mathcal E}<9/8$, so $\Pr(J=d)>3/4$. At saving one the exact first-layer value is $e^{\mathcal E}=(9/8)^4/(3/2)=2187/2048$, yielding

$$\Pr(J=d)\ge 885/1024=0.8642578125.$$

Thus at least 86.4258% of original monomial mass visits all marked blocks, and at most 13.5742% misses any. In particular a monomial visits all marked blocks, so their roots are pairwise compatible (multiplicative lowest common ancestors). All marked blocks lie within the same root summand because the root is additive; the mass bound also implies this is the larger summand. This ties the efficiency loss to a joint-incidence distribution rather than only to an additive budget.

## 11. Extremal problems and next steps

For $a\ge1$ define

$$\mu(a)=\min\{L(T):V(T)=2^a,\ 2^{a-1}\notin\mathcal R(T)\},$$

with minimum infinity for the empty class. Enumeration proves $\mu(6)=13$ and that no missing-half dyadic expression of any exponent exists through 12 leaves. A universal bound $\mu(a)\ge2a$ would prove the dyadic conjecture by Theorem 2.1 and least-counterexample reasoning. The stronger conjecture $\mu(a)\ge2a+1$ would also force every optimal dyadic expression to admit a halving restriction. Neither is proved. One may generalize to mixed smooth targets and exclusion of all quotients in the first forbidden layers.

Research directions, not established claims:

1. Assign a complexity charge to transversal gaps, controlling overlap across transversals, and combine with the project's defect budget $\delta(N)=(2-3\log_3 2)a-s$.
2. Establish existence of a Boolean restriction to a smooth quotient in the forbidden exponent-distance region; alternatively exclude first-admissible-layer configurations using ternary-block compatibility, arithmetic and optimality.
3. Use the exact joint monomial moment to derive stronger structural constraints on missed marked blocks, perhaps through antichains or incidence partitions. Compare it to existing entropy, signed-code and affine-context invariants without conflating their measures.
4. For computations, use spectra (or truncated target-aware bitsets) as dynamic-programming states; finite evidence must not be confused with an unrestricted theorem. Compare minimum costs for missing smooth targets and track both explicit deletions and simplification savings.

## 12. Status and scope

| Result | Status |
|---|---|
|Set-system/cograph model and Boolean spectrum recurrence|Proved elementary identities|
|Complete multisite halving obstruction|Proved|
|Independent complementary restriction|Proved|
|Four forbidden independent partitions|Proved for mixed minimality|
|Two-site ternary necessary classification|Proved, superseded by general exclusion|
|Universal transversal gap|Proved|
|First missing-half example at 13 leaves, maximum 64|Reproduced exact finite enumeration|
|Universal sharp restriction efficiency|Proved|
|Smooth exponent-distance threshold|Proved|
|Near-equality rigidity below $\log(9/8)$|Proved with explicit boundary cases|
|First admissible layer and optimal restricted tree|Proved conditional on reachability|
|Joint monomial concentration and compatibility|Proved conditional on first-layer reachability|
|Global lower bound on $\mu(a)$ / existence of forbidden descent|Open|
|Full dyadic and mixed conjectures|Open|

This compilation replaces the chat's preliminary rigidity sketch with a detailed case analysis. The example spectrum, enumeration counts and numerical constants were checked again. It preserves the mathematical content of both research rounds, including the superseded intermediate result, but is not a verbatim chat export. No independent audit of the project's large certificate runs or literature novelty was performed.
