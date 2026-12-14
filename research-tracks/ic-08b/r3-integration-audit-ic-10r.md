# IC-10R / IC-08B: production R3 integration audit

Status: existing reduction confirmed by static source inspection; no production change or speedup claim.

Source tree observed on main: 64f51c94971f033bcb8de6e02156ce1b934508dc (untruncated recursive tree). Package prefix packages/integer-complexity-residual-cone-r3/Algorithms/cone141/. run.sh blob 409485d67e1eaf34559628a04febbea852cbae73 lines 11–12 routes verify to make verify-r3; Makefile blob 4bda7cd1b4e3ae0838b510cc0b994d9728f6cfc9 invokes replay_r3.py slice.json slice.lucas. replay_r3.py blob 41e1b6421c042c199c94d2bb3cbc8a1b3a1891c6; replay_opt.py blob 1b3f37f699d9cb28f1331d5f7128a5ce795046b1; pivotlogic.py blob 9054c7917b337e0e43b28cb775edb2054c1bbb68.

## Production main()
- Factor lines 112–118: sorted Cartesian enumeration of complete prime multiset, checks uniqueness/endpoints, then ds[1:] until a*a>n. Predicate lb(a)+lb(n//a)>=h symmetric.
- Heavy lines 129–137: same sorted Cartesian enumeration and cutoff. Nested heavybound(x) is a function of x and fixed earlier verified state; heavybound(a)+heavybound(b)>=h symmetric. Conditional floor must not be exported to unconditional lb. Heavy guard and atom coverage are separate obligations.
- Pivot lines 103–111: ds[1:-1], filter f%p==0 with p=pivot(fs); directed predicate A(f)>upper(f,C) OR A(f)+lb(n//f)>=h, where A incorporates additive-root bounds. The selected prime divides at least one side but may divide both. E.g. n=18, pivot(fs)=2, pair (3,6) requires orientation f=6, not f=3. For n=8 both 2 and 4 pass pivot filter. No unordered cutoff is justified for this code without a new proof.
- Atom lines 120–128: candidate (f,c) designates the atom, with exact eligibility n^3*3^(2c)<=f^6*3^t and c+lb(n//f)>=h. Directed, even if both factors happen to be atoms. f<=n//2 excludes only trivial complements, not all f>sqrt(n). For n=6, atom f=3 is above sqrt(n) but proper; at t=5,c=3 it passes the displayed eligibility and cost guards. This is an illustration of orientation, not a claim of an expanded production row.
- Additive sumcheck lines 83–92 is separate, not divisor enumeration. It uses small-side exact C[a] and lb(n-a) with a<=n//2 and budget-derived width.

Factorization validation lines 55–58 requires product equality and prime certification. For n>=2 and complete factorization, every proper divisor pair has exactly one a<=sqrt(n); strict > cutoff retains square fixed point. Thus successful ordinary/heavy pair loops each have (tau(n)-2+indicator(square))/2 checks. The heavy branch's identical enumeration is justified by the same complete factorization even though it does not repeat endpoint check. The reference replay_opt.py main has the same logic at lines 95–129. cone.py divisors and cone (57–70,82) likewise already use unordered product pairs.

## Evidence boundary
This is a source-level proof of existing pair reduction under the stated factorization and fixed-state hypotheses, not full certificate replay or independent validation of the catalogue, primality, pivot or heavy mathematical lemmas. No new differential execution needed for an unchanged, already-reduced branch; no new timing measured. Earlier standalone IC-08B test is not a production test. Existing code still materializes and sorts all divisors, so a future memory optimization is distinct from reducing predicate counts. Preserve numeric orientation if diagnostics or ordering matter. No production edits, Drive edits or shared-index edits.

Next: benchmark allocation/sort costs in these loops separately, and only if material, compare a streaming unordered enumerator on fixed certified factorizations and full replay fixtures before proposing a change.
