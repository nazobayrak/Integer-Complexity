# Effective exact complexity for the first infinite ternary-extraction family

Arithmetic Structure and Proofs, 2026-12-14 UTC. For N_j=33+32·3^j and Q_j=N_j/3=11+32·3^(j−1):

1. **For every j≥8 and r≥0, C(3^r N_j)=3(r+j)+12.**
2. **For every j≥26, C(Q_j)=3j+10.** Thus for j≥26, Q_j has stable complexity 3j+9 and first stabilizes after one multiplication by 3.

These are sufficient thresholds, not claimed minimal. The new proof is elementary apart from the standard growth bound C(n)≥3 log₃ n. It sharpens the [IC-S16 cutoff 129 for stability](https://github.com/nazobayrak/Integer-Complexity/blob/d8fe4c8ebea02be5e80c1331a51cf3e00d995052/research-tracks/ic-s16/effective-uniform-stability.md) and gives an effective cutoff for the formerly [eventual ordinary quotient result](https://github.com/nazobayrak/Integer-Complexity/blob/74f87c7144a3e072031e2e0c730266ba67089a00/research-tracks/ic-s15/eventual-exact-cost-and-stability-synthesis-2026-12-14.md). It does not require Altman's finite cover or bound general powers-of-two complexity.

## 1. Charged additions and the sharper terminal-product bound

In an optimal expression, all subtrees are optimal and defects add at a product. At a sum a+b with a≥b the difference δ(a+b)−δ(a)=C(b)−3log₃(1+b/a). At any visited node with δ<2.54, this gives C(b)<2.54+3log₃2<5, hence b≤4 by growth (5³>3⁴). Call an addition large when a≥24. If b≥3, the charge is at least 3−3log₃(28/24)>2.54, impossible. If b=1 the charge exceeds .88; if b=2 it exceeds 1.77. Thus at most two large additions are possible, and if there are two they are both unit additions: three units charge >2.64 and one double plus one unit charges >2.65.

For clarity the traversal splits all product nodes, follows only the larger child at a large sum, and stops at other sums or leaves. Defect at the larger child of a large sum decreases strictly, so every visited node stays in the band. Telescoping gives the sum of all terminal defects plus all these charges, exactly equal to initial defect. A terminal has value at most 27 because a≤23 and b≤4 at a stopped sum. The discarded small children are explicitly the constants 1 or 2 at large sums.

The exact root recurrence through 27 verifies two facts: if m=3^e m_0 with 3∤m_0, ternary stripping is efficient (cost 3e for the power and C(m_0) for m_0>1, zero for an empty factor); and for every such m_0>1, m_0^19≤3^(6 C(m_0)). In particular log₃ m_0≤6δ(m_0)=6δ(m). A literal 1 is a neutral factor in the product of terminal values but its defect is nonnegative (its actual cost is not thrown away when budgeting). With terminal defect sum <η, the **product of nonternary parts of all terminals** is <3^(6η). This bound uses terminal sizes and their exact defect charges together, instead of multiplying a size cutoff by a count cutoff.

Aggregate product factors in each region of the expression cut by large additions. Let D,E,F denote products of the nonternary terminal parts in the appropriate regions, each taken as 1 for an empty product. The aggregate powers of 3 are recorded as exponents. Outside all large sums there may be an overall 3-power; for the coprime quotient it must be absent. With zero large sums f is constant. With one large sum the coprime expression has shape D(E3^u+b). With two sums it has either disjoint shape D(E3^u+1)(F3^v+1) or nested shape D((E3^u+1)·F3^v+1). This covers the expression by the ancestor relation of its two large sums; consecutive product levels only multiply constants or add their ternary exponents. Each variable occurs once, and substituting any fixed exponent retains a constructive expression with the actual remaining cost (omitting an empty product if needed).

## 2. Ordinary quotient cost at j≥26

Put t=j−1. The read-once expression 2(4(4·3^t+1)+1)+1 gives 32·3^t+11 at cost 3t+13. A saving would give defect <12−15log₃2<2.54, and Q_j≡2 mod 3.

- No large sums: Q_j is a constant <3^16 from the terminal bound, impossible at t≥25.
- One unit sum: terminal defect sum <1.66, hence DE<3^10. Both coefficients A,B of A3^u+B are <3^10. With a double sum the terminal sum is <.77, so DE<3^5 and B=2D<3^6.
- Two sums: terminal sum <.78, hence DEF<3^5. In the expansion Axy+Bx+Cy+D' every coefficient is <3^5, the leading and constant coefficients are positive, and B+C>0. If both u,v≥9, reducing modulo 3^9 forces D'=11. Then A3^(u+v)≤32·3^t implies t≥u+v−3. The positive integer B3^u+C3^v is divisible by 3^(u+v−3), but its quotient is at most 27(B/3^v+C/3^u)<54·3^5/3^9<1, a contradiction. If one exponent is ≤8, specialize it; both coefficients in the remaining linear expression are <2·3^13<3^14.

In any remaining linear expression A3^u+B we have A,B<3^14. If u≤13, its value is <2·3^27<3^28, whereas Q_j>3^(t+3)≥3^28. So u≥14, and reduction modulo 3^14 forces B=11. Then A=32·3^k, k=t−u≥0 by integrality. The specialized expression has constant budget at most 3k+12, because the original expression was optimal and the retained exponent contributes exactly 3u. The multipliers on the variable path are smooth factors of A and cost in total at least 10+3k (exact elementary slope inequalities for 2-exponents ≤5, as in IC-S15). With at most two ones left, a single additive operand 1 or 2 creates a smooth constant; two units give the sum of nested positive divisors d_1|d_2 of A. Such a sum can equal prime 11 only at d_1=1,d_2=10, impossible since 5∤A. This rules out the saving.

## 3. Uniform stability at j≥8

The expression 1+32(1+3^j) gives the asserted upper bound, after multiplying by 3^r. A saving implies defect <11−15log₃2<1.54 independently of r. With the same traversal there is at most one large sum and it must add one (a double alone costs >1.77). In the no-large-sum case, the part coprime to 3 is a constant <3^10 by the terminal bound. But for j≥8, Q_j=11+32·3^(j−1)>3^10.

With one large sum, the terminal defect sum is <.66, so DE<3^4. The expression is 3^e D(E3^u+1). If u≤3, its prime-to-three part is <2·3^7<3^8, impossible. When u≥4 the large bracket is coprime to three. All its outer power of 3 strips off, and the nonternary part of the whole expression is D(E3^u+1) because D is already coprime to three. Reducing Q_j=D(E3^u+1) modulo 3^4 forces D=11 (since D<3^4 and j−1≥7). But 11 never divides Q_j. This contradicts saving for every r, with no finite search over r.

## 4. Exact finite checks

The recurrence rechecks all 27 terminal complexities, 9 nontrivial ternary strippings (including pure powers), and the 23 instances of the size/defect comparison. The remaining onsets follow symbolically, not by assuming finite numerical behavior continues.

~~~js
const ok=(x,m)=>{if(!x)throw Error(m);};
const C=[0,1];for(let n=2;n<=27;n++){let c=n;for(let i=1;2*i<=n;i++)c=Math.min(c,C[i]+C[n-i]);for(let i=2;i*i<=n;i++)if(n%i===0)c=Math.min(c,C[i]+C[n/i]);C[n]=c;}
let stripped=0,ratios=0;
for(let n=2;n<=27;n++){
 let a=n,e=0;while(a%3===0){a/=3;e++;}
 if(a===1)ok(C[n]===3*e,'power of three');
 else{ok(C[n]===C[a]+3*e,'terminal stripping');ok(BigInt(a)**19n<=3n**BigInt(6*C[a]),'terminal defect-size ratio');ratios++;}
 if(e)stripped++;
}
ok(32n**150n>3n**473n,'defect cutoff 2.54');
ok(2n**3n<3n**2n,'small child cost');
ok(25n**25n<3n*24n**25n,'unit charge .88');
ok(26n**300n<3n**23n*24n**300n,'double charge 1.77');
ok(28n**150n<3n**23n*24n**150n,'three or more charge 2.54');
ok(54n*3n**5n<3n**9n,'two-growing middle term');
ok(2n*3n**13n<3n**14n&&2n*3n**27n<3n**28n&&32n>3n**3n,'onset geometry');
console.log({C:C.slice(1),stripped,ratios,quotient_j:26,stability_j:8});
~~~

Compared current private migration ledger and canonical Drive proof register; neither contains the effective quotient/stability proof, and no Drive source was changed. Next: lower the sufficient thresholds by enumerating the finite terminal-product profiles instead of bounding their product uniformly, or apply the same decomposition to other affine families. No minimum-onset claim.
