# Dyadic root rays settle all four-factor slope collisions

General Arithmetic Theory | 2026-12-14 UTC.

**Theorem.** Write k_i=a w_i+h_i with w_i>=1, integral h_i, W=max |h_i| and a a positive integer. Use an effective constant H=2^(d−1)L from the [band-transfer theorem](general-arithmetic-theory-ternary-newton-slope-obstruction-2026-12-14.md). Suppose a>(2d−1)dW+2dH. If d>=3 and |S(w)|>=3*2^(d−3), with S(w) the set of distinct subset sums, then

    C(3^r product_i (1+3^k_i)) = 3(r+sum_i k_i)+d for every integer r>=0.

For **d=4** the support condition can be dropped. No conditions on the ratios h_i/w_i remain, including the previously unresolved 3+1 and all-equal slope patterns. Consequently for each fixed real R>=1 there is an effective N(R) such that **every positive four-tuple with min k_i>=N(R) and max k_i<=R min k_i** satisfies the same equality, for all r>=0. This is not a uniform min-exponent theorem with no ratio restriction.

## A multiplicative root count invisible to the first Newton residual

For rational-coefficient P, let nu(P) count roots with multiplicity among the complex points

    3^rho zeta_a,   rho in Q,   a>=0,   zeta_a=exp(2 pi i / 2^(a+1)).

Use just the named primitive root on each dyadic ray, not all its Galois conjugates. These are distinct points for different pairs (rho,a). A nonzero scalar has count zero; counts add on multiplication. A binomial 1+3^h z^w contributes exactly one: its root has radius 3^(−h/w) and lies on the unique ray a=v_2(w), since zeta_a^w=−1 exactly there. Thus the lifted target has count d, even where the residual Frobenius map merges three factors. An arbitrary positive rational binomial contributes at most one.

**Trinomial lemma.** Any A+B z^u+C z^v with positive rational coefficients and integers 0<u<v has count at most two.

Suppose it vanishes at R_0 zeta_a with R_0=3^(p/q), coprime p,q and q>=1. Put m=2^a and E=Q(zeta_a), whose degree is m. The minimal polynomial of zeta_a is X^m+1. Its power-basis discriminant is a signed power of 2 by the derivative/resultant formula, so the field is unramified at 3. See [Sharifi, Algebraic Number Theory, chapter 3](https://math.ucla.edu/~sharifi/notes/algnum-ch03.html) for the standard cyclotomic ramification statement. At a prime of E above 3 the polynomial X^q−3 is Eisenstein, since 3 has valuation one there. Thus Q(3^(1/q),zeta_a) has degree q over E and degree m over Q(3^(1/q)). This also handles q=1. Therefore 1,zeta_a,...,zeta_a^(m−1) are linearly independent over Q(3^(1/q)), which contains R_0.

On reducing exponents modulo m using zeta_a^m=−1, a residue class containing just one of the three nonzero terms cannot vanish. Hence 0,u,v all belong to one residue class, so m divides gcd(u,v). Also the three real signs cannot all be positive, so at least one of u/m,v/m is odd. Consequently a=v_2(gcd(u,v)) is the *only* possible ray, regardless of p,q. On it P(R_0 zeta_a) reduces to the real trinomial A±B R_0^u±C R_0^v with fixed signs. Its derivative is R_0^(u−1) times a binomial in R_0^(v−u), giving at most one positive derivative zero, counted with multiplicity. Rolle's theorem, including multiplicities, bounds positive roots by two. The map from radius to a point on the fixed ray is linear and preserves root multiplicities. This proves the lemma. It allows the arbitrary positive rational coefficients produced by specialization and does not assume that they are powers of three.

## Apply the root count to the finite cover

Assuming a saving, the band-transfer theorem and [Altman, Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=28) give F(z)=3^(j−r)g(3^b_i z^q_i), where F is the product of the d binomials, e=deg g<=d−1 and q_i>=0. Positivity makes the support of F exactly S(w).

For |S(w)|>=3*2^(d−3), support exceeds 2^(d−2). This forces e=d−1 and every q_i>0, since any zero q_i leaves at most 2^(e−1) monomials. In the forest of variable ancestors, each ordered ancestor relation prohibits one membership pattern on its two variables, removing 2^(e−2) subsets. Two distinct relations prohibit distinct sets of this size, with union strictly larger. Hence at this support threshold there is at most one ancestor relation. By the low-defect disjoint multiplication and nesting rules, after specialization the polynomial is either a product of e positive binomials, or a product of e−2 positive binomials and one positive trinomial (from the one nested pair). In both cases the new root count is at most e; F has d. This contradiction requires no slope separation or reduction modulo 3 on the lifted polynomials.

For four factors below the support threshold there are exactly five subset sums. This happens only if all four positive weights equal a common w: in sorted order, at the first strictly larger weight, the two largest prefix subset sums plus that weight are both newly above the prefix maximum, and every subsequent weight adds at least one new maximum. Here support five still forces three positive q_i. The only additional possible forest is a variable with two incomparable children: a three-variable chain has support at most four. The specialized star gives 1 plus a positive scalar times a monomial times two positive binomials. The five consecutive powers of z^w force the outer degree w and the child degrees w and 2w. Let e_j denote the elementary symmetric sums of the four numbers c_i=3^h_i. The four nonconstant coefficients would then require e_1 e_4=e_2 e_3. But e_2 e_3>3e_1 e_4 by the [strict positive-coefficient argument](general-arithmetic-theory-four-factor-near-diagonal-2026-12-14.md): in e_2(e_3/e_4), the terms whose denominator is one of the chosen pair already sum to 3e_1. So this last shape is impossible as well.

## Remove the need to choose coarse weights for comparable four-tuples

Let n=min k_i and take k_1=n. Round R up to an integer R_1. Put M=64, Q=M^3, C_0=Q R_1+2. By pigeonholing M^3+1 fractional triples (of q k_2/n,q k_3/n,q k_4/n) into M^3 cubes of side 1/M, there is 1<=q<=Q and integer w_i with |q k_i/n−w_i|<1/M and w_1=q. All w_i are positive, and each w_i<=Q R_1+1. Let a be the nearest integer to n/q, and set h_i=k_i−a w_i. The rounding estimate gives W<=a/M+C_0. For example n>=Q(2(28 C_0+8H)+2), with H=8L for d=4, gives a>2(28 C_0+8H). As 28/M=7/16<1/2, this implies a>28W+8H. Apply the theorem. These constants are conservative and remain dependent on the effective cover size. The proof checks all bounded ratios, not just fixed rays, and does not require the w_i to be specified in advance.

## Evidence and relation to IC-S07

[IC-S07](https://github.com/nazobayrak/Integer-Complexity/blob/993afd2b71c719dd87334c063c6fd08012084a1c/research-tracks/ic-s07/newton-residual-saturation.md) correctly established most collision patterns with first residuals and identified the characteristic-three collapse (1+T^u)^3=1+T^(3u). The proof here uses a different invariant to resolve that collapse and also treats the all-equal slope case. It does not replace the finite-cover or band-separation hypotheses; it removes the slope constraints within them. The symbolically checked trinomial bound does not claim a general d−1 root bound for arbitrary low-defect tree shapes.

The exact finite regression below specializes to 33 radii and five dyadic rays, using the rational-basis decomposition in the proof. It covered 4,224 positive trinomials (264 had a root in the grid and 12 had total multiplicity two) and 108 target-form binomials. Checked the rational approximation inequality separately on 16 comparable integer quadruples. These tests are not needed for the theorem and are not integer-complexity replays. To execute the root regression, use the code as the body of an immediately invoked JavaScript function and print its return value:

~~~js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),ok=x=>{if(!x)throw Error("check");};
const rad=[];for(let q=1;q<=4;q++)for(let u=-6;u<=6;u++)if(gcd(u,q)===1)rad.push([u,q]);
const angles=[1,2,4,8,16];
function zero(P,d,m,u,q){
 let terms=[];for(const [i,c] of P){if(i<d)continue;let v=BigInt(c);for(let j=0;j<d;j++)v*=BigInt(i-j);
  const k=Math.floor(u*i/q),a=u*i-k*q, b=i%m;
  if(Math.floor(i/m)%2)v=-v;
  terms.push([a,b,k,v]);}
 if(!terms.length)return true;
 const lo=Math.min(...terms.map(x=>x[2])),sum=new Map;for(const [a,b,k,v] of terms){const j=a*m+b;sum.set(j,(sum.get(j)??0n)+v*3n**BigInt(k-lo));}
 return [...sum.values()].every(x=>x===0n);
}
function count(P){let v=0,used=[];for(const m of angles)for(const [u,q] of rad)if(zero(P,0,m,u,q)){
 let mult=1;while(zero(P,mult,m,u,q)&&mult<=P.at(-1)[0])mult++;
 v+=mult;used.push([m,u,q,mult]);}return [v,used];}
let tr=0,pos=0,double=0,bin=0;
for(let v=2;v<=12;v++)for(let u=1;u<v;u++)for(let a of [1,2,3,6])for(let b of [1,2,3,6])for(let c of [1,2,3,6]){
 let [x,detail]=count([[0,a],[u,b],[v,c]]);ok(x<=2);for(const [m] of detail){let z=gcd(u,v),b=1;while(z%2===0){z/=2;b*=2;}ok(m===b);}
 tr++;if(x>0)pos++;if(x===2)double++;
}
for(let w=1;w<=12;w++)for(let h=-4;h<=4;h++){const lo=Math.min(h,0),P=[[0,3**(-lo)],[w,3**(h-lo)]];const [x]=count(P);if(w/gcd(w,h)<=4)ok(x===1);else ok(x===0);bin++;}
return {tr,pos,double,bin,radii:rad.length,angles:angles.length};
~~~

Checked the latest regular project completion, current Git sources, canonical Drive register and migration ledger. No Drive changes. Next: handle tuples with separating groups of large exponents but ratios not uniformly bounded, for example one small exponent and three comparable large ones, or extend the root-count bound to a forest with multiple nested relations.
