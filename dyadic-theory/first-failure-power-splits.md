# Difference of powers at a least dyadic failure

## A restriction on optimal factorizations

Suppose $K$ is the least failing exponent, $N=2^K$ and $C(N)=2K-e$
with $e\ge1$. Use the [dominant product lemma](../dyadic-certificates/necessary-conditions-at-the-least-binary-counterexample.md)
to write an optimal formula as $N=A+B$ with $B>2N/3$ a displayed product.
No claim about the minimum exponent is needed beyond this hypothesis.

Write $K=dr+h$, $A=2^h t^d$ with $d\ge2$, $t$ odd and $r\ge1$.
Put $M=2^r$ and $S=(M^d-t^d)/(M-t)$. Then $B=2^h(M-t)S$.
Call a split separated if the factors in an optimal product display of
$B$ can be grouped as $X=2^u(M-t)$ and $Y=2^v S$, $u+v=h$.
We require both groups to be nontrivial. For $d=2$ these are the two
sides of the difference of squares. In particular, at $K=2k$ this
includes every square exterior. At odd $K$ it includes twice a square.

**Necessary inequality.** A separated split forces

$$ C(Y)\le 2((d-1)r+v)+C(2^u t)-C(A)-e. $$

Indeed $X+2^u t=2^{r+u}$ and $1\le r+u<K$. Minimality gives
$C(X)\ge 2(r+u)-C(2^u t)$. Subtract this from
$C(X)+C(Y)=2K-e-C(A)$. All constructions use positive operations.
The numerical factorization alone gives no equality of costs.

## Conditional finite classification

For each row below the replay proves $C(Y)$ at least the right side
with $e$ set to zero, excluding separation for every positive saving.
The count includes all allocations $0\le u\le h$ for each listed $A$.

| Degree | K | Exterior A | Allocations |
|---|---|---|---:|
| 2 | 141, 143 | 2, 8, 18, 32, 50, 72, 98, 128, 162 | 32 each |
| 2 | 142, 144 | 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 144 | 31 each |
| 3 | 141, 144 | 1, 8, 27, 64 | 13 each |
| 3 | 142 | 2, 16, 54, 128 | 17 |
| 3 | 143 | 4, 32, 108 | 12 |

These lists exhaust the stated forms passing the growth tests.
Indeed $AB\le3^{(2K-1)/3}$ and $B>N/2$ bound the search by
$A\le\lfloor 2\lfloor 3^{(2K-1)/3}\rfloor/N\rfloor$.
Also the integer-break maximum at cost $2K-1-C(A)$ must reach $B$.
The 181 allocations reduce to 87 distinct values of $Y$, retaining
the strongest requested lower bound at each value. These counts refer
to possible groupings. Some exteriors may already be excluded by other tests.

**Forced mixing.** When $\gcd(M-t,S)=1$, every optimal factorization
of $B$ into nontrivial displayed factors must have a factor divisible by
a prime from each odd side. Otherwise group each factor according to
its odd part, distributing pure twos arbitrarily. This gives a forbidden
separation. Coprimality is automatic for squares since $M-t$ is odd and
coprime to $2t$. For cubes the gcd equals $\gcd(M-t,3)$ by reduction
modulo $M-t$. If it is three, only the grouping exclusion is asserted.

## The unit case at 141

Here $X=2^{47}-1$, $Y=2^{94}+2^{47}+1$ are coprime. Minimality gives
$C(X)\ge93$ and the certificate gives $C(Y)\ge188$. Including the unit
costs at least $1+93+188=282$ in any separated display.

Choose an optimal display of $B$ with the maximum number of factors
after flattening its top products. Every factor $F$ is then forced
to have an additive root, since an equally cheap product would refine
the display. At least one is mixed. For that factor, put
$a=\gcd(F,X)$ and $b=\gcd(F,Y)$. Then $a,b>1$, $ab=F$ and
$C(F)<C(a)+C(b)$. The exact small table and direct divisor enumeration
give **$F\ge31591$**. The smaller mixed value $16457=7\cdot2351$
has cost 31, equal to its split cost. At $31591=7\cdot4513$ the
comparison is $31<33$. This is a boundary of the test, not evidence
that this factor occurs in a counterexample.

## Replay and premises

In the [R3 directory](../packages/integer-complexity-residual-cone-r3/Algorithms/cone141/)
run `make prepare-r3` then `python3 power_split.py`. Use
`python3 power_split.py --generate` to regenerate the supplied
`power.json` and `power.lucas` before checking. The driver verifies
coverage of the requested claims. The independent R2 verifier checks all
47,349 unrestricted and 314 additive rows, including 272 Lucas proofs.
The local run used the same residue recurrence with GMP integers because
Boost headers were unavailable. The defect-three catalogue completeness
theorem and correctly regenerated tables are premises. No previous
dyadic certificates enter the replay. The least-failure hypothesis
enters the deduction for $X$. Neither an entire exponent nor the
remaining mixed factorizations have been ruled out.
