# Exact frontier cost for the amplified binary powers

All logs are binary. Use the supplied-tree smooth term count and its minimum frontier cost from [the frontier theorem](</workspace/Smooth frontiers at all thresholds.md>). Thus a smooth value has stopping cost zero even when its displayed construction is complicated. Costs at a product add, and splitting a product can only improve the optimum. At an eligible addition one may follow the larger child or stop.

Fix any displayed seed of value (X=2^k), (k\ge1), with (L) leaves. Fix a display (D) of (X-1). Let (m=2^j), (K=km). The [additive-root amplifier](</workspace/Additive-root amplification.md>) is
\[
  2^K=1+D\prod_{i=0}^{j-1} F_i,\qquad F_i=1+X^{2^i}.
\]
Use separate seed copies in each power. At a root-eligible threshold (g), force the outer addition to descend. Write (H_D(g)) for the ordinary minimum of the same cost on (D), allowing it to stop. Then the following identity holds even for a seed whose optimality is unknown.
\[
 J_g=H_D(g)+\sum_{0\le i<j\, :\, F_i\ {\rm nonsmooth}}{\bf1}_{k2^i<g}.
\]

Indeed a nonsmooth factor has supplied term count two, since both operands are smooth. It pays one when its correction cannot be pruned. When the correction can be pruned, its retained child is smooth and can stop at zero. A smooth factor itself costs zero. Splitting the products attains the sum of these minima: stopping higher costs the sum of the individual stopping costs, hence cannot improve it. For (i\ge1), the exponent (k2^i) is even, so (F_i>1) is odd and is 2 modulo 3. All such factors are nonsmooth. This leaves only the first factor as a possible exception. The term (H_D(g)) is between zero and the fixed constant (\log t(D)).

For fixed (0<\delta<1), put (g=\delta K). The root is eligible eventually since its threshold is (\log(2^K-1)). The inequality in the indicator becomes (2^{i-j}<\delta). All but a bounded number of the (j) indices satisfy it. Consequently
\[
 J_{\delta K}=\log K+O_{k,D,\delta}(1).
\]
At every eligible threshold (J_g\le j+\log t(D)), so even the largest profile value has the same logarithmic ceiling. The previous slack certificate therefore guarantees at least ((\log K)/3-O(1)) on every such frontier of this family. Only the certificate has a matching upper bound here. The actual fourth-moment slack of a displayed formula may be much larger.

If the seed saved (s=2k-L>0), the amplified saving would be (ms+L-L(D)-1-j), hence ( (s/k)K-O(\log K)). The exact profile is independent of the seed display for fixed (k,D): replacing it by canonical binary products preserves the whole profile. This shows why an improved rate for this particular observable on these families cannot distinguish a positive saving from ordinary cost.

## The signed quantity a boundary must retain

Define (b(Z)=2\log N(Z)-L(Z)) for any supplied subtree. For any frontier reached by splitting products and pruning eligible additions (A_i+B_i) toward (B_i),
\[
 \sum_{Z\in F}b(Z)=b(E)+\sum_i L(A_i)-2\sum_i\log(1+A_i/B_i).
\]
This follows exactly by adding the one-node identities, using additivity at products. Thus at (g\ge\delta K) in a tree with (O(K)) leaves the last correction is (O(K2^{-\delta K})). For example, at the frontier exposing all the factors (F_i) directly below the forced root, one has
\[
 b(F_i)=2^i s-1+2\log(1+X^{-2^i}).
\]
Each thick factor carries the seed's signed saving at its own scale, while its smooth-term stopping cost is only one for (i\ge1). The quantity (b) itself uses actual leaf cost, so this identity localizes the missing estimate without supplying an independent bound on it. A proof still needs a restriction on how cheaply these near-power factors or their smooth inputs can be built.

## Which cost survives a smooth boundary?

The logarithmic estimate above concerns the smooth-term frontier alone. In the regional leaf ledger a smooth boundary value 2^a 3^b carries benchmark weight 2a+3b. If its displayed formula uses L leaves, its signed contribution is 2a+3b−L. The benchmark is a comparison value. Assuming it is a lower bound for every display would assume the conjecture.

More precisely, let f be the completely additive price in the framework, and put e(Z)=f(N(Z))−L(Z). For a connected retained region with root V, boundary displays Z and discarded leaf total H, leaf partition gives
$$
e(V)=\sum_Z e(Z)+f(N(V))-\sum_Z f(N(Z))-H.
$$
This keeps every internal saving or overrun even when all boundary values are smooth. In particular, a boundary display consisting of r copies of the same binary-power seed carries r times the seed excess. A direct example is the nine-leaf display 16=1+3(1+4) with canonical operands. Its signed contribution is −1, whereas the canonical eight-leaf display contributes zero. Both have smooth-term frontier stopping cost zero.

The chats also study the arithmetic of returning to a smooth value across additions. Their smooth-to-smooth region bound restricts the imbalance of the least unbalanced addition. Turning that restriction into enough discarded leaves to offset the regional price increase remains a separate inequality. [Regional ledger](</workspace/Integer complexity framework.md:34>) · [Smooth-to-smooth restriction](</workspace/Chat transcripts.txt:6896>)
