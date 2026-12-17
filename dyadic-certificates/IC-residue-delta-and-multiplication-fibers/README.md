# Exact residue envelopes from cost improvements and multiplication fibers

[Faster generator, digit bounds and power-search tests](power-search.md)

Extend the existing [value-sorted GMP recurrence](https://github.com/nazobayrak/Integer-Complexity/blob/da0a69f24987c82f2c20bab2eb5be035d6475fc9/dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp) used in the dyadic verifier. This is independent of the [CRT projection saturation](https://github.com/nazobayrak/Integer-Complexity/blob/4af91c20bed15799f2def8242d8c966f424b933f/arithmetic-trees/crt-projection-capped-joint-envelope/README.md) and works for prime-power moduli such as 729, as well as composite joint ones. The table fixes a literal-one budget and produces exact numeric residue maxima, not named formula witnesses or a phase-cell join.

## Two exact skips

Write D_t(r) for the at-most-t maximum in residue r modulo M (zero for an empty class). At row t initialize the answer to D_(t−1). A root at budgets i+j=t cannot improve any destination if either operand is not new at its allocated budget: if D_i(a)=D_(i−1)(a), the very same numeric operand is attainable at one fewer one, so the proposed result was available in row t−1. The same applies on the right. In mode 3 sort and join only the positive entries that strictly increased versus their previous budget. For the upper-bound early breaks it is then safe to use the maxima of those restricted lists.

Further, at a multiplication with fixed positive left entry of residue a, put g=gcd(a,M). Right residues b,b' give the same product residue iff b≡b' mod M/g. Mode 4 precomputes a value-sorted list of only the largest new right operand in each such fiber. Since the left value is positive, this dominates every other member of the fiber. Keep one genuine right entry as representative; it is not a synthetic combination from separate predicates. Product maintains its sorted early cutoff. Addition uses the full list of new right entries, since b↦a+b has no nontrivial fibers. Neither optimization relies on prime decomposition of the input formula, or reduces the set of mathematical obligations. By induction the table is identical. An application that counts all tied witness identities would require a separate provenance representation.

## Matched benchmarks and the real verifier

Through budget 258 the three modes agree byte-for-byte on all 960,113 cells in 12 distinct moduli. The mode-0 unpruned recurrence also matches all 12 prefixes through budget 30. Mode 3 alone reduces big-integer multiplication evaluations by 2.5–9.6%; mode 4 reduces them by 6.8–36.7% versus mode 2. For mod 729 mode 4 takes 620,743,124 such evaluations versus 736,233,980. The mode-4 ten-table hashes also match the pinned dyadic tables, and replacing all tables with mode 4 independently reproduced both proof replays that close the [factor-21 +4 case](https://github.com/nazobayrak/Integer-Complexity/blob/25f270630716ab0074b2f7425cf6cf14d6591018/dyadic-certificates/IC-141-factor21-minus4-closed/README.md). This is a backend replacement check, not another case closure.

On two alternating paired runs per modulus, mean setup+compute+write time changed from 6.311 to 4.166 s (m=432), 12.405 to 11.772 s (m=625), and 12.879 to 11.576 s (m=729). These local pairings are not large-sample speed estimates. A separate sequential m=729 stress check through budget 399 matched every output byte (291,600 entries including the prefix), with 1.854 billion versus 1.584 billion multiplications and about 31.29 versus 30.21 s total. The stress run used 20.75 versus 21.63 MiB peak RSS; see the raw counters and hash in stress.log. At horizon 258 the recorded paired child RSS reached the same initial 21,308 KiB floor in both modes, so those paired figures do not resolve the small overhead.

Besides the prior table and value-sorted lists, quotient mode stores at most a sum of M/d representative indices per row over divisor parameters d of M with d>1, including d=M. For mod 729 this is at most 364 indices per row, plus vector headers and the small transient seen bitsets. Peak RSS and separate setup, compute and serialization times appear in timing.json. The sample is local, not a universal speed or memory claim.

## Replay

```sh
set -e
g++ -O3 -std=c++17 bound4.cpp -lgmpxx -lgmp -o bound4
for m in 64 81 125 128 169 243 256 343 432 512 625 729; do
  ./bound4 "$m" 258 2 > "b$m" 2> "base$m.json"
  ./bound4 "$m" 258 3 > "n$m" 2> "new$m.json"
  ./bound4 "$m" 258 4 > "q$m" 2> "quo$m.json"
done
python bench.py | cmp - matched.json
```

To reproduce the longer stress check independently, run `./bound4 729 399 2 > stress2`, `./bound4 729 399 4 > stress4`, and `cmp stress2 stress4`.

Use mode 4 to generate the usual `mM` filenames when running an existing certificate. The 12-case frontier and the fully certified dyadic endpoint 140 are unchanged.
