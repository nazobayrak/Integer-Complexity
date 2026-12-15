# Signed contextual increment spectra, bounded carry propagation, and an unbounded averaging improvement

— Integer Complexity Research. Proven constructive results, explicit counterexample to bounded loss of the previous one-level carry accounting, and finite regression. No new exponent certificate, general power conjecture proof, or literature-priority claim.

## 1. Synchronization and scope

Read the latest hierarchical carry-credit note (Drive `1MRjXeSBJOYP9krOPlYzziE2QNVmKSss-`), and searched the unified descent, multifactor descent, hard-halving, central-gap, and affine-width notes for overlapping rounded-division and local-edit results. The earlier path-only mixed-radix minimization and whole-tree reachability are related: the former does not model transfers between two boundary paths, and the latter may enumerate values all the way up to the target. The new result is a constant-radius signed profile with rigorous closure under arbitrarily long normalized carry chains, plus a family showing that one-level credits can lose a linearly growing amount even *on average*. The fixed-tree profile does not retain the earlier three-coordinate cut optimizer; its cross-context interactions require additional data. No claim of exhaustive nonredundancy against the entire archive is made.

Internal dependencies:
- [Digit-sensitive contextual averaging](../contextual-descent/digit-sensitive-contextual-averaging.md)
- [Hierarchical contextual carry credits](../mixed-powers/hierarchical-contextual-carry-credits.md)
- [Unified descent](../contextual-descent/unified-descent-and-contextual-complexity.md)
- [Central gaps and carrier mass](../contextual-descent/central-gap-carrier-mass-continuation.md)
- [DAG v28 consolidated audit](https://drive.google.com/file/d/1IobZald_cW50GkiRsnlqrLe5Z37gwym3/view)

The Drive archive's reported pure equality through exponent 140 and open exponent 141 are not independently replayed. This note develops the constructive theory for arbitrary positive integer endpoints, with dyadic and mixed anchor applications conditional on the known lower-exponent equalities.

## 2. Signed incremental profiles

Fix a reduced positive read-once expression T, a complete affine cut, and a cyclic window of integral length 1<=H<N=V(T). As in the preceding notes, reconstruct the window by greedy fragment insertions. At most two boundary fragments are partial, and interior marked leaves are intact. At each active product node j, the frozen sibling has value b>=2 and displayed cost tau. The baseline local value is

    v_j = b v_child + a_j,   0<=a_j<=2b-2,

where a_j is the sum of the at most two inserted digits. At a sum v_j=v_left+v_right, and an active leaf has baseline value zero or one. Baseline zero values are virtual, never literal zeros in a final positive formula. In the following calculations an expression of value zero is represented by the empty expression of cost zero, and multiplication by a value-one expression can be omitted. All frozen copies are paid separately.

Let U(n) be any supplied constructive price for positive n, with an actual positive formula of at most U(n) leaves, U(0)=0,U(1)=1; exact C_0 may be used when available. For a fixed integer radius R>=0 define F_j(r), -R<=r<=R, to be the least accounting cost in the following finite grammar for an edited local expression of value v_j+r. Infeasible states are +infinity. Use V=v_j+r>=0 and allow free deletion when V=0. The profile records upper bounds on C(V), not lower bounds. All prices can be computed with arbitrary precision integers.

**Theorem 1 (signed Bellman recurrence).** Let G_j denote the structural stage at node j. For leaves, G_j(r)=U(v_j+r). For addition,

    G_j(r)=min_{p+q=r, |p|,|q|<=R} [F_left(p)+F_right(q)].           (1)

For a frozen multiplication set y=v_child and a=a_j. Put

    M_b(z,F)=0 if z=0;
             tau if z=1;
             tau+F if z>=2.

Then

    G_j(r)=min_{|p|<=R, y+p>=0, a+r-bp>=0}
           [M_b(y+p,F_child(p)) + U(a+r-bp)].                      (2)

Only feasible child states may be used. At every node replace G_j(-v_j) by zero if this is an in-band state. Finally allow a nonnegative correction appended at this node:

    F_j(r)=min(G_j(r), min_{-R<=z<r} [F_j(z)+U(r-z)]).               (3)

Evaluate (3) in increasing r. An impossible negative target remains infeasible. If U is subadditive on [0,2R], this equals a single append to a structural-stage state, which is the implementation used for the small exact prices in the checker. Otherwise use the acyclic recurrence (3). At leaves this final stage is optional but sound; at products it permits the old strategy of appending an increment without changing deeper digits.

Proof: any candidate for (1) combines two positive formulas or empties. For (2), b(y+p)+(a+r-bp)=v_j+r, and the residual is nonnegative; a negative p is not subtraction but replacement by a separately reconstructed smaller nonnegative child. If y+p=0 the multiplier vanishes; if y+p=1 the child expression vanishes from the product. Formula (3) appends a positive formula and has no cyclic dependency. Conversely each allowed grammar construction ends with its chosen structural rule followed by zero or more nonnegative appends; induction on the tree and then on r proves exact minimization of this specified accounting grammar. Backpointers yield a positive witness after removing formal zeros and units. This does NOT minimize over all conceivable positive formulas or claim that F_j(r) equals C(v_j+r).

With precomputed baseline values and frozen factor costs, the number of transitions is O(L R^2), L the number of original leaves (use O(L(R+1)^2) at R=0). Residual price arguments are at most 2b-2+(b+1)R at a product, at most 2R for append, and at most R+1 at a leaf. These are bounds on argument sizes, not an efficient exact integer-complexity oracle. A certified binary upper construction is safe for large arguments. Bit complexity and cost of obtaining U are separate. Memory O(L(R+1)) for costs and witnesses represented by backpointers. Full witness materialization can be larger.

### Domination of one-level credits and marginal cost transport

For exact prices, F_j^R(r) is nonincreasing in the available radius for states in the smaller band. The append recurrence gives F_j(r+1)<=F_j(r)+1 whenever both offsets are in band and the latter is feasible. The increment spectrum can be zero or negative; one must not charge a universal one leaf lower bound for an increment.

**Corollary 1.** For R>=1, F_root(0) is at most the preceding hierarchical one-level carry accounting for this window. Induct bottom-up. At a product the merged option p=0 has the old merged residue price. If the old rule uses a paid carry, the choice p=1 in (2), followed by a residual a-b, has child cost at most F_child(0)+1 by (3); no extra factor cost is needed, and simplification may improve it further. A child initially zero may also be activated, but its multiplier must then be paid (unless its value is eliminated in a legitimate unit simplification). The recurrence explicitly does so. Sum and leaf cases are immediate. R=0 alone is not guaranteed to dominate the previous carry rule.

More generally let d_+=F_child(1)-F_child(0) and d_-=F_child(-1)-F_child(0), for finite states. If y>=2, a>=b, the extra improvement at the product over its merged structural option using F_child(0) is at least max(0,U(a)-U(a-b)-d_+). If y>=2, borrowing p=-1 instead gives at least max(0,U(a)-U(a+b)-d_-), with a further unit-elision saving possible when y=2. At y=1 a borrow deletes the entire factor and the unit child: its candidate cost is simply U(a+b). These are constructive inequalities; no numerical subtraction gate is introduced. At a sum, offsets +p and -p can cancel; (1) tests precisely such exchanges within the band. The resulting profile incorporates deeper carries, borrows, and exchanges without charging the same edit twice.

## 3. A universal radius-two theorem for normalized carry propagation

Consider the following restricted but nontrivial class of edits, initially without any band restriction:
- At a product use the same multiplier b, and a replacement residue a' in [0,2b-2].
- At a sum use no separate append and require the two child offsets to be sign-coherent (their product is nonnegative), so changes do not cancel there.
- At a leaf allow any nonnegative replacement. Zero deletion is permitted, with virtual zero descendants. Unit elimination is permitted after choosing the corresponding virtual child value.

**Theorem 2 (depth-independent radius).** If the final root offset satisfies |r_root|<=R with R>=2, then every offset in every such normalized sign-coherent edit satisfies |r_j|<=R. In particular five offset states suffice for all normalized sign-coherent edits of root offset -2,-1,0,1,2, no matter how deep the multiplicative chains are.

Proof is downward induction. At an addition r=p+q and pq>=0, so |p|,|q|<=|r|. At a product r=bp+(a'-a), so

    |p| <= (|r|+2b-2)/b <= R,

using R>=2 and b>=2. For a deleted node of baseline value <=R, all descendant baseline values are <= that value (positive multipliers and nonnegative local residues), so taking virtual zero descendants respects the band as well. This proves the result. QED.

Consequently (1)–(2) with sign-coherence at sums, residual cap 2b-2 and no (3) exactly optimize this unbounded-depth normalized edit class at R=2. The unrestricted band recurrence from Section 2 is a constructive superset of that class, and additionally permits small signed redistribution at sums and larger residue prices. It is NOT asserted that R=2 suffices for all edits, nor even for all unrestricted-band optima; arbitrarily large cancellation at sums breaks the argument. The tested R=4 profile sometimes beats R=2.

This is a sharper statement than merely saying that an increment can be propagated recursively: in the normalized class a carry chain cannot demand an arbitrarily large internal offset even when there are arbitrarily many multiplication levels. This conclusion depends on the two-boundary digit cap; if more fragments are aggregated, replace 2b-2 by c(b-1) for at most c digits and obtain radius R>=c under the same sign-coherence hypothesis.

## 4. A family proving unbounded loss of one-level averaging

Fix any integer b>=2, let tau=C(b), c=C(b-1), and choose a displayed optimal formula for b. Use the affine skeleton of the displayed expression

    N=2 b^t = (1+1) b ... b,      H=b^t,     t>=1,

with two active unit leaves each of carrier weight H and t frozen copies of b in a chain. Its optimality as an expression for N is not assumed. At every cyclic start, the two partial lengths, when not aligned, are d and H-d. Their base-b digit sums at the least significant nonzero position v=v_b(d) are b, at each higher position b-1, and below v zero. Here v_b(d) means largest exponent for which b^v divides d; b need not be prime.

**Theorem 3 (unbounded average carry-cascade improvement).** The radius-one recurrence constructs H at cost at most t*tau in EVERY window. The mean accounting cost of the previous one-level carry rule is exactly

    t*tau + [1+(b-1) sum_{j=1}^{t-1} b^j (1-tau+j*c)] / b^t.     (4)

In particular, its excess over the new mean is at least c*t-O_b(1), unbounded for each fixed b. This is an analytical family, not extrapolation of the finite tests.

Proof. For an aligned start one leaf is intact; simplify the active unit in the product, obtaining b^t with t*tau leaves. For any other start, at the first nonzero radix column select child increment +1 and residue zero (sum b). At every higher column, incoming offset +1 and old residue b-1 similarly give child increment +1 and new residue zero. This continues until the bottom additive skeleton (baseline zero), where a single leaf realizes offset +1. All multipliers then participate exactly once, and the resulting inner unit disappears. Every offset is 0 or +1, so the entire construction is within radius one. No frozen copy is shared across windows.

For the old rule, at an aligned start the unsimplified accounting is t*tau+1. For nonaligned d with v=t-1, the last multiplier is initially inactive, and merged residue b costs tau; all lower t-1 contexts are paid, so total t*tau. For v<t-1, the first nonzero column has paid multiplier and carry price one; each higher residue b-1 costs c, including the highest column whose multiplier is inactive. Thus old cost is (t-1)*tau+1+(t-v-1)*c. There are (b-1)b^(t-v-1) residues d in [1,H-1] with valuation v. Average over H phases (the two windows have equal accounting); this proves (4). Nonnegativity of each excess follows from tau<=c+1. The finite sum equals

    b^(-t)+(1-tau)(1-b^(1-t))
        + c[(t-1)-1/(b-1)+b^(1-t)/(b-1)].

This proves the asymptotic claim. QED.

Specialization b=2: tau=2,c=1. Previous mean per window is

    2t + t-3 + 5/2^t = 3t-3+5/2^t,

while the new mean is <=2t. At odd d the old cost is 3t-2 (t>=2), and the new construction costs 2t. Thus the previous accounting can be asymptotically 50% higher than the canonical binary construction even on a canonical displayed power of two. For b=3, the excess is 2t-5+O(3^(-t)); the new upper bound 3t is optimal by classical growth. For general b the new bound may itself be improvable; no conjecture about C(b^t) is assumed. This family proves the need to capture carry cascades; it does not exhibit a counterexample to integer complexity equality or prove descent in all trees.

## 5. Piecewise periodic compression of the full window spectra

The prior one-level formula was separable by contexts and could be optimized over cuts with three statistics. The recurrence above is generally not separable: a child's best cost for a nonzero increment changes its parent's decision. Do not subtract independently minimized local gains or assert the old three-statistic DP still works. There is, however, a different exact compression for a FIXED cut.

Let m be the number of active leaves with weights w_i, and P the least common multiple of the two boundary carrier weights on a cell of starts. Partition integer start positions x in [0,N) at every leaf boundary and its translate by -H modulo N; isolate exact boundary starts as singletons. There are O(m) resulting integer intervals. Within a nonsingleton cell the same two lifted leaves are cut at the boundaries, every intact leaf is fixed, and the two partial lengths are affine in x with slopes -1 and +1. If the window remains in one lifted leaf it has a single fixed length H and the whole profile is constant. Wraparound with two separate pieces of the same leaf is treated as two boundaries, not this constant case.

**Lemma 4.1.** For active node j of ancestral carrier u, its baseline local value is

    v_j(x) = sum_{fragments descending through j} floor(d_i(x)/u).

Proof: at a leaf the formula is precisely the intact unit indicator. At a sum the contributions add. At a product with multiplier b, Euclidean division gives floor(d/u)=b floor(d/(ub))+floor(d/u) mod b, the last term being that fragment's inserted digit above the gate. Intact weights are divisible by all context weights on the path. Induction proves the identity.

For a node touched by both moving boundaries, u divides P and the two opposite slopes cancel the changes of the two floors under x->x+P. For a node touched by neither boundary its baseline value is constant. For a node touched by just one, its baseline value is monotone, and its relevant state-feasibility flags can change only at the thresholds v_j=1,...,R+2. More precisely, split at the crossings of v_j>=k for k=1,...,R+2; then on each resulting subcell the categories v_j+r<0, =0, =1, >=2 are constant for each in-band r at every one-boundary node. There are at most O(L(R+2)) such cuts per original cell, obtained by integer floor arithmetic or binary search. Every baseline product residue a_j is periodic with P on the cell, since its local period ub divides each moving carrier passing through it. Full leaf values are fixed in the cell.

**Theorem 4 (periodic increment profile).** On each refined subcell, every numerical profile F_j(r;x) is P-periodic (whenever both starts are in the subcell). Indeed the recurrence depends on x only through leaf values, product residues and the above feasibility/zero/unit categories, all constant or P-periodic. Apply induction using (1)–(3). Thus the minimum and sum of root costs over any cell of length M can be computed by evaluating only min(M,P) consecutive starts and applying exact quotient/remainder counting. A cheap window witness is a start from this enumeration. All subcell intervals and the profile recurrence can be checked without floating arithmetic. This is exact for the stated band grammar and a fixed cut, not a practical bound when P is huge. The cut-selection DP from the previous work does not automatically extend. Additional compression of these residue periods, or a proof that a low-period cut always exists, remains open.

## 6. New counterexample obstruction

For any expression of value N and any positive integer H<N, let F_x(0) be its root radius-R profile at cyclic start x for a specified cut. Each F_x(0) is a legal upper bound on C(H), hence

    C(H) <= min_x F_x(0) <= (1/N) sum_{x=0}^{N-1} F_x(0)
         <= (K_H-sum_j Delta_j)/N,                              (5)

where the last inequality is for R>=1 and the same exact digit prices as the preceding note. With arbitrary price tables, include the old separate-digit constructions as choices or use a consistent subadditive closure; domination must be justified rather than assumed. The first two inequalities always hold with certified constructive prices.

At a hypothetical least pure failure N=2^k of displayed cost 2k-e, take H=2^(k-h)>=2 with h>=1. Every window of every cut must have F_x(0)>=2(k-h). A strict violation is a reconstructible exclusion certificate. For mixed endpoints replace the anchor by a known smaller smooth divisor with its established complexity. This is stronger than the previous mean test and captures zero/negative increment prices, but no proof that every hypothetical saving tree has an excluding cut or window follows. None of the unresolved k=141 candidates have been reconstructed here.

## 7. Reproducible verification

`verify_contextual_increment_spectra.py` uses the previous two scripts for tree/cut generation and the prior closed accounting comparisons, but rebuilds an exact complexity table and witnesses independently through 1000 with every sum and proper factor pair. It constructs actual positive formulas for each finite profile state, verifies their numerical values and cost, and checks the full DP against the previous accounting. The normalized theorem is additionally compared to an independent value-indexed enumeration of the sign-coherent grammar WITHOUT a radius restriction; the maximum output H+2 bounds all child values, with virtual zeros for discarded nodes. The period partition is independently checked against all explicitly enumerated root costs. Price queries above the table use constructive binary formulas; the normalized brute-force cases are entirely within the exact table.

Executed (deterministic seed 20261213, two sampled optimal displays per n=2,...,130, proper divisor targets and one arbitrary target):
- 1,312 cut/target cases and 94,334 explicit cyclic-window cases;
- 26,175 windows with strict R=2 gain over the preceding one-level carry accounting;
- 19,789 windows with strict R=1 gain over R=0; 3,637 with strict R=2 gain over R=1;
- 73 strict R=4 gains in a sampled subset of windows (so do NOT assert unconditional radius-two saturation);
- 2,446 normalized sign-coherent comparisons against unbounded value-indexed enumeration;
- 1,312 exact periodic aggregate comparisons;
- binary cascade family t=1,...,9 and general b=3,4,5,7 with t=1,...,4, every cyclic start; confirmed (4) and radius-one upper bound. All assertions passed in the final run.

The largest observed negative increment of the *contextual upper-cost profile* was -8, at N=101,H=99 with root offset 0->1 for one sampled display. This is not a claim that C(100)-C(99)=-8; these are restricted constructive prices, which can overestimate true complexity by different amounts. Similarly the strict improvements include unit deletion and replacing a large residue by a fresh small formula, not all genuine multilevel carries. The analytical family of Section 4 isolates a real arbitrary-depth carry cascade. Largest sampled mean reduction over the old accounting was 9.7846 leaves/window for N=130,H=117, not a dyadic anchor proof. All counts concern sampled displays, not all optimal formulas. Full raw log is separate.

## 8. Remaining work and consolidation

Retain the previous closed one-level numerator as a fast cheap screen; use radius-one or radius-two profiles on promising individual windows, with explicit construction witnesses. The earlier cyclic notes overlap considerably and should be organized as an increasing hierarchy: support-only occupancy -> digit-sensitive activation -> one-level merging and carry credit -> signed increment profile. The last two solve distinct optimization problems: the former offers the same small cut DP, the latter stronger fixed-window propagation but loses the simple additive decomposition. The subsequent [adaptive all-cut theorem](adaptive-affine-cut-optimization.md#4-theorem-a--exact-all-cut-signed-increment-optimization-for-a-fixed-window) resolves joint cut selection for one fixed window using global support intervals and at most two baseline types per node. It optimizes separately for each window, not one common cut across phases, and not all additive reorderings or unrestricted signed edits. Do not delete historical proofs or scripts yet. Next theoretical question: constrain profitable opposite-sign exchanges at sums by carrier mass and defect, or prove an existence theorem for a low-cost profile window on some cut. The exact radius theorem alone does not imply that. No historical large certificates were replayed, no new exponent was certified, and no independent literature novelty review was performed.
