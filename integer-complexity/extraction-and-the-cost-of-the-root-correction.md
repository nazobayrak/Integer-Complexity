# A finite extraction test at the least pure counterexample

Write N=2^k=d+B with d≤B for an optimal additive-root display of the least saving power. Put C(N)=2k−s with s≥1. Both branches are optimal. Let q=v₂(d)=v₂(B), since d<N and d+B=N. All complexity conventions below use a literal one at cost one, except an omitted factor of one. Take a regrouped larger branch with at least j formal binary factors, where 1≤j≤q. Assume B/2^j>1; the canonical large product after flattening satisfies this since B>2d. The [canonical marked-factor extraction lemma](marked-faces-and-factor-extraction.md) constructs B/2^j with cost at most C(B)−2j: here a formal factor means the corresponding minimum marked degree or an explicitly displayed factor, not merely numerical divisibility. Multiplying back gives equality. Replacing a subtree with an alternative optimum is permitted, so every optimal display of B is subject to the test.

## Where a saving would already have to occur

From minimality at 2^(k−j), summing d/2^j and B/2^j forces C(d/2^j)≥C(d)+s. In particular d/2^j cannot equal 1. Write d=2^q w with w odd. Set c(w)=C(w) for w>1 and c(1)=0. For d/2^j>1 its displayed binary factors give C(d/2^j)≤2(q−j)+c(w). Thus
$$
2q+c(w)-C(d)\ge 2j+s.
$$
If d is a pure power, minimality makes the left side zero. If d=2^q 3^b with b≥1, the growth bound C(d)≥3 log₃ d gives
$$
2j+s\le (2-3\log_3 2)q.
$$
For an arbitrary odd part w>1 the right side becomes (2−3 log₃ 2)q+δ(w), and subtracting δ(d) makes that an exact expression for the left side of the preceding display. No assumption on optimality at mixed powers is used.

## The limitation of the carry minimum and a lower-scale use

With gross carry c₂(A,B)=v₂(A+B)−min(v₂(A),v₂(B)), the root alone contributes k−q to every selection. At the root the remaining minimum is exactly q. In particular an odd–odd root charges k even on a formally binary-free selection. A global upper estimate must use the cost of arranging the congruence at the root or a constraint below it.

For an even subtree E with f₂(E)=0, take the lowest exposed even terminal sums by following every even factor at products, and both children at even-even sums, stopping at odd–odd sums. In a normalized tree, formal primitivity alone does not prevent some terminals from being binary atoms. The halving routes and their disjoint-cost accounting constrain those that can actually obstruct extraction. [Halving routes](disjoint-halving-routes.md) · [Marked-factor extraction](marked-faces-and-factor-extraction.md)
