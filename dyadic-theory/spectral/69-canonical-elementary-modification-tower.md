# Canonical elementary modification tower and mixed Smith table

Canonical proof for Sections 66, 69 and 70. [Historical proof](https://github.com/nazobayrak/Integer-Complexity/blob/4e299efc7d0a84a24236eced28ece868a92256c6/dyadic-theory/spectral/69-canonical-elementary-modification-tower.md).

Let R be free over Z₂ of rank N, I⊂J⊂R, and 2^r R⊂J. Set J_i=J+2^iR and A_i=J_i/I (0≤i≤r). In the read-once case I=FR, J is the orbit ideal, N=2^d and r is the robust valuation. Write L_i=(J:2^i) mod 2, the derivative ideal I_i(f) by Section 63.

**Theorem 69.1.** Put H_{i,l}=((I+2^lJ):2^{i+l}) mod 2 and b(i,l)=dim H_{i,l}. Then H_{i,0}=L_i, and H increases in either index (multiply the defining equation by two). The quotient A_i/A_{i+1}≅(R/2R)/L_i by u↦2^iu; the image of A_i[2^l] in it is H_{i,l}/L_i, since 2^l(j+2^iu)∈I for some j∈J iff 2^{i+l}u∈I+2^lJ.

Let γ_j(l) be the Smith exponents of I+2^lJ and a_j those of J, each padded to N. The common truncated-length identity is
```
b(i,l) = #{j : γ_j(l) ≤ i+l}
T_i(l) := length(A_i/2^l A_i)
       = Σ_j min(γ_j(l),i+l) − Σ_j min(a_j,i).
T_{i+1}(l) − T_i(l) = b(i,0) − b(i,l)    (i<r).
```
Proof: the colon subtracts i+l from γ, truncated at zero. Since I+2^lJ_i=I+2^lJ+2^{i+l}R, subtract the colength of J_i from that of I+2^lJ_i. The last equality is the difference of these two sums. This proves Theorem 70.1 too.

For l≥1, T_i(l)−T_i(l−1) counts finite cyclic directions of order at least 2^l plus free rank. Thus s_{i,l}=b(i,l)−b(i,l−1) is the decrease of this tail. The finite Smith multiplicities (including unit factors, padded to rank I) obey e_l^{(i+1)}=e_l^{(i)}−s_{i,l}+s_{i,l+1} for l≥1 and e_0^{(i+1)}=e_0^{(i)}+s_{i,1}.

For the actual shortening interpretation, 2A_i⊂A_{i+1}⊂A_i. Automorphisms of a finitely generated Z₂-module induce exactly the automorphisms of its mod-two space preserving the flag of images of finite-order submodules: in cyclic coordinates shorter-to-longer maps vanish mod two; every allowed invertible block-triangular matrix lifts, and Nakayama plus the Hopfian property makes the lift invertible. Adapt the kernel of the elementary quotient to this flag. Its coordinate preimage retains chosen cyclic directions and doubles the others, so s_{i,l} counts shortened directions of order 2^l and 0≤s_{i,l}≤e_l^{(i)}. Free rank is unchanged. For L≥max finite original exponent (0 if none), b(i,l) stabilizes for l≥L, and N−b(i,L) counts doubled free directions. At i=0 for even F, J_1=I+2R, hence A_1=2A_0.

**Theorem 70.2.** At i=r, A_r=M=J/I. Since γ_j(l)≤r+l, T_r(l)=Σγ_j(l)−Σa_j=lz+Σmin(l,ν_j), with free rank z and relative finite exponents ν. Equivalently use 0→M/2^lM→R/(I+2^lJ)→R/J→0. Differences recover all relative torsion tails; mixed generators are [m_F | 2^l J_generators] in the tree case. No tree-linear algorithm or recovery solely from separate Smith lists is asserted.

[Robust-two specialization](66-robust-two-relative-flag-and-the-derivative-bockstein-intersection.md) · [Mixed-table reference](70-two-parameter-smith-table-and-mixed-sum-ideals.md).
