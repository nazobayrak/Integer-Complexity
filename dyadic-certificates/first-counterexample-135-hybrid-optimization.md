# First counterexample k=135 — hybrid exact solver and 15 new exclusions

Research checkpoint, December 12, 2026 (local time). This continues `first-counterexample-135-two-paths.md` and the v10 group-cut diagnostics. It is not a proof of the full unit-root case or a new certified exponent. No historical group proposals or earlier power-of-two anchors are used in the bounds below. The 20 targeted factor pairs are drawn from the v10 diagnostic list; that list is used only for target selection.

## Results

Set B=2^135−1. For a pair aQ=B, C_+(a) is the exact minimum cost of a formula with an additive root, and the recorded bound L(Q) is a lower bound on C_+(Q). Thus every formula `1 + A*F` whose two product atoms are additive-root and have values a and Q costs at least 1+C_+(a)+L(Q). The new run checks each product identity and each small additive-root cost independently using the regenerated small-cost table. It rejects every budget below the stated bound. It does not establish exact large-atom complexity.

| a | Exact C_+(a) | Q | New lower bound C_+(Q) | Root cost at least |
|---:|---:|---:|---:|---:|
| 2391991 | 46 | 18209158381398643775545957217759737 | 223 | 270 |
| 2436217 | 46 | 17878597417996887520000045049872951 | 223 | 270 |
| 1197007 | 44 | 36387542400236693121520550632758481 | 225 | 270 |
| 613273 | 42 | 71022436934089913176206925384398679 | 227 | 270 |
| 666967 | 42 | 65304794638835389641934233254818201 | 227 | 270 |
| 322441 | 40 | 135082520417317038848384509883254087 | 229 | 270 |
| 1427953 | 44 | 30502504610361911998022308683315439 | 225 | 270 |
| 77161 | 36 | 564483909823357957041924673750551847 | 233 | 270 |
| 163177 | 38 | 266925749130576756058218681255730471 | 231 | 270 |
| 722641 | 42 | 60273556255291525561533250606132687 | 227 | 270 |
| 348031 | 40 | 125150181925978212640000315349110657 | 229 | 270 |
| 1701703 | 44 | 25595619779644346471336037928631689 | 224 | 269 |
| 286447 | 39 | 152056551354631479203175281120997361 | 230 | 270 |
| 1268551 | 43 | 34335350305884527562007321543451017 | 226 | 270 |
| 2953711 | 45 | 14746243950704765403017407509152497 | 224 | 270 |
| 2987233 | 45 | 14580765198389319923592150244479199 | 224 | 270 |
| 341713 | 39 | 127464108669790506428821700524318159 | 230 | 270 |
| 171001 | 37 | 254712796801656851850643854429309367 | 231 | 269 |
| 40921 | 33 | 1064395859482420354422226967846981527 | 236 | 270 |
| 95281 | 35 | 457133562471847727493539632783727407 | 232 | 268 |

17 paths reach 270, of which 15 are new exclusions and two reproduce the previous report. Three more reach 269, 269 and 268 respectively. The high-defect fallback is responsible for six of the 15 new full exclusions. A lower bound 269 eliminates savings of at least two but not saving one; 268 eliminates savings of at least three. The result only covers the specified two-atom product partitions.

## Exact optimizations

### Compact block index
For the catalogue with cost cap K and cutoff 13/4, sort atoms (f,c) by J=f^3*3^(K−c). For a query (n,t) with defect budget <=13/2, an optimal product has an additive atom satisfying J²>=n³*3^(2K−t). Let q be the integer ceiling of the square root of the RHS. Sort with the exact J as the temporary sort key, then discard per-atom keys. For each block store the maximum key and the product P of all its atom values. Stop when the block maximum falls below q. Compute g=gcd(n,P). Because each atom f divides P, the equivalence f|n iff f|g is exact. Only compute J again for actual divisors. This is identical to the original eligible-atom recurrence, even in a partially eligible block. The per-atom list stores only the original atom value and cost. The catalogue theorem and completeness proof are in the preceding two-paths note and are unchanged. No floating-point comparisons are used.

### Monotone budget memoization
For fixed n, feasibility is upward closed in t. Cache the largest rejected budget and smallest accepted budget, with no inference from unknown results. For a complete product pair a*b=n and total budget t, start i at the maximum of the growth bound and the highest proved impossible budget for a plus one. End at t minus the corresponding lower bound for b. If a is known constructible at cost u, any feasible allocation i>u can be replaced by i=u, freeing leaves for b; hence truncate at u. When C(a) is exactly known, just check that one cost. These restrictions preserve all possible constructions. In the hybrid solver, unknown is a third state and is never cached as false.

### Certified high-defect fallback
The half-defect atom argument is complete only through budget defect 13/2. Instead of expanding the expensive catalogue, for exceptional states with budget defect up to 8 the fallback first enumerates all possible additive splits using the exact width bound, then all factor pairs from a complete certified prime factorization. For each pair test the integer cost allocations above. The width bound follows from n<=E(i)+E(t−i) where i is the smaller cost and E is the classical maximum value function. The numerically smaller addend is at most E(i). When an addend or factor falls in the exact small table, use its exact cost; otherwise recurse on strictly smaller values. All complete negative results therefore follow by induction on n. An unsupported domain, unproved prime, incomplete factorization, or unresolved child yields unknown unless a positive witness exists or all branches can otherwise be rejected. There is a cap of 1,000 distinct exceptional states. No negative result is inferred from resource limits.

SymPy factorint and isprime are used only to propose factors or screen candidates, not as proof of primality. For p<10000, trial division proves primality. Otherwise build a certified divisor F of p−1 from recursively proved primes q. For each such q require a witness a with a^(p−1)=1 mod p and gcd(a^((p−1)/q)−1,p)=1. Require F>sqrt(p) (exact F²>p) and F|(p−1). Pocklington's theorem then proves p prime. Complete factorizations are accepted only if their prime-power product equals n and every prime is proved. The independently runnable `verify_primes.py` checked all 97 saved prime proofs. The factorization search is reproducible from the solver, not a separate full proof DAG; the verifier for prime witnesses does not replay the complexity decisions. The full solver replay is required for that.

## Benchmarks (same machine, single runs)

Original 2-target run: 9.069 seconds inside Python, peak 851916 KiB. Compact block index size 128: 8.256 seconds, peak 767416 KiB, same two outcomes. This is 8.96% lower internal wall time and 9.92% lower peak memory. The size-512 version was slower (10.104 seconds), so the default for the hybrid solver is 128. Peak memory and end-to-end timing vary; the broader 235-cost catalogue has a larger memory footprint.

Exact small-integer DP to 3,000,000: 9,975,536 candidate additive checks, exhaustive recurrence regression through 1,000 passed; table build ~0.53 seconds. The table uses one byte per integer. The recurrence first checks product pairs and uses C(n−1)+1 as a valid upper bound; it only needs additive pairs that can improve that upper bound. The width theorem certifies that all such pairs are covered. C_+ is then computed separately with the same width test but without product root candidates.

On the same 20-target workload, hybrid fallback without the large small table: 8,793 cost-allocation probes and 30,345 unrestricted decision states. With the table and budget-range truncation: 1,111 probes (87.36% fewer), 27,013 states (10.98% fewer), same 17 full and three partial bounds. Overall time 30.706 vs 31.353 seconds, so no overall speedup is claimed for this second optimization. The optimized final run used 74 complete certified exceptional factorizations and encountered four incomplete factorizations. Peak 1,031,844 KiB. It generated 5,687,272 representatives and 1,465,420 atoms at K=235. Catalogue initialization and GCD scanning/factoring remain the primary optimization targets.

## Replay

Requires Python 3.10+, SymPy, GNU C++17, roughly 1.1 GiB RAM. From this directory:

```
g++ -O3 -std=c++17 small_table.cpp -o small_table
./small_table
python hybrid_fast.py --limit 235 --block 128 --small-table small-costs.bin --targets targets.json --max-extra 20 --output reproduced.json
python verify_primes.py reproduced.json.primes.json
python -c 'import json; a=json.load(open("reproduced.json")); b=json.load(open("final-results.json")); assert a==b; print("reproduced all 20 results")'
```

The stored `small-costs.bin` is optional convenience; regenerate it for an independent replay. `baseline.py` is the original reference; `optimized.py --block 128` reproduces the compact index baseline comparison, `hybrid.py` is the intermediate fallback without the expanded table. `final.log` records the completed run. `targets.json` also contains additional untested targets after the first 20. `final-results.json` is the authoritative set of new results, not the preliminary logs.

## Next attack

The two remaining one-leaf-short paths are a=1701703 and a=171001, whose exceptional Q−1 factorization currently contains a composite cofactor 1820644101870828978072282119 and 284913642954873436074545698466789 respectively. The a=95281 path is two leaves short, with multiple exceptional states. Obtain complete prime factorizations with a stronger ECM search and replay only these obligations. Longer term, cache verified factorization shards and reuse them across all target budgets, and generate the catalogue once for the whole unit-root divisor lattice. A global conclusion still requires other two-atom paths, all higher-arity partitions, and the non-unit root classes. No novelty-in-literature claim is made.
