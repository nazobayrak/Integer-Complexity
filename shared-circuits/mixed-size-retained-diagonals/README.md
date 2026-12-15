# Mixed-size restrictions can guarantee more intact diagonal labels

Extend the [fixed-size mixture game](https://github.com/nazobayrak/Integer-Complexity/blob/deeaf6161ea45883b3472c60605f9e252a97161c/shared-circuits/exact-diagonal-mixture-prices/README.md) in the integral weighted-tree setting motivated by the [Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex). For a box B, write m_B for its induced diagonal size, M[B,σ] for its syndrome multiplicity, and ρ for the upper bound on global relative **squared** integer error. For a box mixture λ define the objective

    min over σ of Σ_B λ_B (m_B − ρ M[B,σ]).

This quantity lower-bounds the expected diagonal size after deleting one common label per retained nonzero error entry and then reducing modulo p. Indeed a uniform graph translation yields expected squared error Σ_σ E_σ M[B,σ]/q³, and the number of nonzero integer errors is at most that squared error. The weights E_σ/q³ have total ≤ρ. Therefore some chosen box and translation retains at least the ceiling of the displayed guarantee (or zero if the lower bound is negative). The existing [integral wire-sum bound](https://github.com/nazobayrak/Integer-Complexity/blob/4b627d366da7dbe7984d7cf8b9ffdc2223c2cf19/shared-circuits/integral-diagonal-wire-sum-robustness/README.md) applies to the remaining diagonal when the approximating summands are individually p-integral. This does not claim the rounding or the box family is optimal for all errors or unrestricted restrictions.

## Exact mixed-size gain at q=37, n=9

Use the six normalized five-label boxes from the prior game and the four-label box {0,1,6,7}. The latter has maximum multiplicity 4. At ρ=7/24, choosing either size on its own gives an averaging guarantee of at most three intact labels after ceiling (best five-box real bound 251/88≈2.852; four-box bound 17/6≈2.833). A mixed-size strategy gives 13909/4584>3, hence **four** intact labels. At ρ=1/2, the separate sizes give at most two intact labels by this averaging bound, but a mixture gives 804/377>2, hence **three**. This is a genuine increase of the provable integer count. Matching box and syndrome weights certify the exact optimum of the seven-box real-valued averaging game at those two values of ρ.

## Replay

Save as replay.js and run node replay.js. The code checks both certificates by integer arithmetic against 20,771 active syndrome columns, verifies the four-label control and checks both integer roundings. It does not rely on floating-point linear optimization. No assertion for fractional errors, literal-one complexity, unrestricted box families, or planar prices.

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
const q=37,n=9;
const boxes=[...candidates(q,5).filter(a=>a[0]===0),[0,1,6,7]],H=boxes.map(S=>hist(q,n,S)),U=[...new Set(H.flatMap(h=>[...h.keys()]))];
if(Math.max(...H.at(-1).values())!==4)throw Error('four-label control');
const certs=[
 {rho:[7,24],retained:[13909,4584],P:[13,9,13,9,9,9,129],D:[[42692,48120],[24030,7108],[28029,8782],[16032,79763],[9367,48585],[36027,78647],[25327,9765]]},
 {rho:[1,2],retained:[804,377],P:[26,4,26,24,4,24,269],D:[[42692,393],[16032,715],[9367,107],[13366,1917],[21112,147],[30947,433],[38693,58]]}
];
for(const x of certs){
 const [a,b]=x.rho,[num,den]=x.retained;
 const p=x.P.reduce((v,w)=>v+w,0),d=x.D.reduce((v,w)=>v+w[1],0);
 const f=(i,j)=>b*boxes[i].length-a*(H[i].get(j)??0);
 const lo=Math.min(...U.map(j=>x.P.reduce((v,w,i)=>v+w*f(i,j),0)));
 const hi=Math.max(...H.map((_,i)=>x.D.reduce((v,[j,w])=>v+w*f(i,j),0)));
 if(lo*den!==num*p*b||hi*den!==num*d*b)throw Error('certificate mismatch');
 console.log(JSON.stringify({rho:x.rho,columns:U.length,lo,hi,p,d,retain:Math.ceil(num/den)}));
}
```
