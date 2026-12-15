# Integral two-error robustness for collinear modular relation tensors

Sources: [OpenAI arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex), exact wire model and planar two-error theorem; [our exact separated line result](https://github.com/nazobayrak/Integer-Complexity/blob/023b2bd8e3039a80016f4915696a0582ec5c77e5/shared-circuits/separated-line-wire-rank-and-smith/README.md), using the indicator of y=Ax mod q. Here is a direct two-error theorem for a specific class. It is not a transfer of the planar theorem or an ordinary integer-complexity bound.

## A cut with disjoint uniform rectangles

At any cut, the matrix Y of the relation tensor has R disjoint all-one rectangles, each of the same size a by b, with disjoint row sets and disjoint column sets. Here a=|H_L| and b=|H_R| for the one-sided graph subgroups. Suppose Y=Z+G+L entrywise, Z and L are integer matrices, G is entrywise a multiple of a prime p, and L is otherwise arbitrary. Write s for the number of nonzero entries of L. Then

    rank_Fp(Z) >= max(0, R − floor(s/(ab)))
                >= max(0, ceil(R(1 − ||L||_F^2 / ||Y||_F^2))).

Indeed, choose independently and uniformly one row and one column from every block's respective row and column sets. The selected R×R submatrix of Y is an identity. An error entry of L in those sets is chosen with probability 1/(ab), including off-diagonal error entries; entries outside cannot be chosen. Some selection contains at most floor(s/(ab)) nonzeros. Reduce the same submatrix of Z modulo p; G vanishes and subtraction of t individual entries changes rank by at most t. Any nonzero minor modulo p is also nonzero over the rationals. Finally s<=||L||_F^2 because L is integral, and ||Y||_F^2=Rab. The support bound is sharp for deletion of full rectangles (and any modular error preserving the same reduction).

For norm error alone over the reals (no integer assumption), all R nonzero singular values of Y are sqrt(ab). The same relative-norm bound on rank follows by restricting to the R-dimensional right active space and projecting onto the kernel of the competing matrix there. This separate statement does not handle large modular error over the reals; the random-minor argument above does.

## Collinear consequence

The same relative squared Frobenius error rho applies to every flattening because flattening only reindexes entries. For a single product of wires restricted by local maps at ordered collinear ports, the previous path cut bound now gives at least

    sum_i gap_i log2( max(1, ceil((1−rho) R_i)) )

when rho<1, under the integral modular and norm-error assumptions above. For tensor powers Y^(tensor n) one has R_i^n and still uniform rectangles. Even with fixed rho<1 the asymptotic per-copy lower bound is therefore the exact collinear cost, attained with zero errors by the chain. This proof uses one wire product, not a subexponential sum of products with different cost profiles. It does not allow fractional error entries or unrestricted arbitrary site geometry. In particular the denominator-bits hypothesis in the OpenAI planar theorem is not available here: clearing 2-adic denominators can erase the identity minor modulo 2. No transfer from wire cost to literal-one operations is claimed.

## Independent finite checks

Direct modular Gaussian elimination checks 378 perturbations across grounded n=1 W, six cuts, moduli q=2,3,5 and error primes p=2,3,5. 216 rectangle-erasure controls attain the predicted bound; the others include scattered errors and multiples of p independently. At the grouped q=5 cut there are 25 rectangles of area 5. The replay confirms the examples, not the theorem's unbounded scope.

    node replay.js | cmp - results.json
