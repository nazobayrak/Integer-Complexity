# An effective primitive height for every optimal tree on a mixed-power row

Let \(C\) denote integer complexity and let \(T\) be any optimal tree for \(N=2^a3^b>1\). Put \(\lambda(x)=3\log_3 x\), \(\eta=2-\lambda(2)\), \(e=2a+3b-C(N)\), and \(c=1-\lambda(5/4)>0\). Compress maximal subtrees of value 2, 3 or 4 into atoms and leave literal ones as atoms. Write \(u=n_2+2n_4\) and let \(q\) be the remaining addition count. Preserve multiplicity in every expansion.

## The same defect pays for binary atoms and additions

The defect of an atom 2 or 4 is respectively \(\eta\) or \(2\eta\). Products add defects. A retained addition \(1+V\) has \(V\ge4\) and contributes \(1-\lambda(1+1/V)\ge c\) beyond the defect of \(V\). For \(U,V\ge2\) the pair \(2,2\) has already been compressed, so \(UV/(U+V)\ge6/5\). This addition contributes \(\lambda(UV/(U+V))\ge\lambda(6/5)>c\) beyond the sum of the two defects. The literal unit contributes zero to the proposed lower bound. Induction gives
\[
 \eta u+cq\le C(N)-\lambda(N)=\eta a-e .
\]

## The height inequality

Write the expanded value as \(\sum_{\ell=1}^r 2^{i_\ell}3^{j_\ell}\). Then \(i_\ell\le u\) because each term uses each atom at most once. The rule that term counts add at sums and multiply at products gives \(r\le2^q\). Set \(f=\min_\ell j_\ell\), \(d=b-f\), and let \(\sigma_p\) denote the base-\(p\) digit sum. After removing \(3^f\), write each \(2^{i_\ell}\) in ternary and shift its digits by \(j_\ell-f\). The lowest occupied position is zero because \(3\nmid 2^{i_\ell}\). If \(d>0\), that position ends at zero in the output, so it must transmit a carry. Every following position below \(d\) receives a carry and ends at zero, hence must also transmit one. Each individual ternary carry lowers total digit mass by two. Therefore
\[
 2d+\sigma_3(2^a)\le\sum_\ell\sigma_3(2^{i_\ell}).
\]
In fact one can first divide out the common binary power \(2^{\min i_\ell}\) and apply the same inequality with the reduced binary exponents throughout.

For \(S(u)=\max_{0\le i\le u}\sigma_3(2^i)\), an explicit row bound is
\[
 B(a,e)=
 \max_{\substack{u,q\in\mathbb Z_{\ge0}\\\eta u+cq\le\eta a-e}}
 \left\lfloor\frac{2^q S(u)-\sigma_3(2^a)}2\right\rfloor .
\]
An empty feasible set already excludes the specified saving. All comparisons in the maximum can be made over integers, since the constraint is \((9/8)^u(192/125)^q\,3^e\le(9/8)^a\). For every tree under consideration, \(d\le B(a,e)\). Since \(S(u)\le2(1+u\log_3 2)\), the joint budget gives \(B(a,e)\le K\,2^{(\eta a-e)/c}\) whenever it is defined, where \(K=\sup_{x\ge0}(1+x\log_3 2)2^{-\eta x/c}<\infty\).

To see that \(f\) is exposed, a subtree all of whose terms contain a ternary atom can be divided by 3 saving at least three leaves for quotient greater than 1, or two leaves for quotient 1. Induct at products by removing a divisible factor's three leaves if it equals 3 and otherwise dividing it recursively. At sums divide both sides, saving at least four leaves. Reintroducing a 3 outside such a sum would save at least one leaf, impossible in an optimal tree. Hence no retained sum in an optimal tree has positive ternary minimum. At products the minima add, so \(f\) counts literal ternary atoms in the top product, with a single atom counted if it constitutes the tree. Consequently \(b>B(a,0)\) forces an exposed 3 in every optimal tree. Removing it gives \(C(N)=C(N/3)+3\) when \(N/3>1\).

## The first gap above the lowest face

After the ternary normalization, let \(I\) index terms at level zero and \(g\) be the first strictly positive ternary level, or infinity if absent. Reduction modulo powers of 3 gives
\[
 \min(d,g)\le v_3\!\left(\sum_{\ell\in I}2^{i_\ell}\right).
\]
If \(I\) is a singleton, \(d=0\). If it consists of two terms with binary exponents \(i,i'\), positive \(d\) requires \(h=|i-i'|\) odd. In that case \(v_3(2^h+1)=1+v_3(h)\) by lifting the exponent. Thus a gap of at least \(t\) and a hidden height of at least \(t\) together force \(3^{t-1}\mid h\) and \(u\ge h\ge3^{t-1}\). This inequality is invariant under removal of a common binary power.

For a pure power of two one may interchange primes. If the lowest binary degree is zero, the reflected carry inequality reads \(a+1\le\sum_\ell\sigma_2(3^{j_\ell})\). Ternary atoms cost zero defect, so the binary-atom bound used above has no corresponding ternary-atom bound from the same ledger. The mixed-row result alone does not exclude a first pure counterexample.

There is nevertheless a pure-power face exclusion. At a first counterexample the binary minimum is zero, since a common formal 2 would allow cost-preserving extraction (a 4 atom allows extraction of either of its two factors). For \(a\ge3\), if exactly two terms have zero binary degree, a positive binary degree must occur at most two levels above them. In fact \(v_2(3^j+3^{j'})\) equals 1 for equal parities and 2 for opposite parities, by reduction modulo 8. A gap of three would force the sum of the lowest terms to vanish modulo 8. More generally, with a gap of at least three the number \(n\) of lowest terms and the number \(o\) of those with odd ternary exponent obey \(n+2o\equiv0\pmod8\). Thus \(n\ge4\), and at \(n=4\) exactly two have odd ternary exponent.
