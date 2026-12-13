# Two surviving product splits at the unit root of 2^141

Assume the defect-three catalogue theorem and correctly generated R3 tables.
Put $B=2^{141}-1$, $Q=B/7$ and $R=B/31591$. The [cube argument](../dyadic-theory/first-failure-power-splits.md)
forced prime mixing. Here we use unrestricted lower bounds on both sides
of every possible split. This step uses no earlier dyadic equality anchors.

**Claim.** In any expression $2^{141}=1+xy$ with $x,y>1$ costing at most
281 leaves, the unordered pair must be one of

$$\{7,Q\},\qquad \{31591,R\}.$$

Furthermore both factors must have additive roots in every optimal
display. In particular the large factor is at least
$R=88240104770862837285681516383813275561$.

## Proof

The certificate verifies the six distinct primes in

$$ B=2351\cdot4513\cdot13264529\cdot7\cdot4375578271\cdot646675035253258729. $$

Each unordered proper divisor pair has exactly one member omitting the last
prime. The 31 nonempty subsets of the first five primes therefore give
all pairs once. For 29 pairs the driver demands and independently replays
$C(a)\ge h$ and $C(B/a)\ge281-h$ with $a$ the smaller member.
The unit raises each cost to at least 282. For the two remaining pairs
the bounds are as follows.

| Small side | Exact small cost | Large side | Certified lower bound | Minimum total including unit |
|---:|---:|---|---:|---:|
| 7 | 6 | Q | 271 | 278 |
| 31591 | 31 | R | 249 | 281 |

The small costs follow from the exact recurrence table. Neither row
asserts attainability of its large-side bound.

If either factor admitted an optimal proper product, substituting it
would give three nonunit factors within budget. Isolating each in turn
gives three distinct unordered pairs since $B$ is squarefree. Only two
pairs survive, a contradiction. This proves the additive-root claim.

Consequently a saving $e=282-C(2^{141})$ realized by this shape is at
most four. For the 31591 branch it must equal one, with $C_+(R)=C(R)=249$.
For the 7 branch it requires $C_+(Q)=C(Q)=275-e$.
The surviving cases would both be excluded by proving $C_+(Q)\ge275$
and $C_+(R)\ge250$. This conclusion concerns the unit-plus-product shape.
It does not exclude the even or two-odd-product cases, or split choices
whose remaining expression has additive root.

## Reproduction

In the [R3 source directory](../packages/integer-complexity-residual-cone-r3/Algorithms/cone141/)
run `make prepare-r3` and `python3 unit141.py`. The driver checks the
factorization, coverage of every required bound, and the independent
R2 replay of all 11,265 unrestricted rows and 587 additive rows.
The witness file contains 192 Lucas proofs. The verifier prints one final
target after checking every merged row. Use `python3 unit141.py --generate`
to rebuild the certificate. The local residue tables used GMP integers
in the same recurrence because Boost headers were unavailable.
