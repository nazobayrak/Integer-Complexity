# Exact product law and additive saturation-loss bounds

Theorem 78.1. Let n_T=rank_Q₂(m_F) and t_T=#{i:λ_i\>0}. For independent expression factors, g(XY)=n_Y g(X)+n_X g(Y)+t_X t_Y. Proof: by [the full saturation tensor profile](81-full-saturation-orbit-elementary-profile.md), the α exponents add pairwise, G₁=g, and the number of positive α equals t_T because I⊂K⊂I+2S (use J⊂I+2R and saturation). Apply max(0,a+b−1)=max(0,a−1)+max(0,b−1)+1_{a>0,b>0} to every pair. Thus a product has g=0 iff both factors have g=0 and at least one has no positive Smith torsion. The t_X t_Y term is exactly the new deeper loss produced by pairing two positive torsion directions.

Theorem 78.2. Put H_i=R_i/(J_i:2), V_i=im(S_i→H_i), h_i the number of nontrivial cyclic summands of H_i, and c=Σ_{a>0}m_X(a)m_Y(a), the number of equal-nonzero-magnitude child pairs. For F=P+zQ the [exact higher cancellation projection theorem](82-exact-higher-cancellation-projection-formula.md) at i=1 gives

    U=2[ℓ₂(H_X⊗H_Y)−ℓ₂((H_X/V_X)⊗(H_Y/V_Y))],
    g(F)=U−Δ₁,   0≤Δ₁≤min(U,max(0,r_F−1)c).

In particular g(F)=U without nonzero magnitude collisions. Also U≤2(g_X h_Y+h_X g_Y): the pre-cancellation image is the sum of the images of V_X⊗H_Y and H_X⊗V_Y, with phase duplication; each tensor term is a quotient of h_other copies of V_i. Tensor lengths are Σ min(a,b) over cyclic exponent pairs. These bounds concern deeper loss, not total ordinary Smith length. The colon and projection proofs are centralized in Section 82.

Corollary 78.3. If either child has robust valuation ≤1 then H_F=0 and g(F)=0. If both children have g=0 then also g(F)=0. The same proof for a flattened sum of t independent operands gives U=2^{t−1}\[ℓ₂(⊗ H_i)−ℓ₂(⊗ (H_i/V_i))\], and the same error bound using the number of cancelled nontrivial signed coordinates, since the sum of the child difference ideals and the tensor description of H_F extend to all t. Equality holds if no combination of nonzero active signed operands cancels. All these zero-loss classes have the full mixed Smith formula of Section 77, even if their robust valuation is arbitrarily high.
