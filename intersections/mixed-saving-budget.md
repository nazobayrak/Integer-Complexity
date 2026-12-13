# Binary atoms in a saving mixed-power optimum

Let $n=2^a3^b>1$, $1\le a\le4096$, $b\ge0$. Suppose its optimal cost saves $s=2a+3b-C(n)\ge1$ leaves. Normalize each four as $2\times2$ and compress canonical twos and threes. Write $U$ for the total number of binary atoms, including buried ones.

**Corollary.** Every such optimum has
$$ U\le a-\left\lceil\frac{s+4c}{\epsilon}\right\rceil\le a-24,
\qquad \epsilon=2-3\log_3 2,\quad c=1-3\log_3(5/4). $$
If it is the numerically least failure in the strip $1\le a\le77$, the retained-forest height bound also gives $b\le66$. In that strip it suffices to search $24\le a\le77$, $0\le b\le66$, and $0\le U\le a-24$. This is a restriction on potential witnesses obtained from structural arguments independently of the reported all-height equality certificate.

**Proof.** The finite-window theorem excludes exactly one, two and three noncanonical additions. With zero such additions the normalized tree is a product of canonical atoms, with leaf count $2a+3b$ by unique factorization. A saving optimum thus has $q\ge4$. The normalized ledger gives $\delta(n)\ge\epsilon U+cq$. Substituting $\delta(n)=a\epsilon-s$ yields the first bound. Since $3^\epsilon=9/8$ and $3^c=192/125$, exact rational comparison gives $(9/8)^{23}<3(192/125)^4\le(9/8)^{24}$. Hence the ceiling for $s=1$ is 24 and is nondecreasing in $s$. In the smaller strip the hypotheses of the least-failure carry-height theorem apply to the same target. ∎

[Finite-window theorem and normalized ledger](../mixed-powers/q3-low-triple-locking-and-4096-window.md) · [Least-failure height theorem](../mixed-powers/exact-ternary-carry-height-and-joint-exterior-certificates.md)
