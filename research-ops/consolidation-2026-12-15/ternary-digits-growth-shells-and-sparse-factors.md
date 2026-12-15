# Ternary digits, growth shells and sparse factors — canonical reading map

Input snapshot [c5cf3ee](https://github.com/nazobayrak/Integer-Complexity/commit/c5cf3ee764ccb3f5178419fd2e9cab1edffb9580). Scope: ordinary literal-one integer complexity; no inference to unrestricted dyadic optimality or a new exponent certificate. Existing literature citations are inherited from the underlying notes, not freshly verified here.

## 1. Digit-sum filters and exact windows

The [sharp uniform digit-sum coefficient](../../integer-complexity/ternary-digit-sum-defect/README.md) is the primary elementary inequality:
delta(n)>=log_3(9/8) log_2 s_3(n).
Equality at 2 proves sharpness of the uniform coefficient. Since 9^6>2*8^6, it implies the older [integer screen](../../integer-complexity/ternary-digit-sum-defect-bound/README.md), s_3(n)n^18<=3^(6C(n)). The earlier induction has been replaced by this implication, preserving the exact original benchmark (not recomputing it with a different filter).

The [general cutoff normalization](../../integer-complexity/near-ternary-power-windows/README.md) specializes to [cutoff seven](../../integer-complexity/adaptive-digit-expansion-bound/README.md). With M the cutoff, residual additions charge at least q_M=1−3 log_3(1+1/M) and each nonternary atom has positive defect. For a given defect budget, enumerate affordable atom-count tuples and residual addition counts A. Each monomial coefficient uses a subtuple, and there are at most 2^A monomials; multiplication by 3 preserves digit sum, so this gives a finite certified digit ceiling. Keep the cutoff-seven benchmark because its tuple work and exact trial comparisons are independent numerical evidence. The repeated charge/expansion proof now cites the general proof.

For 1<=d<=3^(k−L), s_3(3^k−d)=2k−s_3(d−1)>=2L. This converts any proven digit ceiling strictly below 2L at the trial defect into a uniform lower bound throughout the window. This one identity explains the gap applications in all three notes.

[Sharp dyadic-width windows](../../integer-complexity/sharp-dyadic-width-ternary-windows/README.md) combines the cutoff-45 numerical ceiling with a constructive endpoint:
3^(2^j)−1=2 prod_(i=0)^(j−1)(1+3^(2^i)).
For 0<=j<=12, k>=2^j, the minimum complexity over the window of width 3^(k−2^j) is 3k+j−1. This is stronger than a lower bound at a particular offset, but not a uniqueness claim or an all-j theorem. For G_k=3^k−2^k, separate gap certificates can be stronger than any of these digit bounds. Do not replace the historical 608 lower bound for G_200 by 605 or 607 merely because a newer method is more general.

## 2. Growth-shell hierarchy: different outputs from the same geometry

Write E(b) for exact maximum at b ones and H_b(theta)={n:C(n)<=b,n>theta E(b)}. Padding by a unit factor is allowed for this exact-budget enumeration, but need not preserve minimality.

| Requested information | Canonical source | Scope |
|---|---|---|
| General fixed-defect counting and valuation ranks | [Fixed-defect rank shells](../../integer-complexity/fixed-defect-rank-shells.md) | Efficient finite-cover theorem; exponent floor(D) and rank refinement by valuation. |
| Exact polynomial growth exponent at every fixed relative threshold | [Width staircase](../../integer-complexity/growth-shell-width-staircase/README.md) | J_s(theta) determined by limiting E(b-j)/E(b); distinct values, residue class of b. |
| Explicit exact grammar near half-growth | [Half-growth transition](../../integer-complexity/half-growth-shell-width-transition/README.md) | Above-half linear candidate grammar, equality at half admits quadratic branches in some classes. |
| Leading linear constants | [Leading coefficients](../../integer-complexity/linear-growth-shell-leading-coefficients/README.md) | theta>3/5, coefficients of K for b=3K+s; not exact bounded remainders. |
| Exact residue maxima | [Compiled four modes](../../integer-complexity/four-mode-compiled-shell-maxima/README.md) | Specific two-thirds/five-eighths grammars; exact orbit lookup, not merely shell cardinality. |

The staircase's leading-face argument: in an efficient low-defect representation, requiring a selected set I of internal variables in every retained monomial removes at least |I| paid positive constant additions. The projected value W_I has complexity at most C(n)-|I|. If all selected exponents are large, n/W_I is near one uniformly over the finite catalogue. This excludes more than J_s(theta) simultaneously large variables. Matching separated unit successors of ternary powers give the lower bound. The catalogue-free exact grammars for named thresholds and the residue-max solvers retain operational content not supplied by this asymptotic proof. In particular preserve the small-budget exceptions, explicit prefix lists and exact replays in the four-fifths, three-quarters, two-thirds, five-eighths, three-fifths and nine-sixteenths notes.

A useful numerical distinction: the fixed budget defect bound uses b−3log_3 n while the intrinsic defect uses C(n)−3log_3 n. The former includes unused budget. Exact shell membership or a rank bound is not determined by intrinsic defect alone.

## 3. Sparse ternary factor optimality

For N=3^r prod_i(1+3^k_i), the displayed cost is 3(r+sum k_i)+d. A saving forces true defect <d−1. The efficient finite low-defect cover at that ceiling has degree <=d−1, not d. The common joint-gap lemma says that if equal positive sums of powers of three have coefficient sums less than 3^(L+1), the union of both start-exponent lists can be split at gaps >L and the sums agree inside each cluster. This follows by reduction at the first exponent of the next cluster. Cite [the explicit three-factor theorem](../../integer-complexity/general-arithmetic-theory-three-ternary-binomials-2026-12-14.md#a-joint-gap-lemma) for this common proof.

- Three factors: the explicit threshold 29 and all exterior ternary scales remain useful even though the later theorem also covers three factors asymptotically.
- Four factors: [uniform all-scale stable optimality](../../integer-complexity/general-arithmetic-theory-four-ternary-factors-all-scales-2026-12-14.md) is the widest statement, with effective absolute N, all k_i>=N, all r>=0. The [paired rays](../../integer-complexity/general-arithmetic-theory-four-ternary-paired-rays-2026-12-14.md) are included; their concrete collision proof and band-count method remain distinct. Its repeated joint-gap derivation is now a canonical reference.
- The [dyadic-ray root count](../../integer-complexity/general-arithmetic-theory-dyadic-rays-four-ternary-factors-2026-12-14.md) is a distinct algebraic mechanism, not redundant just because the comparable-scale four-factor statement is weaker. It supplies a trinomial root bound and a higher-d conditional theorem.
- Five-factor statements have extra scale/support restrictions; the all-scale d<=4 theorem does not settle the five-factor case. Do not extrapolate the degree or root-count obstructions without checking them.

The leading-face charge in the shell staircase and inequality (1) of the all-scale four-factor theorem are closely related: both remove paid constants at marked active introductions, while keeping the full active coefficient or projection. Their precise outputs differ (evaluated selected face versus coefficient with inactive exponents specialized). Retain both statements and their applications.

## 4. Pruning and provenance

Three repeated proof passages were replaced by stronger/general canonical references (weaker digit-sum coefficient, cutoff-seven charge/expansion, paired-ray joint-gap lemma). A stale scope statement was qualified by the later all-scale theorem. All original texts remain recoverable from the input snapshot. No complete proof or replay file was found wholly redundant by this audit; no physical file deletion or historical benchmark rerun. The specialized exact grammars, numerical ceilings and independent algebraic proofs remain available.
