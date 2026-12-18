# Computational equality and theoretical lower bounds for powers of two

[Run the current power search and high-exponent screen](IC-residue-delta-and-multiplication-fibers/power-search.md)

> Part of the [Theory index](../THEORY.md). Use it to choose the right proof and evidence lane.

The growth bound gives $C(2^k)\ge\lceil3k\log_3 2\rceil$. At the first failing positive exponent, every proper product root splits into smaller powers of two. Induction prices every such root at least $2k$. A saving must therefore use an additive root. The finite certificate replaces unrestricted enumeration of additive splits with verified inequalities for smaller targets.

The archive reports equality for $1\le k\le140$. Its [extension proof](extension-through-k-140.md) specifies the earlier certificate inputs. For $Q=(2^{141}-1)/7$, the [v30 proof](dag-v30-residual-closure.md) establishes $C(Q-2)\ge273$ and $C_+(Q-1)\ge274$, under the completeness theorem for the defect-$13/4$ catalogue. The second bound applies to an additive root. The product-root demand at $Q-1$ and the other exterior branches remain separate obligations in this certificate.

[Descendant proof for $R-14$](ic-141-r14-proof.md) · [Selected proofs](index.md) · [Certificate data](../sources/README.md)

## Exponent 141 branch guide

Put $R=(Q-1)/72$. These packets concern individual roots of $R$ at budget 261. Each imports its own certificate chain.

| Root | Where to resume |
|---|---|
| $1+(R-1)$ | [Product budget matrix](IC-141-Rminus1-product-bound-matrix/README.md) |
| $2+(R-2)$ | [Three residual tests at the 259 budget](IC-141-additive-only-consolidation/README.md#reduction-to-three-residual-tests) · [Regrouping theorem](../integer-complexity/cubic-head-criterion/README.md) |
| $3+(R-3)$ | [Closure through the H−1 chain](IC-141-R3-closed/README.md) supersedes the earlier surviving-pair counts. |
| $5+(R-5)$ | [Closure at cost at least 262](IC-141-R5-closure/README.md) |

For additional packets [search by target or factor](../README.md#find-a-proof-without-loading-the-whole-repository). The linked branch results leave the overall exponent open.
