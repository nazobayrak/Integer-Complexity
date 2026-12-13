# Robust divisibility requires disjoint obstructions to halving

Let \(E\) be an optimal formula for the least pure counterexample \(2^k\), with \(L=2k-s\) leaves and \(s\ge1\). Let \(r\) be the minimum 2-adic valuation among its nonzero signed evaluations. The following deduction uses the signed convolution law, the geometry of products and sums on disjoint variables, and the cost of exposing a factor. It gives
$$
 \boxed{9r\le L=2k-s.}
$$
More precisely, the formula has at least \(r\) disjoint pairs of odd subexpressions satisfying a paired complexity inequality. The proof below is symbolic.

## 1. Correcting the residue alternatives at the root

Every even formula can take the signed value zero, and every odd formula can take both signed values \(+1,-1\). This holds at a leaf. Products realize the assertions by independence. For an even sum use zero plus zero or \(1+(-1)\), according to the child parities. For an odd sum use zero and either sign of one.

It follows that at an even-even addition the robust valuation is the minimum of the child valuations: one can set either child to zero while varying the other. At an odd-odd addition it is exactly one: all sums are even and \(1+1\) is attainable. At multiplication the valuations add. An odd child has valuation zero. In particular at an even-even root both child constant faces in the marked-face argument are separately divisible by \(2^r\), since each is an attainable signed value. The earlier alternative where two lower-valuation faces cancel is possible only at an odd-odd root and then only at \(r=1\). [Marked faces](</workspace/Marked faces and factor extraction.md>) · [Signed evaluations in the original discussion](</workspace/Chat transcripts.txt:12331>)

## 2. An exact packing interpretation

Start at an even node. At an even product, follow one even child, at an even-even sum follow both, and at an odd-odd sum stop. The set of stopping nodes is the terminal set of one route. Two routes may share upper nodes; require their terminal sets to be disjoint.

The maximum number of such routes is exactly \(r\). At an odd-odd sum the maximum is one. At a product, the packs from the even children can be combined because each route chooses one child. At an even-even sum, every route needs one route on each side. Pair routes from the two packs, giving precisely the smaller packing number. This reproduces the robust-valuation recurrence. In the skeleton formed by keeping *all* eligible choices and stopping at the first odd-odd sum, all possible terminals are incomparable. Terminal-disjoint routes therefore have disjoint whole subtrees below their stopping nodes. This is the feature needed for a leaf-cost bound.

## 3. Continuing a route into a quotient formula

A route above its stopping nodes prescribes how to build half of the root. At a product, retain the unchosen sibling as an unchanged factor. At an even-even sum, add the two halves. At each stopping node \(U+V\) with odd children, build half by rounding one child down and the other up. Continue inside these children using the following rules.

* At an odd sum, pass its rounding direction to the odd child and request an exact half from the even child.
* For any new request for an exact half, use the previous even-node rules, including a fresh opposite pair of directions at an odd-odd sum.
* Stop at a leaf 1 or at an odd product. An optimal formula has no product by 1, so both factors of an odd terminal product are odd and at least 3.

These are exact identities for integer quotients. A rounding direction, once created, travels down a unique odd branch until it reaches an odd terminal. Each odd-odd sum consequently produces a pair of odd terminals, whose opposite orientations can be chosen independently of every other pair. All terminals are disjoint within one traversal. Across the packed routes they lie in disjoint stopping subtrees from section 2. The untouched multiplicative siblings can overlap across different hypothetical rewrites. They are never charged as disjoint costs.

For an odd terminal \(u\) let \(c_-(u)=C((u-1)/2)\), \(c_+(u)=C((u+1)/2)\), with the bookkeeping value \(c_-(1)=0\). Zero summands are omitted; one summands retain their actual cost. For a pair set
$$
 G(u,v)=C(u)+C(v)-
 \min\{c_-(u)+c_+(v),\,c_+(u)+c_-(v)\}.
$$
The old terminal subformulas have their optimal costs because the entire formula is optimal. Replacing all pairs and keeping the untouched siblings constructs \(2^{k-1}\) at cost at most \(L-\sum G\). All traversed internal operations are additions or multiplications, which charge no leaves. Omitting zero terms or redundant identity factors can only improve this upper bound. Since \(C(2^{k-1})=2k-2\), **every completed route** satisfies
$$
 \sum_{\rm pairs}G(u,v)\le 2-s .
$$
This is the factor-exposure inequality in a form that applies through odd-odd sums. It explicitly allows either way of assigning the carry. In particular, if \(\bar c=(c_++c_-)/2\) and \(b=c_+-c_-\), the saving on the pair is \(C(u)-\bar c(u)+C(v)-\bar c(v)+|b(u)-b(v)|/2\). Opposite rounding preferences make descent easier. Controlling each odd value separately can miss this term.

## 4. A linear restriction on the signed spectrum

Each pair of terminal ones has \(G(1,1)=1\). If a route contains only such pairs, there must be at least two pairs. Indeed the least counterexample has an additive root. With an even-even root each side eventually generates a pair. With an odd-odd root any further traversed addition inside an odd child creates a request on an even child and hence another pair. With only one pair of ones and no further traversed addition the original root would be \(1+1\). Thus an all-ones route would recover at least two leaves, contradicting the bound above.

Every route must in fact contain a pair other than \((1,1)\) with \(G\le1\). Otherwise each nonunit pair recovers at least two leaves, and all other pairs contribute positively. Such a pair consumes at least nine disjoint original leaves:

* If both terminals are odd products, each has at least six leaves.
* If exactly one is a product and its value is 9, that product costs six leaves by the growth bound and \(3\cdot3\). Paired with 1 it gives \(G(9,1)\ge 7-C(5)\ge2\).
* Every other odd terminal product contains a factor at least 3 and a second factor at least 5. They cost at least three and five leaves respectively by \(C(n)\ge3\log_3 n\) and integrality. Its partner costs at least one more leaf.

Select one such pair from each of the \(r\) packed routes. Their subtrees are disjoint. This proves \(9r\le2k-s\). In the notation of the code discussion, the cancellation gap \(\eta=k-r\) thus satisfies \(\eta\ge(7k+s)/9\). Equivalently some signing gives a nonzero value of valuation at most \(\lfloor(2k-s)/9\rfloor\), although the all-positive signing has valuation \(k\). The proof uses no reported finite rigidity threshold. It applies to a least counterexample, not to an arbitrary additive-root formula for \(2^k\).

## 5. Where arithmetic can improve the result

A surviving pair obeys the two simultaneous inequalities \(c_-(u)+c_+(v)\ge C(u)+C(v)-1\) and \(c_+(u)+c_-(v)\ge C(u)+C(v)-1\). This restricts *adjacent integers* attached to actual odd products. For example, for a unit partner the better rounded cost is \(C((u+1)/2)\), since adding 1 to the lower neighbor costs at most one leaf. Hence \(G(u,1)\le1\) requires \(C((u+1)/2)\ge C(u)\). An internal Mersenne terminal \(u=2^t-1\) with \(2\le t<k\) cannot meet that requirement: minimality and \(u+1=2^t\) give \(C(u)\ge2t-1\), whereas \(C((u+1)/2)=2t-2\). This links the paired criterion to the earlier analysis of Fermat factors and additive-root predecessors. At \(t=k\) that minimality argument is unavailable. [Amplification and predecessors](</workspace/Additive-root amplification.md>)

The linear bound still permits \(r=1\), exactly the robust valuation of any odd-odd root. A full proof needs restrictions on which odd products can satisfy both neighbor inequalities in a common power-of-two formula. The packing identifies where such arithmetic information enters and prevents charging the same terminal twice.
