# Inverse carry forests and unimodular exponent-anchor certificates

Research continuation — December 12, 2026 (Chicago)

Scope: symbolic certificate design, not a numerical frontier search. No new exponent bound, implementation benchmark, or publication priority is claimed. This note builds on `scale-potential-and-lifted-box-certificates.md` and the project's affine, carrying, and low-defect catalogue research. The project reports equality through 140 and a lower bound 273 at 141; neither was replayed here.

## 1. Setup and distinction from earlier work

A positive integer polynomial F in d variables is specialized at x_i=3^{e_i}, e_i nonnegative integers, with supplied formula cost c+3 sum e_i. The problem is to exclude F(3^e)=N within a budget L. A complete low-defect catalogue makes this a sufficient family of obligations: use a catalogue that covers every optimal expression under the target defect bound with its optimal cost. A mere list of examples does not give coverage. The method also works for other polynomial grammars, but the basis theorem in Section 3 uses a particular recursive grammar.

Background: Harry Altman, *Integer Complexity: Representing Numbers of Bounded Defect*, https://arxiv.org/abs/1603.06122 (2016); Altman's thesis, https://deepblue.lib.umich.edu/handle/2027.42/108986, develops the known rooted-tree and nesting-order interpretation of low-defect expressions. We do not claim the nesting order or the general digit-sum identity is new. The development here combines inverse carry forests, path-monomial anchors, minimum completion charges, and a budget relaxation into a certificate format. Literature search was selective, not a priority audit.

Project sources: `scale-potential-and-lifted-box-certificates.md` (https://drive.google.com/file/d/1lLtsv1uSKWSxTWoGLrT54kKvibGmaYbF/view), `General-tree-geometry-and-carrying.md` (https://drive.google.com/file/d/1MsEERa4N_2V1OZ1nNlOY2if6MGXi8Ffw/view), `affine-cut-width-and-ternary-precision.md`, `contextual-carry-and-multipartition-audit-2026-12-12.md`, and the earlier DAG notes. The existing binary carry bound controls valuation through total carries; this note uses the whole target digit support to constrain every template variable.

## 2. Exact carry-forest correspondence (any base b >= 2)

Write F=sum_alpha c_alpha X^alpha, with all c_alpha>0. Expand each c_alpha in base b, treating a digit of size d as d individually labeled tokens. Let W=sum_alpha s_b(c_alpha) be the total number of tokens. A token indexed by (alpha,j,h), where j is a coefficient digit position and h labels multiplicity, has exponent q=alpha dot e+j under specialization X_i=b^{e_i}.

**Theorem 1.** If F(b^e)=N, there exists a forest of full b-ary rooted trees with one root at each token of the canonical base-b expansion of N (digit multiplicities included). Leaves biject with the W labeled input tokens; a leaf at depth r under a root at exponent p must have exponent p-r. Conversely, any such forest with all these exponent identities certifies equality.

Proof. Repeatedly replace b tokens at exponent j by a token at j+1; remember the b tokens as children of the newly created token. Each operation decreases token count by b-1. The process terminates with at most b-1 tokens at each exponent, hence the canonical digit expansion by uniqueness. Reversing gives the forest. Conversely each internal node has exactly b children whose values sum to its value, so the entire forest preserves the sum. QED.

The number of internal nodes is exactly T=(W-s_b(N))/(b-1). If this is negative or not integral, reject. Every input token satisfies q in D={p-r : p a nonzero target digit position, 0<=r<=min(T,p)}. This union of closed integer intervals is bounded by the target's digit support, not by an arbitrary exponent cap. Every path has length at most T. For each monomial alpha and coefficient digit offset j, alpha dot e belongs to D-j; intersect over all nonzero coefficient digit offsets. If the intersection is empty, reject the template. The size of D is at most s_b(N)(T+1), potentially much smaller than the full interval, though not universally so.

The constant token (if present) already supplies an obstruction when its fixed exponent lies outside D. At T=0 every input token matches a target token at the same position, including multiplicities. The generic depth bound alone is only necessary, not sufficient.

## 3. Unimodular monomial anchors for low-defect grammar

Consider the grammar: positive constant; product of disjoint-variable polynomials; F*x+c with a fresh variable x and positive integer c. Optionally augment by one fresh outer multiplier y. Each unaugmented polynomial has a positive constant coefficient. Construct a forest on its variables: a constant contributes no vertices; disjoint products take forest union; adjoining x makes x the parent of all current roots. Augmentation by y similarly adds a universal root but without adding a constant.

**Theorem 2 (path basis).** For each variable i, its root-to-i path indicator v_i is a monomial support in the polynomial. These d vectors form a unimodular basis of Z^d. For the augmented case include the path consisting solely of y.

Proof by grammar induction. In a product, select the relevant path monomial from its own factor and the positive constant monomials in other factors. In F*x+c, the constant monomial of F gives x alone; each old path is extended by x. In the augmented case multiply every old monomial by y, and the old constant gives y alone. Positivity prevents cancellation. Order variables with parents before descendants. The matrix of path indicators is triangular with diagonal one (each row contains only its vertex and ancestors); determinant one. QED.

Let t_i=v_i dot e be the path exponent. If parent(i)=j, e_i=t_i-t_j; a forest root uses virtual parent with t_0=0. Thus the reconstruction is integral and unique. Nonnegative exponents are exactly the tree order constraints t_i>=t_parent. The total exponent budget is exactly sum_i(t_i-t_parent). In general polynomial supports of full real rank, one may instead select an independent basis and check integrality using exact rational arithmetic; the path grammar eliminates the determinant denominators. A rank-deficient general template needs additional integer feasibility, so the following exact reconstruction claim is restricted to full rank.

For each selected path monomial with coefficient c_i, define D_i=Z_{>=0} intersect intersection_{j digit of c_i}(D-j). A solution requires t_i in D_i. These domains follow from Theorem 1; no value computation or factorization is involved. For an augmented polynomial, use all coefficient offsets in its selected path monomials; there is no constant monomial in the augmented support.

**Corollary (complete finite inverse search for one template).** Branch only on path levels t_i in D_i, respecting nesting and budget. Reconstruct e by successive differences. Check the exact template equality, or the complete carry-forest equations. This covers every solution, and an accepted equality is exact. Each basis level has at most s_b(N)(T+1) choices, irrespective of the original exponent cap. This is an upper bound on branching, not a promise of speed: W can be exponential in template degree and D may be nearly dense. Unlike a search over all nonnegative e, branch domains are tied to N and can be sharpened independently.

Hand example (not a frontier search): F=(1+x)(1+y), b=3, N=64=2101_3. W=4=s_3(N), so T=0. Input exponent multiset {0,e_x,e_y,e_x+e_y} must equal {0,2,3,3}. Both variables must have exponents >=2, but their sum then exceeds 3. This template is excluded by an ordering inequality, without exponent enumeration. This does not exclude other templates or establish a complexity bound on 64.

## 4. Carry-anchor budget certificates: tree min-plus dual

A cheaper rejection test ignores nonbasis monomial compatibility but retains every path domain and nonnegativity constraint. Let B=floor((L-c)/3) for the ternary grammar (reject immediately if B<0). Define recursively, for every vertex i and possible parent level s,

    M_i(s)= min_{t in D_i, t>=s} [t-s + sum_{j child of i} M_j(t)].

An empty minimum is infinity. For a forest, minimum cost of the relaxation is sum_{roots i} M_i(0). For the augmented universal root use the same rule. Induction proves the formula: once t_i is fixed, child subtrees are independent in the relaxed domain problem. Their costs add because e_i=t_i-s. If the minimum exceeds B, no template solution is possible. The relaxation is exact only for these path-domain and budget constraints, not for the original polynomial equation. The numerical minimum is not evaluated here.

**Dual certificate.** Instead of trusting an optimizer, give any lower-label functions H_i(s) satisfying for all permitted t>=s

    H_i(s) <= t-s + sum_j H_j(t).

For an empty feasible set any finite lower label is valid. Induction implies H_i(s)<=M_i(s), and sum H_i(0)>B is an independently checkable rejection. Only parent levels in the parent's domain (or zero at roots) need be checked. Exact integers suffice. If using compressed piecewise-affine labels, verify these inequalities over all covered integer pairs (s,t); a sufficient checker may subdivide into affine regions and check all vertices of their real polytopes. Do not claim the compressed format efficient until tested. Exact tabulation of M is one witness, but the objective is compact lower labels.

The recurrence has an ordered suffix-min structure: M_i(s)+s=min_{t>=s in D_i} A_i(t), where A_i(t)=t+sum_j M_j(t). Thus it can be represented on sorted domain endpoints by suffix minima and need not enumerate full exponent tuples. This is a proposed algorithmic consequence, not an implemented benchmark. It is compatible with rational defect potentials: use the certified minimum exponent charge to reject a template at the cell's budget, or derive a stronger conditional lower cost if complete template coverage is independently checked.

## 5. Exact local carry-completion charge

The depth domain spends the same global T allowance separately on every token. We can strengthen it by charging the selected leaf positions jointly.

Fix a target digit position p with digit multiplicity g. Suppose selected distinct input tokens have been assigned to those g root trees and specified depths d in [0,p]. Let a_d count selected leaves at depth d. Define r_p=0 and work downward from d=p to 1:

    r_{d-1}=ceil((a_d+r_d)/b).

Then the prescribed depths can be realized by some full b-ary forest with g roots, allowing additional unselected leaves, iff a_0+r_0<=g. If feasible, the minimum number of internal nodes is exactly R_p=sum_{d=0}^{p-1} r_d.

Proof. Let I_d be internal-node count at depth d in any completion. Necessarily b I_{d-1}>=a_d+I_d and a_0+I_0<=g; no internal node can have depth p, since no negative exponent is allowed. Backward induction gives I_d>=r_d. Conversely create precisely r_d internal nodes at each depth and the prescribed leaves; at each depth distribute the r_d+a_d nodes among the b r_{d-1} child slots, filling remaining slots with unselected leaves. At depth zero place a_0+r_0 nodes among the g roots and fill unused roots with leaves. All internal nodes have b children and all depths are legal. This realizes the lower bound. QED.

Apply independently at every target digit position and reject if any root capacity fails or sum_p R_p>T. This remains sound even when only selected basis tokens have root assignments, or when some other tokens are omitted. Full assignments give an exact check: if a completion has <=T nodes and accounts for all W distinct tokens, then their total count W already equals s_b(N)+(b-1)T; therefore any completion must have >=T nodes. Equality follows, leaving no unselected extra leaves. Equivalently one can test the complete forest equations directly. For partial assignments a successful test is only necessary; it does not guarantee the remaining tokens fit.

Strict improvement over independent depth bounds and the elementary Kraft mass test: with one ternary root p>=2 and global T=2, prescribe four distinct selected leaves all at depth two. Each depth is individually allowed, and their total normalized mass 4/9 is <=1. But r_1=ceil(4/3)=2, r_0=ceil(2/3)=1, so the minimum internal-node count is 3>T. One local certificate rejects the whole partial assignment. A full forest with T=2 has only five leaves and at most three at depth two. This is a hand proof example, not a numerical experiment.

For fixed levels t_i, a token with exponent q can be assigned only to p in P(N) with 0<=p-q<=T. One can branch on these roots, using the minimum completion charges monotonically: adding more assigned tokens cannot decrease a_d or any r_d. Thus a failing partial assignment closes every extension. Multiple target digits at the same position are aggregated in g, so there is no arbitrary labeling permutation of identical roots. It is not necessary to enumerate full carry-tree shapes.

## 6. Joint certificate architecture and independence from factorization

A complete proof for C(N)>L can be structured as follows:

1. Use an independently established complete budget/defect catalogue (with correct constructive cost labels) to cover every hypothetical optimal expression within L. For a least dyadic failure use smaller-power anchors only where needed; no circular target premise. For additive-root obligations one must use a complete root-specific cover or unrestricted coverage; do not treat unrestricted complexity labels as root-specific upper bounds.
2. For each template use digit-mass congruence, target-support domains, and tree min-plus lower labels. Reject if the budget cannot meet the path restrictions.
3. For surviving template domains, split into disjoint exhaustive subdomains on path levels or root assignments. Use carry-completion charges, linear/order budget inequalities, prior lifted-box congruences, or the exact evaluation identity at fully determined path levels. All rejection rules are necessary conditions with exact arithmetic.
4. The checker verifies all catalogue cases and all branch covers, with no unresolved leaves. If the cover has a valid specialization with budget L, it is a genuine constructive witness. An incomplete cover or unfinished branch proves only the individual exclusions, not the target lower bound.

For the pure frontier N=2^k, the available defect is <=2k-1-3log_3 N; the complete catalogue may grow rapidly with k. This architecture is therefore attractive first for low-defect obligations within existing DAGs (especially expensive factorization nodes), rather than claiming immediate whole-frontier scalability. It uses only target digits and grammar structure, not primality of N or its residuals. It also applies to targets 2^a3^b: shifts by b translate the canonical ternary digit positions, preserving their multiplicities and T for fixed F. In the augmented grammar y, the outer exponent t_y is a translation variable; the other e_i are level differences. Large b alone does not increase the cardinality bound on basis domains for a fixed template. This is a translation-invariance of the inverse-domain bound, not a new all-b mixed-power theorem; boundary constraints and budget still matter.

## 7. Open mathematical problems

- Control W by the supplied defect and grammar architecture. A product of independent binomials can have 2^d tokens, so no unconditional polynomial dependence on d is asserted. Exploit coefficient aggregation, factorized support, and exact minimum completion bounds before expanding every monomial.
- Seek dual certificates that combine root-assignment capacities with the min-plus tree budget directly, rather than branching on each root. A failed relaxation is sound; a passing relaxation is not a witness.
- Integrate with the prior scale-sensitive potential: use inverse-carry proof shards to certify difficult incoming transition families or strengthen low-defect catalogue absence rules. Compare proof size, discovery and verification cost only after implementing and testing.
- Audit completeness and root-cost semantics of the existing catalogue before applying this certificate to a frontier bound. No claim is made that these techniques already settle any unresolved exponent or are novel across all prior work.

No direct integer-complexity enumeration, frontier run, or automated benchmark was performed in this continuation. The theorems and two small examples are symbolic.
