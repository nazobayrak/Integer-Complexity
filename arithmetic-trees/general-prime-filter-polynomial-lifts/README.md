# Higher prime-power levels for a repeated weighted subtree

This is **general arithmetic-tree theory**. Leaves may be arbitrary positive integers with arbitrary declared weights; addition and multiplication may have distinct charges. No literal-one cost, named target family, or dyadic exponent is used. This complements S57's [multiplicative-order plateau](https://github.com/nazobayrak/Integer-Complexity/blob/688ce662aa3d417dae668b6e55e0a6aaff29c6ad/research-tracks/ic-s57/general-prime-order-plateaus-dec15.md) and the S67 examples where agreeing at a low residue level does not preserve a higher-order witness.

## Normalize the repeated-subtree map

Freeze the other leaves of a positive tree, and let x be the numeric input to a repeated subtree. All its occurrences are synchronized. The resulting evaluated value is an integral polynomial P(x). Restrict x to the ball a+p^h z for h≥1. From the integral Taylor coefficients c_j in P(a+t), set
```
s = min_{j>=1}(v_p(c_j)+h·j),
F(z) = (P(a+p^h z)−P(a))/p^s.
```
Use infinity for zero coefficients and handle constant P separately. This is an integer polynomial. The initial output congruence modulo p^s is forced on this ball. For stronger levels the question is about F, not just the original valuation or the formal linear coefficient. The coefficient minimum need not be the largest uniform output valuation, because F can vanish as a *function* modulo p while its coefficients do not all vanish.

**Prime-power lift criterion.** F permutes the residues at every level p^q, q≥1, iff (i) it permutes F_p, and (ii) F′(u) is nonzero modulo p for every residue u. Necessity of (i) is the first level. For a zero derivative at some u, all p lifts u+p·t have the same output modulo p², so level two fails. Conversely, given a unique solution u at level q to a fixed target, the next output digit varies as F′(u)·t modulo p among the inputs u+p^q t, giving exactly one solution at level q+1. This argument also gives the local sufficient condition for **one** target class even if other classes fail.

Hence for a target residue N modulo p^Q with Q>s, first check N≡P(a) mod p^s. In the permutation case, the only admissible inputs form one exact class x=a+p^h z where z≡z₀ mod p^(Q−s). This gives an exact weighted-cost rule in any declared input domain: minimize the actual whole-tree cost over that class, accounting for how often the subtree is charged. When every nonnegative z is allowed and the charge is nondecreasing in z, the smallest representative attains the minimum; for z≥1 use the smallest positive representative. Under arbitrary nonmonotone weights use the full infimum, not the first representative. A fixed polynomial/context can reduce how many input digits a target asks for; the theorem is not a universal substitute for higher digits in arbitrary contexts.

## Sharp transitions at the next order

- With h≥1, P(x)=p^((p−1)h)x+x^p on x=p^h z gives s=ph and F(z)=z+z^p. The tied terms still permit unique lifts for odd p (mod p the function is 2z and F′ is 1), but for p=2 the function is zero mod 2. The same tree syntax thus has different first-level behavior at different primes.
- F(z)=z³ at p=3 is bijective modulo 3, but not modulo 9; its derivative vanishes and its image modulo 9 has only three classes. First-order bijection alone fails.
- Strict Taylor dominance of the linear term implies the criterion automatically, but is not necessary, as the odd-prime tied example shows.

    node replay.js | cmp - results.json

The replay checks the exact normalization on positive trees, verifies the criterion for all 722 cubic coefficient vectors over p=2,3,5 at the first two levels, and matches 47 monotone weighted minima directly. The weighted examples use a declared affine charge on positive input labels and one fixed root context, not a minimum over alternative tree grammars.
