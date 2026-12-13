# Bounded-defect catalogue queries: literature audit and a two-exponent shortcut

Verified literature baseline

Harry Altman, Integer Complexity: Representing Numbers of Bounded Defect, Theorems 1.5 and 4.9 (https://arxiv.org/pdf/1603.06122#page=28). Theorem 1.5 gives an exact finite union of ternary substitutions for the strict sublevel δ(n)<s, not merely a cover. Theorem 4.9 supplies cost-labelled low-defect pairs of degree at most floor(s), efficiently representing all strict-sublevel leaders. Taking the appropriate external power of three preserves exact cost when passing from a leader to its chain member. Use cost-labelled pairs, not a bare list of polynomials, to compute complexity by minimization. The hypotheses fix s; they do not give a bound on catalogue size or uniform construction time as s grows.

Harry Altman, Integer Complexity: Algorithms and Computational Results, Algorithms 6 and 8–10 and Question 2.4 (https://arxiv.org/pdf/1606.03635#page=8). Distinguish construction and truncation of the covering from querying a fixed cover. The paper explicitly leaves formal complexity analysis of the stability algorithms open and its powers-of-two timing claims are empirical. It is not a prior claim of polynomial bit time uniformly over all inputs.

Qizheng He, Improved Algorithms for Integer Complexity (https://arxiv.org/abs/2308.10301). The general O(n^0.6154) single-target result is measured in the integer value. A fixed-defect promise algorithm in bit length concerns a different regime, not an improved worst-case exponent for the general problem.

Derived query lemma; checked here, publication priority not established

For A,B,N positive integers, recover all solutions to N=3^j(A·3^k+B) with k,j≥0 using a constant number of exact powers-of-three tests. Write a=v₃(A), b=v₃(B), t=v₃(N), and write A₀,B₀,N₀ for the respective 3-free parts.

• If a+k>b, set Δ=a+k−b>0. N₀=A₀3^Δ+B₀ identifies Δ uniquely if (N₀−B₀)/A₀ is a positive integral power 3^Δ with Δ>0. Then k=b−a+Δ and j=t−b.

• If a+k<b, set Δ=b−a−k>0. N₀=A₀+B₀3^Δ identifies Δ uniquely if (N₀−A₀)/B₀ is that power. Then k=b−a−Δ and j=t−b+Δ.

• If a+k=b, k=b−a; test N/(A₀+B₀)=3^(j+b) for an integral power. In all cases reject negative exponents and verify the equality.

Each unequal-valuation branch has at most one solution. The equal branch cannot coexist with an unequal branch because N₀≤A₀+B₀ in the equal case and N₀>A₀+B₀ in either unequal case. Both unequal branches can occur: A=1, B=3, N=12 permits (k,j)=(0,1) and (2,0). Keep all solutions when computing cost.

Replay: for every 1≤A,B≤12 and 1≤N≤500, compare the three branches with enumeration of k until A·3^k+B>N, testing N/(A·3^k+B) for an integral power of 3. All 72,000 cases matched using exact BigInt arithmetic.

Consequence for a fixed catalogue

A degree-d low-defect polynomial has a positive coefficient on its full multilinear monomial. Every internal exponent in a representation is at most floor(log₃ N). For d≥1 enumerate d−1 of them, evaluate f as A·x+B in the last variable, and solve the final internal and external exponents jointly by the lemma. This uses O((1+log N)^(d−1)) candidates per fixed template, each with polynomial bit cost; degree zero only needs a power test. Minimize the proved construction costs of all matches. With the efficient cost-labelled cover the minimum is exact on the promise δ(N)<s. The theorem does not establish a uniform polynomial-time algorithm when s is part of the input, nor fast stability calculations. For 3-free N the external exponent is already zero and a direct affine inversion suffices.

Next audit: implement the two-exponent inversion on a fixed truncated catalogue and compare candidate counts, including valuation-equality cases. Before a novelty claim, check Altman's section on efficient 3-representation and his implementation for an existing equivalent shortcut. Keep this distinct from the current project's pure-power replay and the previous lane's fixed-gate-count bound.
