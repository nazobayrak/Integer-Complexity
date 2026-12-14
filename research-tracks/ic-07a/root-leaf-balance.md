# IC 07A — root leaf balance
Source: arithmetic-trees/general-arithmetic-theory-sharp-additive-root-bound-with-gate-counts.md, blob 83863d7d34537461eb154a0010e459ab1f132f3b.
 
Theorem (proved). For positive binary formulas on L ones, p=1+#products, additive root, both child values >=h and both child leaf counts >=b (positive integer), define E(s,j) as the balanced product of j positive integers summing to s, zero for s<j. Put t_j=min{s>=j:E(s,j)>=h}, u_j=max(b,t_j). The exact maximum is max over j=1,...,p with k=p+1-j and u_j+u_k<=L of E(u_j,j)+E(L-u_j,k), empty maximum zero.

Proof: for fixed j,k the feasible leaf splits are precisely u_j<=s<=L-u_k because the E maxima are attained independently. E(s,j) has nondecreasing forward differences: writing s=jq+r gives q^(j-r-1)(q+1)^r. Hence the sum E(s,j)+E(L-s,k) is discretely convex, and its maximum occurs at an endpoint. Swapping children absorbs the right endpoint into the scan. Each endpoint maximum is attained by balanced products of sums of ones. No truncation in j is asserted.

Strict positive example L=8,p=2,h=2,b=4: only split 4+4 leaves, child p-counts 1,2; maximum 4+4=8. Witness (1+1+1+1)+(1+1)*(1+1). Without b the exact bound is 2+E(6,2)=11, attained by 2+3*3 with literal sums. Both witnesses are unit-product-free. The resource is independent of L,p,h in the sense these witnesses have different minimum child leaf counts. This is conditional pruning, not a universal bound on optimal roots.

Initial unit-product-free approach: exhaustive attainable-set DP for L<=12,h=2 found no strict positive improvement; a scan of balanced-product envelopes for L<=60,h<=100 likewise found none. These are limited checks, not a general no-improvement theorem. The final resource was changed to root leaf balance. The strict example is proved by enumerating the two possible child gate profiles, not merely tested. No repository-wide novelty claim.

Next: derive certified lower bounds on the leaf count of each candidate summand from independent complexity lower bounds, and measure whether the balance envelope excludes additional root profiles beyond existing pruning.
