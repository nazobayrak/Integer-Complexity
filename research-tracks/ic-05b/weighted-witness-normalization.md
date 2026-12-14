# IC 05B — Weighted witness normalization

Source: arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md, blob 069b669f14ee6c5532ed7b6e6a284438367b4d93, read from main.

## Theorem (proved)
For a binary read-once +,× tree with leaf set V and specified maximal independent set S in the cograph (join at +, union at ×), substitute X_v=a_v+b_v y_v with a_v>=1 and b_v>=0. There is a coefficientwise dominating tree of form product over v in S of Q_v, where Q_v=X_v or X_v+product of nonempty disjoint block sums. The blocks partition V\S. All labels, S, and both gate counts are preserved. Structural unit-freeness (no multiplication with a literal-one child in the original all-ones tree) is preserved.

Proof: first normalize arbitrary expressions to block products by induction. At addition merge one block from each normalized child: A=A1 U, B=B1 W become (A1+B1)UW. Difference A1 U(W-1)+B1 W(U-1) is coefficientwise nonnegative since every block has constant >=1. Block counts obey k=kA+kB-1, and multiplication concatenates. At witnessed multiplication concatenate witness pieces. At witnessed addition S lies in one child A. Normalize A=Q_v R, absorb other child B into Q_v, obtaining (Q_v+B)R; difference from Q_v R+B is B(R-1)>=0 coefficientwise. Normalize the inner sum by the block lemma. Singleton pieces have resource 1, and nonsingleton pieces have resource equal to their inner block count; absorbing B changes total resource to pA+pB-1. Every marked vertex is joined to all nonwitness leaves in its own piece, so S remains maximal independent. For unit-free inputs, nontrivial child trees have no singleton witness pieces by induction; a witnessed leaf at addition becomes nonsingleton. Block normalization preserves unit-freeness: multi-block children have no singleton blocks and a one-block child is merged, not left as a singleton factor. This proves the theorem.

Any statistic depending only on S and its fixed labels is preserved, including arbitrary additive witness weights. Arithmetic weights are distinct from witness statistics.

## Exact scalar envelope
For a_v>=1 define E_a(U,k) as the maximum product of block weight sums over partitions of U into k nonempty blocks. Define W_a(v,U,k)=a_v+E_a(U,k) for 1<=k<=|U|, and W_a(v,empty,1)=a_v. Maximize product of W_a over partitions of V\S into labelled U_v and feasible k_v with sum k_v=p. This is exact: theorem gives upper bound and every feasible partition realizes a tree with specified S and p. Unit-free version restricts to nonsingleton pieces (except lone leaf), and requires every inner block to have at least two leaves when k>1. Weighted balance is by sums, not cardinality.

## Minimal obstruction (proved by exhaustive small-case argument)
T=xy+z, S={x,y}, L=3,p=2,s=2. Only normal forms are (x+z)y and x(y+z). At x=y=1/2,z=1 original=5/4 and both normal forms=3/4. Differences are z(y-1),z(x-1), respectively; for z>0 domination is possible iff max(x,y)>=1. For L<=2 all witnessed trees are already normal, proving minimality in unrestricted class. This is an exact rational check, not a computational sweep.

## Scope and next step
No claim about optimal integer complexity or project-wide novelty. No independent large-scale enumeration performed. Next: characterize when subunit weights permit normalization by choosing a witness piece whose complementary product is >=1, including inner block merges.
