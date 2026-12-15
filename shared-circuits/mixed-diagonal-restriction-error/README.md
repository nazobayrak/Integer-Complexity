# Mixing induced diagonals restores uniform error transfer in two grounded controls

The [syndrome-weighted averaging identity](https://github.com/nazobayrak/Integer-Complexity/blob/3cb676756a144032214f2a2008bbfba58efdd6cd/shared-circuits/grounded-syndrome-error-averaging/README.md) and its [tensor-power obstruction](https://github.com/nazobayrak/Integer-Complexity/blob/02d6049b7cf7356b897d3097ef9d6283432f4118/shared-circuits/tensor-power-small-error-obstruction/README.md) concern a fixed box. Varying the box sometimes fixes the obstruction without shrinking the diagonal. This is a modular weighted-tree result; it does not import the general two-error approximation claim from the [Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex).

Let all boxes B_j realize an induced diagonal on m labels in the same grounded graph tensor. Let M_{j,σ} count entries in B_j with syndrome σ. Pick j with probability λ_j, then independently translate uniformly along the graph, a group of size q³. The expected squared restricted energy is exactly q^(−3) Σ_σ E_σ Σ_j λ_j M_{j,σ}. Thus for every error, relative squared error does not increase in at least one eligible restriction if the mixture has Σ_j λ_j M_{j,σ}≤m for every σ. This pointwise condition is necessary for the assertion about the **mean**: concentrate error on the offending syndrome. For products of independent box choices on r grouped tensor copies, the averaged counts factor across syndrome coordinates, so the bound remains m^r with global support q^(3r). An integer error then permits the same common-label erasure and p-integral wire-sum rank lower bound as the [robust diagonal packet](https://github.com/nazobayrak/Integer-Complexity/blob/4b627d366da7dbe7984d7cf8b9ffdc2223c2cf19/shared-circuits/integral-diagonal-wire-sum-robustness/README.md). Fractional cancellations are still excluded from the hypothesis.

**Two matched results.** For q=29 and n=19, the old S={0,1,7,8} reaches syndrome multiplicity 5, but S={0,1,5,6} has maximum 4, restoring proportional transfer with the same diagonal size. The same choice principle works for every nonzero n modulo 29, with S depending on n. For q=31, every nonzero n except 23 admits a single four-label box of maximum 4 in this family. For n=23, no single four-label S in [0,10] that is free of nonconstant three-point averages works, but the equal mixture of S={0,1,5,8} and S={0,2,5,7} works: their summed multiplicities are ≤8 at every syndrome. Translating S to have least element zero preserves all those counts because the shift of the six alphabets is a graph translation. The replay therefore searches normalized sets, not an incomplete subset. These finite cases prove no general existence theorem for large q, no cyclic prime-power amplification, and no consequence for literal-one complexity.

## Replay

Save as replay.js and run node replay.js. The exact histograms visit all 4⁶ entries for each candidate box and verify the zero syndrome size. There are 20 normalized candidates at q=29 and 31 at q=31; 96 distinct pairs are visited before finding the successful mixture for n=23.

```js
function candidates(q,k){
 const out=[];
 function rec(s,lo){if(s.length===k){out.push(s);return}for(let a=lo;a<=Math.floor((q-1)/3);a++){let t=[...s,a];if(t.every(x=>t.every(y=>t.every(z=>(x===y&&y===z)||(x+y+z)%3||!t.includes((x+y+z)/3)))))rec(t,a+1);}}
 rec([],0);return out;
}
function hist(q,n,S){
 const m=x=>(x%q+q)%q, W=([a,b,c])=>[n*(a+b+c),(-n-1)*a-n*b+(3*n+1)*c,(n+1)*a+(-3*n-1)*b+n*c];
 const d=new Map();
 for(const a of S)for(const b of S)for(const c of S){const [u,v,w]=W([a,b,c]);for(const x of S)for(const y of S)for(const z of S){
  const l=(m(3*n*x-u)*q+m(n*y-v))*q+m(-n*z-w);
  d.set(l,(d.get(l)??0)+1);
 }}
 if(d.get(0)!==S.length)throw Error('not diagonal');
 return d;
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const q=31,n=23,k=4,sets=candidates(q,k).filter(x=>x[0]===0),maps=sets.map(x=>hist(q,n,x));let ans=null,tested=0;
for(let i=0;i<maps.length&&!ans;i++)for(let j=i+1;j<maps.length&&!ans;j++){
  tested++;const a=maps[i],b=maps[j];let max=Math.max(...a.values(),...b.values());for(const [s,v] of a)max=Math.max(max,v+(b.get(s)??0));if(max<=2*k)ans={i,j,sets:[sets[i],sets[j]],max};
}
if(!ans)throw Error('no pair');
const pure31=[];for(let n=1;n<31;n++)if(!sets.some(x=>Math.max(...hist(31,n,x).values())<=4))pure31.push(n);
const pool29=candidates(29,4).filter(x=>x[0]===0);
const bad29=[];for(let n=1;n<29;n++)if(!pool29.some(x=>Math.max(...hist(29,n,x).values())<=4))bad29.push(n);
const sigmaPeak=Math.max(...hist(29,19,[0,1,7,8]).values()), safePeak=Math.max(...hist(29,19,[0,1,5,6]).values());
if(String(pure31)!=='23'||bad29.length||sigmaPeak!==5||safePeak!==4||ans.max!==8)throw Error('control');
console.log(JSON.stringify({tested,ans,pure31,bad29,sigmaPeak,safePeak,pool29:pool29.length,pool31:sets.length}));
```
