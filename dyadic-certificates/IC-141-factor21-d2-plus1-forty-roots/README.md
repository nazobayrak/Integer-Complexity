# Factor-21 d=2 +1 test: down to 40 product IDs

The [preceding packet](https://github.com/nazobayrak/Integer-Complexity/tree/e769cc382472cbdf5eb82124bcf85f30aacc27bb/dyadic-certificates/IC-141-factor21-d2-plus1-refined-frontier) retained 92 product roots for N=131689018793288354719008162513276889088 at budget 246. Three additional exact tables at moduli 384,576,960 remove one further ID. Extending exact small costs through 8192 and propagating necessary bounds from replayed same-value contexts did not remove any further parent IDs alone. Checking the remaining child budgets from narrow allocations first gives 51 new proof rows and leaves **40** product IDs at the same parent. No additive roots were present or newly introduced. `latest.tsv` contains exact divisor IDs and retained inclusive allocation endpoints. The first unresolved divisor ID is 2. The final six are larger than 8,192. This is the last inner head under factor-21 +1, not the entire dyadic root; eight outer additive cases and k=141 remain open.

**Inheritance rule.** Every seeded C(H)≥k was replayed with the earlier tables and proof rows. If H=a+x or H=ax, then C(x)≥k−C(a), because those root constructions give upper bounds on C(H). Exact costs through 8192 are computed by exhaustive additive and divisor recurrence. Inheritance uses a≤128 for additions and divisors a≤512 for products, only on demonstrated seeded rows. No assumption on integer-complexity additivity or multiplicativity is used.

## Replay

Run the predecessor replay's prep steps through building its 16 hashed tables in a working directory, including `prior.json`, `delta.json`, `fresh.json`, and the pinned `frontier.tsv` (92 rows). In that same directory add this packet, then run:
```sh
for m in 384 576 960; do
  (./bound4 "$m" 258 4 >"m$m") &
done
wait
sha256sum -c more.sha256
python3 verify-new.py verify 64,81,125,128,169,243,256,343,625,729 | cmp - checked.log
```
We additionally checked each new modulus at horizon 22 against mode 0 (all candidates, no pruning); the prefixes matched byte for byte. The verifier first recomputes the predecessor's 92-row frontier on its own dependencies, then loads the new tables, validates all new proof rows in order, and checks the final exact allocation list. No factoring subprocess is invoked for replay. Search effort is not a speed claim.
