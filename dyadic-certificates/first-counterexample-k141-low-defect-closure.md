# First-counterexample attack at k=141 — low-defect closure without full factorization

12 December 2026 (Chicago). This is a conditional finite computer-assisted result, not a proof of the pure-power conjecture. The project Drive note `03 Powers of two — certificates/Extension through k = 140.md` records a successful replay through k=140. That older replay was not repeated here. All minimum-counterexample claims depend on its correctness; the project defect-three catalogue completeness theorem is an additional dependency. No claim of novelty in the literature is made.

## Summary of results

Let C(n) be integer complexity; C_+(n) is the least cost with additive root and C_times(n) with nontrivial product root. Suppose 141 is the first failing exponent, N=2^141, and an optimal expression has cost <=281. Its root is addition by the previous anchor. The exact integer-break maximum E(i) gives small exterior width 162; only 114 exteriors meet the exact C(A) growth test. A residue envelope (27 moduli: 2,3,4,5,7,8,9,11,12,13,16,17,19,23,25,27,31,32,37,41,43,47,49,53,59,61,64) reduces the list to 53 when B=N-A must have product root. Factoring attempts, Pocklington proof checks, residue/anchor/defect bounds and exact small C_+ labels eliminate 12 more: 19,22,25,28,29,33,36,37,41,44,54,56. The subsequent recursive certificate and independent partition checks eliminate A=6,14,17. Thus 38 possible exterior values survive this particular screen (not 38 actual counterexamples, nor necessarily 38 genuine representations). See final-results.json. Large factor lattices with over 4096 divisors and cases with uncertified complete factorizations were not processed in the first lattice screen. The later recursive search for A=12 remained incomplete; A=3 was not reached by that search.

For the unit exterior, B=2^141-1 has six distinct certified primes 7,2351,4513,13264529,4375578271,646675035253258729. All 202 nontrivial unordered partitions were checked independently using successive prime insertion. Initial residue/small/anchor/defect-plus-one-layer labels yielded minimum 272. New recursive additive-root certificates prove

C_+(398227592830903984670280683440149312606793) >= 269,
C_+(88240104770862837285681516383813275561) >= 246.

Eight additional additive labels leave a unique minimum-weight partition at bound 275: 7 times the first of these two targets, with weights 6+269. Consequently C_times(B)>=275 and the total cost of the unit-exterior case is at least 276 (not yet 282). Other partitions have lower-bound sums >=276. This does not rule out a one-leaf saving. The next unit goal is C_+(B/7)>=270; the defect cap blocked the current generic recursion, not an actual cheap formula.

The extra complete branch exclusions are:

| A | Product budget | Replayed admissible-partition lower bound | All prime partitions | After atom descent caps |
|---|---:|---:|---:|---:|
| 6 | 276 | 277 | 51 | 22 |
| 14 | 273 | 274 | 51 | 14 |
| 17 | 272 | 273 | 2751 | 2751 |

The bounds in this table apply to hypothetical counterexample formulas after descent caps; they are not necessarily unconditional bounds on C_times(N-A).

## Exact width and product-dominant normalization

For positive a+b=n with a<=b and cost <=h, there exists i with 1<=i<h, E(i)+E(h-i)>=n and 2E(h-i)>=n. Thus a<=W(n,h)=max min(E(i),floor(n/2)) over these i. In this computation W(N,281)=162. If the larger summand B has additive root X+Y with X<=Y, regroup the displayed expression as (A+X)+Y. Since Y>=(N-162)/2>162, Y cannot be the smaller summand of this new split. The smaller A+X must again be at most 162. Repeatedly regroup until Y has product root (its value rules out a leaf). Hence every hypothetical counterexample has at least one of the screened exteriors and a dominant product. This establishes coverage, not uniqueness of the exterior of every tree.

Residue growth uses exact monotone maxima for at-most leaf budgets, each residue, and root kind; child residue pairs determine output residues, and the maximal representatives give the maximal value. Repeated padding is budget carry-forward, not extra leaves. uint256 arithmetic is safe through budget 281 (all maxima <2^150). The 10-million small table is rebuilt from the exact increasing-integer recurrence using integer-break additive-width exclusion and explicit proper divisors. Exact C_+ for n in that table uses h=C(n-1)+1 and tests every potentially improving split with width W(n,h-1). For other n, additive-root lower bounds also use up to seven incremental full width tests (width cap 2000); stopping does not assert exclusion of an untested split.

## New recursive factorization-free closure lemma

Let h be a hypothesized budget for n>1, and suppose h-3 log_3 n < 6. If an expression with product root costs <=h, flattening is unnecessary: its two optimal child complexities have nonnegative defects, and their sum is <=h-3 log_3 n. At least one child has defect <3. The existing catalogue theorem guarantees that stripping all powers of 3 from any such child (with cost <=281) leaves a core in the generated catalogue. The core need only be listed, not have an exact stable complexity. Therefore every possible product-root representation has a proper factor in the finite set D(n) formed by taking all catalogue cores dividing the 3-free part of n and restoring any number of threes up to v_3(n). For each f in D(n), it suffices to verify L(f)+L(n/f)>=h+1. This does not need a complete prime factorization of n. The defect test is exact: when h>=6 require 3^(h-6)<n^3; when h<6 it holds automatically. Nontrivial factors only; n=1 is covered by the exact base, not a vacuous last-operation recurrence.

If d divides n, every proper factor of d in D(d) is a proper factor of n in D(n), so D(d) is obtained by filtering D(n) for proper divisors of d. This gives inherited candidate sets along product dependency edges without repeated scans. Additive dependencies use their own scan because divisibility need not persist. To establish an unrestricted lower bound g, check every sum of cost <=g-1 via W, and every catalogue-covered product pair under the defect-cap hypothesis. Any needed child inequality has smaller integer argument, so induction verifies all recorded rows. The replay independently reconstructs candidate lists from maximal divisible rows rather than trusting the discovery search. No result is asserted when the defect cap, width cap or proof-search cap is hit. A preliminary implementation omitted a leaf guard and produced invalid provisional bounds above 269; those results were discarded, the guard fixed, and the final rows independently replayed. This is why the unit target 270 remains open.

### Descent and anchors

For a displayed factor or subproduct f divisible by q=2^j with q|A, replace it by an explicit construction of f/q (omit multiplicative unit) and A by an optimal A/q construction. The result has value 2^(141-j). If the original tree had cost <=281, minimality at smaller powers gives necessary upper cap

cost(f) <= U(f/q) + 2j - 1 - C(A) + C(A/q).

It is sound to exclude a path if a checked lower label exceeds its upper cap. U is a constructive upper bound from positive Horner expressions, using exact small C for digits/prefixes. Other anchor lower bounds derive from 2^j = u*n+r for 1<=u<=16 and the least fitting power j<=140. For a given exact prime multiset, the lattice enumerates possible additive-root atoms by partitions; every such construction costs at least the sum of checked C_+ labels. A direct prime-insertion partition checker was used for the final unit and three additional cases.

## Verification runs and dependencies

- Exact catalogue rebuilt at 281, 2,169,849 representatives including 1. Defect-three completeness is inherited from the project, not reproved here.
- `lattice_base.py` (without catalogue): eight exterior exclusions, plus A54 after its factor proof was completed. `lattice.py` (with catalogue and direct sum checks) excluded twelve. Factor proposals by SymPy were accepted only with recursive exact Pocklington checks. Trial division is exact below 100000. Other factoring attempts are unverified/partial and skipped.
- `replay.py unit-recursive.json second-path.json`: passed 192 distinct unrestricted rows, 51 maximal roots, 625 sum checks, 2522 product checks, and both additive targets.
- `replay.py unit-plan.json`: passed 22 distinct rows, 8 maximal roots, 84 sum checks, 262 product checks, eight additive targets.
- `replay.py branches.json`: passed 252 distinct rows, 64 maximal roots, 916 sum checks, 4502 product checks, 26 distinct additive targets. Counts from different passes can overlap. An attempted combined replay timed out; all three separate replays completed.
- `finalcheck.py` independently enumerated the partitions for A=1,6,14,17,12 and confirmed the totals in final-results.json. It relies on the replayed lower labels and earlier lattice check, not on speculative search proposals.

## Reproduction

Python 3, GNU C++17 with Boost headers; SymPy is only needed to propose new factorizations or witnesses, not to replay existing certificates. Run from extracted package:

```
g++ -O3 -std=c++17 residues141.cpp -o residues141
./residues141 281 2 3 4 5 7 8 9 11 12 13 16 17 19 23 25 27 31 32 37 41 43 47 49 53 59 61 64 > residues.tsv
g++ -O3 small.cpp -o small
./small 10000000 > small.bin
python -c "from catalogue import catalogue; d=catalogue(281); f=open('cores.tsv','w'); f.writelines(f'{n} {c}\\n' for n,c in d.items()); f.close()"
python screen.py
python lattice.py
python replay.py unit-recursive.json second-path.json
python replay.py unit-plan.json
python replay.py branches.json
python finalcheck.py
```

Do not rerun discovery scripts unless seeking new claims (some replace JSON files). The generated arithmetic tables are not embedded; regenerate with the commands above. This note and the code/certificates package are separate new files rather than overwrites of earlier research.
