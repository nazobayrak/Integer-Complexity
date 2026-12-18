# Exact modular images and minimum support

The [coefficient content theorem](general-prime-structural-perturbation/README.md#minimum-attainable-prime-valuation-with-a-limited-number-of-changed-leaves) computes a common congruence. When each activated increment ranges freely modulo the modulus, the same data describe **every attainable residue**. Combining this fact with [joint activation](../integer-complexity/joint-activation-dual-sieve.md#3-joint-modular-witness-theorem-and-dual-allocation) gives an exact minimum cost. These deductions are proposed for review.

## 1. One affine family covers the image

Write an integer polynomial of degree at most one in each variable as

$$
F(z)=c+\sum_{I\ne\varnothing} b_I\prod_{i\in I} z_i.
$$

Fix a set $A$ of allowed coordinates. Put all others at zero. Inside $A$, choose arbitrary nonnegative integers independently. Write $g_A=\gcd\{b_I:\varnothing\ne I\subseteq A\}$, with empty gcd zero.

**Theorem 1.** For every $m\ge2$ the image modulo $m$ equals the coset $c+g_A(\mathbb Z/m\mathbb Z)$. In fact there are vectors $u,v$ supported in $A$ with

$$
F(u+tv)\equiv c+g_A t\pmod m\qquad\text{for every integer }t.
$$

**Proof.** Containment follows by expansion. Work first modulo a prime power $p^q$ exactly dividing $m$. Set $\alpha=\min(q,v_p(g_A))$, using $v_p(0)=\infty$. If $\alpha=q$, take both vectors zero. Otherwise choose an inclusion-minimal nonempty $I\subseteq A$ with $v_p(b_I)=\alpha$. Choose $h\in I$, set coordinates in $I\setminus\{h\}$ to one and all outside $I$ to zero. As $z_h=x$ varies the value is $c+B+Cx$. Here $p^\alpha\mid B$, and $C$ has valuation exactly $\alpha$ because $b_I$ is its only summand of that valuation. Set

$$
x\equiv (C/p^\alpha)^{-1}\big((g_A/p^\alpha)t-B/p^\alpha\big)
\pmod {p^{q-\alpha}}.
$$

Lift the intercept and slope arbitrarily to residues modulo $p^q$. Combine the local intercepts and slopes coordinatewise by the Chinese remainder theorem (CRT). Evaluating each coordinate modulo $m$ gives nonnegative representatives. $\square$

**How many inputs attain each target?** Let $n=|A|$. For a local component with $\alpha<q$, let $D_p$ be the largest size of a nonempty support attaining $\alpha$ inside $A$. Every compatible target has at least

$$
p^{q(n-1)+\alpha}(1-1/p)^{D_p-1}
$$

preimages among residue vectors on $A$ modulo $p^q$. For $\alpha=q$ all $p^{qn}$ inputs work for the sole compatible target. Multiply these bounds over prime powers by CRT.

To see this, divide $F-c$ on $A$ by $p^\alpha$ and choose a pivot variable from a degree-$D_p$ monomial surviving modulo $p$. The slope in that pivot modulo $p$ is a nonzero multilinear polynomial of degree $D_p-1$. A nonzero multilinear polynomial of degree $d$ is nonzero on at least a fraction $(1-1/p)^d$ of the field grid. Induct on $d$ by taking the slope in a variable of a highest-degree monomial. Whenever that slope is nonzero, at most one pivot value is a root. The base is a nonzero constant. For every lift of good nonpivot coordinates the original congruence then has exactly $p^\alpha$ pivot solutions. The bound is sharp for $c+p^\alpha z_1\cdots z_{D_p}$ and a target differing from $c$ by exactly valuation $\alpha$.

## 2. The exact price of changing leaves

Fix the target $c+\Delta$ modulo $m$. Charge a nonnegative weight $w_i$ once for each nonzero coordinate. Write $w(S)=\sum_{i\in S} w_i$. For each $p^q$ exactly dividing $m$ with $a_p=v_p(\Delta)<q$, call $p$ active and put

$$
\mathcal W_p=\{I\ne\varnothing:v_p(b_I)\le a_p\}.
$$

**Theorem 2.** The least attainable cost is

$$
\min_{I_p\in\mathcal W_p} w\left(\bigcup_{p\ \mathrm{active}} I_p\right).
$$

An empty witness family makes the target impossible. With no active primes the price is zero. Any additional downward-closed support constraint can be imposed on the union.

**Proof.** A permitted set $A$ can realize the target exactly when $\gcd(g_A,m)\mid\Delta$ by Theorem 1. This says precisely that $A$ contains a witness for each active prime. Take their union and apply Theorem 1 on that union. Conversely the actual support of any solution contains such a union. $\square$

For $F=(1+2x)+(1+3y)$ and $\Delta=1$ modulo 6, each prime alone costs one change. Together they need both. The choice $(x,y)=(2,1)$ works.

**Sharp support bound.** For degree $D\ge1$ and $r$ active primes, any attainable target needs at most $Dr$ changes. Equality is possible even in a positive read-once tree. Take $m$ squarefree with $r\ge1$ primes and use disjoint variables in

$$
F=\sum_{p\mid m,\ p\ \mathrm{prime}} (m/p)\prod_{j=1}^D(m+z_{pj}).
$$

For $\Delta=1$ the only witness at $p$ is its whole block. This also shows why the union of affordable supports cannot be treated as one affordable support.

## 3. Computing the optimum on a tree

For a read-once tree with independent leaves $a_i+d_i z_i$, freeze a leaf by setting its step to zero. Use the [two-state fold](general-prime-fixed-divisor-fold/README.md) on a binary refinement. For a given allowed set, the base is independent of that set and the second state is its difference gcd. For a single target it suffices to retain the latter modulo the following truncation, given the prime powers of $m$.

$$
R=\prod_{p\ \mathrm{active}}p^{a_p+1},\qquad s=\gcd(R,g_A).
$$

At each node minimize the weight of allowed leaves for each state $s\mid R$. A leaf offers $R$ at cost zero or $\gcd(R,d_i)$ at cost $w_i$. For child bases $a,b$ and states $s,t$ combine costs by addition and use

$$
s_+=\gcd(R,s,t),\qquad s_\times=\gcd(R,bs,at,st).
$$

Indeed truncation commutes with the fold prime by prime, since capping nonnegative valuations commutes with minimum and capped addition. Keep the cheaper choice at each equal state. The bases can be computed modulo $R$. At the root accept precisely $s\mid\Delta$. This takes $O(N\tau(R)^2)$ state pairs for $N$ nodes and divisor count $\tau$. Backtracking gives a support and Theorem 1 gives a residue assignment. Using $R=m$ instead works without factoring for the price computation.

**Complexity boundary.** With binary-encoded data, deciding whether at most $k$ changes suffice is NP-complete even for sums. Residue representatives certify membership. Reduce Set Cover on a nonempty universe by assigning each element a distinct small prime and taking $m$ their product. For set $S_i$, let $d_i$ be the product of primes of elements outside $S_i$. Use $F=\sum_i(1+d_i z_i)$ and $\Delta=1$. A prime's singleton witnesses are exactly the sets covering its element. The first $r$ primes for $r$ elements can be sieved in polynomial time and their product has polynomial bit length. Theorem 2 preserves the optimum.

## Scope and checks

The results concern modular targets and support charges. For bounded increments the coset can overpredict the image, as $1+z$ with $z\in\{0,1\}$ modulo 3 shows. For repeated variables even $z^2$ misses 2 modulo 3. The support price for bounded geometric exponent schedules in the original sieve remains a lower bound. No numerical equality or integer-complexity optimum follows.

[Exact checker](../code/check_modular_images.py) compares the affine family, local counts, common-support optimum and truncated tree fold against exhaustive residue assignments.
