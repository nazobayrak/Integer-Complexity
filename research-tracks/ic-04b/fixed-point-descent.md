# IC 04B: fixed-point descent
Source: dyadic-theory/category-theory-faces-and-equivariant-descent.md, main blob 362af426cc5904373c19109ae3c1b7e66259bfc2.

Fix a reduced alternating tree T, binary monomial support S, and G=Aut(T). The witnessed subgroup category has objects H<=G with nonempty S^H and arrows K->H for H<=K. D(H)=conv(S^H) and affine inclusions define a faithful functor (source thin). Binary points are extreme, so V(D(H))=S^H. The source's section 7 gives objectwise expression-polytope realization. Support intersections satisfy S^<H,K>=S^H intersect S^K; no hull intersection assertion is made. Subgroup enlargement cannot increase vertex count or dimension.

On the orbit category, a G-map G/H->G/K specified by gK with g^-1 H g<=K induces D(K)->D(H), x->gx. It is well-defined since K fixes x, and composition follows by multiplication. Restrict to nonempty fixed sets. This is a contravariant affine-embedding functor, not necessarily faithful.

Counterexample to equivariant facial realization: T=(1+1)(1+1) is optimal since C(4)=4. Its square has factor-swap g(x,y)=(y,x). H=<g> fixes precisely (0,0),(1,1). The hull is a diagonal, not a face. Any facial representative must be an edge, but g exchanges all four edges in pairs. Since gHg^-1=H, equivariance would require an invariant edge, impossible. This is an exhaustive four-vertex check and a proof of nonexistence of a universal equivariant facial choice, not an extrapolation. It does not disprove arbitrary nonequivariant choices.

No new arithmetic bound claimed. Next: characterize recursively when actual fixed hulls are faces and restrict the orbit diagram accordingly.
