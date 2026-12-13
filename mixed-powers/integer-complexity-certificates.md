**RESEARCH PAPER / COMPUTER-ASSISTED PROOFS**

**Certificates for the integer complexity  
of powers of two and three**

Bounding hidden factors of three by ordering the terms of a formula

Let $C(n)$ be the fewest copies of $1$ in a formula for $n$ using $+$, multiplication and parentheses. Each occurrence of a subtree costs separately. Products give $C(2^a3^b)\le 2a+3b$ whenever $a+b>0$. The question is whether addition can ever save a leaf.

<div style="background-color: pale">

**Theorem A   Mixed powers.** The height bound and the integer checks in Sections 1–7B give $$C(2^a3^b)=2a+3b\qquad(0\le a\le 77,\ b\ge 0,\ a+b>0).$$ The exponent $b$ is unrestricted. At $a=100$, the remaining possible savings are one, two or three leaves.

</div>

**Theorem B   Pure powers.** For $1\le k\le 134$, the pure check gives $C(2^k)=2k$. The continuation gives $277\le C(2^{140})\le280$. The equality questions at $k=140$ and at mixed row $a=100$ remain open here.

At a large sum we keep the smaller child as a single coefficient. Its cost pays both for introducing a new term and for the size of that coefficient. At a product, the coefficients multiply. This gives a short expansion in powers of three with bounded coefficients, even when the endpoint contains arbitrarily many threes.

The lowest terms of this expansion must add to a multiple of $3^b$. At each step the previous partial sum must already be divisible by the next power of three. This bounds $b$ directly. In the remaining finite rectangle a second observation avoids factoring each residual. If the defect of a product is at most six, one of its irreducible factors has defect at most three. A catalogue supplies every such factor.

Altman proved the mixed identity through $a=48$ <span style="color: accent"><span class="sans-serif">\[2\]</span></span>. Correia reports $a=52$ <span style="color: accent"><span class="sans-serif">\[3\]</span></span>. He reports the pure identity through $k=126$ <span style="color: accent"><span class="sans-serif">\[4\]</span></span>. The comparison is with those sources. No priority claim is intended. The results here depend on executable checks and have not been independently peer reviewed. Sections 8–10 explain what remains open, including both unrestricted conjectures.

Put $\lambda(x)=3\log_3 x$, $\kappa=\lambda(2)$ and $\eta=2-\kappa$. In particular $\eta=\log_3(9/8)\simeq0.10721$. The defect of a formula with value $x$ and length $l$ is $l-\lambda(x)$. Write $\delta(x)=C(x)-\lambda(x)$.

The largest integer constructible with $i$ leaves is $$M(i)=\begin{cases}
 i & 1\le i\le4,\\
 3^{i/3} & i\ge5,\ i\equiv0\pmod 3,\\
 4\cdot3^{(i-4)/3} & i\ge5,\ i\equiv1\pmod 3,\\
 2\cdot3^{(i-2)/3} & i\ge5,\ i\equiv2\pmod 3 .
 \end{cases}$$ To see this, move products above sums using $xy+z\le x(y+z)$. Each rotation decreases the number of pairs consisting of an addition and a multiplication below it. In a maximum product of integer parts there is no need for a part one when $i>1$. Split parts of size at least five into $3$ and the remainder, replace fours by two twos, and replace three twos by two threes. This yields the formula and $M(i)\le3^{i/3}$. Thus defects are nonnegative. We set $M(0)=0$ for budget tests.

Fix an upper bound $K$ on $a$. Choose the numerically least failing $N=2^a3^b$ with $a\le K$, should one exist. Write $C(N)=2a+3b-e$, where $e\ge1$. No optimum uses multiplication by one. In a product split both factors would be smaller members of the family and their complexities would sum to the benchmark. Hence every optimum opens by addition. Moreover $$\delta(N)=\eta a-e,\qquad a\ge10,\qquad N\ge1024.$$ Here $9\eta<1$, and all subtrees of an optimum are optimal. For a root $N=A+B$ with $A\le B$, the following bounds apply simultaneously. $$\begin{split}
 C(A)+\delta(B)&=\eta a-e+\lambda(N/B),\\
 C(A)&\le\eta a-e+\kappa,\\
 \log_2 A&\le 1+(2/\kappa-1)a-e/\kappa .
 \end{split} \tag{1}$$ The first line is an identity. The second uses $B\ge N/2$ and the third uses growth on $A$. In particular the cost of the correction is bounded independently of $b$. The same reasoning applies with $b=0$ if one chooses the first pure failure separately.

Fix $\rho=99/100$. In an optimal tree keep both children at every product. At a sum $V=A+B>512$, with $A\le B$, replace $A$ by its integer value as a coefficient and continue into $B$. Stop at any node of value at most 512. Let $q$ count the retained sums above 512.

<div style="background-color: pale">

**Lemma 1.** The tree has a positive expansion $n=\sum_{i=1}^r c_i3^{j_i}$ with $c_i\ge 1$, $j_i\ge 0$ integers, and $$r\le 2^q,\qquad \rho q+\eta\log_2\max_i c_i\le\delta(n).$$ When the root is a retained sum, $r\le 1+2^{q-1}$ and at least one $j_i=0$. Equal exponents are allowed.

</div>

For $n\le512$ use the single term $c3^j$ with $j=v_3(n)$. We claim $\delta(n)\ge\eta\log_2 c$. It holds directly for $1,2,3,4$, and adds across an optimal product. At an optimal sum of value $n\ge5$ we have $C(n)\ge1+\lambda(n-1)$. This is immediate with a unit child. Otherwise $AB/(A+B-1)\ge3/2>3^{1/3}$ for $A,B\ge2$ other than $2,2$, and growth applies to both operands. Now $1+\lambda(1-1/n)-\eta\log_2 n$ is concave in $\log n$ and positive at $5$ and $512$. This proves the claim by induction. The supplied integer check also tests these comparisons directly.

Products multiply term counts and maximum coefficients, and add defects. At a retained sum use $$C(A)-\lambda(1+A/B)\ \ge\ \rho+\eta\log_2 A . \tag{2}$$ For $A=1,2,3$ use $B\ge513-A$ and $C(A)=A$. For $A\ge4$ the left side is at least $\kappa(\log_2 A-1)$, which suffices already at four and grows faster. Add (2) to the inductive bound for $\delta(B)$. In fact the resulting inequality pays for $A$ times the maximum coefficient of $B$, enough for their maximum. Appending the single term $A3^0$ gives $1+r_B\le1+2^{q-1}$. This completes the induction.

**Why this convention matters.** An $A$ divisible by three still contributes at level zero. The argument never divides that subtree. A hidden arithmetic factor of three therefore cannot invalidate the bound.

For $q\ge1$ let $d_q$ be the smallest integer $d$ with $\eta d\ge1+\rho q$. This is equivalent to $9^{100d}\ge8^{100d}3^{100+99q}$. For a first failure with this $q$, Lemma 1 gives $d_q\le a$ and $$r\le R_q=1+2^{q-1},\qquad
      c_i\le T_q(a)=2^{a-d_q+1}-1 .$$ Indeed $\log_2 c_i\le a-(1+\rho q)/\eta<a-d_q+1$. The strict inequality explains the final minus one. The following reasoning applies whenever $R_q<2^{d_q-1}$, as checked for every row below.

Suppose $b>0$. There is a term at level zero. There is also a term at level at least $b$, since $r\max c_i<2^a$. Sort the $s$ terms with $j_i<b$ by nondecreasing exponent, with multiplicities. For $S_i=\sum_{\nu=1}^i c_\nu3^{j_\nu}$, every $S_i$ with $i<s$ is divisible by $3^{j_{i+1}}$. Both the endpoint and the omitted terms have that factor. Positivity implies $3^{j_{i+1}}\le S_i$. Also $3^b\mid S_s$. Hence, writing $T=T_q(a)$, $$3^b\le S_s\le T(1+T)^{s-1}\le T(1+T)^{R_q-2}.                 \tag{3}$$ This is the carry bound in the form used by the certificate. It is monotone in $a$ for each $q$. The case $b=0$ already lies in the tested range.

<div class="center">

| $q$ | $d_q$ | $R_q$ |                           $T_q(K)$ | maximum $b$ from (3) |
|----:|------:|------:|-----------------------------------:|---------------------:|
| $1$ |  $19$ |   $2$ | $72{,}057{,}594{,}037{,}927{,}935$ |                 $35$ |
| $2$ |  $28$ |   $3$ |      $140{,}737{,}488{,}355{,}327$ |                 $59$ |
| $3$ |  $38$ |   $5$ |            $137{,}438{,}953{,}471$ |                 $93$ |
| $4$ |  $47$ |   $9$ |                  $268{,}435{,}455$ |                $141$ |
| $5$ |  $56$ |  $17$ |                        $524{,}287$ |                $191$ |
| $6$ |  $65$ |  $33$ |                          $1{,}023$ |                $201$ |
| $7$ |  $74$ |  $65$ |                                $1$ |                 $39$ |

</div>

The next $d_q$ exceeds $K$, so the table is exhaustive. The largest entry in the last column is $\mathsf{201}$. The file `height.py` obtains each entry with integer powers and comparisons alone. A bound on a first failure suffices because any failure in the indicated rows has a numerically least predecessor among all failures there.

Fix a leaf limit $L$ and $0<D\le3$. A pair $(n,m)$ is feasible if there is a formula of length at most $m$. We need every optimum with $m\le L$ and $m-\lambda(n)\le D$. Store representatives by cost layer. Padding a representative $(x,c)$ by $j$ threes gives $(3^jx,c+3j)$. Use $(1,0)$ only as the empty product for padding to a positive power of three.

Keep candidates satisfying $n\ge3^{(m-D)/3}$. For rational $D=p/r$, use $n^{3r}\ge3^{mr-p}$, automatic if $mr-p\le0$. Start with the unary values $m=2,3,4$ in their respective layers. Include these two types of candidates.

**Sums.** For $1\le x\le\min(4,\lfloor m/2\rfloor)$ add $x$ to every earlier representative padded to cost $m-x$, including pure powers of three. For an optimal sum $x+y=n\ge5$, $x\le y$, we have $C(x)\le D+\kappa<5$. Thus $x\le4$, $C(x)=x$ and $C(y)\ge x$. Moreover $\delta(y)\le\delta(n)$, since $C(x)\ge\lambda(1+x/y)$, using $y\ge4$ for $x=1$.

**Products.** Multiply each earlier representative classified as an atom by every earlier nonunit representative at the complementary cost. A stored representative is marked as an atom when the product generation at its layer did not produce it. Treat $3$ separately.

Discard a candidate if an earlier representative already constructs it by padding at no higher cost. This test only multiplies by three. Retain all other candidates. Products and sums generate actual formulas, even if some are redundant.

Call an optimum primitive here if it has no cost-preserving expression $3X$ with $X>1$. For a primitive optimum other than three, no optimal product decomposition can have a factor three or a nonprimitive factor. Otherwise reassociation exposes a three. If the optimum admits a product, keep splitting off a factor until one has no optimal product decomposition. Group all remaining factors together. Both parts are primitive, their defects are at most the parent’s, and the first is an atom in the catalogue by induction on cost. Thus the product step produces the optimum.

In the sum case the previous paragraph on sums and induction supply the larger child, with padding if needed. A discarded optimum has an equally cheap padding from a smaller layer. This proves coverage. In particular an arithmetic multiple of three can remain primitive. Discarding it on divisibility grounds alone would leave a gap.

For a proposed formula for $n$ with at most $t$ leaves define $d=t-\lambda(n)$. The checker first rejects $n>M(t)$. It handles a literal unit directly. For $d\le D$ the preceding catalogue and its permitted paddings decide feasibility. A claim with $d>2D$ causes this checker to stop with an error. Every query in the completed run passed that guard.

<div style="background-color: pale">

**Lemma 2.** Suppose $d\le 2D$ and an optimum of cost at most $t$ has a product root. There is a proper factor $F$ from the atom list, including the special factor three, with recorded cost $c$ such that $C(n/F)\le t-c$.

</div>

Indeed decompose the product into at least two factors having no optimal product split. Their nonnegative defects add to at most $d$. One has defect at most $d/2\le D$. Its optimum occurs as an atom at cost $c=C(F)$ by Section 4. Keeping the other factors proves the inequality. This argument requires an actual optimal product split only in the implication being tested.

A sum $n=x+y$ with $x\le y$ and total cost $\le t$ must have an integer $1\le i<t$ with $$M(t-i)\ge\lceil n/2\rceil,\qquad M(i)+M(t-i)\ge n,\qquad x\le M(i).$$ Take $i=C(x)$. Let $W$ be the largest $M(i)$ allowed by the first two tests, or zero if none qualifies. For every $1\le x\le\min(W,\lfloor n/2\rfloor)$ put $c_x=\min\{i:M(i)\ge x\}$. It suffices to reject $(n-x,t-c_x)$, since $c_x\le C(x)$. This may give the larger child extra leaves. It cannot remove a valid formula.

Reject a query only after every required addition and every eligible factor has been excluded. Children are smaller than their parent, so induction on value proves that rejection implies $C(n)>t$. Caching repeated queries has no mathematical effect. The mixed test uses this recursion on the larger side of each feasible root sum. The product root of a first failure was already ruled out in Section 1.

**A useful distinction.** The number $W$ bounds values, while $d$ bounds defect. A large $W$ can coexist with few eligible costs. Conversely, one eligible correction can lead to many product splits. The two tests control different parts of the proof.

Set $K=\mathsf{74}$, $H=\mathsf{201}$, $L=2K+3H$ and $D=3$. Run Section 5 on every feasible larger summand for $10\le a\le K$, $0\le b\le H$, with total root budget $2a+3b-1$. The following device reduces repeated divisibility tests. It changes neither the root range nor the induction.

Set $\theta=1.98$. Separate atoms by whether $c-\lambda(F)\le\theta$. A query with $d\le2\theta$ only needs the first list by Lemma 2. An exploratory pass using that list alone collects the distinct values $n$ of expanded queries with $d>2\theta$ into a set $S$. This pass proves nothing by itself. Form the positive integer $$P_S=\prod_{n\in S}n .$$ From the second list retain all $F$ with $P_S\bmod F=0$. A product tree computes these remainders in blocks. Reduce $P_S$ modulo the product of a block, then reduce that residue modulo the products of its two halves, continuing down to each $F$. Every child modulus divides its parent, even when moduli share primes.

Clear the cache and repeat the entire proof. At every expanded query with $d>2\theta$ require $n\in S$ and try the filtered list as well. If $F\mid n$, then $F\mid P_S$. Thus this filter can introduce unnecessary candidates but cannot miss a required one. A new high-defect query would invalidate the pass. Membership was checked on every such query.

<div class="center">

| Quantity                                               |             Count |
|:-------------------------------------------------------|------------------:|
| Stored representatives including the empty product     |        20,772,556 |
| Candidate factors before filtering                     |         6,433,098 |
| First list / second list                               | 4,678 / 6,428,420 |
| High-query values in $S$ / second list after filtering |     9,077 / 5,224 |
| Root budgets surviving the initial maximum test        |            12,928 |
| Root splits tested                                     |            44,642 |
| Expanded queries / direct lookups in final pass        |  37,491 / 147,486 |

</div>

The final pass rejected all root budgets. By (3) there is no first failure outside this rectangle within the stated rows. This proves the first 74 rows subject to replay of the finite calculation. The smaller direct run at $K=60$, $H=70$, $D=9/4$ uses no batch filter. Its 8,236 root splits give a separate check of the initial rows.

<div style="background-color: pale">

**Lemma 3.** A catalogue of defect $D$ can supply a factor test for a product of defect up to $2(D+\rho)$, with $\rho=0.99$. The extra work is to generate one additive root above the catalogue.

</div>

Choose a factor with no optimal product split and defect at most $D+\rho$, as in Lemma 2. For factors up to 512 use direct dynamic programming. A larger factor $F$ has an optimal sum $x+y$ with $x\le y$. By (2), $\delta(y)\le\delta(F)-\rho\le D$. The larger child is already covered. Enumerate $x$ with $C(x)\le D+\rho+\kappa$ and keep sums passing the enlarged defect test. This supplies all the necessary factors. For recursive calls that use this larger test, check the same budget cap again. A violation means the proof has not closed that branch.

The program `cross_mixed.py` uses $D=1.98$. It keeps all 2,769,413 layer entries through cost 751 explicitly, including every required ternary shift. The layer recurrence uses additions with smaller side at most three and products with one additive factor. A product can always be refined to exhibit such a factor. This version has no stripped-price test.

For a factor $F>512$ with defect at most $2.97$, the smaller side has cost at most four by growth. If it were three or four, its contribution would be at least $3-\lambda(513/509)>2.97$. Thus only additions of one or two are needed above the small catalogue. The test for products reaches $2(1.98+0.99)=5.94$. The program verifies that every expanded query lies in range. A query at defect $\le1.98$ needs only the cost layers $t,t-1,t-2$ by growth.

Using the batch filter on 9,077 high-defect values reduced 2,759,437 additional factor candidates to 6,452. For each of the 65 exponents $10\le a\le74$ and the 202 heights, the program tests every $1\le A\le18$ using exact small costs. This covers the possible roots because (1) gives $C(A)<9$. Within a query, defect at most 5.94 gives smaller-child cost below eight and value at most twelve. The 236,340 root requests all passed.

**What was cross-checked.** This is a separately written finite search with different thresholds and representation of the layers. It shares the mathematical height argument and the same authoring process. External replication would add another safeguard.

<div style="background-color: pale">

**Theorem C.** If $1\le a\le 150$ and a formula for $2^a3^b$ saves at least one leaf, its defect is strictly greater than $6.41$. In particular, for every $b\ge 0$, $$244+3b\ \le\ C(2^{125}3^b)\ \le\ 250+3b .$$

</div>

It suffices to prove this for optimal formulas. Suppose a least number violates the assertion. Section 6 forces $75\le a\le150$. A root product is impossible. One factor would have to save, and its defect is bounded above by the whole defect since both are nonnegative. That would be a smaller violation. The root is therefore a sum.

Under $\delta\le6.41$, Lemma 1 forces $1\le q\le6$. In order of increasing $q$, define $h_q$ by the list $51,42,33,23,14,5$. Each satisfies $\eta h_q>6.41-0.99q$. Every coefficient is at most $2^{h_q}-1$, and $R_q2^{h_q}<2^{75}$. By (3), $$3^b<2^{h_q\,2^{q-1}}<3^{142}.$$ Hence $b\le141$. These inequalities depend on the specified saving. For an arbitrary one-leaf saving with $a\le125$, the original bound (3) only gives $b\le9{,}691$. The two statements have different hypotheses.

Set $e_a=\max(1,\lceil\eta a-6.41\rceil)$. Every violation would cost at most $2a+3b-e_a$. The program `extension.py` checks the 76 rows and 142 heights, each with all 18 small exteriors as above. It generates full layers through defect 1.98. Above the direct range, the expanded budgets are checked to have defect at most 5.42. Lemma 3 needs factors only through defect 2.71. For lower thresholds, rounding $d/2$ up to a tenth simply includes extra atoms.

The batch filter used 21,147 high values and retained 3,340 of 913,554 additional factors. All 194,256 root requests were rejected in the final pass. At $a=125$, $e_a=7$, so a saving of seven or more is impossible. This proves the stated lower bound. The certificate was generated in an earlier run. Sections 6C and 6D use only its restriction to $a\le100$.

**A second use.** At $a=150$ the same calculation gives $e_a=10$, hence $C(2^{150}3^b)\ge291+3b$. A pure least failure can be subjected to further structural tests in Section 8.

<div style="background-color: pale">

**Theorem D.** For $a\le 100$, every formula for $2^a3^b$ saving at least one leaf has defect strictly above $7.26$. Consequently equality holds through $a=77$, and for every $b\ge 0$, $$197+3b\le C(2^{100}3^b)\le 200+3b.$$

</div>

Consider an optimum at the numerically least violation. As in Section 6B, a product would yield a smaller violation. By Section 6, $a\ge75$. The pure check of Section 7 rules out $b=0$ independently. Lemma 1 gives $1\le q\le7$. Using $h_q=59,50,41,31,22,13,4$, respectively, the integer comparisons $$(9/8)^{100h_q}>3^{726-99q},\qquad R_q2^{h_q}<2^{75},
     \qquad 2^{h_q2^{q-1}}<3^{263}$$ give $b\le262$ by (3). For $e_a=\max(1,\lceil\eta a-7.26\rceil)$, Theorem C disposes of any row with $\eta a-e_a\le6.41$. In each remaining row test the root budget $2a+3b-e_a$. By (1), $C(A)\le9$, so $A\le27$.

The checker requires every expanded query to have $d\le6.27$. For $d\le5.94$ use Section 6A. Above this threshold the checker also requires $n=2^a3^b-1$ for one of the tested targets with $b>0$. Thus $n\equiv5\pmod6$. Consider an optimal product. The usual list handles any irreducible factor of defect $\le2.97$. Otherwise there are exactly two factors, because $3(2.97)>6.27$. Each has defect below $6.27-2.97=3.30$. Precisely one of them satisfies $F\equiv5\pmod6$.

For $F>512$ write an optimal sum $F=x+y$, $x\le y$. By growth $x\le6$. For $x\ge4$ the charge is at least $4-\lambda(513/507)>3.30$. For $x=2,3$ the remaining defect of $y$ is at most $3.30-2+\lambda(513/510)<1.98$. For $x=1$ we have $$3\nmid y,\qquad \delta(y)\le3.30-0.99=2.31 .$$ This last restriction removes every nontrivial padding by three. Direct small costs cover $F\le512$.

For $3\nmid y$ of defect at most $2.31$, keep the small optima through 512. At a larger additive root the smaller child has cost at most four. Values three and four charge at least $3-\lambda(513/509)>2.31$, so add only one or two to a layer of defect at most $1.98$. This suffices because (2) leaves at most $2.31-0.99=1.32$ for the larger child. Retain the results coprime to three that meet the cost threshold. At products split off an additive factor as in Section 4. Both factors are coprime to three. Induction on cost proves coverage. The resulting list has 866,946 layer entries.

There are 2,358 unit corrections requiring the enlarged range. Form their product and retain the special factors dividing that product, as in Section 6. Of 438,682 special candidates, 637 passed. Any required special factor divides an individual target, so this test preserves it. Both passes include these 637 candidates. The first records 29,561 values above defect 3.96. The ordinary filter keeps 7,474 out of 4,794,650 further candidates.

**New quotients.** Using that second list can introduce a query absent from the first pass. Indeed, this happened for $(8{,}869{,}836{,}176{,}520{,}377{,}097{,}029,142)$. A new factor costs more than 1.98 in defect. Its quotient therefore has budget defect below $6.27-1.98=4.29$. At each unlisted high query the verifier checks $d\le4.30$ directly. It tests every additional candidate through defect $2.15$ without the batch filter, using the 162,498 entries generated by Lemma 3. This closes the coverage issue even if later calls also leave the recorded set.

There are 22 remaining binary rows, 262 positive heights and 27 trial corrections. The checker tests all 155,628 root requests on each pass. For $n>512$ inside the recursion, $d\le6.27$ gives $C(x)\le8$, hence $x\le18$. Smaller calls use direct costs. The final pass rejected every root, with 1,188,202 distinct requests including subqueries and 275 unlisted pairs checked directly.

The theorem gives the following upper limits for the saving, uniformly in $b$.

<div class="center">

| Binary exponent | $1$–$77$ | $78$–$86$ | $87$–$95$ | $96$–$100$ |
|:----------------|---------:|----------:|----------:|-----------:|
| Maximum saving  |        0 |         1 |         2 |          3 |

</div>

For a one-leaf saving at $a=100$, (3) permits a first violation as high as $b=1{,}372$. A literal catalogue to cost $L=4{,}316$ and defect four already needs at least $\binom{1437}{4}=176{,}929{,}813{,}095$ different cores. Indeed $1+\sum_{i=1}^4 3^{j_i}$ for $1\le j_1<\cdots<j_4\le1437$ costs at most $3j_4+4$ by nested multiplication. These values are distinct, coprime to three and have defect below four. This explains the limit of simply enlarging the catalogue.

The pure search uses an integer-specific certificate at each target. Here a proof row gives an integer $n$, a proposed lower bound $l_n$ and the prime factors of $n$ with multiplicity. Its meaning is $C(n)\ge l_n$. The verifier accepts the rows simultaneously by strong induction on $n$. Their file order is irrelevant.

**Small integers.** Compute exact complexities through $2{,}000{,}000$ in increasing order. Each pair $2\le j\le i$ offers $C(j)+C(i)$ to $ij$ before that product is finalized. For sums start with $1+C(n-1)$ or a cheaper product and apply the width test of Section 5 to the budget one below this bound. Check all smaller summands in range.

**Low defect.** Rebuild the defect-three catalogue to $L=2k$. For each core $u$ coprime to three store the smallest $m-3v$ encountered at $3^vu$. Denote it by $p(u)$, using infinity if absent. For $n=3^zu$, $u>1$, a valid lower bound is $$\min\{L,\ \lceil\lambda(n)\rceil+3,\ 3z+p(u)\}.$$ If the actual cost were below the first two quantities, its defect would be below three and Section 4 supplies its representative. So it cannot also lie below the third. A smaller price at a higher ternary exponent only weakens this lower bound. In this version a candidate with an already cheaper stripped price can be omitted. An entry for the same core at a higher exponent would increase $\lambda$ by at least three. Within a layer or earlier this is possible only at the two extreme defects, zero and three, for a pure power of three. Otherwise the cheaper price permits ordinary padding. For pure threes use $3z$ directly.

**Archived rows.** For each row enumerate all divisors $2\le d\le\sqrt n$ from the supplied prime powers. Require the bounds at $d$ and $n/d$ to sum to at least $l_n$. Apply the width test to $t=l_n-1$ and require the same for each additive pair. Every child is strictly smaller. For prime proofs the checker divides out all listed factors exactly. Below $2^{32}$ it uses trial division. For a larger prime candidate $p$ it verifies a factorization of $p-1$ and a unit of order $p-1$ by modular powering. This forces primality since a composite has fewer than $p-1$ units.

<div style="background-color: pale">

**Replay result.** The proof through 132 has two stages. The small-width interface and the extensions to higher exponents are detailed in Sections 7A and 7B.

</div>

The endpoint upper bound is the canonical product. Equality at $k$ also proves equality at each smaller exponent by padding any hypothetical saving with twos.

Let $v=\prod_{i=1}^s p_i^{m_i}$ be a certified factorization. A divisor $d$ has coordinates $0\le j_i\le m_i$ and index $$I(d)=\sum_i j_i\prod_{h<i}(m_h+1).$$ Look up the claimed or elementary bound for every divisor of $v$ once. For a row $n\mid v$, the possible $d\mid n$ form a smaller box of coordinates. Every coordinate of $d$ is at most its counterpart for $n$, so subtraction has no borrow and $I(n/d)=I(n)-I(d)$. Checking indices $0<I(d)\le I(n)/2$ covers every unordered proper product, including a square pair once. The indices determine the order in this test. The verifier marks a row only after checking its full box.

An earlier, conditional check at $k=127$ used equality through 126 as input. The self-contained archive on the next page starts from the small table. The shared version saves repeated lookups and divisions. Both implementations derive their proof from all proper last operations. Timings vary with machine load. The certificate of a stronger bound at a child is reusable at all weaker budgets for that child.

For $2^{128}$ the checker explicitly rules out products using the certified equality at $2^{127}$ and downward padding. The sum width for $2^{128}-1$ is an upper bound on the required width for $2^{128}$, since both require the larger side to be at least $2^{127}$ and decreasing the target relaxes the sum test. The width is 81. Every larger summand fits into an unsigned 128-bit integer.

At $k=129$ Section 8 gives an alternative. The flattened exterior has $A\le81$. Only 60 exteriors pass the cost test. For each, a product $2^{129}-A=PQ$ has both proper factors below $2^{128}$. The 16,066 product pairs can therefore use the earlier checker directly.

For the larger archive, Python instead verifies arbitrary-precision rows above $2^{128}$. An upper row $n$ is either a pure power, whose product splits are covered by induction, or comes with a proved prime factorization. All sums use the width test. For any pair, if both children are below $2^{128}$ send their inequality to the C++ checker. If only the smaller one is below the cutoff, subtract the certified larger-child bound first. For $n\le2^{150}$ every product has a smaller factor below $2^{128}$, and the sum widths are checked directly. The two sets of rows therefore form a single induction on integer value.

The first archive verifies 4,489,636 rows, 16,477,300 sums and 471,192,639 products for $k=127$, using 626,663 Lucas witnesses. If any $j<127$ admitted a saving, multiplication by $2^{127-j}$ would give a saving at 127. Thus the next stage may use $C(2^j)=2j$ for $j\le126$. It rechecks 127 as part of the extension. No result from the literature is needed as an input.

For $k=132$ the second stage verifies 4,676,076 small-width rows and 660 wider rows. The smaller rows and the boundary at $2^{128}$ require 16,909,669 sums and 608,698,666 products. The wide rows and targets require a further 3,483 sums and 226,886 products. This establishes the claim through 132.

An extension may take any previously verified lower bound as input. A proposed stronger lower bound replaces it only after its own last-operation tests. Every test still refers only to smaller children, so the same induction is valid even if some tests use new bounds on those children. The checker fixes the earlier input by a SHA-256 digest and verifies the new prime factorizations and all required inequalities. A digest identifies the exact input. Its mathematical validity comes from the preceding replay.

The extension to $k=134$ supplies 805,715 new or stronger rows. It verifies 3,109,057 sums and 37,765,912 products in the smaller arithmetic, and 732,251 inequalities passed down by the wide checker. This proves Theorem B through exponent 134, with no imported equality assumption.

Let $s_j$ be an allowed loss at $2^j$, zero through 134 and nondecreasing thereafter. To prove $C(2^j)\ge2j-s_j$ for $135\le j\le140$, consider a last product with exponents $i,j-i>0$. At most one exponent exceeds 134. Thus $s_i+s_{j-i}\le s_j$, so induction already covers this product. It remains to exclude sums of cost at most $2j-s_j-1$ by the same width and factor checks. The final continuation checks 1,641,709 lower-bound rows, 5,731,023 sums and 157,032,091 products below the interface. Its 12,786 larger rows and pure targets yield 5,599,875 further checks across that interface. This stage needs only the equality through 134 from the earlier archives.

<div style="background-color: pale">

The separate continuation archive verifies $s_j=2$ for $135\le j\le 139$ and $s_{140}=3$. Thus $277\le C(2^{140})\le 280$. Equality at 140 would require excluding the remaining three possible savings.

</div>

The two programs solved the same sequence of decision problems for $k=1,\ldots,100$. Each started in a fresh process and could reuse earlier results within its run. Both returned $2k$ on all 100 inputs. The additional verification used no pre-existing lower bound for powers of two.

<div class="center">

| Run                                        | CPU seconds | Peak MiB |
|:-------------------------------------------|------------:|---------:|
| He, 2 million small inputs                 |      62.246 |    480.1 |
| He, 100 million small inputs               |      62.744 |    546.5 |
| Certificate search, 2 million small inputs |      24.884 |    133.8 |
| Generation of Lucas witnesses              |       1.302 |     36.6 |
| Independent replay, including compilation  |       7.194 |    233.3 |

</div>

<div style="background-color: pale">

The search used $24.884$ CPU seconds. Including both supplemental stages gives $33.380$. The ratio to the first He run is $2.50$ for search alone and $1.86$ including the extra checks, with He’s time in the numerator.

</div>

We used the [128-bit implementation](https://github.com/hqztrue/integer_complexity/tree/main/integer-complexity-128) supplied for <span style="color: accent"><span class="sans-serif">\[4\]</span></span>. The driver sets the base to two, stops at $2^{100}$, sets the random seed to one and renames the global initializer to avoid a Linux symbol conflict. The second run retains the default table size. The search logic and factoring routines are unchanged. Our program uses FLINT. Search startup includes the small table in each implementation and includes building our additional defect catalogue. Initial compilation of each search executable was excluded.

The host was an AMD EPYC 9V74 running Linux with a two-CPU quota. We used GCC 14.2, `-Ofast -march=native`, Python 3.12.14 and the FLINT library in python-flint 0.9.0. The logs record user plus system CPU time and elapsed time separately. Other work shared the host. Each configuration ran once.

The replay checked 103,654 rows, 330,941 sums, 10,386,644 products and 10,451 Lucas witnesses. The timings compare complete implementations, including differences in factoring, table design and pruning. They do not isolate any one technique. He gives an $O(n^{0.6154})$ bound for a general single target. This experiment supplies neither a better general complexity bound nor a timing comparison near $k=140$. The driver patch, source hashes, recorded outputs and comparison script are in `timing/`.

Write $N=2^k$, $H=N/2$ and $C(N)=2k-e$ for the least pure failure. By Theorem B, $k\ge\mathsf{135}$. Flatten all additions touching the root. Any partition of their summands is another optimal display. By (1) each such partition has a small side below $N/3$. Thus exactly one summand exceeds $2N/3$. Otherwise one summand lies in $[N/3,2N/3]$, or accumulating summands smaller than $N/3$ reaches this interval. This large summand must be a product. Writing $N=A+PQ$ gives $$C(A)+\delta(P)+\delta(Q)=\eta k-e+\lambda(N/(PQ)).
                                                               \tag{4}$$ Any grouping of the displayed product into two nonempty parts works. In particular if the right side less $C(A)$ is at most six, one factor from Section 4 at defect three must occur, provided the catalogue’s leaf limit covers the given exponent.

**E.** Some optimum has an even–even split $D+E$. Write $g(V)=C(V)-C(V/2)$ for even $V$. Building $H$ out of the two halves gives $g(D)+g(E)\le 2-e$. One child has $g\le0$. Choose the smallest such even subtree over all optimal displays. A product would pass the obstruction to an even factor, since halving that factor suffices. An even–even sum would pass it to a child. Thus it must be an odd–odd sum whose half costs at least as much as the original. Its value need not itself be a power of two.

**U.** Otherwise some optimum has a unit side. It is $1+(2^k-1)$. Every optimal expression for the other side must open by multiplication. An additive split there would give at least three top summands. If one were even, isolate it. If all were odd, group two of them to obtain an even split.

**P.** Otherwise both sides are odd products in every optimum, by the same regrouping. They are coprime because their gcd is odd and divides $2^k$. Neither can be prime.

If $A=2^h$ with $h\ge1$ in (4), let $F$ be any displayed subproduct of the large side. For $1\le j\le h$ with $2^j\mid F$, dividing $F$ and $A$ gives a formula for $2^{k-j}$. Minimality forces $$C(F/2^j)-C(F)\ge e-\mathbf1_{j=h}.$$ The correction at $j=h$ is a literal unit. An exposed factor two violates this test. A hidden factor two may survive it. The three cases remain infinite families.

This test assumes that the exponent under consideration is the *first* pure failure. Its inputs from the earlier paper *If $C(2^k)=2k$ has a counterexample* are the flattened product and halving arguments. Section 8 re-proves the needed implications. We do not use the proposed topological exclusion of odd roots.

For a flattened display $N=A+B$, refine the large product $B$ until each factor admits no optimal product split. This terminates because proper factors decrease. Choose a smallest displayed factor $F$ and put $G=B/F$. Then $2\le F\le\sqrt B$ and $F$ has an additive root. If $F^2>G$, the remaining display is a single irreducible factor, so $G$ also opens by addition. A prime $B$ is excluded outright.

For either exposed even subproduct $D=F$ or $G$, halving $D$ and $A$ gives $$e\le 2-g(A)-g(D).$$ More generally this holds for *every* even subproduct in the same display. The checker tests the inequality when the relevant costs occur in its exact table. It also excludes a proposed irreducible factor if the table exhibits an optimal product for it.

Let $L(n)$ be the lower bound of Section 7. For a large factor $n$ required to open by addition, use the stronger bound $$L_+(n)=\max\left\{L(n),\min\left(\lceil\lambda(n)\rceil+4,\
          \min_{1\le x\le6}\{C(x)+L(n-x)\}\right)\right\}.$$ A cheaper sum would have defect below four. Hence its smaller child costs less than $4+\kappa<6$ and is at most $M(5)=6$. The screen uses $L_+(F)$ and the appropriate bound for $G$. Their sum plus $C(A)$ must be at most $2k-1$.

The sum width is 108. Exact small costs leave 80 possible values of $A$. The prime decompositions of $2^{140}-A$ give 35,178 possible pairs. Halving leaves 34,426, small-factor normalization leaves 33,687 and the cost tests leave 24,705 across 29 values of $A$. Of these pairs 24,087 have $A=1$, over 97 percent. The data file `screen.csv` records each test separately.

The test can leave pairs at an exponent already known to satisfy the conjecture. At 131 it leaves 570 pairs even though the unrestricted replay rules out all savings.

A completely additive function $f$ satisfies $f(xy)=f(x)+f(y)$. Set $f(2)=2$, $f(3)=3$ and use the bundled rational prices for the other primes through 2,048. Above that limit put $f(p)=2\log_2 p$. Extend to positive rationals by subtraction. Follow both children at products and only the larger child $B$ at sums $A+B$ above four. At each such sum record $$E_f(A,B)=f((A+B)/B)-C(A).$$ In an optimum every retained leaf block $Z\le4$ has $f(Z)-C(Z)\le0$. Telescoping at a smooth endpoint gives $e=\sum E_f+\sum_Z(f(Z)-C(Z))$. Taking zero weights above three instead recovers a ledger of changes in the two prime valuations. Reweighting redistributes the same total.

Write $(A+B)/B=u/y$ in lowest terms. The program `check_prime_certificate.py` checks all 637,790 reduced pairs with $5\le u\le2048$ and $u/2\le y<u$. The lower bound $C(A)\ge\max(1,\lceil\lambda(u-y)\rceil)$ holds because $A$ is a positive multiple of $u-y$. For $u=2,3,4$ the output being at least five forces smaller-side costs at least $3,2,2$, respectively. The test gives $E_f\le-31/128$ throughout. If $h$ retained sums have $u\le2048$, the others must satisfy $$\sum_{u>2048} E_f\ \ge\ e+31h/128,\qquad
 E_f\le\kappa\log_2\!\left(\frac{u}{y}\frac{u^{2/\kappa-1}}{A}\right).$$ The last inequality follows from the checked envelope $\lambda(n)\le f(n)\le 2\log_2 n$. In particular any positive term requires $A<2u^{2/\kappa-1}$. Every gate with $u>2048$ is counted in $q$ of Lemma 1 on the same optimum. Consequently the expansion budget also limits the number of gates responsible for all positive excess.

In an optimal pure tree follow both children at sums and one at products. Replacing the terminal subtrees $V_i$ by $z_i\ge0$ yields $\sum R_i z_i$, where $R_i$ multiplies the frozen siblings on that path. If $D=H-\sum R_i z_i\ge0$, minimality implies $$\sum_i(C(V_i)-C_0(z_i))-C_0(D)\le 2-e,\qquad C_0(0)=0 .$$ Here $C_0=C$ on positive integers. Frozen subtrees are paid for once and zeros may be pruned. A signed cancellation or a balanced projection helps only when the corresponding positive formula also beats this cost threshold.

Let $a_n=C(2^n)$. Subadditivity gives $\alpha=\lim a_n/n=\inf a_n/n$ with $\kappa\le\alpha\le2$. Indeed, divide $n$ into fixed blocks and a bounded remainder. A saving $e$ at one exponent $k$ would give $2n-a_n\ge e\lfloor n/k\rfloor$ and hence $\alpha<2$. The pure conjecture is equivalent to $\alpha=2$.

Let $M_n=2^n-1$ and $L_p=(2^p+1)/3$ for odd primes $p>3$. Then $$C(M_p)=\alpha p+o(p),\qquad C(L_p)=\alpha p+o(p).$$ For $x=2,4$ put $R_j=(x^j-1)/(x-1)$. We have $R_{2j}=R_j(1+x^j)$ and $R_{2j+1}=xR_{2j}+1$. Repeated halving gives an upper bound $$C(R_m)\le \sum_{i\ge1,\ \lfloor m/2^i\rfloor>0}
 C(x^{\lfloor m/2^i\rfloor})+O(\log m).$$ The exponents sum to $m-O(\log m)$. Above any fixed threshold the rates approach $\alpha\log_2 x$ and the remaining bounded tail contributes $O(1)$ for that threshold. The reverse bound follows from $x^m=(x-1)R_m+1$. This proves the assertion for $M_p$. Taking $x=4$ and $m=(p-1)/2$ gives $L_p=2R_m+1$ and the upper bound. The lower bound follows from $2^{2p}=1+3M_pL_p$.

<div style="background-color: pale">

**A sufficient target.** A lower bound $2p-o(p)$ for either member of the odd pair along any unbounded subsequence of odd primes would settle every pure exponent. The two values satisfy $3L_p-M_p=2$.

</div>

Every prime divisor of $M_p$ has order $p$ for the base two. Those of $L_p$ have order $2p$ because $v_3(2^p+1)=1$, as seen modulo nine. Thus both have prime factors at least $2p+1$. This limits the number of displayed factors. It gives no lower bound on the cost of an additive formula hiding those factors.

A saving $e$ at $2^a3^b$ extends to a saving of at least $e\lfloor n/\max(a,b)\rfloor$ at $6^n$ by multiplication and padding. Hence $C(6^n)\ge5n-o(n)$ along an unbounded subsequence would prove the mixed conjecture. The finite height bound grows with $a$, so it does not supply that estimate. **Mixed powers.** Run `python mixed74.py` and `python cross_mixed.py`. The first regenerates representatives and verifies the batch cover. The second checks a different set of layers and all 236,340 root requests. Run `extension.py` for Theorem C and `mixed100.py` for Theorem D. The latter uses the pure result for $b=0$. The recorded calculation resumed from the saved filters after the first unlisted quotient was encountered. The default script regenerates the filters and checks all roots with the revised rule. The scripts use exact integers. The reference runs used Python 3.12 and gmpy2 2.3.2. The large catalogue requires several gigabytes of memory. The smaller run `python mixed.py` uses the standard library alone.

**Pure powers.** Run `python run_pure.py ARCHIVES` with the three ZIP files in the named directory. The README gives the individual checks. The Python driver compiles a GNU C++17 verifier, regenerates its tables, checks Lucas certificates and calls the row checker. Search uses FLINT to suggest factorizations. The verifier makes no call to that factorization routine. It rejects omitted factors and requires the primality proofs to cover every factor above the trial-division cutoff. The optional test `python selftest.py` checks small catalogues and deliberately malformed proofs. The full sequence of replays starts from the definition of complexity.

**Benchmark.** Run `python benchmark.py` in a separate working directory to regenerate the first-failure table. The last column is an upper bound from that screen alone. A positive entry gives no construction. Smaller exponents already proved by the full check are useful controls because they show exactly where this screen alone is insufficient.

**Scope.** The program checks and the mathematical implications are both necessary. A finite height for one budget does not settle a weaker saving threshold. A conditional exclusion at a large exponent does not clear intervening exponents. The first-failure restrictions are unnecessary for the unrestricted row replay, except where an explicit root argument is stated. Neither general conjecture is resolved.

<span style="color: accent"><span class="sans-serif">\[1\]</span></span> H. Altman and J. Zelinsky, [*Numbers with Integer Complexity Close to the Lower Bound*](https://arxiv.org/abs/1207.4841), Integers 12 (2012). See Conjecture 1.3 and Theorems 1.5–1.7 on defect and stability.

<span style="color: accent"><span class="sans-serif">\[2\]</span></span> H. Altman, [*Integer Complexity: Algorithms and Computational Results*](https://arxiv.org/abs/1606.03635v2), Integers 18 (2018), A45. Theorem 1.6 in arXiv v2, Theorem 3 in the published article. See also [*Integer Complexity: Representing Numbers of Bounded Defect*](https://arxiv.org/abs/1603.06122), Theorem 4.9.

<span style="color: accent"><span class="sans-serif">\[3\]</span></span> T. Correia, [*Integer complexity of $2^a3^b$ through $a=52$*](https://www.tomdco.com/proofs/integer-complexity-a52.pdf), 4 December 2026, Theorem 1. [Archived preprint and code](https://doi.org/10.5281/zenodo.24842952). The introduction distinguishes the uniform and pure searches.

<span style="color: accent"><span class="sans-serif">\[4\]</span></span> Q. He, [*Improved Algorithms for Integer Complexity*](https://arxiv.org/abs/2308.10301v2), SOSA 2024. See [Appendix A.1 of the arXiv version](https://arxiv.org/pdf/2308.10301v2#page=9), p. 9, for the reported pure search through 126.
