# Hierarchical contextual carry credits: closed cyclic formula and unchanged-state optimizer

Continuation of constructive contextual descent. Symbolic proofs and finite regression; no new certified power exponent or claim of literature priority.

## 1. Synchronization and distinction

Reread `digit-sensitive-contextual-averaging-2026-12-13.md` and the current Drive research-notes inventory. This note strengthens its Theorems A–C by merging digit insertions at each frozen gate and allowing a carry into a previously active child. The earlier note charged each fragment digit separately. The improvement is not a change to the low-defect polynomial carry sieve or to the divisor-DAG certificates. The recorded historical equality through 140 and unresolved exponent 141 are not independently replayed. The earlier note and its verification program remain dependencies, not duplicated or overwritten. Internal source: https://drive.google.com/file/d/1-APBZDAdg5BdbMmYMyUATdkklzwtJflT/view . Other relevant sources: central-gap-carrier-mass-continuation and the interval-carry-and-quotient-sieves note; their respective carrier-deletion and polynomial-carry models differ from this one.

## 2. Local carry credit theorem

Use the notation of the previous note: C0(0)=0, C0(n)=C(n) otherwise, reduced positive tree T of value N, affine leaf cut with carrier lengths w_i, and cyclic bin of length 1<=H<N. We now consider every integer start x modulo N, so H need not divide N. The previous cost numerator K_H is exactly the sum of its accounting costs for these N windows (when H divides N, the windows are the qH phase/bin pairs).

At a frozen product gate j let u be its ancestral carrier, b>=2 its frozen multiplier, W=ub, tau its displayed frozen cost. Every descending leaf weight is a multiple of W. A partial leaf fragment of length d contributes digit floor(d/u) mod b to be inserted immediately above j. An intact leaf contributes one at its own leaf site and no digits above. A window has at most two boundary fragments, with all interior leaves intact. A window contained in a leaf has only one fragment. This remains true for a wraparound window, counting disconnected pieces separately.

Let a,c in {0,...,b-1} be the two digit contributions at a gate, padding a missing contribution with zero. Put s=a+c. The original charge is C0(a)+C0(c). Define

    g0(a,c;b) = C0(a)+C0(c)-C0(s),
    g1(a,c;b) = C0(a)+C0(c)-min(C0(s), 1+C0(s-b))  if s>=b,
                g0(a,c;b)                         if s<b.

The first credit is achievable by merging the digits into a single expression of value s. The second is achievable provided the original active child is positive (the multiplier already paid): if s>=b, replace its local form bY+s by b(Y+1)+(s-b). The extra one is inserted directly at the child root and no new frozen subtree is needed. Both options preserve the gate output exactly. The costs are upper bounds on resulting displayed leaf counts; no claim of globally cheapest repair is made. Nonnegativity follows from subadditivity; g1>=g0. If the child was zero, use g0 only. One cannot automatically charge a carry into a zero child as one leaf, since the multiplier would have to be paid.

These credits can be realized simultaneously at all gates, proceeding bottom-up. A descendant edit preserves its own output and hence ancestor activity. An ancestor carry changes only the active child's root expression by appending one, not any of its internal frozen subtrees. No context initially inactive becomes active under the chosen rule. Thus credits subtract independently from the prior accounting cost even though they are not independent random variables. This is a legal positive formula rewrite, not a shared-circuit discount.

## 3. Exact aggregate over all cyclic starts

At one context let its support consist of m consecutive leaf intervals of total length S; let l count supported carriers w>H and Z sum their lengths. Every such w and S is a multiple of W. Use coordinates t relative to the beginning of the support, with 0<=t<N. For D an integer define the W-periodic function

    G_v(D,t) = g_v( floor(((-t) mod W)/u),
                    floor(((t+D) mod W)/u); b ),   v=0,1.

All remainders are least nonnegative. Let P_v(D,z) be its signed prefix: for any integer z=qW+r with 0<=r<W,

    P_v(D,z)=q P_v(D,W)+sum_{t=0}^{r-1}G_v(D,t).

This includes negative z by Euclidean division. Write I_v(D;l,r)=P_v(D,r)-P_v(D,l) if r>l, and zero otherwise.

**Theorem 1 (merged digits).** The exact total local credit over N cyclic starts, with merging only, is

    Delta_0 = I_0(H;0,S-H) + I_0(H-N;N-H,S)
              - (Z/W) P_0(H,W) - l P_0(H,-H).                 (1)

Proof. A nonzero two-digit credit is possible only when both window endpoints lie within the support and their boundary fragments belong to different lifted leaf intervals. If both endpoints are in the same support copy, their coordinates are t,t+H; the first sum enumerates t in [0,S-H). If the window crosses the complement and ends in the next support copy, the endpoints are t,t+H-N; the second sum enumerates t in [N-H,S). An endpoint exactly at a leaf/support boundary has the corresponding zero digit and therefore zero credit, so half-open conventions are harmless. At each interior leaf boundary the coordinate is a multiple of W relative to the support origin, giving the two digits in G_v. If the entire window stays in a single lifted leaf of length w>H, it has only one fragment, and the spurious two-digit credit must be removed. Relative starts 0,...,w-H-1 suffice, since the equality endpoint contributes zero. Their sum is P_v(H,w-H)=(w/W)P_v(H,W)+P_v(H,-H), by periodicity. Summing over long leaves yields (1). The same reasoning works for m=1, full support S=N, and wrapped windows with two disconnected fragments of the same leaf. QED.

**Theorem 2 (paid-context carry correction).** Define the extra carry credit for two positive lengths below W with sum D by

    J(D) = sum_{d=max(1,D-W+1)}^{min(W-1,D-1)}
           [G_1(D,W-d)-G_0(D,W-d)],                          (2)

where an empty sum is zero. The exact total local credit for the simultaneous merging and paid-context carry rule is

    Delta = I_1(H;0,S-H) + I_1(H-N;N-H,S)
             - (Z/W) P_1(H,W) - l P_1(H,-H)
             - (m-1) J(H) - J(H-N+S).                       (3)

Proof. Begin with the all-active version of (1). An original context is inactive precisely when every fragment in its support has length <W (previous activation lemma). A spurious extra carry credit requires two boundary fragments and inactivity. In that case no full support leaf is contained in the window; both fragments have lengths 1,...,W-1. For a non-wrapped window inside one support copy, these fragments meet exactly one of the m-1 internal leaf boundaries, and their lengths sum to H. For each boundary all pairs in (2) give exactly one start, since both neighboring leaves have length at least W. For a wrapped support overlap they lie at the final and initial boundaries of the support, and their lengths sum to H-(N-S); there is just one such boundary pair (including S=N). All other starts either have the multiplier paid or contribute zero extra carry. The two classes are disjoint. Subtracting these exact overcharges gives (3). QED.

Equation (2) also equals the difference of two periodic interval sums on [W-hi,W-lo+1), for lo and hi its displayed limits, so neither formula requires enumeration in N or H.

## 4. Aligned radix specialization: an explicit structural crossing credit

Assume W divides both N and H. Let

    A_b = sum_{a=0}^{b-1} C0(a),
    G = 2 A_b-(b-1) + (u-1)(2 A_b-b C0(b-1)),
    R = (b-1)(C(b)-1),
    B = ((S-H)_+ +(S+H-N)_+ - Z+lH)/W.

Then

    Delta = B G - [(m-1) 1_{H=W} + 1_{S+H-N=W}] R.          (4)

Here B is a nonnegative integer counting the net complete residue periods in (3). To prove the formula, note that all endpoints of the interval sums are multiples of W. For t=ju, 1<=j<b, the two digits sum to b and the paid carry price is one. For t=ju+v, 1<=v<u, their sum is b-1; only merging is relevant. At t=0 both are zero. Summing gives G. Both correction arguments in (3) are multiples of W, and (2) has nonempty range only for D=W among positive multiples of W. Its extra carry credit is R, from the b-1 positions with digits summing to b. This proves (4). In particular G>=b-1, since each pair of positive complementary digits costs at least two and the remaining merging credits are nonnegative.

For b=2, G=R=1; for b=3, G=R=4. Thus a smooth aligned binary/ternary context can produce provable strict carry savings even though merging alone saves nothing (all individual digit sums are <=4). For a dyadic endpoint the aligned binary specialization applies when its incoming carrier is a power of two and W<=H. If H>=2W, the internal-boundary correction vanishes. For the optimal display 8=2*(1+1+1+1), H=4, one active cut has four carriers of weight 2 and S=N=8,W=2. Formula (4) gives credit 4: the old total over eight starts is 36, the new total 32, giving average cost 4 exactly. This is a demonstration of the bound, not a new complexity value.

## 5. Strengthened master inequality and same-state optimization

Let K_H be the exact displayed-cost numerator in Theorem B of the digit-sensitive note. The new constructed bound is

    N C(H) <= K_H - sum_j Delta_j <= K_H.                    (5)

It holds for every H with 1<=H<N, even if H is not a divisor: each cyclic window is reconstructed independently to value H. For a least dyadic failure of cost 2k-e, take H=2^(k-h)>=2 to obtain

    K_H - sum_j Delta_j >= 2N(k-h).                          (6)

For all carriers <=H, the preceding master inequality gains the additional nonnegative term sum_j Delta_j/N on its left. No existence theorem for an excluding cut follows solely from these necessary inequalities.

**Theorem 3 (unchanged state dimension).** The dynamic program of the prior note can optimize the new bound over all complete affine cuts with the very same state (m,l,Z). At a frozen product node simply subtract (3) from the local increment (B)+(tau U) of that note. The node-local S=uV(X) is determined by the original subtree and incoming multiplier. Formula (3) depends only on these parameters and the same three state coordinates; all other recurrences, including min-plus convolution at addition, are unchanged. Induction over the cut recursion proves the exact minimum for the specified construction. Backtracking returns the cut, after which a particular window may be reconstructed to certify strict descent. This avoids tracking pairwise interactions between boundary paths or all possible starting positions in the DP.

For each periodic price profile one can construct at most 2b+2 integer breakpoints: 0,W, j*u+1, and (j*u-D) mod W for j=0,...,b-1. Both digit functions are constant on each consecutive half-open block. Store weighted prefix sums; any signed prefix query uses one period multiplication and one search in these breakpoints. Hence computing the local credit takes O(b log b) elementary operations for sorting and O(b) price accesses, not O(W) or O(N); pre-sorted/merged breakpoints could improve this. Arithmetic bit costs and the complexity of obtaining prices C0(a) through 2b-2 are not included; b may itself be huge. Exact optimization assumes exact prices (or a consistent constructive upper-price table with the minimum of the original separate and merged costs included; otherwise nonnegative credits cannot be presumed for arbitrary prices). For small radices the table is elementary. Large-radix price access remains a blocker, and no certificate-runtime speedup is claimed.

## 6. Verification and limitations

`verify_hierarchical_context_carries.py` imports the earlier verifier `verify_digit_context_averaging.py` (same directory). Run with Python 3; no external dependencies. The new direct checker enumerates all N integer start positions, constructs every fragment explicitly (including wraparound), aggregates digit insertions, evaluates the simultaneous local edits bottom-up, checks the resulting target value H and displayed cost against exact C(H), and compares observed per-context credits with (1) and (3). It checks the baseline K_H even when H does not divide N. A separate recursive DP is compared to exhaustive complete-cut enumeration. Exact prices through 300 come from the earlier all-splits and proper-divisor DP. These are independent checks of the new counting formula against direct reconstruction; they reuse the previous verifier's exact complexity table and tree helpers, not an independent implementation of every dependency.

Executed deterministic results (seed 20261213): 1,364 sampled optimal-tree/divisor cases; 2,630 local context comparisons; 630 strict improved total bounds; 496 strict merging-only improvements; 330 cases with strict additional gain from a carry beyond merging (overlap allowed); 438 DP vs exhaustive minima checks; 400 additional randomly generated reduced trees with arbitrary H. All assertions passed. Counts concern sampled cases, not the full space of optimal trees. The maximum observed reduction of the summed expected cost across q bins was 1600/38 = 42.105... for N=152,H=38; raw old/new numerators 3276 and 1676. No frontier candidate was reconstructed; no exponent certificate or lower bound extension follows.

Next bottleneck: carry into an inactive context is sometimes profitable if an exact combined representation uses a different route, and a carry into an active child can potentially be absorbed at zero or negative incremental cost by deeper repair. A full joint optimizer must distinguish context activation, already-paid multipliers, and a child's increment price. Formula (3) gives a verified baseline which already incorporates one level of carry without expanding the DP state. Future claims of universal descent require a separate existence theorem, not merely better cost accounting. No exhaustive project-wide duplicate/priority audit or large historical certificate replay was done here.
