# The three-slot prime-level obstruction survives tensor powers

The [single-copy weighted-tree connection](https://github.com/nazobayrak/Integer-Complexity/tree/f0704a1945b2880641e726dafbce01c98930826e/arithmetic-trees/general-prime-three-slot-characteristic-separation) takes xy z with all three labels in {1+pa:0≤a<p} and tests output 1 mod p². Its support tensor is T(a,b,c)=[a+b+c=0 in F_p]. Every bipartite cut has rank p, but the tensor is equivalent to a full p-dimensional diagonal over C and not in characteristic p. The question here is whether the obstruction goes away as a negligible loss after many copies.

**Asymptotic separation.** Over characteristic p, for every real t in (0,1),
```
subrank(T^⊗n) ≤ 3 · [(1+t+…+t^(p−1)) t^(−(p−1)/3)]^n.
```
Subrank here is the largest dimension of an exact shared diagonal obtainable by one independent linear map on each of three ports. The bracket is strictly below p for some t<1: its value at 1 is p and its derivative there is p(p−1)/6>0. Thus the loss relative to p^n is exponential, even over an algebraic closure of F_p. Over C, the character change of basis gives subrank exactly p^n, and all the cut ranks over either field are still p^n. The slice-rank method for these group tensors is published; see [Blasiak et al., On cap sets and the group-theoretic approach to matrix multiplication](https://arxiv.org/abs/1605.06702). The project contribution here is the exact arithmetic-tree lift and scope audit, not a new cap-set bound.

## Canonical weighted-degree slice bound

For three-port tensors supported on digit indices a_(j,k)∈{0,...,m_j−1} (k=1,...,n), suppose each nonzero triple has total weighted degree at most nΣ_j w_j(m_j−1), with w_j=−log t_j>0. A qualifying port has degree at most one third of this. Assign each entry to its first qualifying port and group by that port's full digit index, giving slices. Each qualifying index has weight ∏_(j,k)t_j^a_(j,k)≥∏_j t_j^(n(m_j−1)/3), whereas the sum of weights of all indices is ∏_j(Σ_a t_j^a)^n. Thus slice rank is at most 3∏_j[(Σ_a t_j^a)t_j^(−(m_j−1)/3)]^n. Minimize independently in each t_j. The argument also bounds any local linear image of the supported tensor, since slice rank cannot increase under independent port maps.

A diagonal of size D has slice rank D: given r_c slices on the third port, their common annihilator contains a vector with ≥D−r_c nonzero entries (choose all pivot coordinates nonzero in a row-reduced basis). Contracting gives a diagonal matrix of rank ≥D−r_c while the remaining slices contribute at most r_a+r_b matrix rank. This works over every field. Consequently the same bound holds for exact diagonal subrank.

**Prime-field application.** The indicator polynomial ∏_j(1−(a_j+b_j+c_j)^(p−1)) has total degree ≤(p−1)n and single-variable exponents ≤p−1. Its coefficient tensor meets the one-digit-type hypothesis m_1=p; evaluation on F_p^n is a local linear map. This gives the stated bound without requiring a group-algebra basis change.

**Scope.** This is an obstruction to extracting an exact high-dimensional diagonal, not a lower bound for the tree's leaf weights or the preprint's norm/modular two-error price. In particular the restriction Fourier maps over characteristic zero need not preserve error budgets. The result does not certify a dyadic exponent. The arithmetic lift uses arbitrary positive declared labels, not literal-one complexity.

**Replay.** `node replay.js | cmp - results.json` exhaustively checks 160,192 small tensor entries against the actual modular arithmetic and 320 exact monomial counts through n=64; the general exponential claim is from the proof. For p=2,n=64 the bound is 225425730609504687 versus ambient full rank 18446744073709551616. These are exact integers, not actual measured subrank.
