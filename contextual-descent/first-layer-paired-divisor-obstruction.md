# First-admissible-layer paired divisor obstruction

December 12, 2026. Target: hypothetical least dyadic counterexample, with emphasis on the first uncertified exponent in the project's START HERE guide (135). This note does not certify the complexity of 2^135. It eliminates one conditional descent mechanism and sharpens the classification.

## Inputs and scope

Read the project [START HERE guide](https://drive.google.com/file/d/1uggzG334oU0OefIx_ijkQGFWjUSnRL9I/view), [first-counterexample paper](https://drive.google.com/file/d/1BDWOQf5KivC9OU1ejUFYSnJzyGgc02yr/view), [combinatorial minimum counterexamples](../dyadic-theory/combinatorial-minimum-counterexamples.md), and [multifactor descent](../integer-complexity/multifactor-descent-research.md). The latter supplies prime-overlap constraints; the combinatorial note supplies the restriction-efficiency and first-layer rigidity theorem (sections 6–10). I use those proved lemmas as inputs rather than claim an independent audit of all previous research or large certificates. The guide reports equality through 134, not independently replicated here.

## 1. Paired-factor rigidity lemma

Let N=2^k be a least counterexample, C(N)=2k-e, e>=1. Put q=3/2, gamma=log(9/8), and h=ceil(e log(q)/gamma). Suppose a Boolean restriction of an optimal N-tree reaches R=2^(k-h)>=2. The prior efficiency theorem yields 0<=E<=h gamma-e log(q)<gamma, with E=d log(q)-log(N/R) and d the saving after pruning. The rigidity theorem then implies that the edit changes precisely d=2h-e disjoint value-three subtrees into value-two subtrees and that the restricted tree is optimal.

Assume the optimal original tree has a unit root 1+B, and write its product child as B=F_1...F_t, t>=2, with each F_i>=2. The exterior unit is unchanged: the marked subtrees are all inside B. Since the rigidity theorem excludes elimination of product factors, R=1+G_1...G_t with G_i>=2 and each G_i produced from F_i by changing m_i ternary blocks to binary blocks. Hence

- product F_i = 2^k-1, product G_i = 2^(k-h)-1;
- m_i>=0, sum m_i=d, and C(F_i)-C(G_i)=m_i exactly (both full trees are optimal, so both sets of displayed factors are optimal);
- G_i<=F_i<=(3/2)^{m_i}G_i, with equality F_i=G_i iff m_i=0.

The last inequality also follows directly: collapse marked blocks to variables and evaluate the resulting positive multilinear polynomial at 3 and 2. Each monomial changes by at most (3/2)^m. Strict decrease holds for a nonempty marked set since every block belongs to at least one monomial. The same conditions hold after grouping product factors into any two nonempty parts. The product identities also imply that every frozen factor divides gcd(2^k-1,2^(k-h)-1)=2^gcd(k,h)-1. If the smaller target Mersenne number is prime, the first-layer unit-root restriction is impossible. If semiprime, there can be exactly two top product factors (after flattening).

Generalization: if a root is A+B with A unchanged and B an optimal product, substitute N-A and R-A for the two Mersenne numbers. For the first layer, the existing monomial-mass result puts all marked blocks in the dominant root summand; this suffices when B is that summand. The paired constraints are necessary, not sufficient.

## 2. Exact exclusion at k=135, saving e=1, unit root

Here h=4, d=7, R=2^131. The restricted Mersenne factorization is exactly

2^131-1 = 263 * 10350794431055162386718619237468234569.

Both factors are prime, established by recursive Lucas certificates supplied in first_layer_unit_135_check.py. The original Mersenne number has ten distinct prime factors (7,31,73,151,271,631,23311,262657,348031,49971617830801); the same checker certifies completeness and primality. Hence the original B has exactly two top factors if the proposed restriction exists. Order the paired factors by the restricted smaller factor g=263, NOT by the original factor. Write B=fu, R-1=gh. Enumerate every proper divisor f and m in {0,...,7} with the exact integer conditions

```
g <= f; h <= u
f*2^m <= g*3^m
u*2^(7-m) <= h*3^(7-m)
(f==g) iff (m==0); (u==h) iff (m==7)
```

Among all 1022 proper divisors and eight assignments, exactly one survives:

```
f = 1897 = 7*271
u = 22960539254549353359679467449270601511
g = 263
h = 10350794431055162386718619237468234569
m = 5
```

But exact dynamic programming gives C(1897)=23 and C(263)=19. Their difference is 4, not 5, contradicting optimality of both the original and restricted factors. This rules out the last survivor. The DP recurrence is exhaustive over every sum split and nontrivial product split, and both children are strictly smaller. The provided checker is standard-library only; it verifies recursive primality witnesses, full factorization products, all divisor pairs, and exact complexity values. It was executed successfully.

## 3. Consequences and limits

If 2^135 is the first failure with saving one and an optimal unit-root display exists, no such display admits a Boolean restriction to 2^131. Together with the prior general exclusion of quotients 2,4,8, this rules out all Boolean descents with dyadic exponent distance 1 through 4 for those displays. It does NOT exclude the unit-root case itself; a first counterexample could simply have no such restriction. Saving two, other roots, and restrictions at later layers remain open here. Do not promote this to a certificate for 135. The general paired-factor test may help reject proposed first-layer descent patterns in other root cases. Literature novelty and all other project files have not been audited in this pass.

## Reproduction

Run `python3 first_layer_unit_135_check.py` without `-O`. Observed output: 1022 and 2 proper divisors, exactly one ratio survivor (1897,263,5), complexity difference 4 vs required 5, PASS. No floating point or probabilistic primality assumptions are needed by the checker.
