# Laminar carry conservation and phase-adaptive contextual descent

**Status:** new self-contained structural lemmas and exact algorithms for supplied positive read-once trees, with reproducible finite tests. No new lower bound at a dyadic exponent, no proof of the unrestricted conjecture, and no claim of publication priority. The newest Drive interval/DAG notes report pure equality through 140, with 141 unresolved; the previous cyclic note's 134 frontier is historical. Neither frontier was independently replayed here.

## 1. Audit and scope

Read the earlier `cyclic-contextual-partition-lemmas-2026-12-12.md`, `cyclic-contextual-descent-audit-2026-12-12.md` (including the averaged cut recursion), `contextual-carry-and-multipartition-audit-2026-12-12.md`, `central-gap-carrier-mass-continuation-2026-12-12.md`, and the relevant portions of the new interval-carry and nonlinear-pruning notes. The old cyclic fragment-price identity and legal contextual insertion argument are retained. The general average cut recursion was already present in the cyclic descent audit; do not count that as a new theorem. One complexity clarification: on a *supplied unshared tree*, the incoming multiplier at a particular node occurrence is unique, not an exponentially branching state. Different product choices reach different child occurrences. A recursion visiting both choices therefore uses O(L) node states, although computing exact digit complexity tables may be prohibitively expensive. An explicit polynomial-time binary price oracle is supplied below.

New work here: (i) a telescoping laminar carry-savings identity for arbitrary fragment allocations, (ii) an exact fixed-cut normalized mean DP with context deletion and binary prefix evaluation, (iii) a stronger two-state, phase-adaptive constructive DP with compressed phase enumeration. This is distinct from inverse carry completion in `interval-carry-and-quotient-sieves`: the present carries arise from actual legal tree edits and cost accounting, not from a multiset of base-power tokens.

## 2. Intrinsic interval geometry and floor rounding

Let T be a supplied reduced positive expression in 1 with + and *, value N and leaf cost L. Remove multiplication by a value-one factor. A complete affine leaf cut follows both children at each active sum and exactly one child at each active product. The other child is frozen. Its active leaves have carrier weights W_i; F is the total frozen cost, so sum W_i=N and F+m=L. All computations treat different leaf occurrences separately.

Give the root the interval [0,N) and context weight w=1. At a sum with child values a,b, partition its interval into two consecutive intervals of lengths wa,wb, in displayed order, passing w to both. At a product, either child can be active; its interval is the entire parent interval, and its context weight is w times the other child's value. Assign this data to *both potential child occurrences* before selecting a cut. Thus every node v of value n_v has an intrinsic interval I_v of length M_v=w_v n_v. These are independent of the cut whenever the node is active; intervals from mutually exclusive product branches overlap and are not to be counted together as a cut.

Take a circular arc A_s=[s,s+H) mod N, 1<=H<N, s an integer mod N. For each node set d_v=|I_v intersect A_s|, using integer lengths, and t_v=floor(d_v/w_v). At a cut leaf t_v is 0 or 1. At an active sum v=a+b, d_v=d_a+d_b, and t_v=t_a+t_b+c_v with c_v in {0,1}. At a product with active child u and frozen sibling of value b>=2, w_u=bw_v, d_u=d_v, and t_v=b t_u+r_v with 0<=r_v<b. These identities construct an expression for t_v: at a sum add the two child expressions and a unit if c_v=1; at a product multiply the child expression by the unchanged frozen formula and add a formula for r_v. At the root t_root=H exactly. Zero is a formal absent expression; multiplication by zero deletes the entire product, and multiplication by a unit omits the unit. No subtraction, sharing, or duplication of a frozen factor within a candidate expression is used.

For a fixed cut, before simplifying, a sufficient cost is F+sum_leaf t_i+sum_sum c_v+sum_product U_0(r_v), where U_0 is any constructive upper bound on C with U_0(0)=0,U_0(1)=1. With exact local zero/unit simplification, the actual supplied cost of this construction is

    sum_leaf t_i + sum_sum c_v
    + sum_product [l_b 1_{t_u>0} - 1_{t_u=1} + U_0(r_v)].              (1)

Here l_b is the original frozen sibling cost. A recursively constructed expression of value 1 is just a unit after these simplifications, so the subtraction is justified. Formula (1) is exact for the specified construction when the oracle formulas have precisely their stated costs; for a certified upper-bound oracle it is a safe upper bound. It does not assume the edited expression is optimal.

## 3. Laminar carry-savings identity (new)

The following holds for ANY allocation 0<=d_i<=W_i of integer fragment amounts to the leaves of a fixed cut, not just arcs. For each active node define d_v=sum of descendant fragment amounts (including d_v=d_u at an active product), t_v=floor(d_v/w_v), and

    k_v = t_v - sum_{i below v} floor(d_i/w_v) >= 0.

This is the integer carry generated by merging remainders from its descendant fragments. At a leaf k_i=0, and k_root=0 because w_root=1. The raw independent mixed-radix insertion at each leaf has top coefficient t_i; at each active product v with active child u and radix b, the sum of its independent radix digits is

    R_v = sum_{i below u} [floor(d_i/w_v)-b floor(d_i/w_u)].

At a sum, k_v=k_a+k_b+c_v. At a product, r_v=R_v+k_v-bk_u. Summing and cancelling the k terms along active tree edges gives the exact identity

    (sum_i t_i + sum_product R_v)
      - (sum_i t_i + sum_sum c_v + sum_product r_v)
        = sum_product (b-1) k_u.                                   (2)

Thus laminar normalization never increases the total number of digit units. It converts lower-position digit units into higher-position units without copying any multiplier. This proof includes fragments d_i=W_i, whose top coefficient is 1 and lower digits vanish. It is not a claim that C(a) is monotone or that true complexity decreases under every numerical carry. For arbitrary radices, the exact difference in true digit prices also has the corresponding compression discounts (digit value minus its supplied formula cost). For radices 2 and 3 these discounts vanish, so (2) is an exact digit-*leaf-cost* saving relative to the raw separately priced digits.

There is a second, disjoint cost saving. Relative to the old fixed F charge, (1) removes

    D(s)=sum_product [l_b 1_{t_u=0}+1_{t_u=1}].                     (3)

The first term deletes an unused frozen subtree; the second deletes a redundant unit. The digit identity (2) is before this simplification, so adding (3) does not double-count. For elementary radices, the normalized construction saves exactly sum(b-1)k_u+D(s) against the raw separate digit constructions with all frozen costs charged. A wrapped arc can meet one carrier in two pieces; first combine its pieces. This cannot increase mixed-radix *digit sum*, by ordinary carrying. For radices 2,3 it cannot increase the separately priced digit cost either.

## 4. Exact mean carry gain and stronger counterexample inequality

For uniform s mod N, the overlap d of a fixed interval of length M with a moving length-H arc has lower and upper endpoints

    l=max(0,M+H-N),    u=min(M,H),    Delta=u-l.

If Delta=0, d is constant. Otherwise each interior integer l<d<u occurs exactly twice, and the endpoint multiplicities are |N-M-H|+1 at l and |M-H|+1 at u. This follows by sliding one arc past the other: there is one increasing and one decreasing run, and the containment/disjointness plateaus have the indicated lengths. The counts sum to N.

Write S_w(M)=sum_{s mod N}(d(s) mod w). It is exactly computable from this distribution; the prefix sum of residues d mod w for 0<=d<X, with X=qw+r, is qw(w-1)/2+r(r-1)/2. Then for each active product child u,

    E k_u = [sum_{i below u} S_{w_u}(W_i)-S_{w_u}(M_u)]/(N w_u).    (4)

Proof: d_u=sum d_i; apply floor(x/w)=(x-(x mod w))/w to the definition of k_u and average. The expectation is nonnegative by the pointwise identity. If w divides H (hence N) and all interval lengths under consideration are multiples of w, the endpoints are multiples of w and the overlap law yields S_w(M)=Delta(M)(w-1). In particular, if all leaf carriers are short (W_i<=H<=N/2), then

    E k_u = (w_u-1)/(N w_u) [M_u-Delta(M_u)]                       (5)

for such w_u. For M_u<=N-H this becomes (w_u-1)/(Nw_u) max(0,M_u-H). This makes the gain explicit in large shared multiplier scopes. No divisibility of w_u into H is assumed in (4).

Now assume N is a numerically least mixed-power failure, or first pure dyadic failure, with L=B(N)-e, e>=1, canonical B(2^a3^b)=2a+3b. Let H=N/q>=2 for a proper smooth quotient, d_q=B(q). Then C(H)=B(N)-d_q. For an affine cut with all W_i<=H and all frozen multipliers 2 or 3, let B_i=sum_{b on path i}(b-1) and

    A_T=(1/N)sum_i[W_i(B_i-1)+1],
    K=sum_product (b-1) E k_u,   D=E D(s).

The prior short-carrier exact average raw price was F+m/q+A_T. By (1)-(3), the mean normalized price is F+m/q+A_T-K-D (or at most this if the frozen subtrees admit further simplification). Since every output is a formula for H, minimality implies the strengthened obstruction

    (1-1/q)m + e - d_q + K + D <= A_T.                             (6)

Both K,D are nonnegative, and they capture separate effects: laminar merging of digit remainders and deletion of unused context. This strictly strengthens the previous short-carrier inequality whenever their sum is positive. With arbitrary radices (6) remains sound if A_T uses raw digit sums rather than exact complexity prices, since U_0(r)<=r can always be realized. The two costs must not be confused. The pure case has q=2^h,d_q=2h. No assertion is made that every least failure admits a cut with violation of (6).

A locality corollary: at product v, with scope length M_v, the probability that d_v=0 is (N-M_v-H+1)_+/N. This is a subset of the event t_u=0, so D>=sum l_b(N-M_v-H+1)_+/N. A cut with many expensive contexts whose scopes rarely meet an arc therefore incurs an additional mandatory saving. The old all-F estimate discarded precisely this information.

## 5. Exact fixed-cut mean optimization without phase enumeration

The new constructive mean is local and can be optimized over all fixed cuts of the supplied tree. Use numerator units (multiply expectations by N). Write Q_v=sum_s floor(d_v(s)/w_v), using the overlap distribution of section 4. Let M_v^* denote the minimum total mean numerator for the floor-rounding construction rooted at v, over fixed affine cuts below v. This is a different symbol from scope length M_v.

At a leaf M_v^*=Q_v. At a sum,

    M_v^*=M_a^*+M_b^*+Q_v-Q_a-Q_b.

At a product, choose active child u and freeze sibling b at leaf cost l_b. With W=w_u=bw_v, define

    P_+=#{s:d_v(s)>=W},   P_1=#{s:W<=d_v(s)<2W},
    R=sum_s U_0(floor(d_v(s)/w_v) mod b).

Then

    M_v^*=min over the two choices [M_u^*+l_b P_+-P_1+R].           (7)

This is exact for the specified fixed-cut floor construction: (1) is additive and all local overlap distributions are independent of downstream choices. With stopping permitted, additionally minimize against sum_s U_0(floor(d_v/w_v)), keeping the supplied original if its cost is lower when the demand is full. The stopping grammar can only strengthen the bound. At the root

    C(H) <= floor(M_root^*/N).                                    (8)

Each phase constructs H, so at least one has integer cost at most the floor of its mean. In a least failure M_root^*>=N(B(N)-d_q). For an explicit witness of a violation, choose the optimizing fixed cut by backtracking and then find a phase; a mean violation already proves existence without listing phases.

### Polynomial arithmetic implementation

For a binary constructive oracle use U_0(0)=0,U_0(1)=1 and

    U_0(x)=2 floor(log_2 x)+s_2(x)-1, x>=2.

This is a positive binary Horner expression with the initial factor 1 omitted. Its exclusive prefix sum P(X)=sum_{0<=x<X}U_0(x) is

    2 sum_{1<=x<X} floor(log_2 x) + sum_{0<=x<X} s_2(x) - max(0,X-2).

Compute the log sum by dyadic blocks and the bit sum by periodic bit counts in O(log X) arithmetic operations. For a product radix b and place w, if X=Qwb+aw+t with 0<=a<b,0<=t<w, then

    sum_{0<=d<X} U_0(floor(d/w) mod b) = Qw P(b)+w P(a)+t U_0(a).

Together with the overlap law this evaluates R by two prefix evaluations and two endpoint prices. Counts P_+,P_1 and Q_v also have elementary closed forms. Stopping uses the same prefix formula with b=n_v+1, so no wrap of the price occurs. A full-demand discount is calculated separately. There are O(L) node states and O(L^2) arithmetic operations using this binary oracle (coarse bound), on integers of polynomial bit length in L since N<=3^(L/3). Thus (7) is a polynomial-time *sufficient exclusion test on a supplied formula*, not a polynomial algorithm for determining C(N) over all trees. Exact digit prices may replace U if a feasible certified table or prefix oracle exists.

## 6. Stronger phase-adaptive two-state algorithm

Instead of selecting a single cut before the phase is known, evaluate a particular arc s using each node's two rounded targets

    T_v(s)={floor(d_v/w_v), ceil(d_v/w_v)}.

Let D_v(t) be the minimum supplied cost under the following restricted grammar, with t in T_v(s). At any node stop with an independent constructive oracle for t; also retain the original if t=n_v, and use zero if t=0. At a sum consider all p in T_a, r in T_b with p+r<=t, add their formulas and a correction U_0(t-p-r). At a product choose either frozen sibling b, set p=floor(t/b), r=t mod b, recursively construct p in the active child, and add the radix digit r to b*p. Omit b when p=0 and omit the child unit when p=1. This is legal because floor(t/b) lies in T_u for either rounded parent target: floor/ceil rounding of a real z, followed by division by integer b and floor, yields either floor(z/b) or ceil(z/b). At a sum exact allocation of t to the two rounded children is always available by choosing the appropriate number of ceil roundings; positive correction options may be cheaper. A complete state needs at most two entries, and each transition checks at most four sum combinations or two product directions. Hence a phase can be evaluated in O(L) oracle operations with reconstructible formulas. The root target is exactly H.

This contains the fixed floor grammar (7) pointwise. Another independent pointwise DP minimizes the old unnormalized leaf path-digit prices at a chosen arc, retaining the original full frozen cost at each visited product and optionally dropping an empty active subtree. If a carrier meets an arc in two pieces, it can use either their separate prices or a legal combined price. For every original fixed cut and phase the pointwise raw DP is no worse than its old supplied cost. Thus its best phase is no worse than the old averaged bound, even for non-elementary radices. Taking the minimum of this raw DP, the new normalized DP, and an independent oracle gives a certified bound; no unsupported pointwise dominance of normalized true-complexity digits over raw digits for arbitrary radices is needed.

### Exact event compression for the normalized algorithm

The overlap d_v(s) is piecewise affine in s with slopes -1,0,+1 and one increasing and one decreasing run around the circle. Its breakpoints occur when either moving arc endpoint crosses a node interval endpoint. The two-state set T_v can change only at a crossing of a multiple of w_v or at the next integer shift. For Delta_v=min(H,M_v)-max(0,H+M_v-N)>0 there are at most 4(floor(Delta_v/w_v)+1) such phase events at v; no events when Delta_v=0. This counts both ramps, including arriving at and leaving an exact multiple. Take the union across all nodes and include shift zero. Between consecutive events the complete rounded state vector, and hence the normalized DP, is constant. Therefore its global phase minimum is attained among at most

    1+4 sum_{v:Delta_v>0}(floor(Delta_v/w_v)+1)                   (9)

representatives (also trivially at most N). Generate the crossings by using the four arc-endpoint breakpoints, solving a linear equation for each intervening multiple, and adding its successor modulo N. This is an exact event-sensitive search, not a polynomial-in-log(N) worst-case bound: some Delta_v/w_v may be huge. The fixed-cut mean (7) avoids even this search. The raw path-price DP can have additional changes not captured by (9); only the normalized two-state DP is covered by that bound.

## 7. Executed checks and controls

`phase_rounding_audit.py` draws two random optimal read-once expressions per N=4,...,240 with exact all-splits C(n), and checks all proper nonunit divisor targets H and all N arc starts. It uses an independent constructive binary/ternary oracle, not exact C(H) inside its DP. Recorded output: 1,768 configurations, 242,682 phases, 50,167 normalized event representatives; all reconstructed normalized formulas had the correct value and paid leaf count, and all event-compressed minima agreed with exhaustive phase search. The raw pointwise search strictly improved the old fixed-cut average integer bound in 1,387 configurations; the combined result in 1,763. Because direct stopping often supplies small targets cheaply, the meaningful control is the minimum of the old bound and the independent oracle: the combined method strictly improves that stronger baseline in 23 configurations. These are general integer targets, not new dyadic saving examples. For instance N=70=5*(2*7), H=35; an optimal displayed expression of 70 yields 7*5 (11 leaves) from the normalized method, whereas the independent oracle gives 12 and the old fixed-cut bound gives 15. Exact C(35)=11.

`laminar_carry_mean.py` uses the binary price oracle and verifies its prefix sums, the overlap law, exact identity (2) for sampled cuts/phases, and the mean recurrence (7) against exhaustive fixed-cut enumeration. Recorded output: 15,540 overlap laws, 440 configurations, 1,854 cuts, 159,681 cut-phase pairs; all assertions passed. The floor mean improved the old raw integer bound in 439 configurations; the optional-stop version improved it or the binary oracle baseline strictly beyond both in 67 cases. Example (N,H)=(18,9): old 8, binary oracle 7, normalized fixed mean 6, exact C(9)=6. A canonical 2^141 tree (563 nodes) returned 280 as the quotient bound at H=2^140 using the exact mean computation without scanning phases. This is a trivial upper-bound control, not verification of exponent 140 or 141. Both scripts are pure Python and their logs are stored alongside this note. These small tests are checks of identities and algorithms, not proof of a counterexample exclusion covering all trees.

## 8. Next theoretical target and limits

The new structural inequality (6) gives two independent nonnegative charges that were absent from the previous path budget. In particular, (4) measures shared-context carry gains, and (3) measures active-context locality. The remaining universal problem is to prove that some legal cut of every hypothetical saving tree violates (6), or the stronger general-radix mean (7), or that a separate arithmetic argument rules out trees resistant to these cuts. An input tree is required; no method here enumerates all possible optimal trees at an exponent. The supplied-tree polynomial algorithm is a new actionable test, but cannot itself close the conjecture. The newest reported exponent-141 divisor-DAG residuals were not recomputed. The archive was not exhaustively proof-audited and literature novelty has not been established. Existing research is preserved; this note supersedes neither old certificates nor their scope.

Internal sources:
- Prior cyclic averaging: https://drive.google.com/file/d/1gc9Zz04O2NhQznRJqH6dJX6op-5uUNmf/view
- Prior averaged recursion: https://drive.google.com/file/d/1hO2Zeoop-95kZ-6J0ggOriWx394Cl4Zj/view
- Contextual carry: https://drive.google.com/file/d/1iDWcsgx_MiZkYIdIw_w-pDieXnG5LzlF/view
- Central gaps and carrier mass: https://drive.google.com/file/d/1S6mR5jN6C0BvfS9vx8Ez81yU-vdZKjF3/view
- Interval carry and current scope: https://drive.google.com/file/d/1m_X_Uo_P6BJ65buXUbZLxHKR0gk6NBgi/view
- Nonlinear pruning: https://drive.google.com/file/d/1fwEgsL0p8wp4EmMbQlp-YmNITOdueb00/view
