# Arithmetic carry chambers and eventual formulas for sparse digit families

2026-12-15. Continues [digit-path inversion](digit-path-inversion.md), [weighted normal form](README.md) and [carry stabilization](structural-carry-stabilization.md). Uses the earlier [structural perturbation coefficient theorem](../general-prime-structural-perturbation/README.md) and [S60 finite semigroup boundary certificate](../../research-tracks/ic-s60/general-tight-menu-apery-finite-boundary-certificate-dec15.js). Positive read-once +/* formulas with a fixed finite alphabet and positive integral leaf costs, nonnegative integral gate fees, no subtraction or sharing. No claim of literature priority or an unrestricted ordinary-complexity solution.

Let g be the common efficient base normalized to make the efficient exponent menu E=<d_i> have gcd 1; its shifted cost is lambda e, lambda a positive integer. E is cofinite by the Apéry argument in digit-path inversion. Write mu for the multiplication fee and K=W+mu.

## 1. Exact finite carry certificates

A fixed template is P=sum_i c_i g^(L_i(e)), c_i positive integral, L_i nonnegative integral linear forms. Expand each coefficient c_i into its base-g digits, labeling each individual unit token by its coefficient index i and digit offset h. There are S=sum_i digit_sum_g(c_i) tokens. A target digit word is n=sum_{j=1}^m a_j g^t_j with 1<=a_j<g and 0<=t_1<...<t_m. Label its R=sum_j a_j unit tokens (a_j copies of position t_j).

Reject unless J=(S-R)/(g-1) is a nonnegative integer. A carry consumes g tokens at one level and creates one at the next. By tracking the descendants of the input tokens through the ordinary base-g carry algorithm, obtain a forest of full g-ary trees, whose roots are the target tokens and whose leaves are the labeled initial tokens. Every internal node is one carry. There are exactly J internal nodes. In particular every leaf depth d is in [0,J].

Theorem 1. Equality P(e)=n holds iff there is an assignment of every initial token (i,h) to a target token at position t_j and a depth d in [0,J], with, for each target token separately,
sum_assigned g^(-d)=1,
and, for each initial token,
L_i(e)+h+d=t_j.
Necessity: use the carry forest above; each full g-ary tree has the displayed Kraft equality by splitting unit mass into g equal parts. Sufficiency: summing the token values assigned to each target token gives exactly g^t_j by the two equations. Summing over all target tokens proves equality. There is also a genuine carry-tree realization: for any multiset of nonnegative depths satisfying Kraft equality, if maximum depth D>0 then the count at D is a positive multiple of g (multiply equality by g^D and reduce modulo g). Replace g such depths by one D-1, repeat; eventually one depth-zero leaf remains. Reversing this procedure gives the full g-ary tree and uses only equal-level carries. Distinct target-token trees can be carried independently even if intermediate levels coincide. Because target multiplicities are less than g, their roots already constitute the normalized digits. No numerical evaluation or congruence sufficiency assumption is necessary after these finite linear conditions are met.

At most [R(J+1)]^S assignments are considered before Kraft rejection; this deliberately crude constant depends on template and digit word, not their digit positions. All Kraft tests are integer tests after multiplication by g^J. The zero-carry case J=0 is precisely a bijection between initial and final tokens at equal levels.

## 2. Exact polyhedral chambers of a tree template

Use the region tree from digit-path inversion:
P_v=A_v X_v product_{u child of v}(P_u+s_u), X_v=g^e_v.
Every formal monomial corresponds to one ancestor-closed vertex set U containing the root. The exponent is L_U=sum_{v in U} e_v. Each coefficient is a positive integer. In particular every path from root to v is a monomial, and its exponent L_v has the unimodular inverse e_root=L_root and e_v=L_v-L_parent. All variables occur in the full-vertex monomial.

For a fixed target digit word and a retained forest pattern from Theorem 1, choose one digit token from each path monomial. Its equation fixes L_v=t_{j(v)}-h_v-d_v. Hence every region exponent is an explicit integral affine function of the target positions t. Substitute into the remaining token equations. Impose e_v>=0, e_v in E, and the original region-nonemptiness restrictions (some otherwise empty leaf regions require e_v>0). Since E is a numerical semigroup with finite complement, membership is a finite disjunction of equalities e_v=k for attainable small k below a conductor and the inequality e_v>=conductor. A conductor is computable from the Apéry table, e.g. max Apéry representative suffices. Thus the feasible target positions for each forest pattern form a finite union of sets of integer points of rational polyhedra. No congruence conditions are necessary after gcd normalization and the finite boundary split. This differs from using only prime residue lattices, which need not give genuine realizability.

The exact cost of the reconstructed tree is c+lambda sum e_v-mu, with c fixed by the catalogue template. The top monomial has exponent sum e_v, so t_m>=sum e_v. Conversely let hmax be the largest nonzero digit offset of any c_i. A final token at t_m descends from an initial token with L_i<=sum e_v and offset <=hmax, and rises <=J levels. Therefore
0<=t_m-sum e_v<=hmax+J.
Split each pattern further by the finitely many integer values z=t_m-sum e_v. On each resulting chamber cost is exactly
lambda*t_m + (c-mu-lambda*z).
This is a stronger conclusion than arbitrary piecewise linear cost: only the leading position contributes an unbounded term. These are template costs, not yet global optima.

For a finite catalogue, minimum cost on the union of its chambers is obtained by taking the smallest intercept among the chambers containing the target vector. Taking a common finite refinement of the affine inequalities gives a piecewise constant intercept; complements of integer affine inequalities are again integer affine inequalities after shifting by one. This is exact, including boundaries and coincidences, and not only an asymptotic chamber statement.

## 3. Uniform bounded defect for sparse targets

Assume the value 1 is attainable in the weighted grammar. This is sufficient, not necessary. Every digit a=1,...,g-1 is then attainable by repeated addition of a chosen formula for 1. All g^e with e>0 are attainable; for e in E use efficient blocks with shifted cost lambda e. For the finite positive exponents outside E choose any attainable formulas for g^e. There is a computable integer B>=0 such that every e>0 admits a formula for g^e of shifted cost <=lambda e+B. (Only the finite exceptional exponents need the fallback construction.) Multiplication by exponent zero is omitted, never charged as a literal unit.

Let M=max_{1<=a<g} W(chosen digit formula for a). Starting at the leading digit, Horner evaluation successively multiplies by g^(t_{j+1}-t_j) and adds digit a_j; finally multiply by g^t_1 if t_1>0. Multiplication adds shifted costs, addition of a fixed digit increases shifted cost by at most M+alpha. There are at most m multiplications and m-1 additions. Therefore
K<=lambda*t_m + M+mu + m*B + (m-1)(M+alpha).
Since log_g n>=t_m, the defect D=K-lambda log_g n is at most that explicit constant, independent of digit positions. This supplies a uniform effective defect budget for every fixed number of nonzero digits, and even every fixed digit sum bound, under the stated attainability hypothesis.

Theorem 2 (sparse-digit complexity chambers). In the above weighted grammar with attainable 1, for each fixed target digit word there is an effectively computable finite partition of all admissible digit position vectors into integer polyhedral chambers, with
C_W(sum_j a_j g^t_j)=lambda*t_m+beta_chamber,
where beta_chamber is an integer constant. Proof: the uniform Horner defect bound guarantees every optimum belongs to the finite-core catalogue proved in README and normalized in digit-path inversion. Apply Theorem 1 and Section 2 to every template and take the minimum. No candidate from the catalogue can undercut the true optimum because every candidate reconstructs a genuine tree. It is unnecessary to test logarithmic defect when minimizing this fixed catalogue. All preprocessing is finite but potentially enormous. This is a structural formula on the class of sparse efficient-base digit words, not a practical runtime claim.

## 4. Eventual affine sparse-ray formula and dichotomy

Take integer affine digit positions t_j(k)=a'_j k+b'_j (nonnegative and strictly increasing for all sufficiently large integers k), fixed nonzero digit coefficients, and fixed m. Every chamber condition becomes an integer affine equality or inequality in one variable k. Its truth is eventually constant, with computable threshold. Under attainable 1, Theorem 2 implies that there is a computable k0 and integer beta such that for all k>=k0,
C_W(n(k))=lambda*a'_m*k + lambda*b'_m + beta.
Even when 1 is not attainable, there is a useful dichotomy: either weighted defect tends to infinity (assign infinity to unattainable values), or it is uniformly bounded eventually and the same exact affine complexity conclusion holds. Proof: if defect does not tend to infinity, infinitely many k have defect <= some integer D0. Those optima are covered by the fixed finite catalogue for D0. One forest chamber is feasible infinitely often and therefore eventually always. It yields genuine formulas with cost lambda*t_m+constant, so defect is bounded eventually. Choose a possibly enlarged uniform integer bound, apply the same finite catalogue argument to all sufficiently large k, and take the minimum. Without attainable 1 or another supplied uniform witness bound this dichotomy does NOT decide which alternative holds, nor give an unconditional effective k0. For ordinary complexity g=3,lambda=3 and 1 is attainable, so every fixed sparse ternary affine ray has eventual exact complexity 3*t_m+beta, not just rays of the form m*3^k. This follows from finite-core positivity and carries and is not claimed novel against ordinary low-defect theory.

## 5. Example: a structural four-digit chamber

Template X_0(X_1+1)(X_2+1), with all coefficients one. For four distinct unit digits at t_0<t_1<t_2<t_3, S=R=4, hence J=0 at every base. All exponents are nonnegative, with the child exponent slots required positive if they have no other actual factor. The root exponent equals t_0, the child exponents in either order equal t_1-t_0,t_2-t_0, and the full exponent equals t_3. Therefore the precise chamber condition is
t_0+t_3=t_1+t_2,
t_0,t_1-t_0,t_2-t_0 in E,
with the required nonemptiness restrictions. This is an actual structural factorization certificate, not just a residue condition. When E is all nonnegative integers, it has no further restrictions beyond the ordered positions. It is a template-specific test; failure does not preclude another template representing the number.

## 6. Replay

Run node carry-chambers-replay.js. Exact integer tests for three coefficients in 1..5, three exponents in 0..4, bases 2,3,5: 46,875 examples, 199,534 final-token groups, 253,125 original tokens, 32,039 carry operations. Verify each group's Kraft equality, normalized digits, and carry count. Separately compare the four-digit chamber with bounded forward enumeration for bases 2,3,5: 1,161 queries, 201 hits, zero mismatches. This checks carry invariants and the example chamber; it does not enumerate the full catalogue, solve all forest patterns, or benchmark eventual complexity cutoffs. The theorems supply the universal conclusions. Existing files and indexes are left intact.

## Next target

Compute actual minimal intercept chambers for small ordinary ternary digit words, or weighted alphabets with more than one tight generator, with an independent exact finite catalogue implementation. Also investigate how the repository's joint gate/face envelopes restrict forest patterns before enumeration. No unrestricted large-digit-sum or binary-ray complexity conclusion follows from the sparse efficient-base results.
