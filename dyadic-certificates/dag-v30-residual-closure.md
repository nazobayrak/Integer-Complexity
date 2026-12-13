# DAG v30 — verified residual closure and complementary partition demands
Follow-up to v29. No previous files replaced. This is a finite computer-assisted lower-bound result, conditional on the completeness of the project's defect-13/4 catalogue, as used by the existing IC18 reference verifier. The historical equality through 140 and v23 reduction were not replayed in this round.

## 1. Main new results
Put Q=(2^141−1)/7=398227592830903984670280683440149312606793. Write C for integer complexity and A=C_+ for additive-root complexity. The joint certificate independently replayed establishes

- C(Q−2) >= 273 (unrestricted, both root kinds).
- A(Q−1) >= 274 (additive-root only).

These are exact finite lower bounds, not just discovery output. The previous v29 report left both unrestricted residual inequalities open. Only the product-root exclusion C_times(Q−1)>=274 is still needed for these two residuals. Even its closure would not by itself prove C(2^141)=282: the remaining exterior branches must still be eliminated. No new pure-power exponent is claimed.

The joint replay regenerated the 13/4-defect catalogue at depth 271 and checked all 920 recorded divisor cones with the separate v16 scanner. Output: 2 target queries, 0 UNKNOWN, 9,929 negative rows, 115 positive rows, 447 factorizations; 30.41 seconds internal, 32.10 seconds wall, 1,209,660 KiB peak RSS. The verifier is the unchanged reference IC18 replay, not the v29 discovery engine. The combined certificate was made from the Q−1 additive proof and a Q−2 unrestricted root result after checking that all supporting lines of the latter were contained in the former; the combined file itself passed replay.

## 2. How the residual closed
Q−2=17*1100591*39529547999*538436660154627448799047. Its four primes give 16 divisor vertices and seven proper unordered two-factor partitions. The earlier run had obtained A(R)>=264 for R=(Q−2)/17=23425152519464940274722393143538194859223. The separately replayed 13 proper-divisor atom queries at budget ceilings (the `targets5` and `plus5.cert` files) plus the separately replayed `high`/`high3.cert` query supply the following partition lower-bound sums, with the four primes in the order above, indexed by binary masks for one side (mask includes the first prime):

| Mask | Lower bound on split, allowing flattened products on both sides |
|---:|---:|
| 1 | 273 |
| 3 | 274 |
| 5 | 275 |
| 7 | 275 |
| 9 | 274 |
| 11 | 274 |
| 13 | 274 |

These sums are obtained by taking the minimum over partitions of each factor using the independently verified additive labels; C(17)=9 follows from exact small DP. The minimum 273 closes the product branch. The joint certificate also verifies this unrestricted conclusion directly without depending on this separate partition calculation.

The previous additive run had three outstanding factoring dependencies. Exact factor proposals completed them:

```
39822759283090398467028068344014931260678
 = 2*3*71179841890517*93244468811695553591547389
79645518566180796934056136688029862521356
 = 2^2*3*71179841890517*93244468811695553591547389
79645518566180796934056136688029862521357
 = 11*13*302734113463711*1839771745319788959946109
19911379641545199233514034172007465630338
 = 2*7*107*1019*1601*93557131*9688886897*8988210649357
```

The last dependency emerged after incorporating the first three. ECM/SymPy proposed factors; the replay checks exact product identities and Pocklington/trial-division certificates independently. No probable-prime assertion is treated as proof. With these hints the Q−2 additive-root query at budget 272 returned NO over all 36 small-exterior tasks. The standalone replay passed (7,366 negative rows, 97 positive rows, 387 factorizations, 556 cones). The Q−1 additive-root query at budget 273 then returned NO over 54 tasks, and the joint replay verified both claimed conclusions above. No completeness assumption about the discovery hint pool is needed.

## 3. New partition-demand screening lemma
Let n>1 have a certified complete factorization, and let L(d) be certified lower bounds for the additive-root cost of every proper divisor d>1. For x|n let P_L(x) be the minimum sum of labels over multisets of proper divisors of n whose product is x, with P_L(1)=0. If x=n require at least two factors (automatically satisfied by excluding n from the atom set). An optimal product-root formula may be flattened, replacing each additive-root factor by an optimal additive-root expression if desired. Each flattened factor f has cost >= L(f). Hence P_L(n) <= C_times(n).

**Complementary demand lemma.** If a product-root formula for n has cost <= t and contains an additive-root atom d in its flattened product, then

A(d) <= t - P_L(n/d).

Proof: remove that occurrence of d. The remaining atom multiset has product n/d and costs at least P_L(n/d). This argument works even with repeated factors: remove exactly one occurrence. Thus an atom d can belong to any cheap product only if L(d)+P_L(n/d)<=t. The quantity t−P_L(n/d) is an admissible upper ceiling for its cost in every such product. Conversely, if for every remaining critical atom d we certify A(d)>t−P_L(n/d), no cheap product exists. In fact any certified subset of these exclusions that hits every low-weight multiset suffices. The set of critical atoms can only shrink under pointwise increases of the labels, because P_L is monotone. A negative answer to a demand query strengthens the label to at least its ceiling plus one. Unknown answers never strengthen labels. Positive answers do not imply the parent has a cheap product: the complement estimate is only a lower bound.

The recurrence P_L(x)=min_{f|x, p|f, 1<f<n}(L(f)+P_L(x/f)) for any fixed prime p|x is complete because some atom carries p. It runs over the finite divisor lattice. Complement demands use the same memoized DP for all atoms, rather than enumerating all partitions repeatedly. This is a threshold-directed version of the earlier critical-path and divisor-lattice method, not a claim of published novelty. It avoids launching expensive searches for atoms whose complement already makes the total budget impossible.

## 4. Experimental Q−1 product attack (NOT a new certified lower bound)
Q−1 has 768 divisors. A direct joint discovery query with exact prime hints returned C(Q−2)>272 but UNKNOWN for C(Q−1)>273, with numerous unresolved factoring dependencies. To reduce redundant queries, the experimental script `q1partition.py` computed complement demands from growth/small-DP labels and provisional negative rows from that run. Before the new targeted batch the provisional minimum relaxed cost was 270, with 112 critical atoms, of which 85 were beyond the exact small table. It launched just these 85 queries at their complement demand ceilings. Discovery returned 23 NO, 6 YES, 56 UNKNOWN. Recomputing the provisional labels reduced the critical set to 87; the minimum remained 270, with a surviving relaxed path 2*2*2*3*3*5530938789318110898198342825557629341761 and atom weights 2+2+2+3+3+258. This is not a cheap representation, only a relaxation. The independent replay of the large exploratory certificate timed out after a partial cone scan. Therefore neither the provisional label improvements nor the 270 bound nor the 87 count is a certified mathematical conclusion from this experiment. The experimental folder is explicitly isolated from verified files. The next step is to target that large atom's ceiling 261 and use dependency-directed proof trimming or independently replay smaller batches before treating any new labels as established.

## 5. Audit and reproducibility
The verified joint certificate is self-contained relative to the unchanged reference verifier and catalogue-completeness theorem. The separate `plus5` and `high3` certificates are retained for the product-lattice cross-check, with completed replay logs from the preceding run. Discovery hints and seeds are not authoritative. The new negative experimental result (timeout, unchanged minimum path) is retained to avoid repeating a blind batch. The supplied code does not replace the baseline engine. No exhaustive historical audit or external literature-priority check was performed. The complete v30 package includes exact input queries, certificates, logs, reference verifier dependencies, the inherited engine sources and experimental partition-demand script. Large generated catalogue files are intentionally omitted. No background computation is promised or running on behalf of this report.
