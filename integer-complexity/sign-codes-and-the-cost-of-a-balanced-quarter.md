# Sign codes and the cost of a balanced quarter

Let \(C(n)\) be the minimum number of ones in a positive addition–multiplication formula for \(n\). Write \(C_0(0)=0\) for an omitted summand and \(C_0(n)=C(n)\) for \(n>0\). The sign arguments use individual leaf occurrences, each initially equal to one.

## A functor that keeps positive formulas

Use read-once trees with marked inputs and substitution into those inputs. For an abelian group \(G\), send a labelled leaf to a singleton over its label in \(G\). Evaluate sums by disjoint union and products by Cartesian product with labels added. These operations on finite sets over \(G\) commute with tree substitution, up to the canonical identifications of sets. Fibre cardinality sends the result to the semiring \(\mathbb N[G]\). Total cardinality gives the original value. For an elementary binary group, evaluation at a character gives the corresponding signed value. Keeping the tree as well as the finite set gives a positive formula for each nonempty fibre. At a product, sum over all pairs of labels adding to the requested label. Such a formula can duplicate subtrees. Its leaf count is an upper bound for the complexity of that fibre.

## Exact cost of aligning the four fibres

Take \(G=\mathbb F_2^2\). Every read-once tree of value \(n=4h+r\) admits a leaf labelling for which every fibre has size \(h\) or \(h+1\), with exactly \(r\) larger fibres. Here is a short existence proof. An affine permutation of the four labels can be applied to every monomial of a child. Its linear part acts on all leaf labels. For translation, add the same vector to the leaves of a cut meeting each monomial once. Such a cut is a single leaf at a leaf, the union of the two cuts at a sum, and a cut from either child at a product. The affine group on four labels is the whole symmetric group. At a sum, place the two surplus sets consecutively around four cyclic positions. At a product, uniform parts convolve to uniform contributions, including cross terms with a uniform part. For the two surplus sets, a singleton translates the other set and a three-set gives a constant minus a translate. For two two-sets choose distinct line directions, so their convolution covers each label once. An empty surplus gives zero. This proves the induction.

Flatten the top additions of an optimal display into summands \(n_1,\ldots,n_m\). Suppose \(4\mid N=\sum n_i\). Write \(n_i=4h_i+r_i\), \(0\le r_i<4\), and \(s=\sum r_i/4\). Choose one balanced labelling in each summand. Let \(a_i\) be the cheapest available positive channel formula of size \(h_i\), priced zero for an empty channel. For \(r_i>0\) let \(b_i\) be the cheapest channel formula of size \(h_i+1\). Set \(d_i=b_i-a_i\) on these eligible indices and order them increasingly.

**Alignment theorem.** The minimum direct leaf cost of a single fibre of the balanced root, over independent affine relabellings of these chosen child labellings, is

\[
 U_4=\sum_i a_i+\sum_{j=1}^{s}d_{(j)} .
\]

The price here counts the chosen child formulas combined by addition, before optional rewrites across summands. Additional simplifications can lower the cost. For the proof, any balanced root must use exactly \(s\) upper roundings in the selected fibre. Conversely prescribe *any* such \(s\) eligible indices and their cheapest individual channels. Send each prescribed channel to label zero. Child \(i\) now needs \(r_i-\mathbf 1_{i\text{ chosen}}\) surplus slots among the remaining three labels. These row sums lie between zero and three and total \(3s\). Put the required slots for each successive row into the next positions of a repeating three-label cycle. Each row uses distinct slots and each column receives exactly \(s\). Permutations fixing zero realize every required placement while preserving the chosen channel price. Thus all four root fibres have size \(N/4\). Minimizing over the chosen subset gives the formula.

Equivalently this cost is the degree-\(s\) coefficient of the product of the choices \((a_i,b_i)\) using minimum for addition and ordinary addition for multiplication. An ineligible upper choice has price infinity. This is a concrete use of tropical polynomial multiplication. At a least counterexample \(N=2^k\) with saving \(e=2k-C(N)>0\) and \(N/4>1\), the necessary inequality is \(U_4\ge C(N)+e-4\). The same proof applies at a least mixed counterexample whenever \(4\mid N\) and \(N/4>1\).

## Pooling unused carries at any scale

For any divisor \(q=2^i3^j>1\) with \(N/q>1\), now write \(n_i=qh_i+r_i\) with \(0\le r_i<q\), and \(s=(\sum r_i)/q\). Price the lower and upper integers by \(a_i=C_0(h_i)\) and \(b_i=C(h_i+1)\) on eligible indices for the upper price. With the same ordering of the differences, there is a positive construction of cost at most

\[
 U_q^*=\sum_i a_i+
 \min_{0\le t\le s}\left(C_0(s-t)+\sum_{j=1}^t d_{(j)}\right).
\]

Indeed \(N/q=\sum h_i+s\). Round up \(t\) eligible entries and insert the remaining \(s-t\) as a single summand. Explicit formulas give usable upper bounds in place of the exact prices. This part works at every scale and needs no high-rank sign subspace. At a first counterexample, writing \(w(q)=2i+3j\), every bound so obtained must satisfy \(U_q^*\ge C(N)+e-w(q)\), using leastness in the relevant conjecture.

For a two-child root \(N=A+B\), define the actual saving on the two floors by

\[
 D=C(A)+C(B)-C_0(\lfloor A/q\rfloor)-C_0(\lfloor B/q\rfloor).
\]

If \(q\) divides both summands, the two floors already sum to \(N/q\), so \(D\le w(q)-e\). Otherwise the remainders add to \(q\), and the residual correction is one. For \(X=A,B\) set \(\Delta_X=C(\lfloor X/q\rfloor+1)-C_0(\lfloor X/q\rfloor)\). The stronger necessary inequality is

\[
 D\le w(q)-e+\min(1,\Delta_A,\Delta_B).
\]

In particular, at \(q=4\), any positive constructions for the two floors saving at least five leaves in total exclude the display. Four suffice if either ceiling can replace its floor at the same or lower price in those constructions. This includes the even–even case \(A\equiv B\equiv2\bmod4\). If both residues are zero, four suffice directly. All comparisons count the leaf costs of actual formulas at the original root and at its smaller smooth target.

### When one child displays its quotient

Suppose the optimal root actually displays \(A=4X+r\) with \(X>1\), \(1\le r\le3\), at cost \(4+C(X)+C(r)\). Write \(B=4Y+4-r\). Now \(N/4=X+(Y+1)=(X+1)+Y\). Comparing each cost with \(C(N)+e-4\) gives two simultaneous restrictions

\[
 C(Y+1)-C(B)\ge C(r)+e,\qquad
 C_0(Y)-C(B)\ge C(r)+e+C(X)-C(X+1).
\]

At \(r=2\) the literal display is already suboptimal, since \(2(2X+1)\) saves one leaf. For the even family, use the cheaper factored display itself. More generally suppose the optimal root has

\[
 A=2^t(2^j X+1),\quad t,j\ge1,\quad X>1,\quad
 C(A)=2(t+j)+C(X)+1.
\]

Put \(d=t+j\) and assume \(2^d\mid N,\ N/2^d>1\). The same \(B\) must satisfy the following bounds at every indicated scale:

| Scale | Necessary cost at the other child |
|---|---|
| \(1\le h\le t\) | \(C(B/2^h)\ge C(B)+e\) |
| \(t<h\le d\) | \(C(\lceil B/2^h\rceil)\ge C(B)+e+1\) and \(C_0(\lfloor B/2^h\rfloor)\ge C(B)+e\) |

For \(h\le t\), removing \(h\) displayed twos from \(A\) saves \(2h\) leaves. For \(t<h\le d\), the quotient of \(A\) has floor \(2^{d-h}X\) and positive remainder \(2^t\). Build \(N/2^h\) from that floor and the rounded-up \(B/2^h\). The floor uses at most \(2(d-h)+C(X)\) leaves, with a unit multiplier omitted. Leastness gives the upper-rounding inequality by subtraction. Adding one to that same floor lets us use the rounded-down \(B/2^h\) instead and gives the second inequality. For binary \(N=2^k\) these comparisons use only the binary conjecture at smaller exponents. Thus a single inexpensive exact or rounded quotient in the indicated range excludes this displayed family member. The displayed cost hypothesis matters throughout.

## Reading the modulo-eight polar rank directly from the tree

Let \(V_T\) be the binary linear code of sign patterns induced on the expanded monomials of \(T\) by changing individual leaf signs. Its coordinates are indexed by monomial occurrences. The cut used above shows that the all-ones word belongs to the code. Write \(R_T\) for the rank of the binary dot product on \(V_T\), and \(h_T=1\) if some codeword has odd weight, zero otherwise. At a leaf \((R,h)=(1,1)\). The merge rules below use ordinary value parity.

| Node | \(R_T\) | \(h_T\) |
|---|---:|---:|
| \(A+B\) | \(R_A+R_B\) | \(h_A\lor h_B\) |
| \(AB\), both odd | \(R_A+R_B-1\) | \(1\) |
| \(AB\), \(A\) even and \(B\) odd | \(R_A\) | \(h_A\) |
| \(AB\), both even | \(2h_Ah_B\) | \(0\) |

At a sum the codes form an orthogonal direct sum. At a product a word on the Cartesian product is \(f(u)+g(v)\) for \(f\in V_A,g\in V_B\). On the parameter space its dot-product matrix has diagonal blocks \((B\bmod 2)G_A,(A\bmod 2)G_B\), where \(G_A,G_B\) are the two Gram matrices. Its off-diagonal block is the outer product of the parity-of-weight functionals. Passing to the image preserves the rank because the kernel of the parametrization is in the radical. For two odd children split each code into its constant line and even subcode. This leaves the two even subcodes and one nondegenerate constant line at the product. For \(A\) even and \(B\) odd the entire form is the pullback of \(G_A\) under the surjection \((f,g)\mapsto f+(\operatorname{wt}(g)\bmod2)\mathbf1_A\). For both even only the off-diagonal blocks survive. The parity column follows by counting the ones modulo two.

For an odd child, centering a sign word means replacing it by its complement if necessary to give even weight. This bijects complementary pairs with the even subcode. There the signed value is \(n-2\operatorname{wt}(f)\), and its change from \(n\), divided by four modulo two, is \(\operatorname{wt}(f)/2\bmod2\). The polar form is the dot product, of rank \(R_T-1\), since the odd-length constant word splits off orthogonally. Therefore at an odd–odd root with \(4\mid N\), the **exact** polar rank on the centered plus sheet is

\[
 \rho=R_A+R_B-2.
\]

Uniform independent leaf signs induce the uniform distribution on the two even subcodes after centering. The standard quadratic character sum then bounds the departure of \(\Pr(8\mid F_+)\) from one half by \(2^{-1-\rho/2}\). The rank alone leaves the sign of the bias undetermined. An exposed product of \(m\) threes has \(R=2m+1\), recovering its contribution \(2m\). The recursion includes arbitrary read-once children.

The rank prices no positive representative on its own. The alignment theorem gives actual quarter formulas, and the pooled inequality identifies the missing universal input. It remains open whether every hypothetical saving tree admits a scale and summand roundings that meet the required leaf budget.
