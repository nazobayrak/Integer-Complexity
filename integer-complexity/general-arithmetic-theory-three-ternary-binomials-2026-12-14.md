# Exact stable cost of three parallel ternary binomials

General Arithmetic Theory | 2026-12-14 UTC.

**Theorem.** If a,b,c≥29, K=a+b+c, and r≥0, then
`C(3^r (1+3^a)(1+3^b)(1+3^c)) = 3(K+r)+3`.
Thus the three-factor construction is optimal on this whole region, and multiplying by powers of three never saves anything. The argument does not assume injectivity of general low-defect templates. This is an independently derived explicit range, not a priority claim or an assertion about the pure dyadic frontier.

## A joint-gap lemma

Suppose two sums of positive terms c_i·3^e_i are equal, with nonnegative integral exponents and coefficients. Join the two lists of start exponents and separate them at each successive gap >L. If the sum of coefficients on each side is less than 3^(L+1), the two sums agree **within each resulting cluster**: at any cut after exponent u and before v≥u+L+1, each prefix has value less than 3^v and the suffix is zero modulo 3^v. Equality of prefixes follows by reduction modulo 3^v. Subtract successive prefix equalities. In particular, every nonempty cluster contains terms from both sides. This use of the union of start positions, and positivity, avoids assuming that any displayed exponents are already normalized ternary digits.

## Reduce a cheaper formula to the defect-two cover

Let N be the product without the exterior 3^r. The evident construction supplies the upper bound (omit the exterior unit for r=0). If a saving exists, the real defect of 3^r N is strictly below 2, since 3^r N>3^(K+r) and the competing budget is at most 3(K+r)+2.

Use the explicit [complete defect-two cover](arithmetic-literature-review-complete-defect-two-cover-benchmark.md), in the same positive read-once model. For clarity, in an optimal additive split x≤y of defect ≤2, C(x)≤2+3log₃2<4, so x∈{1,2,3}. Stop at values ≤10. Above that range y≥8. Comparing the parent defect to the retained larger operand's defect, +1 costs more than 2/3, +2 costs more than 4/3, and +3 costs more than 2. At products defects add. Thus after stopping, the entire retained tree has either zero corrections, one +1, one +2, or two +1 steps. The atoms underlying all stopped nonunit values are 2,3,5,7 with costs 2,3,5,6. The nonternary atom budget in real defect is at most 2, 4/3, 2/3, or 2/3 respectively; collecting the ternary factors gives the following exhaustive forms, each times an exterior 3^j:
```
A;  A(B·3^u+d), d=1 or 2;
A(B(D·3^u+1)3^v+1);  A(B·3^u+1)(D·3^v+1).
```
A,B,D are 3-free products of 2,5,7 atoms, possibly omitted units. At an innermost omitted unit require a positive attached ternary exponent. The finite bounds on the products of all the atom constants are 262144 for the first case, 4096 for one +1, and 64 for one +2 or two +1s. To check, enumerate u₂≤18,u₅≤3,u₇≤2 (the next power in each coordinate alone exceeds defect two) and use 3^(3cost−H)≤atom_product^9 for H=6,4,2 respectively. Stripping 3^j leaves an equality between a listed form and 3^q N with q=r−j≥0, because v₃(N)=0. No stability hypothesis or inference that j=r is used.

## Exclude the forms

Set a=min(a,b,c) by relabeling. The eight target terms, with multiplicities and coefficient one, start at 0,a,b,c,a+b,a+c,b+c,K, plus the common shift q. Their endpoint gaps are both a. The six middle positions span (b+c)−a≥a.

* A constant form is too small: 262144<3^K. In the one-correction forms there are only two terms, one starting at zero, and the sum of coefficients is at most 3·4096<3^9. Use L=8. At most one candidate start can be strictly inside either endpoint gap, so a≥29>2L isolates both target endpoint terms into different clusters from all six middle terms. At least three target clusters would require three terms, a contradiction.
* In the two-correction forms, the sum of coefficients is at most 4·64<3^6. First take L=5. Besides the start at zero, there are at most three candidate starts; even inserting all three inside a target endpoint gap would require a≤4L to bridge it. Thus the bottom target cluster sums to 3^q. Every candidate coefficient is divisible by A, so this cluster forces A|3^q and hence A=1.
* With A=1, the nested form has sum of coefficients 1+B+BD≤129; the parallel form has sum (1+B)(1+D)≤2(1+BD)≤130. Both are less than 3^5. Repartition at L=4. Neither endpoint gap can be bridged by three candidate starts, so both endpoint clusters are isolated from the middle. They use ≥2 of the candidate terms. If all six middle target terms belonged to a single cluster, the ≤6 target starts and at most two available candidate starts in that cluster would give span at most 7L=28, contradicting span ≥a. Hence there are at least four target clusters. There must be exactly four, and the parallel form is the only candidate with four terms. Each cluster contains exactly one candidate term.
* The bottom term of the parallel form is 1 and equals 3^q, so q=0. The top term equals 3^K. In a parallel two-binomial product its two middle terms multiply to its bottom term times its top term, hence to 3^K. On the target side, the lower middle cluster contains 3^a, and the upper middle cluster contains 3^(K−a); among their six terms at least one cluster contains more than this one chosen term. Their two positive sums therefore multiply to **strictly more** than 3^K. This contradicts the candidate identity. Exponents or coefficients tying cannot affect which candidate is bottom and top: four distinct clusters require all four candidate starts to be distinct.

The upper construction is therefore exact. The proof is a bounded-positive-sum comparison, not a maximum in any single residue class. It also applies directly to the exterior ternary powers; it does not invoke the published stability cutoff for integer defect ≤2.

## Comparisons and finite replay

The [prior triple screen](verification/mod3-inverse-formula-2026-12-14/README.md) shows why modulus 3 alone cannot certify any of these targets. [Altman, Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=28) supplies general finite efficient covers, whereas this proof uses the project's explicit elementary cover with small coefficients. [Altman and Arias de Reyna, §1.3 and Theorem 1.18](https://arxiv.org/pdf/2111.00671) describe exceptional sets and a degree-one stability theorem; neither is being cited as this explicit degree-three uniform cutoff.

The exact cover replay below was executed. No saving representation was found for all **1,330** unordered triples with exponents 2..20, the diagonals 2..35, or for **1,144** shifted cases with exponents 2..12, r=1..4. Those finite equality checks use defect-cover completeness, not an exhaustive DP in the numerical magnitude N. They do not close all cases with min<29. Wrap the following JavaScript as a function and print its return value; all hit arrays should be empty.

~~~js

const P=Array.from({length:120},(_,i)=>3n**BigInt(i));
const product=(u,v,w)=>2n**BigInt(u)*5n**BigInt(v)*7n**BigInt(w);
const costs=(u,v,w)=>2*u+5*v+6*w;
const divPower=n=>{if(n<1n)return -1;let k=0;while(n%3n===0n){n/=3n;k++;}return n===1n?k:-1;};
const remove3=n=>{let k=0;while(n&&n%3n===0n){n/=3n;k++;}return [k,n];};
const atoms=[];for(let u=0;u<=18;u++)for(let v=0;v<=3;v++)for(let w=0;w<=2;w++){
 const Q=product(u,v,w),c=costs(u,v,w),e=3*c;
 const ok=H=>e<=H||3n**BigInt(e-H)<=Q**9n;
 if(ok(6))atoms.push({u,v,w,Q,c,mid:ok(4),low:ok(2)});
}
let templates={z:[],a1:[],a2:[],nested:[],parallel:[]};
for(const {u,v,w,Q,c,mid,low} of atoms){
 templates.z.push([Q,c]);
 if(mid)for(let i=0;i<=u;i++)for(let j=0;j<=v;j++)for(let k=0;k<=w;k++){
  const A=product(i,j,k),B=Q/A;templates.a1.push([A,B,c+1]);if(low)templates.a2.push([A,B,c+2]);
  if(low)for(let x=0;x<=u-i;x++)for(let y=0;y<=v-j;y++)for(let z=0;z<=w-k;z++){
   const B=product(x,y,z),D=Q/(A*B);templates.nested.push([A,B,D,c+2]);
   if(B<=D)templates.parallel.push([A,B,D,c+2]);
  }
 }
}
function find(n,budget){
 const out=[];
 for(const [z,c] of templates.z)if(z===n&&z!==1n&&c<=budget)out.push({shape:'z',c,coeffs:[String(z)]});
 for(const h of [1,2])for(const [A,B,c] of templates[h===1?'a1':'a2']){
  if(n%A||n/A<=BigInt(h)||(n/A-BigInt(h))%B)continue;
  const i=divPower((n/A-BigInt(h))/B);
  if(i>=0&&(B>1n||i>0)&&c+3*i<=budget)out.push({shape:'a'+h,c:c+3*i,coeffs:[String(A),String(B)],powers:[i]});
 }
 for(const [A,B,D,c] of templates.nested){
  if(n%A||n/A<=1n||(n/A-1n)%B)continue;
  const n0=(n/A-1n)/B;
  if(D>1n&&n0%(D+1n)===0n){const j=divPower(n0/(D+1n));if(j>=0&&c+3*j<=budget)out.push({shape:'nested',c:c+3*j,coeffs:[A,B,D].map(String),powers:[0,j]});}
  const [j,z]=remove3(n0);
  if(z>1n&&(z-1n)%D===0n){const i=divPower((z-1n)/D);if(i>=1&&c+3*(i+j)<=budget)out.push({shape:'nested',c:c+3*(i+j),coeffs:[A,B,D].map(String),powers:[i,j]});}
 }
 for(const [A,B,D,c] of templates.parallel){
  if(n%A||c>budget)continue;const n0=n/A;
  for(let i=B===1n?1:0;i<=Math.floor((budget-c)/3);i++){
   const f=B*P[i]+1n;if(f>=n0)break;if(n0%f||((n0/f)-1n)%D)continue;
   const j=divPower(((n0/f)-1n)/D);
   if(j>=0&&(D>1n||j>0)&&c+3*(i+j)<=budget)out.push({shape:'pair',c:c+3*(i+j),coeffs:[A,B,D].map(String),powers:[i,j]});
  }
 }
 return out;
}
const result={counts:Object.fromEntries(Object.entries(templates).map(([k,a])=>[k,a.length])),n:0,hit:[],diagonals:[]};
function check(a,b,c){let K=a+b+c,n=(1n+P[a])*(1n+P[b])*(1n+P[c]),h=find(n,3*K+2);if(h.length){h.sort((x,y)=>x.c-y.c);return {abc:[a,b,c],n:String(n),best:h[0]};}return null;}
for(let a=2;a<=20;a++)for(let b=a;b<=20;b++)for(let c=b;c<=20;c++){result.n++;const h=check(a,b,c);if(h)result.hit.push(h);}
for(let a=2;a<=35;a++){const h=check(a,a,a);if(h)result.diagonals.push(h);}
result.augmented=0;result.augmentedHits=[];for(let a=2;a<=12;a++)for(let b=a;b<=12;b++)for(let c=b;c<=12;c++)for(let r=1;r<=4;r++){
 const K=a+b+c,n=(1n+P[a])*(1n+P[b])*(1n+P[c]);result.augmented++;
 for(let j=0;j<=r;j++){const q=r-j, hits=find(n*P[q],3*(K+q)+2);if(hits.length)result.augmentedHits.push([a,b,c,r,j,hits[0]]);}
}
return result;

~~~

Compared the recent IC-09C proof, the earlier deficit-two cover, and the canonical Drive evidence register. These are not duplicate Drive/Git packets; no Drive edits or removals. Next: eliminate the finitely many small-minimum families by parametrically inverting the same short cover, rather than extending a brute-force modulus table.
