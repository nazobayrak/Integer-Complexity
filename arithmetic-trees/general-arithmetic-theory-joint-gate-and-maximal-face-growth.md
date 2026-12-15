# Exact joint growth with fixed gate counts and a maximal independent set

Sharp three-resource envelope

Let T be a positive read-once arithmetic formula using L literal ones, with p=1+(number of multiplication gates). In its cograph put a join at every addition and a disjoint union at every multiplication. Fix an actual maximal independent set S of size s, not necessarily smallest or largest. Let E(l,k) be the balanced-product maximum at fixed l,k from the earlier lane note. Then the exact maximum of T(1), conditional on (L,p,s), is the maximum of ∏W(r_i,k_i) over s pieces with Σr_i=L and Σk_i=p. A singleton witness piece has W(1,1)=1. For r≥2 and 1≤k≤r−1, W(r,k)=1+E(r−1,k). Other pieces are infeasible.

The joint result is not obtained by merely taking the smaller of the previously known p-only and s-only bounds. There is also an exact version forbidding every multiplication by one: outside the lone-leaf case, forbid singleton witness pieces; allow (r,k)=(2,1), and otherwise require r−1≥2k. Use the same W for all remaining pieces. This uses the exact growth correction established in the previous lane note.

Labelled domination proof

Label each leaf by a separate x_v and substitute x_v=1+y_v. Inductively dominate the formula coefficientwise by a product with one piece per witness vertex v. Each piece is x_v alone or x_v+P_v, where P_v is a product of sums of disjoint nonwitness leaves. Every nonwitness leaf occurs in precisely one inner block, and the product retains the prescribed p.

At a leaf the assertion is immediate. At multiplication a maximal independent set is a union of maximal independent sets in both children, so concatenate the two collections; the p-counts add. In the unit-free case neither child is a lone leaf. At addition the whole witness lies in one child A and is maximal there. Replace any one witness piece x_v+P_v of A (possibly a singleton) by x_v+(P_v+B), where B uses all leaves in the other child and P_v is omitted if absent. This increases the product by B times the other pieces, which coefficientwise dominates B after the substitution because each other piece has constant term at least one. Then apply the earlier block-sum normalization to the new inner expression. For a nonsingleton piece the inner p-count equals its piece p-count; inserting B by addition therefore changes the global p-count to p_A+p_B−1, as needed. A singleton becomes x_v+B with piece count p_B and gives the same total rule. This replacement creates no unit products if the original has none, and the inner block normalization can preserve that. No singleton witness piece remains once the original unit-free tree is nontrivial.

Conversely, every feasible multiset of pieces has a realization: take x_v plus a balanced product of inner block sums, or the permitted singleton, and multiply the pieces. Choosing the marked literal in each piece gives a maximal independent set of size s. Thus the coefficientwise lemma proves the upper bound and the construction attains it. Related prior results fix just p or just s; they are not combined numerically but via an explicit normalization.

Exact feasibility and independent checks

Unrestricted feasibility is 1≤s≤p≤L, with p=L permitted only if s=p. In the unit-free version (besides the lone leaf), s≤p and L≥2p+[s<p]. Indeed each piece of count k uses at least 2k leaves, and k>1 forces at least one extra leaf. If s<p, put all p−s extra counts into one piece with 2k+1 leaves, use 2-leaf pieces elsewhere, and place any excess leaves in one inner block. If s=p, start with s two-leaf pieces.

Exact recurrence over original root splits checked 9,455 triples with 1≤L≤30, 1≤p,s≤L in each convention. Seed (1,1,1) with value 1. At products add both p and s; at sums use p_A+p_B−1 and either child’s witness size. Use only positive states and, in the unit-free case, multiply only two nonunits. Compare the result to a separate product-of-pieces DP over (L,p,s). All 18,910 checks matched, including infeasible profiles. Among the positive states, the joint maximum was strictly below min(p-only,s-only) for 1,806 of 4,525 unrestricted states and 791 of 1,136 unit-free states.

A small unit-free example is L=7,p=3,s=1: the sharp joint maximum is 9, witnessed by 1+2·2·2. The gate-only maximum is 12; the witness-only maximum is 10. Thus target 10 is excluded by these resources together even though both marginal tests accept it.

Scope: this is a bound on formulas conditioned on an actual witness, not a proof about a target integer’s optimal formula unless the resources are independently justified. It does not identify s with the project’s minimum ternary-link face size τ. If either resource is completely free, maximizing over it recovers the corresponding marginal envelope; no solver speedup is claimed. Next: apply it to actual residual skeletons with a witnessed maximal face and provable multiplication-count restrictions from their projected graph, rather than assume those restrictions from the target.

## Canonical growth-envelope reading order

| Constraint | Exact result and proof |
|---|---|
| Fixed leaf and gate counts | [Balanced block normalization](general-arithmetic-theory-sharp-growth-by-gate-count.md), including coefficientwise derivative domination. |
| Additive root and minimum operand h | [Sharp additive-root envelope](general-arithmetic-theory-sharp-additive-root-bound-with-gate-counts.md), discrete-convex endpoint scan. |
| Exclude multiplication by one at an additive root | [Unit-product correction](general-arithmetic-theory-eliminating-unit-products-in-gate-signatures.md), exact feasibility and unchanged positive maximum on feasible profiles. |
| Fix actual maximal independent set size s as well as gate counts | This note; the earlier normalization is refined to one piece per witness vertex. |
| Fix s but free the gate counts | [Residual skeleton XXXII, §3](../integer-complexity/residual-skeleton-xxxii.md#3-sharp-coefficient-mass-bound-at-fixed-witness-size): maximize each inner block product over its free gate count. The projection and ternary coefficient-mass sieve are distinct results retained there. |
| Impose a residue as well | [Exact residue-face recurrence](../intersections/residue-face-envelope.md), with g=p−1. The modulus-one state equals this envelope in the unrestricted convention. Balanced normalization does not preserve residues or exact output. |

These results concern literal-one trees and fixed displayed resources, not arbitrary weighted labels. No target exclusion follows without justified constraints on its resources. Each historical independent check remains in its original note. The [complementary maximal-clique convention](https://11011110.github.io/blog/2026/07/19/integer-complexity-cographs.html) exchanges join and disjoint union.
