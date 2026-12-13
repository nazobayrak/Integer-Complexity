# Heavy-atom certificates: three remaining targeted paths at k=135

December 12, 2026. Continuation of `first-counterexample-135-hybrid-optimization.md` in the Drive research folder. This proves three specific two-additive-atom paths impossible, not the full k=135 case. No literature priority claim.

## Results
Let Q=(2^135-1)/a. C_+(n) is the minimum leaf count of an additive-root expression. The following exact small additive costs and lower bounds on the larger additive costs were proved by executable search:

| a | Q | C_+(a) | lower bound C_+(Q) | root lower bound |
|---:|---:|---:|---:|---:|
|1701703|25595619779644346471336037928631689|44|225|270|
|171001|254712796801656851850643854429309367|37|232|270|
|95281|457133562471847727493539632783727407|35|234|270|

The earlier 17 independent path exclusions plus these three make 20. Other two-atom partitions, higher-arity unit-root partitions, and non-unit root cases remain unresolved. These certificates do not use earlier dyadic anchor bounds.

## General heavy-core theorem
Use C(n) for integer complexity, and delta(n)=C(n)-3 log_3(n). An atom here is an integer f>=2 with no optimal nontrivial product construction. Flattening an optimal product yields a product of such atoms whose costs sum exactly to C(n); it terminates since each factor is smaller. Each atom has an optimal additive-root formula. Defect is nonnegative and additive on the optimal product. Suppose a complete atom catalogue through cutoff theta>0 is given. If delta(n)<=D, either an atom has defect <=theta or the number r of atoms is at most ceil(D/theta)-1: each heavy atom has defect strictly >theta. This generalizes the half-defect test and separates the small number of expensive factors from the cheap catalogue factors. For theta=13/4 and D=8, the heavy-only nontrivial product has exactly two additive atoms.

For a budget t with t-3 log_3(n)<=D, a heavy factor f must cost at least H(f)=floor(3 log_3(f)+theta)+1. In a heavy pair a*b=n, H(a)<=i<=t-H(b). There are at most max(0,ceil(D-2theta)) integer allocations, since the interval length is strictly less than D-2theta. With D=8 and theta=13/4, at most two allocations suffice. If one factor is in the exact small table, its cost must equal that exact cost in any optimal construction; the branch can discard a factor whose true cost falls below H. Additive-root decision is sufficient to reject remaining heavy pairs. Using unrestricted exact small costs in the test can only widen its witness set (and any accepted construction still proves feasibility). The integer thresholds use 3^(4i-13)>f^12 for heaviness. Cached unconditional lower bounds can only strengthen the filter.

## Completeness of the solver branch
For each query with budget t at defect <=8, test all feasible additive splits using the existing maximum-value width bound. For a nontrivial optimal product, use the complete certified divisor list. If any light atom exists, test its exact catalogue cost and recursively check the complementary factor. The underlying catalogue (see previous two-paths proof) stores minimum-cost representatives modulo optimal multiplication by powers of 3. Any light atom other than 3 must be present unscaled: a cheaper or equally cheap scaled representation would give an optimal product, contrary to its atom status. The explicit factor 3 is also included. Looking up all representatives, not only atoms, is a harmless enlargement of valid product candidates. If no light atom exists, the heavy-core theorem leaves exactly two additive atoms. Enumerate each unordered divisor pair, and test all admissible allocations using additive-root search (or exact unrestricted small-table costs, as above). If all fail, the query fails. Induction on n establishes correctness; every recursive query is smaller. Unproved prime, incomplete factorization, out-of-domain query, or unresolved branch is unknown, not a rejection. The earlier cutoff catalogue generation/width logic remains a dependency of this proof, not a newly derived or independently implemented algorithm.

## Exact arithmetic certificates and offline replay
The four previously unresolved composite cofactors split as:

- 1820644101870828978072282119 = 10074204139 * 180723367995156821
- 284913642954873436074545698466789 = 1020252758033 * 279257900271863734933
- 9101386665997058360173 = 30024284947 * 303134168959
- 1250988080696210168884782995867 = 802236078131407 * 1559376491281781

GNU factor proposes factors; none is trusted without a recursively checked trial-division or Pocklington witness. All 162 prime certificates and 34 complete factorizations were checked again by replay.py. The latter verifies factor products and reconstructs divisor lists without running GNU factor or SymPy primality/factorization. All complexity decisions and the catalogue are recomputed, not simply read from the saved results. Regenerate the small exact table before replay (the archived binary is convenience only). The replay shares the inherited catalogue and decision implementation; this is a reproducible certificate rather than a separately implemented verification of the catalogue.

## Benchmarks and limitations
Three-target generation: 23.03 sec elapsed, 1,030,840 KiB peak RSS, 7,089 general recursive states; 34 exceptional states, 238 light-factor probes, 290 heavy-pair cost probes; no missing factorizations. Offline full replay: 14.68 sec, 1,030,556 KiB peak RSS, same decision counts and answers. Catalogue setup 7.788 sec on replay; 5,687,272 representatives and 1,465,420 atoms. Exact table regenerated through 3,000,000, 9,975,536 additive pairs checked, exhaustive recurrence regression through 1,000 passed. The unrestricted fallback with GNU factor reproduced the first two targets but the comparison was interrupted before the third, so no apples-to-apples full speedup is claimed. Its partial output is retained as factor.log, factor.json, explicitly NOT a completed benchmark. On the first two targets it used 6,053 recursive states versus 2,757 in the heavy solver. The new offline replay is materially faster than its own generation because factorization search is eliminated. No new certified exponent is claimed.

## Reproduction
Python 3.10+, GNU C++17, about 1.1 GiB RAM. GNU factor and SymPy needed for generation, not replay. Run:

```
g++ -O3 -std=c++17 small_table.cpp -o small_table
./small_table
python replay.py heavy.json
```

For fresh generation: `python run_heavy.py --mode heavy --output fresh.json`. For all old targets use `--all` (not tested in this round). `heavy.json` contains all proof witnesses, factorizations and the three final bounds. `heavy.log`, `replay.log`, `table-replay.log` record actual runs. `hybrid_fast.py` is inherited from the previous archive. Do not use Python -O, which disables verification assertions.

## Next method
For larger defect budgets, strip catalogued atoms recursively and use a bounded-arity heavy core (at most ceil(D/theta)-1 factors). Enumerate heavy-factor budget vectors using the residual budget t-sum H(f_i), and use additive-root certificates rather than arbitrary product recursions. If complete factorization is unavailable, a complete modular upper-bound filter or a certified divisor exclusion is still needed for the heavy core; the theorem alone does not justify skipping it. A persistent proof store keyed by n can share factorization witnesses across exponent targets. A further independent catalogue implementation and full coverage of root partitions are the next verification priorities.
