# Saturation-orbit profile and relative obstruction

Put I=FR⊂J⊂R over Z₂, S=R∩(I⊗Q₂), K=J∩S, A=R/I, M=J/I. Here J is the full-rank signed-orbit ideal; write r for its conductor exponent (Section 61), n=rank I, λ and ν for the finite Smith exponents of I in R and J respectively, and α for the n elementary exponents of K in S. Include unit factors. These three lists are distinct.

**Relative module (65.1).** The exact sequence 0→M→A→R/J→0 has torsion submodule M_tors=K/I and A_tors=S/I, since S is saturated in R and K in J. Both free ranks equal rank R−n. For even F, 2^r A⊂M⊂2A by the conductor and J⊂I+2R. Taking torsion and using monotonicity of sorted exponents under inclusion gives (λ_j−r)_+≤ν_j≤(λ_j−1)_+. At r=1, M=2A; at r=0, I=J=R and M=0.

**Full profile.** For i≥0 define H_i=R/(J:2^i), V_i=im(S→H_i). If a denotes the orbit Smith exponents, H_i has exponents (a−i)_+ and is killed by 2^{(r−i)_+}. The saturation quotient is
```
V_i ≅ S/(K:_S 2^i) ≅ ⊕_j Z₂/2^{(α_j−i)_+}.
G_i=length(V_i)=Σ_j(α_j−i)_+.
```
Thus G_i−G_{i+1}=#{α>i}, and e=max α is the least exponent with 2^e S⊂J, at most r (empty maximum zero). The torsion sequence 0→K/I→S/I→S/K→0 gives G₀=Σλ−Σν. Also I⊂K⊂I+2S for even F; reduction in S mod 2 gives identical unit counts for I and K. Hence G₀−G₁=t_T=#{λ>0}, and G₁=Σ(λ−1)_+−Σν=g(T) (77.1). The odd case is trivial. In particular g=0 iff e≤1 iff 2S⊂J; equivalently ν=(λ−1)_+ by the individual inequalities. The simultaneous diagonal form in this case is in Section 77. For r=1 the saturation polynomial is (n−t_T)+t_T t; for r=0 it is n.

**Theorem 81.1 (tensor profile).** Independent products satisfy S_XY=S_X⊗S_Y and K_XY=K_X⊗K_Y: choose direct summand complements of S in R and K in J, then intersect the rational tensor image with the corresponding tensor lattices, using J_XY=J_X⊗J_Y. Consequently the α exponents add pairwise, the polynomial Σt^α multiplies, and e adds. Section 78 is the i=1 specialization; Section 82 gives the additive correction at every i≥1.

**Corollary 81.2.** For minimal first-page rank p=2^(−r) (Section 41.2), the flattened even factors have robust valuation one. Multiply their polynomials (n_E−t_E)+t_E t and the ranks of odd factors. By Section 79, e counts robust-one terminal even factors other than canonical twos. No general pairing of α with λ, or simultaneous diagonalization of I⊂K⊂S, follows.
