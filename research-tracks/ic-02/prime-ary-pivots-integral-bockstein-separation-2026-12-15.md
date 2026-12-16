# Prime-ary cost pivots and integral Bockstein separation (2026-12-15)

Scope: arbitrary positive arithmetic-tree leaves and declared costs, with independent legal modification families as supplied. Also applies to ordinary integer complexity pruning. Extends [cost-filtered spectral repair](../../dyadic-theory/cost-filtered-spectral-repair.md). No global complexity conjecture or literature-priority claim.

## 1. Prime-ary exact cost transform

Let p be prime, Q=p^k, H=Q/p, R=F_p[C_Q]=F_p[X]/X^Q with X=g-1. For residue costs c(r) (infinity allowed), W_b=span{g^r:c(r)<=b}. K_Q(c)[i] is the minimum b at which W_b contains an element of exact X-order i. In each fiber r modulo H sort c(r+jH), 0<=j<p, into s_0(r)<=...<=s_(p-1)(r). Then

K_Q(c)=K_H(s_0) || ... || K_H(s_(p-1)), K_1(c)=c.

Proof: g^(r+jH)=(1+X)^r(1+X^H)^j. Degree blocks of length H have coefficients sum_j a_(r,j) binom(j,l) in the basis (1+X)^r, r<H. Killing the preceding l blocks is equivalent to killing the first l moments in each fiber independently. For t available indices j, the first min(t,l+1) moment rows have full rank, by Vandermonde and unit factorials modulo p. Thus the possible l-th block is precisely the span of (1+X)^r for fibers with t>l. Induct on k. At a fixed budget, orders in this block correspond exactly to pivots of that smaller span. Sorting implements these thresholds simultaneously. Complexity O(Q log Q) comparisons with comparison sorting, O(Q) working memory with suitable in-place implementation. The transform permutes the input costs including infinity.

For finite integer costs and formal t, choosing a minimum-cost witness for each pivot yields a simultaneous filtered basis: at budget b the witnesses of cost <=b are independent by distinct orders and their count equals dim W_b. The cost Rees module is free, with augmentation associated graded Hilbert series sum_i t^K[i] z^i/(1-t), ignoring infinite K[i]. This is an associated-graded calculation, not a claim that every arbitrary chain complex has collapsing spectral sequence.

## 2. Prime-ary periodic repair and rank

For d=p^h<=Q, X^(Q-d)=sum_{j=0}^{Q/d-1}g^(jd), by the geometric series identity in characteristic p. Its first d translates have disjoint supports and span the d-dimensional ideal (X^(Q-d)). Therefore order >=Q-d requires support that is a union of whole cosets modulo d, and K_Q(c)[Q-d]=min_{r<d} max_{j<Q/d} c(r+jd).

Independent additive families convolve in R: orders i,j with i+j<Q yield order i+j and cost at most the sum of witness budgets (plus any separately charged root fee). If i+j>=Q-d and all represented numerical sums lie in [M-Q+1,M+Q-d] for M divisible by Q, the support contains a residue -D, 0<=D<d, and the band forces its numerical value to be M-D. A separately certified correction repairs to M at cost at most the witness budget plus correction and applicable operator fees. This generalizes the existing binary local repair without claiming universal descent.

Complementary-pivot rank: pairing `B_t(f,h)=[g^t](fh)`. For orders i and Q-1-i, the product is a nonzero scalar multiple of X^(Q-1)=sum_r g^r. For distinct matched i in increasing order, complementary witnesses give a triangular matrix with nonzero diagonal. Thus rank >= number of matched complementary pivots; in residue bases rank equals number of pairs summing to t. This is valid for every prime.

## 3. Genuine Bockstein separation for an integral moment complex

Choose canonical integer representatives S of a residue family, and a truncation degree D<Q. Let A_S have rows s in S and columns 0<=i<=D with entries binom(s,i). Define a two-term cochain complex C^0=Z_(p)^(D+1) -> C^1=Z_(p)^S with differential A_S. The p-adic Bockstein spectral sequence from multiplication by p (first page H(C mod p)) has one nonzero d_e pair for each local Smith exponent e>=1: diagonalize over Z_(p), then a block p^e times a unit survives until page e, where lifting and division by p^e gives an isomorphism. Unit blocks disappear before E_1; zero/free blocks survive. This is an exact page diagnostic for this specified complex, not an intrinsic tree homology unless a separate comparison is proved.

Witness p=2, Q=16, D=3:
S={0,1,2,4}, T={0,1,2,5}. Uniform available cost 1, infinity otherwise. Both full mod-2 pivot profiles have exactly orders {0,1,2,4}: first three rows triangular with leading orders 0,1,2; after removing those entries the fourth row has leading order 4. For T, (1+X)^5=1+X+X^4+X^5 mod 2. But the integral matrices are
A_S = [[1,0,0,0],[1,1,0,0],[1,2,1,0],[1,4,6,4]]
A_T = [[1,0,0,0],[1,1,0,0],[1,2,1,0],[1,5,10,10]].
The first three columns/rows give a unit minor. Eliminate the first three entries of row four with integer row operations; the last entries remain 4 and 10. Hence local Smith exponents (0,0,0,2) and (0,0,0,1). Both E_1 have dimension one in each of degrees zero and one. S has d_1=0 and d_2 an isomorphism; T has d_1 an isomorphism. Even the complete mod-p pivot cost vector cannot determine higher Bocksteins of truncated integral moment complexes. Canonical representatives are essential; arbitrary integer lifts define a different matrix. These sets can be supplied as selected one-leaf alternatives with equal declared cost (formal zero may be included by the modification convention, or translate both sets by 1 to avoid zero; translation is unimodular on truncated binomial columns and preserves mod-p augmentation orders). No claim that the witness is an exhaustive pruning family of a fixed tree.

Exact algorithm: on a matrix over Z_(p), select nonzero entry a of least p-adic valuation, move to upper left. Every entry in its row/column is divisible by a in Z_(p). Eliminate via elementary row/column operations and recurse on the Schur complement B-c r/a. The pivot exponent sequence is nondecreasing since all remaining entries have valuation at least v_p(a); the diagonal obtained is a local Smith form up to units. This computes differential ranks page by page. It uses rational exact arithmetic for replay, not an optimized large-instance implementation.

## 4. Replay

See companion Python file. Executed 3,600 random threshold checks across p=2,3,5,7 and Q<=49 against independent Pascal-row elimination, including multiset preservation. Witness search returned the two sets above. The mathematical results are proved; random checks are not proofs or global integer complexity bounds.
