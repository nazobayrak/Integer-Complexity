# Syndrome-weighted error averaging for grounded tensor restrictions

This is a weighted-tree consequence of the private [grounded induced-diagonal construction](https://github.com/nazobayrak/Integer-Complexity/blob/c14081ca6fad5744277776dadd82e8f91b4918bc/shared-circuits/grounded-star-diagonal-restriction/README.md) and [integral diagonal two-error tradeoff](https://github.com/nazobayrak/Integer-Complexity/blob/4b627d366da7dbe7984d7cf8b9ffdc2223c2cf19/shared-circuits/integral-diagonal-wire-sum-robustness/README.md), not a consequence of the general small-error allowance in the [Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex). We assume each wire summand is p-integral and the small real error tensor H has integer entries.

Write the six-port relation as y=W_n x modulo q, where n is a unit, and let D be the product box of the three input alphabets S and three output alphabets 3nS,nS,−nS from the induced-diagonal construction. Put m=|S|. For each syndrome σ define M_σ as the number of entries (x,y) in D with y−W_n x=σ, and E_σ as the squared Frobenius energy of H on that whole syndrome coset. In particular M_0=m.

Translate the box by (a,W_n a) as a varies uniformly over the q³ choices. This is a local permutation, preserves the relation, and is transitive on each coset (the first three coordinates are free). Consequently the exact mean squared restricted error is

    μ = q^(−3) Σ_σ E_σ M_σ.

One translated box thus has integer squared restricted error ≤floor(μ). It contains the same induced diagonal, and local restriction cannot increase any flattening rank. Apply the integral diagonal result there: with s summands and total active tree length L, replace the diagonal size by Q=max(0,m−floor(μ)) in the chapter's rank-cap tradeoffs (cost lower bounds are trivial if Q=0). The arithmetic error remains divisible by p. If H is supported on the graph and ||H||_F²≤ρq³, then μ≤ρm and the restricted relative error can be bounded by the original one. The same follows whenever the error's support only uses cosets with M_σ≤m. No restriction is placed on the graph support of the p-divisible error.

## Off-graph counterexample to an unweighted transfer

Take q=29, n=19, and S={0,1,7,8}. This S fits in [0,9] and is free of nonconstant averages of three: every element has the form a+7b, a,b∈{0,1}, and averaging equality is digitwise with no carry. Here M_0=4 but M_(27,2,27)=5. An integer H equal to 1 on that coset except at a single entry has relative squared error ρ=(q³−1)/q³<1, yet **every** translated restriction has squared error at least 4>ρm. A proportional error-transfer argument along these translations is false for arbitrary errors. This does not refute the underlying preprint or rule out different restrictions, and is not a lower bound on positive literal-one formulas.

## Replay

Save the following as replay.js and run node replay.js. For q=17 it checks all 4,913 graph translations against syndrome-weighted energy, including mixed nonzero and zero syndrome errors (729 box entries). For q=29 it exhausts all 4,096 box entries for the counterexample. The general averaging identity is exact counting, not inferred from these examples.

```js
const S=[0,1,4],q=17, mod=x=>(x%q+q)%q, W=([a,b,c])=>[a+b+c,-2*a-b+4*c,2*a-4*b+c].map(mod);
const A=[S.map(x=>mod(3*x)),S,S.map(x=>mod(-x))];
const box=(a,b,c)=>a.flatMap(i=>b.flatMap(j=>c.map(k=>[i,j,k])));
const all=[...Array(q).keys()], X=box(S,S,S), Y=box(...A);
const add=(x,y)=>x.map((v,i)=>mod(v+y[i]));
const neg=x=>x.map(v=>-v), eq=(x,y)=>{if(x!==y)throw Error('mismatch')};
const hist=new Map();
for(const x of X)for(const y of Y){const s=String(add(y,neg(W(x))));hist.set(s,(hist.get(s)??0)+1)}
eq(hist.get('0,0,0'),3);
const [sk,peak]=[...hist].filter(([s])=>s!=='0,0,0').sort((a,b)=>b[1]-a[1])[0];
const sigma=sk.split(',').map(Number);
const inside=(x,y)=>x.every(v=>S.includes(v))&&y.every((v,i)=>A[i].includes(v));
let e=0, checks=0;
for(const a of box(all,all,all)){
 let row=0;
 for(const xx of X){let x=add(xx,neg(a));if(inside(add(x,a),add(add(W(x),sigma),W(a))))row++;}
 eq(row,peak);
 for(const [x,s,m] of [[[2,4,6],[0,0,0],2],[[0,1,2],sigma,3],[[1,2,3],sigma,4]])
  if(inside(add(x,a),add(add(W(x),s),W(a))))e+=m*m;
 checks++;
}
eq(e,12+25*peak);
console.log(JSON.stringify({checks,entries:X.length*Y.length,zero:3,sigma,peak,e}));
{
const s=[0,1,7,8],q=29,n=19;
const mod=x=>(x%q+q)%q;
const x=box(s,s,s),y=box(...[3*n,n,-n].map(r=>s.map(v=>mod(r*v))));
const table=new Map();
for(const [a,b,c] of x)for(const z of y){
 const w=[n*(a+b+c),(-n-1)*a-n*b+(3*n+1)*c,(n+1)*a+(-3*n-1)*b+n*c];
 const key=String(z.map((v,i)=>mod(v-w[i])));table.set(key,(table.get(key)??0)+1);
}
eq(table.get('0,0,0'),4);eq(table.get('27,2,27'),5);
console.log(JSON.stringify({q,n,s,entries:x.length*y.length,zero:4,shifted:5}));
}
```
