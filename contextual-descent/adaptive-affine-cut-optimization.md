# Adaptive affine-cut optimization for signed contextual window spectra

13 December 2026 — Integer Complexity Research. Exact all-cut optimization for the previously defined finite-radius repair grammar, a strict min/mean improvement, and a limitation audit of the earlier period compression. No new exponent certificate or claim of literature priority.

## 1. Synchronization and objective

Reread `signed-contextual-increment-spectra-2026-12-13.md` (Drive 1k-xXoGqKPky6wv9PkicIgsWLYUi9642p), which derives the radius-two theorem for normalized sign-coherent edits and the signed profile for arbitrary in-band redistribution. Its conclusion explicitly leaves open a joint cut optimizer. The earlier digit-sensitive and one-level carry notes supply a three-statistic optimizer of a weaker separable average, not an optimizer of the stronger signed spectrum. The new result solves the joint cut problem for **one given cyclic window on a supplied binary display with fixed additive order**. Each original node needs at most two baseline types, and each type has 2R+1 offsets. The proof uses the integral geometry of carrier intervals rather than trying to subtract independently optimized local credits.

Internal dependencies:
- Signed increments: https://drive.google.com/file/d/1k-xXoGqKPky6wv9PkicIgsWLYUi9642p/view
- Hierarchical carries: https://drive.google.com/file/d/1MRjXeSBJOYP9krOPlYzziE2QNVmKSss-/view
- Digit-sensitive averaging: https://drive.google.com/file/d/1-APBZDAdg5BdbMmYMyUATdkklzwtJflT/view
- Central gaps and carrier mass: https://drive.google.com/file/d/1S6mR5jN6C0BvfS9vx8Ez81yU-vdZKjF3/view

No historical large certificate was replayed. The latest previously audited Drive consolidation records equality through exponent 140 and unresolved exponent 141; this note does not change that frontier. No actual surviving exponent-141 candidate tree is supplied to this optimizer. The exact complexity table and fixed-cut comparator used in testing are inherited from the signed-increment script; the geometric recursion is new.

## 2. Global support intervals are independent of the cut

Let T be a reduced positive read-once expression of value N and displayed leaf count L. Keep its additive child order fixed. A complete affine cut follows both children at addition and exactly one at multiplication, freezing the other. All frozen subtrees retain their displayed cost. In the *original full tree*, define the ambient carrier u_X of a node X as the product of the values of all multiplicative siblings on its path from the root. Define the potential support interval I_X=[A_X,A_X+u_X V(X)) recursively:

- Root: u=1, A=0, I=[0,N).
- Addition X=Y+Z: u_Y=u_Z=u_X; A_Y=A_X, A_Z=A_X+u_X V(Y).
- Product X=YZ: u_Y=u_X V(Z), u_Z=u_X V(Y); A_Y=A_Z=A_X, so I_Y=I_Z=I_X.

Every potential node is assigned a single pair (A_X,u_X), regardless of which affine cut may later contain it. Whenever it is active in a cut, its actual carrier-support interval is exactly I_X. Proof: induction down the tree, using additivity of the total carrier weights at sums and equality of the scaled child and parent values at products. Consequently every active leaf interval within I_X has length divisible by u_X, and all its endpoints are congruent to A_X modulo u_X. This is a statement about the geometric layout of a specified display, not a claim of invariance under reassociating or commuting the tree.

Fix an integer start x mod N and integer length 1<=H<N. Write the cyclic window as one or two ordinary intervals inside [0,N). For each X intersect it with I_X and retain the nonempty connected components. There are at most two; when there are two, each touches a distinct endpoint of I_X. All component endpoints are integers.

As in the preceding note, reconstruct each carrier fragment of length d by greedy path digits and keep every intact marked leaf. At each active node X its baseline local value is

    v_X = sum_{fragments below X} floor(d/u_X).                  (1)

This identity follows by Euclidean division at products, addition at sums, and the intact-leaf indicator at a leaf. Wrapped fragments of a single carrier must remain separate. No full tree formula contains literal zero: zero is an empty virtual expression.

## 3. Two-boundary compression: at most one bit per node

Consider one connected component [a,c) of the intersection with I_X. Write l=a-A_X, r=c-A_X and u=u_X. There are two cases for a particular cut.

- No active carrier boundary lies strictly inside [a,c). It contributes floor((r-l)/u) to (1).
- At least one active carrier boundary lies strictly inside [a,c). It contributes floor(r/u)-ceil(l/u).

The second identity follows by adding the integer number of whole u-units between the two extreme carrier boundaries and the floors of the two end fragments. It is independent of how many interior boundaries exist or where they are. The first identity is just (1) for a single fragment. The two expressions differ by either zero or one; the second can be negative only when the separated case is impossible.

If either endpoint is on the local u-grid, these formulas agree. If both endpoints are off the local grid, call the component ambiguous. At most ONE component can be ambiguous: when there are two components they each touch a support endpoint, which is on the local grid. Keep a single bit sigma_X only for an ambiguous component:

    sigma=0: no strict interior carrier boundary;
    sigma=1: at least one such boundary.

If no component is ambiguous, use the sole type 0, forgetting all actual separation information. Define v_X(sigma) by summing the formula appropriate to each component, with floor(length/u) for all nonambiguous components. The cut determines sigma, and this determines the entire baseline value v_X. Thus a potentially exponential family of cut-dependent baseline values has at most two possibilities at each node. In particular the two possibilities differ by at most one. Impossible bits are not states; the DP below discovers feasible bits by recursion.

### Why a forgotten bit is never needed later

At a product, the active child has the identical global support interval but a grid spacing u*b that is a multiple of the parent's u. If a component is ambiguous at the parent it is ambiguous at the child; the child's separation bit is exactly the parent's. If the parent is not ambiguous, its value is independent of separation and the child may have either feasible type.

At a sum, if the parent's ambiguous component crosses the internal child boundary strictly, the parent type is 1 irrespective of the two child cuts. If it lies entirely in one child, that child's grid origin differs from the parent's by a multiple of u, and it has the same ambiguous component; inherit its bit. If the parent is not ambiguous, use type 0. A leaf has no carrier boundary and uses type 0. These transitions preserve feasibility; they also show every cut is represented. In particular there is no need to identify actual boundary leaves, enumerate cuts, or track the full vector of carrier weights.

## 4. Theorem A — exact all-cut signed increment optimization for a fixed window

Use the finite-radius grammar of the signed-increment note. Let U(0)=0, U(1)=1, and U(n) be a supplied constructive upper price for n>=2, with a witness formula. Use exact C_0 on small arguments if available. Radius R>=0. At a fixed cut each active node has baseline v and can be edited to v+r for |r|<=R, with nonnegative values and multiplication residues. Allow append corrections as in that grammar; optionally impose its normalized residue cap 2b-2 and sign-coherence at sums, with no separate append.

Define F_X(sigma,r) to be the least constructive accounting cost over ALL cuts of X that have type sigma, within that same finite-radius grammar, with edited value v_X(sigma)+r. A missing state is +infinity. These states are upper bounds on unrestricted C of the associated value, not lower bounds. At a leaf the only type is zero and F_X(0,r)=U(v_X(0)+r) for nonnegative arguments.

At a sum X=Y+Z take every pair of feasible child states (sigma_Y,p), (sigma_Z,q). Determine sigma_X by the geometric transition above. The baseline identity is v_X=v_Y+v_Z. Thus the structural candidate is

    G_X(sigma_X,p+q) <= F_Y(sigma_Y,p)+F_Z(sigma_Z,q),          (2)

with |p+q|<=R. For the normalized coherent version discard pq<0. At a product choose either active child Y and freeze the other Z at b=V(Z), tau=L(Z). Use any feasible child state (sigma_Y,p) and the corresponding parent type sigma_X. Set

    y = v_Y(sigma_Y),  a = v_X(sigma_X)-b*y.

The original merged baseline residue satisfies 0<=a<=2b-2 (at most two partial fragments). For any |r|<=R with a+r-bp>=0, put

    G_X(sigma_X,r) <= M_b(y+p,F_Y(sigma_Y,p)) + U(a+r-bp),      (3)

where M_b(z,F)=0 if z=0, tau if z=1, and tau+F if z>=2; require z>=0. For normalized mode also require a+r-bp<=2b-2. This is an explicit legal construction: the output is b(y+p)+a+r-bp=v_X+r, with the frozen factor paid once, or deleted if the active child is empty. If the child value is one, its formula disappears and only the multiplier is charged.

In (2) and (3), take minima over all displayed candidates, not just any one of them. For each feasible type allow free zero deletion when r=-v_X is in-band, and use the previous ascending-r append recurrence when enabled:

    F_X(sigma,r)=min(G_X(sigma,r), min_{z<r, |z|<=R} [F_X(sigma,z)+U(r-z)]). (4)

Deletion must preserve a feasible underlying cut type; every feasible type already has an offset-zero structural witness, obtained by retaining baseline fragments and merging digits. Thus deletion introduces no spurious cut. Similarly an append uses the same underlying cut as its selected predecessor.

**Proof of exactness.** Induct over original nodes. A cut at a sum is exactly the independent choice of a cut in each child; at a product it is exactly one active-child choice and a cut in that child. The one-bit transition determines the type of the combined cut. For the product, the parent baseline residue is determined entirely by the two types and b, and is therefore the same for every cut realizing those types. The cost recurrence is the identical grammar as for a fixed cut, and every candidate uses genuinely compatible child witnesses. Thus taking minima across cuts at these transitions does not mix incompatible geometric baselines or double-charge a multiplier. The append/deletion operations use a single realized cut as just described. This gives both directions of equality with exhaustive minimization over cuts by induction. QED.

At the root u=1, so all endpoints lie on its grid, its sole type is 0, and v_root=H. Therefore

    F_T^*(r;x,H)=F_root(0,r)=min_{complete cuts K} F_{K,x}^R(r). (5)

**Complexity.** At most 2(2R+1) states per original node, including both potential active-child choices at products; each original node is visited just once because (A_X,u_X) is intrinsic to its path. At a sum or product and in the append recurrence there are O((R+1)^2) transitions. With precomputed original values and costs, this is O(L(R+1)^2) elementary arithmetic/price operations and O(L(R+1)) cost/backpointer entries. The bit cost of arithmetic in N and the price oracle cost are separate. Price arguments have the same cap 2b-2+(b+1)R as before at a product. Do not claim an exact complexity oracle for huge radices, or linear bit-time in L. The implementation stores explicit witness expressions, which can be larger than compact backpointers.

For R=2 there are at most ten states at any node (five at unambiguous nodes). In normalized coherent mode the earlier radius theorem shows that this is **exact even over unrestricted internal offset magnitudes**, provided the root offset is in [-2,2] and the normalized sign-coherence assumptions hold. For unrestricted signed redistribution at sums the bound remains an exact minimizer only for the specified finite band. The earlier counterexamples to unconditional radius-two saturation remain valid.

### Corollary: all-cut prefix/suffix optimization with no ambiguity bits

At x=0 (prefix of length H), or x=N-H (suffix), every nonempty clipped node component has a support endpoint. Hence every node is unambiguous. For these starts v_X=floor(length of overlap/u_X) independent of the cut. Exactly 2R+1 offsets per node suffice for all-cut optimization. This gives two especially simple deterministic anchor screens without searching an exponential cut space. It does not prove that a prefix/suffix screen must succeed at a least counterexample.

## 5. Theorem B — adaptive-cut averaging and a strict improvement

For each x independently choose its optimizing cut; different target constructions are separate formulas. Then

    C(H) <= min_x F_T^*(0;x,H)
         <= (1/N) sum_x F_T^*(0;x,H)
         <= min_K (1/N) sum_x F_{K,x}^R(0).                     (6)

The last inequality is simply sum of pointwise minima <= minimum of sums. There is no requirement that different windows share an affine cut: each is separately charged and evaluates to H. This is a mathematically stronger mean certificate than the best fixed-cut signed-profile mean. For R>=1 and the same exact digit prices, it also dominates the best earlier one-level carry numerator divided by N.

Strict example, from the independent small verification below: take the optimal displayed formula T=1+(2*2)*(1+2*(2*3))=53 (each factor displayed canonically, the displayed cost is 13=C(53); additive order is as written), H=45, R=2. The sum of optimized root costs over all 53 starts is 635 when the cut may depend on the start. The minimum sum over any one fixed cut is 689. Thus the new mean is 635/53 versus 689/53, an improvement of 54/53 leaves per constructed window. This example is not a smooth-power anchor or a new exact complexity result.

For a hypothetical least dyadic failure N=2^k with displayed optimal cost 2k-e, every H=2^(k-h)>=2, h>=1, requires F_T^*(0;x,H)>=2(k-h) for every x. A violation supplies a cut and formula witness by backtracking. The earlier averaging inequalities are strengthened, but there is still no proof that some window or anchor must violate the bound for every hypothetical saving tree. This is a candidate-tree exclusion algorithm, not a direct lower-bound oracle for the unrestricted complexity of N.

## 6. All-window period audit: valid but generally unhelpful at the naive scale

The previous signed-spectrum note gives a periodic cell decomposition for a fixed cut, using the lcm of the two boundary carrier weights. The same construction can be extended to the all-cut optimum, but its apparent computational savings require scrutiny. For all potentially active nodes, partition integer starts by their support endpoints and translations by -H, isolating exact boundary starts. On each cell the same global supports contain the moving endpoints. Take P to be the lcm of u_X over all potential nodes touched by at least one moving endpoint, with empty lcm one. At a node with two moving endpoints, both candidate baseline values (and the ambiguity flags) are invariant under a shift by P; at a node with one moving endpoint, the unique baseline is monotone and changes by +P/u_X or -P/u_X. Split further at its thresholds v_X=1,...,R+2. Then for all in-band offsets the nonnegative/zero/unit/nonunit categories are preserved. A product's merged residue a=v_X-bv_Y is periodic since parent and child share their support and u_Y=b*u_X. A sum's geometric bit transition is periodic as well. Induction in (2)-(4) proves periodicity of every optimized root offset cost on each refined cell. Thus a period sample plus quotient/remainder summation computes the exact root mean and minimum, in principle.

**Important limitation and correction of emphasis:** this naive all-cut period construction does not actually save evaluations in the finite tests (3072 representative evaluations for 3072 starts). Indeed, in any non-singleton initial cell a moving boundary is inside a carrier interval of any fixed cut; that leaf is among the potential nodes, its width equals its ambient u, and the cell cannot extend past its endpoints. The cell length is at most that width, and P is a multiple of it. Consequently the straightforward all-cut period sample has length equal to the whole cell. This is also the reason the previous fixed-cut full-carrier-lcm period can fail to compress when the two boundary fragments move through distinct carriers; constant-profile cells are a separate special case. Do not advertise this lcm as a substantive speedup in N. The proven gain of this note is eliminating cut enumeration per start. A genuine fast all-phase search requires a smaller digit-price period, a digit-transducer or a symbolic interval minimum, or an existence theorem reducing the candidate phase set. None is established here.

## 7. Verification

`verify_adaptive_contextual_cuts.py` imports the preceding signed increment verifier (and its two dependencies) for exact small complexity prices, explicit fixed-cut profiles and tree generation. The new all-cut DP constructs actual formula and cut witnesses and compares every root offset cost against the exhaustive minimum over all complete cuts. It also replays the selected cut independently using the fixed-cut recurrence. The normalized coherent variant and arbitrary reduced displays with R=0,1,2,4 are tested. All cases use the same price convention on both sides of the comparison. This is an independent differential check of the new geometric recursion, not an independent implementation of the entire prior theory.

Executed deterministic run (seed 20261213):
- 106 sampled optimal-display/target cases (n=2,...,55; one sampled optimal display per n; half-height and one arbitrary target, deduplicated).
- 3072 all-cut cyclic-window comparisons; 227493 state entries summed over those evaluations.
- 15323 root-offset witness replays; 197 normalized coherent comparisons; 150 arbitrary reduced display comparisons.
- 106 periodic aggregate checks, but no reduction in representative start evaluations.
- One strict adaptive-mean improvement, N=53, H=45, numerator 635 vs 689.
- Maximum exhaustive cut count among the small optimal samples was only 5. This is a limited regression, not a scalability benchmark.
- A separate artificial display with 32 additive copies of 2*3 has 2^32 distinct ordered carrier patterns, one choice between [3,3] and [2,2,2] in each summand. It has N=192. At H=96,x=7,R=2 the all-cut DP used 1225 state entries and constructed 96 with 80 leaves. This deliberately nonoptimal display demonstrates the ability to avoid exponential cut enumeration, not competitive complexity bounds or measured frontier runtime.
- All assertions passed in the final reduced test run. A larger initial test configuration exceeded its execution time limit; the completed regression is the smaller scope specified above. No speedup claim for the large numerical phase search follows.

## 8. Consolidation and remaining research target

The hierarchy is now: independent fragment prices -> digit-sensitive frozen-context accounting -> one-level carry credits -> signed increment spectrum -> exact all-cut signed spectrum for one window. Preserve the earlier cheap separable average as a potential screening filter and the earlier cut-specific proof/witness code as an independent comparator. The new all-cut optimizer resolves the fixed-window cut-selection gap left by the previous signed-increment note. It does NOT minimize the average with a single cut constrained to serve all windows; it minimizes each window separately, which is enough for the stronger upper bound (6). It also does not optimize all additive reorderings, all possible original displays, or arbitrary unbounded opposite-sign redistribution. The next mathematical bottleneck is the global phase search and the proof of existence of a cheap window for a hypothetical least counterexample, not a further isolated local carry accounting identity. No large historical certificate or literature-priority audit was performed, and no previous file is deleted or overwritten.
