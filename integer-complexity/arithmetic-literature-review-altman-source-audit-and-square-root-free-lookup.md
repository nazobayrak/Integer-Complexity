# Altman implementation audit and inversion without square roots

Arithmetic Literature Review | 13 December 2026, 15:20 Central

What the original Haskell code actually does

Downloaded and source-inspected the author’s public lowdefect.tar.gz (SHA-256 485b3cb220bac66f6303ee006461e55de8865899be02e36158153e14eb62ef36). TernaryFamilies.hs:299–317 enumerates exponent compositions in the sum window: repcpx uses rank d, while exprepcpx uses rank d+1, treating the extra external power as one more exponent to enumerate. Lines 327–340 call the augmented query and apply v3bd for the separate positive target-shift search. Appendix A of the paper documents the sum window; Lemma 6.1 gives the valuation cap. Neither query loop in the inspected archive performs affine or quadratic inversion.

Correction to the previous audit: the O_f((1+log N)^(d−1)) comparison was against a combination of the paper’s existing valuation lemma with its sum window, not a bound on the archive’s augmented loop as implemented. The archived exprepcpx enumerates O_f((1+log N)^d) candidates and can attain that order when the window is nonempty. Separating a constant number of external shifts first reduces the loop by one dimension; solving the final two internal exponents at fixed sum removes another. This is a source-level comparison, not measured runtime against the Haskell program (GHC was not available in this environment).

Concrete comparison: for f=(x+1)(y+1) and N=(3^80+1)(3^60+1), the source window is W=139 or 140. Its augmented loop has 19,881 nonnegative exponent triples. Since v₃(N)=0, the valuation cutoff leaves one external shift and 281 internal tuples. Inversion needs just two window cells and recovers (60,80) and (80,60), both with the same construction cost. These are exact iteration counts for the specified window, not timings.

Square-root-free final step

For a fixed prefix and exponent total, the previous quadratic step solves A·3^k+B·3^(S−k)=K with 0≤k≤S after subtracting constant and product terms. For A,B,K>0 put a=v₃(A), b=v₃(B), z=v₃(K). If a+k<b+S−k, then k=z−a; if a+k>b+S−k, then k=b+S−z. If they are equal, then 2k=b+S−a. Test these three candidates for integrality, range and the original equality. All valid solutions are included. If the equal candidate is integral with common valuation m, an unequal candidate gives z<m, whereas the equal one gives z≥m, so the two cases can be branched if desired.

For positive A or B, K≤0 has no solution. With just one nonzero coefficient, divide by it and test a single power; when both vanish, accept all k exactly if K=0 and record one cost. This preserves the O_f((1+log N)^(d−2)) prefix count for d≥2, removes integer square roots and does not change the fixed-catalogue assumption. Existence and cost can be returned without expanding the all-k family.

Exact replay and measured scope

All 25,956 small cells agreed with both exhaustive exponent search and quadratic inversion. Iterate 0≤A,B≤12, 0≤S≤8, and K in {−1,0,1} plus all actual sums and their ±1 neighbors, deduplicated per cell. These include 392 two-solution cells. Another 6,000 deterministic cells at exponent totals 100–600 matched the quadratic method, with 3,000 nonempty answers. For i=0,…,5999 take A=(1+((199i+83) mod 991))·3^(i mod 21), B=(1+((209i+11) mod 983))·3^((7i+i mod 3) mod 29), S=100+(31i mod 501), k=(173i+floor(i/17)) mod (S+1), K=A·3^k+B·3^(S−k)+(i mod 2).

With exact JavaScript BigInts, precomputed powers, a binary divisibility search for valuations, and integer Newton square roots for the baseline, five alternating-order batches of 24,000 local queries took 52–60 ms for valuation inversion and 93–129 ms for quadratic inversion (median 54 vs 95 ms). Timing is specific to these implementations and inputs. It excludes template construction and is not a whole-catalogue speedup or priority claim.

Next: measure end-to-end time on an actual fixed threshold cover, and profile template construction separately. The current project’s marked forests and signed-gap classifications address structure of values, not this membership subroutine. This note neither speeds the general complexity theorem nor advances a power certificate.

[Author’s public Haskell archive](https://hjaltman.github.io/lowdefect.tar.gz)

[Altman, Lemma 6.1 and Algorithm 7](https://arxiv.org/pdf/1606.03635#page=22)

[Altman, Appendix A implementation notes](https://arxiv.org/pdf/1606.03635#page=32)

[Prior quadratic lookup note](arithmetic-literature-review-quadratic-catalogue-lookup-versus-altman-s-window.md)
