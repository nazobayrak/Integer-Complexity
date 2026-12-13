# Multiscale proportional quotients and exterior-absorbing descent

Integer Complexity Research. Constructive symbolic theorems and small exact-table controls; no new exponent lower bound or universal conjecture proof. The Drive archive reports pure equality through 140 and unresolved 141. Neither that certificate nor the newer factorization certificates for the residuals were replayed here.

## 1. Synchronization and targeted audit

Read `laminar-carry-and-phase-adaptive-descent-2026-12-13.md`, `digit-sensitive-contextual-averaging-2026-12-13.md`, `signed-contextual-increment-spectra-2026-12-13.md`, the rounded division section of `unified-descent-and-contextual-complexity.md`, `least-counterexample-hard-halving-defect-2026-12-12.md`, and the recent residual-skeleton XXXII note. The laminar floor-rounding DP is already polynomial on a supplied unshared tree; the signed profile already propagates bounded offsets along a fixed affine cut. Neither is claimed here as new. Existing multi-factor norm equations constrain prospective edits. The present increment instead constructs a specific exterior-absorbing edit without solving a norm equation, and builds a phase-free DP that allows both children of a product to be edited, with different quotient scales. It complements, not replaces, cyclic and signed profiles. The newest residual-skeleton note reports v29 factorization progress on Q-1,Q-2, not closure of the unrestricted complexity labels for Q=(2^141-1)/7.

Audit: the previous mean and cyclic event formula have no role in the proof below. One implementation qualification: the earlier phase-adaptive checker immediately returns an original subtree at full demand, so its numerical comparison is with that implemented grammar (on optimal supplied trees, full-demand retention is safe). Do not describe the numerical comparisons as a theorem that the new grammar dominates every affine or nonlinear edit. The new code reconstructs actual expressions and retains the constructive oracle as a baseline. This is a targeted, not exhaustive, Drive audit. Literature priority not determined.

## 2. Quotient band algebra (proved)

Let T be a positive read-once tree with literal-one cost L and value N. For a node v let n_v be its value. Use virtual 0 with cost zero only as an empty term; omit multiplication by a unit, and delete zero factors. Fix a positive integer q and radius R>=0. Let D(q) be the set of positive divisors of q. Define, for d in D(q),

    B_v(d) = [max(0,floor(n_v/d)-R), ceil(n_v/d)+R] intersect Z.

Unlike a cyclic arc, the center is proportional to the original node's numerical value and does not depend on a selected path. All node occurrences are separate. At a sum both children use the same d. At a product each scale allocation ef=d is allowed, and both children are edited: one at scale e and one at scale f. Zero states are formal, and positive states are ordinary formulas. Let U(x) be a constructive price with supplied formula of cost U(x), U(0)=0; the implementation takes the better of binary and ternary recursive Horner constructions. Let cost(P) be the supplied leaf count of a candidate. For any nonnegative integer candidate p of value at most x, appending U(x-p) yields x. Denote this operation by Repair(p,x).

The following elementary scale-closure explains why the state bands are meaningful:

* At a sum, for each floor or ceil target of (a+b)/d, some pair of floor/ceil targets of a/d and b/d adds to it exactly. Proof: the sum of the two floors is f, and the remaining fractional parts lie in [0,2); the target differs from f by 0,1,or 2, and exactly that many nonzero fractional parts may be rounded up. For radius R>0 every state in the sum band can likewise be written as an exact sum of states in the two child bands. The sum of their integer intervals contains the parent interval: the lower endpoints add to at most max(0,floor((a+b)/d)-R), and the upper endpoints add to at least ceil((a+b)/d)+R. For the lower endpoint when both floors exceed R, use floor(a/d)+floor(b/d)-2R<=floor((a+b)/d)-R; when one is at most R, use the other alone; when both are at most R the lower sum is zero.
* At a product ab, for ef=d write x=a/e, y=b/f. The product of floors is at most floor(ab/d). Its deficit is at most x+y+1, since xy-floor(x)floor(y)=floor(x){y}+floor(y){x}+{x}{y}. When e|a and f|b, the repair is exactly zero. This supports true simultaneous division of both factors; the previous affine grammar holds one factor fixed at each product. The residual may still be large, and no universal cheap-repair claim follows.

## 3. Exact finite grammar and phase-free DP (proved)

For every node and divisor keep a table P_v(d,x) of the least supplied cost for the grammar below, for x in B_v(d). Also keep a bank K_v(d) of *unrepaired* product candidates. At a product v=ab its bank consists of each product of two child-state formulas at scales e,f with ef=d. A product is simplified by the zero/unit rules above. At a sum v=a+b, the bank is the union of the banks of the two children. Thus the bank contains candidates from product roots reached through only addition gates; it is not an expansion into all monomials. Retain the least supplied cost per bank value. At a literal the bank is empty.

For P_v(d,x), take the minimum of the following legal constructions:

1. independent U(x), or the supplied original if x=n_v;
2. at a sum, every sum of two child states at the same scale d, if its value p<=x, followed by Repair(p,x);
3. at any node, every bank candidate of value p<=x, followed by Repair(p,x);
4. any already-computed smaller target in the same node/scale band, followed by a nonnegative repair (compute in ascending x).

This is exact minimization of this stated finite grammar by induction on nodes, then ascending x. Every candidate has the correct numerical value, and product children are separately paid. The bank can pass through an addition without retaining its other branch; its direct repair can absorb the discarded exterior and the product rounding correction into one positive formula. It never uses subtraction. The implementation uses actual witness formulas, not free DAG sharing. Each state is an upper bound on ordinary C(x), not a certified lower bound; a failure to find a cheap formula proves nothing about optimality.

Let B=2R+2 bound band size and S(q)=sum_{d|q} tau(d) the total number of ordered scale splits across scales. For q=2^h3^j, S(q)=((h+1)(h+2)/2)((j+1)(j+2)/2). Without exterior absorption, each product has O(B^2 tau(d)) candidates, so O(L B^3 S(q)) oracle calls suffice; sums and same-band appends fit this bound. With banks passed up addition chains, a product candidate may be visited at O(L) ancestor occurrences, giving the conservative bound O(L^2 B^3 S(q)) oracle calls. There are O(L B tau(q)) target states. Use backpointers for succinct witnesses; materialization pays every occurrence. For smooth q and fixed R this is polynomial on a supplied formula since h,j<=O(L) when q<=N, all numerical arguments have bit length O(L+log(R+1)), and a binary price oracle runs in polynomial bit time. For unrestricted q the divisor-list computation is a separate issue; the code uses trial division for nonsmooth q. No phase enumeration is needed. There is no claim of a polynomial algorithm for global integer complexity. To recover a cheaper formula for N/q simply use the state P_root(q,N/q) when q|N; the exact target always lies in the band.

Monotonicity: increasing R, allowing all divisor splits rather than just (1,d),(d,1), or allowing exterior absorption rather than the product bank only locally can only improve this grammar's upper bound. This follows by inclusion of candidates, induction on the tree and ascending x. It does not assert dominance over all cyclic phase edits; take their minimum when useful.

## 4. Exterior absorption theorem: universal one-step two-factor repair

Let N=A+ab, A,a,b positive integers, q>=2 dividing N. Define H=N/q, u=ceil(a/q), delta=q u-a (0<=delta<q), and

    d = max(0, ceil((delta*b-A)/(q*u))),
    v = b-d,
    r = (A-delta*b+q*u*d)/q.

Then

    H = u v + r,   v>=1, r>=0.                                      (1)

The formula is an exact positive construction: q divides A+ab, hence the numerator of r is divisible by q; the definition of d ensures nonnegativity. Since H>=ceil(a/q)=u, the identity d=max(0,b-floor(H/u)) shows d<=b-1. When d>0, r<u. In fact d is the smallest nonnegative decrement of b which makes u(b-d)<=H. Moreover

    d <= ceil(delta*b/(q*u)) <= ceil((q-1)*b/a).                     (2)

If a >= (q-1)b then d<=1. In particular at HALVING, always label the larger factor a>=b: replacing a by its upper rounded half and replacing b by either b or b-1 always suffices, with one positive residual repair. This is a different constructive operation from halving a single factor and freezing its sibling, and from imposing a prospective squareclass/norm rigidity condition.

In the special case q=2, a,b,A odd, a>=b, there are two explicit options:

    H = ((a-1)/2)*b + (A+b)/2,
    H = ((a+1)/2)*b + (A-b)/2              if A>=b,
    H = ((a+1)/2)*(b-1) + (A+a+1-b)/2    if A<b.                     (3)

The second and third lines are cases of the same ceil-factor rule. For the unit exterior A=1 and odd b>=3, the final correction is just 1+(a-b)/2. Hence a close pair of odd factors needs a repair governed by its difference rather than by the size of the smaller factor. We do not assume that factors are close or that decreasing a factor by 1 reduces its complexity.

### Conditional least-counterexample application

Let N be a first dyadic failure or numerically least mixed-power failure, with optimal displayed A+ab of cost B(N)-s, B(2^i3^j)=2i+3j, s>=1. Use a proper smooth divisor q with H>=2. By optimality each subtree is optimal; by minimality C(H)=B(N)-B(q). Equation (1), interpreted with omitted multiplicative units and C0(0)=0, gives the necessary inequality

    C0(r) >= C(A) + [C(a)-C(u)] + [C(b)-C(b-d)] + s - B(q).         (4)

Proof: the constructed quotient has cost at most C(u)+C(b-d)+C0(r), including unit cases as a safe upper bound. Compare with C(H), and substitute C(A)+C(a)+C(b)=B(N)-s. In the odd-odd unit-root case and a>=b>=3, (4) specializes to

    C(1+(a-b)/2) >= C(a)-C((a+1)/2) + C(b)-C(b-1) + s-1.         (5)

A certified upper bound smaller than the right side excludes the specified root display, provided the original cost or its saving and the relevant complexity differences are certified. Neither difference is assumed positive. For any q with a>=(q-1)b, the radius-one bank grammar captures this very edit at an additive root A+ab: the product bank contains scale allocation (q,1), u in the first child band, b-d in the other; it can pass through the addition to H and repair the whole residual r in one step. For general factor ratios, radius >=d suffices. When a product is flattened, group its factors into two nonempty blocks (each represented by separate original subtrees) before applying the lemma; testing all possible regroupings is not claimed efficient.

For example N=210=(2*7)*(3*5), q=6, the split scales 2 and 3 give H=35=7*5 with 11 ones. A stronger control on an optimal displayed tree N=1140=(2*15)*(2*19), q=4, uses simultaneous halves 15 and 19 to obtain 285 at 17 ones. The single-active proportional grammar costs 19 at R=0,1,2, as does the independent oracle for 285. The exact all-splits table verifies C(1140)=21 and C(285)=17. This demonstrates a strict gain from simultaneous scale allocation even on an optimal supplied expression, not a new saving at any smooth endpoint.

## 5. Executed verification and limitations

`proportional_quotient_audit.py` uses the tree and formula checker in the previously archived `phase_rounding_audit.py` (both needed). It builds the exact all-splits C table through 260, samples two optimal displayed trees per composite N with seed 20261213, and checks every proper nonunit divisor q. The new DP uses only the independent constructive binary/ternary oracle, not exact C of its targets. Tested R=0,1,2, with no-absorption and no-split controls at R=2, and compared against the minimum of the implemented prior raw and normalized cyclic phase grammars over every integer phase. Fresh results (see log):

* 1,946 tree/quotient configurations; 9,730 reconstructed root witnesses checked against their value and leaf count, and exact target lower bound;
* radius-two method strictly improves the independent oracle in 28 configurations; strictly improves the old combined cyclic phase minimum in 2, with no old phase minimum better in this particular sample;
* radius 2 improves radius 0 in 1 case; general divisor splits improve the single-active control in 1; no strict gain attributable solely to exterior-bank absorption in this small optimal-tree sample. Do not count the absorption theorem as a demonstrated empirical speedup;
* 42,592 exterior identities and minimum decrement formulas checked for a,b in 1..44, q in 2..12, two valid A choices each; one-step inequality verified whenever applicable;
* separate all-splits table through 1140 verifies the explicit split control described above. The smooth divisor generator was added after the main small run; it was separately checked on 2^141 and does not change the divisor sets. No full run of the algorithm at exponent 141 was performed.

The comparison is constructive and finite, not evidence of a new certificate. In particular no additional k=141 residual root type has been closed. The missing theorem remains a sufficient uniform gain across all optimal candidate trees, or an arithmetic restriction forcing cheap rounded corrections. The new radius-one exterior identity reduces part of this question to actual complexities of near-halves, unit-decrement factors and a single residual. No claim that this relation closes the global gap. Existing research files remain intact.

Internal references:
- Laminar and phase adaptive: https://drive.google.com/file/d/11G0XGORh0ZhmRIU4d4xkAuGSny0IzIhy/view
- Signed increments: https://drive.google.com/file/d/1k-xXoGqKPky6wv9PkicIgsWLYUi9642p/view
- Digit-sensitive averaging: https://drive.google.com/file/d/1-APBZDAdg5BdbMmYMyUATdkklzwtJflT/view
- Unified descent: https://drive.google.com/file/d/1NuzhZRktW5QKRgEHirNCPM1QaskuZCRz/view
- Hard halving: https://drive.google.com/file/d/1WzZEIHictYpt0RkvSFHMmmJQ2ga27ghO/view
- Residual skeleton XXXII: https://drive.google.com/file/d/1ybCRdWABwzspWg2rdiRoullfSDkbBHff/view
- Prior phase checker: https://drive.google.com/file/d/199dEWgZLyB97yXna_U5b98HGpAkkhdRH/view
