# Additive-lift certificates and extension to defect 39/4

December 12, 2026. Continuation of the heavy-atom research. No literature priority claim. The prior twenty targeted two-atom paths were excluded; this round excludes three more and proves a partial bound on one. No new exponent is fully certified.

## Theorem 1: heavy-core arity and allocation slack
Let C be integer complexity, C_+ be the minimum leaf cost of an additive-root formula, and delta(n)=C(n)-3 log_3 n. Flatten a minimum-cost product-root formula into optimal factors which have no optimal nontrivial product split. Such factors are additive atoms. Their defects sum to the total product-root defect. If no factor has defect <=theta, r theta < D for a total budget defect D. Hence r<=ceil(D/theta)-1. For theta=13/4 and D=39/4 the heavy-only product has exactly two atoms. Define H(f)=floor(3 log_3 f+theta)+1, and let S=t-sum H(f_i). Then S<D-r theta. If S<0 the factorization is impossible. Otherwise the number of nonnegative integral allocations of the full remaining budget is binomial(S+r-1,r-1); checking full-budget allocations suffices because decisions are monotone. For a pair at D=39/4, S<=3, so at most four allocations are required. The new solver changes the exact cutoff to 3^(4t-39)<=n^12, retaining the complete divisor enumeration and additive-root heavy checks of the earlier code.

## Theorem 2: additive lifting from cutoff 13/4 to 21/5
For n>=56 with C_+(n)-3 log_3 n<=21/5, let a+b=n be a minimum-cost additive-root construction, a<=b. Both children are optimal. From nonnegative delta(b), C(a)<=21/5+3 log_3 2<7. Hence a<=M(6)=9. Then 3 log_3(n/b)<=3 log_3(56/47)<4/5, which implies C(a)<5 and a<=4. If a=1, delta(b)<=21/5-1+3 log_3(56/55)<13/4. The last strict inequality is exactly 56^60<3*55^60. If a>=2, delta(b)<21/5-2+1=16/5<13/4. Thus the larger summand is already represented by a complete catalogue at defect 13/4, including all permitted multiplication by 3. The case n<56 is covered by direct exact arithmetic. This proves completeness of an additive-only extension up to 21/5, rather than generation of all integers at that defect. For f in the extension, record the minimum displayed additive cost; it is equal to C_+(f), since every minimum-cost additive construction in range has the prescribed shape. The catalogue may contain both atoms and non-atoms, which is safe: every retained entry is a legal formula.

## Corollary 3: factorization-free product-root decision through 42/5
For a product-root construction of cost <=t, first take a minimum-cost product-root construction (not necessarily globally optimal), and flatten its optimal factors to additive atoms. Defect of this construction is the sum of the atom defects. At least two atoms occur; if t-3 log_3 n<=42/5, some atom has delta<=21/5. Enumerate all lifted additive values f<=n/2 and check f|n, C_+(f)+C(n/f)<=t. IMPORTANT: n/2 is a bound, not sqrt(n); the low-defect atom can be the larger numerical factor. This criterion is necessary and sufficient for product-root feasibility in the stated domain. Check f<n and f>=2. No factorization or primality proof of n is required. The finite enumeration uses only the original catalogue through a finite cost cap, and the exact small exceptions. A recursively applied solver can remain within the total defect domain: for n>=4, an additive split a<=b has C(a)>=3 log_3(n/b) (a=1, b>=3; a>=2, C(a)>=2>3 log_3 2), so the residual budget defect of b never increases; use the known exact smaller-addend cost, obtained by finite DP, rather than recursing on the smaller summand. Product queries decrease the residual budget defect by the nonnegative defect of the constructed factor. Every recursion decreases the integer. The direct smaller-addend enumeration can be expensive; no claim of practical large-scale speed is made.

## Corollary 4: general lift window
For any theta>0 and d<theta+1, set A=M(floor(d+3 log_3 2)); choose F>2A sufficiently large that 3 log_3(F/(F-A))<=theta+1-d. If n>=F and additive-root defect<=d, the smaller summand a<=A by the same initial cost estimate, and delta(b)<=d-1+3 log_3(F/(F-A))<=theta. This is a general finite additive lift from a complete theta catalogue. Consequently any product-root budget defect D<2(theta+1) can be handled by the factor-free divisor criterion using the d=D/2 lift (if needed, handle all n<F directly). The cutoff 2(theta+1) is a limit of this argument; no assertion of impossibility at or beyond it. For theta=13/4, this is the open upper endpoint 8.5. Explicit cutoff 8.4 uses F=56 and the four-value alphabet above. Beyond this, the 9.75 heavy pair theorem still applies but needs another covering mechanism or factorization.

## Finite regression (lift_verify.py)
Regenerate the exact small table with small_table.cpp. At N=3,000,000, build light values by scaling the original representative catalogue; compare against the exact table. Generate lifted additive costs via four shifts, compare against direct additive sums restricted to the proven alphabet at n>=56 and unrestricted below 56. Additionally exhaust ALL additive pairs through 2000. Result: 110,444 light values, 98,198 lifted additive values, exact agreement. Compare the factor-free product decision with full divisor-based minimum product-root cost for 1496 integers (4..999 and 500 deterministic random integers from 1000..3,000,000), over 8133 integer budgets in domain; all agree, 1293 of these integers have an eligible product. Runtime 7.922 seconds (includes both reference and candidate checks; not a speed comparison). This regression uses exact complementary costs in the small table, not a full-size factor-free recursive run on the 35-digit targets. The new lift method has not yet been integrated into the large-target solver. A product-of-candidates GCD tree, target-width restrictions, and budget-indexed lift generation are natural next optimizations.

## New targeted k=135 certificate results
Let Q=(2^135-1)/a. The following bounds were computed by the extended heavy solver and replayed offline, using the inherited catalogue implementation. C_+(a) is exact.

|a|C_+(a)|C_+(Q) lower bound|1+C_+(a)+lower bound|
|---:|---:|---:|---:|
|138481|36|233|270|
|11023|29|239|269|
|23311|31|238|270|
|8401|28|241|270|

The root target of 270 is reached for three rows; a=11023 remains one leaf short. This gives 23 independently targeted full path exclusions cumulatively, not an exhaustive classification of all partitions. (The bound 269 excludes savings >=2 for this specific additive-atom path.) Two timed-out factorizations were 3951387368763505699293472716253862927 and 219521520486861427738526262014103495. A run capped at 40 seconds reached four completed rows; the additional selected rows were not completed and no bounds are claimed. Setup 8.804 seconds, 6,179,471 representatives, 1,602,247 atoms. Offline replay verified 442 prime proofs and 93 factorizations and reproduced all four lower bounds. Missing factorizations propagate unknown, never False. Replay uses the same catalogue/decision implementation as generation. No new exponent certificate, no claim of independent catalogue implementation, no overall speed claim.

## Reproduction
```
g++ -O3 -std=c++17 small_table.cpp -o small_table
./small_table
python lift_verify.py
python replay_new.py new.json
```
Fresh bounded search: `python run_heavy.py --output fresh.json` (may be slow, GNU factor and SymPy required). `new.log` is the incomplete generation run, `replay_new.log` and `lift.log` are completed tests. The archive includes the small table for convenience; regenerate before independent replay. Do not use Python -O. The original Google Drive research is preserved.
