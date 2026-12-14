# Complementary divisor enumeration: exact verifier kernel

Companion: [minimal differential replay](complementary-divisor-replay.py). The earlier [audit](divisor-pair-audit.md) is preserved.

## Theorem
Let n >= 2 have a certified complete factorization into distinct primes p_i with positive exponents e_i. Proper divisors correspond bijectively to vectors 0 <= a <= e excluding 0 and e, by unique factorization. Complement c(a)=e-a is an involution and sends d to n/d. Retain exactly a <=lex c(a). Each two-element orbit contributes exactly one representative; a singleton exists iff every exponent is even, and then d=n/d=sqrt(n) is proper and must be checked once. Consequently the number of representatives is (tau(n)-2+indicator(n is square))/2.

For any deterministic symmetric Boolean exclusion predicate B(d,q), the conjunction over ordered proper factor pairs equals the conjunction over representatives: the omitted orientation has the same Boolean value. For a directed predicate D, use D(d,q) AND D(q,d) on each two-element orbit, and D(d,d) on the singleton. This is equivalent by partitioning the ordered conjunction into orbits. A single orientation alone is unsound in general: n=6, D(2,3)=true and D(3,2)=false. Numeric ordering can be normalized after selecting the exponent representative. This argument assumes a fixed predicate/context, not mutable verification state; cached proof results must retain rule, budget and any relevant context. Factorization completeness and primality must be independently established before applying the kernel.

## Replay
Run `python3 complementary-divisor-replay.py` (standard library only, without -O). Executed locally on integers 2 through 10000 inclusive. Compared complete sorted unordered and ordered pair lists with independent trial division. For each n and each mode checked an all-pass predicate and every single-pair rejection predicate. Actual output:

```
symmetric=46883, directed=83668, accepts_per_mode=9999
```

Symmetric: 9999 accepts, 36884 rejects. Directed: 9999 accepts, 73669 rejects. Zero mismatches. These are finite kernel tests, not full certificate tests; the theorem establishes general equivalence under its hypotheses. No production speedup is claimed: ordered predicate calls are roughly halved only for symmetric predicates relative to an ordered baseline; directed checks still require both orientations. The enumerator itself still visits all exponent vectors. R3 integration, timing and whether R3 already uses this optimization remain unverified. The documented Algorithms/cone141/replay_opt.py path was unavailable in the earlier audit. Next: locate production replay source, inspect predicate orientation and compare fixed certificate replays before claiming a speedup.
