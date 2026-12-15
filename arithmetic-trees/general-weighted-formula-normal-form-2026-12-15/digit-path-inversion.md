# Digit-path inversion: an exact bounded-defect formula algorithm

2026-12-15. General positive weighted arithmetic formulas with finite alphabet, integral positive leaf costs, nonnegative integral gate fees, no sharing, as in [weighted normal form](README.md). Builds on [carry stabilization](structural-carry-stabilization.md), the [structural coefficient theorem](../general-prime-structural-perturbation/README.md), and the [S60 Apéry boundary certificate](../../research-tracks/ic-s60/general-tight-menu-apery-finite-boundary-certificate-dec15.js). The scope is exact weighted bounded-defect inversion; ordinary low-defect algorithms already exist. No literature-priority claim.

## 1. Efficient exponent semigroup without residual copies

Let (b_i,k_i) be the finite list of maximizing additive-block value/shifted-cost pairs for growth rate rho. Equality of efficiency gives b_i^k_j=b_j^k_i. Unique factorization puts all prime exponent vectors on a common positive rational ray. Choose a primitive nonnegative integral vector u on the ray, so b_i=h^f_i, h=product p^u_p and f_i positive integers. Absorb gcd(f_i) into h to obtain a base g>=2 and exponents d_i with gcd=1. Then b_i=g^d_i and k_i=lambda*d_i with lambda=log(g)/rho. Bezout applied to the d_i implies lambda is a positive integer.

The exact efficient-product menu is E=<d_i> (nonnegative combinations), with exponent e and shifted cost lambda*e. The empty product e=0 is only bookkeeping. All e>0 in E have a genuine realization by multiplication of efficient blocks. No extra residual coefficient factors are needed. Use an Apéry table modulo any generator d*: the minimum reachable exponent in each residue is obtained by shortest paths with edges +d_i mod d*, weighted d_i. All residues reachable by gcd=1. An exponent e is attainable iff e>=the minimum for its residue, by padding with d*. This both tests and reconstructs a witness, without replacing nonnegative attainability by lattice compatibility.

## 2. Exact digit carry count and localization

For base g and positive coefficients c_i, consider n=sum_i c_i*g^L_i, where each L_i is a nonnegative integer. Define s_g(n) as digit sum and D_g(n) as the set of positions of nonzero digits. Expand each coefficient into its own base-g digits, so the initial token count S=sum_i s_g(c_i) (not the possibly much larger sum c_i). A carry consumes g tokens and produces one a level higher. All carries terminate at the unique base-g digits of n; exactly J=(S-s_g(n))/(g-1) carries are required. Reject a negative or nonintegral J. Follow a token from the lowest nonzero digit of coefficient c_i; its starting level is L_i+ell_i, where ell_i=max{j:g^j divides c_i}, even for composite g. Its final level is in D_g(n), and its number of upward steps is at most J. Thus
L_i in union_{j in D_g(n)} ([j-ell_i-J,j-ell_i] intersect Z>=0).
Each candidate set has at most |D_g(n)|(J+1) <= S(J+1) elements, independent of the numerical magnitude of n. The same necessary condition applies to every nonzero coefficient digit offset, not just the lowest: intersect the sets for all such offsets. Carry constraints alone do not suffice for equality; exact evaluation is retained.

## 3. The rooted path monomial basis

Apply the finite-core extraction in README to any given integer defect budget D0>=0. Replace all zero-defect terminal factors by efficient blocks. At each product region collect the positive-defect terminal factors into A_v (positive integer; 1 may be an empty product, or an actual paid unit), and the efficient factors into one slot X_v=g^e_v, e_v in E. With fixed recorded correction s_u>=1,
P_v=A_v X_v product_{u child of v}(P_u+s_u).
The finite region tree has r=q+1 vertices. Each nonempty-region constraint must be retained: if a region has no fixed genuine factor and no corrected child, its e_v must be positive. Its total shifted cost is c+lambda sum_v e_v, with c fixed by recorded terminal and correction costs.

Expanding P_root gives one distinct monomial for each ancestor-closed vertex subset U containing the root. Its coefficient is product_{v in U} A_v times product of s_w over children w outside U whose parent belongs to U. Proof: at each selected region, select either P_w (include w) or s_w (exclude all descendants of w). All coefficients positive; no collisions in formal independent variables. This is the structural inactive-sibling coefficient principle in this specialized read-once template.

In particular every root-to-vertex path is an allowed subset. Denote the coefficient for that path c_v and its exponent L_v=sum_{u on path(root,v)} e_u. These r linear forms form a unimodular basis: in any topological order their matrix is lower triangular with diagonal ones. The inverse is e_root=L_root and e_v=L_v-L_parent(v). Thus no general integer linear solver is needed.

Algorithm:
1. Compute the full coefficient digit mass S and J for the target. Reject impossible J.
2. Compute candidate sets for the r path exponents using their coefficients and target digit support.
3. Traverse vertices in parent-first order, assigning one candidate L_v. Set e_v=L_v-L_parent (or L_root). Reject negative exponents, failed Apéry membership, or failed region nonemptiness.
4. Optionally apply digit localization to every other monomial and prime-power screens from structural-carry-stabilization (these are only necessary tests).
5. Evaluate the actual template exactly, retain iff n, and minimize its exact cost c+lambda sum e_v-mu over all retained assignments.

Completeness: any genuine representation satisfies all localization, semigroup and region tests, and its unique path exponents are enumerated. Soundness: the membership test and nonempty regions reconstruct an actual tree, and evaluation checks numerical equality. The inverse search visits at most [S(J+1)]^r complete path assignments per template, instead of the naive [1+floor(log_g n)]^r. A fixed template therefore has polynomial bit complexity in log n with a constant depending on the template, including computing digits, evaluating powers (exponents <= log_g n), and exact comparisons. Witnesses can be returned in compressed block multiplicities; ordinary explicit trees have O(log n) leaves for fixed defect and fixed alphabet.

Since the finite catalogue is effectively enumerable solely from D0 and the fixed cost model, this yields a parameterized exact algorithm: decide whether the weighted defect of n is <= D0, and if yes compute C_W(n). Minimize over genuine templates. If no candidate exists or the least cost exceeds the defect threshold, answer no. For integral D0, test the defect inequality exactly as g^(K-D0)<=n^lambda (automatic if K-D0<=0). The preprocessing and parameter dependence may be enormous; no practical speedup is claimed. No oracle for integer factorization is necessary for this algorithm, and the growth base and efficient block list depend only on the cost model. Unattainable n are not assigned a finite cost. This is not a fixed-parameter result for unrestricted complexity without a defect bound.

## 4. A universal digit-sum lower bound from the defect ledger

Let N be the large-addition threshold and epsilon>0 the minimum positive terminal defect gap from README. Write D=D(T). There are at most D/epsilon bad terminals and q<=2D/w0 recorded corrections, where w0=min leaf price. Their total correction charge t_u=W(S_u)+alpha is <=2D. In the semigroup-normalized template the raw coefficient mass H=P_root(1,...,1) satisfies
H <= product_bad v(F) * product_u (1+s_u).
Proof: at each region evaluate X_v=1; P_u(1)>=1, so P_u(1)+s_u <= P_u(1)(1+s_u); iterate. Efficient powers contribute no coefficient mass. Each bad terminal has value <N and log s_u<=rho(W(S_u)+mu)<=rho(t_u+mu). Therefore
log H <= (D/epsilon)log(N-1) + (2D/w0)log 2 + rho(2D+2mu D/w0).
Set B=log(N-1)/epsilon + 2 log(2)/w0 + 2rho(1+mu/w0).
Since digit sum cannot increase on carrying and S<=H, s_g(V(T))<=H<=exp(B D). Consequently for every attainable n,
C_W(n) >= lambda log_g n - mu + (log s_g(n))/B.
At D=0 the digit sum is 1, as it must be for an efficient product. This is a universal explicit (usually weak) digit-sensitive strengthening of the sharp growth bound. It uses the primitive efficient exponent semigroup, rather than replacing the whole tree by a majorant that might change the digits. It does not resolve ordinary dyadic complexity or assert novelty of digit-sum lower bounds.

## 5. Reproducible check

Run node digit-path-inversion-replay.js. Five region shapes, bases 2,3,5, exponent menus Z>=0 and <2,3> (i.e. omit exponent 1), exponents restricted to 0..4 in both inverse search and independent enumeration. An empty fixed unit leaf region is disallowed at exponent zero in the fixture. The script compares direct recursive evaluation to explicit ancestor-closed expansion, then compares all inverse solutions against exhaustive forward enumeration; also checks absent targets up to 100. Executed results: 4268 represented-target queries, 4296 solutions and expansion checks, 2905 negative queries, zero mismatches. The implementation replays the path inversion, not the full preprocessing catalogue or the digit-sum inequality; these are proved above.

## Next direction

Use the full coefficient digit-offset intersections and a carry-flow formulation on the path basis to reduce the parameter dependence. Combine it with the joint gate/face envelope when ordinary gate resources are known, and with exact prime-power order screens where they reduce candidate sets. A separate comparison with Altman's bounded-defect polynomial inversion and later algorithms is necessary before any priority or performance claim.
