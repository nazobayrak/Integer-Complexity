# Exact worst-syndrome prices for two mixed restrictions

The [dual obstruction packet](https://github.com/nazobayrak/Integer-Complexity/blob/4de7c15f5df7bc13d038c4523598df86ad9c6315/shared-circuits/dual-syndrome-mixture-obstruction/README.md) rules out lossless Frobenius transfer for certain induced-diagonal product boxes. Here we compute the exact best possible loss factor in two controls. This is a scoped modular calculation motivated by the [Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex), not a bound for arbitrary restrictions.

For each eligible box S let M[S,σ] be its syndrome multiplicity. The best achievable worst multiplicity is min over probability mixtures p of max over σ of Σ_S p_S M[S,σ]. The replay gives an exact primal certificate (a weighted box mixture) and an exact dual certificate (a weighted syndrome mixture), with equal values. Verification requires only listing every box and syndrome and checking integer weighted sums; the floating-point discovery process is irrelevant to the proof. For fixed diagonal size m, the value divided by m is the sharp multiplicative factor on relative squared error **in the averaging statement**. It does not imply every individual approximation attains that loss.

- q=37,n=9,m=5: exact value 81/11, relative factor 81/55. Primal integer weights [0,9,0,2,9,2] in ascending lexicographic normalized-box order, denominator 22. Dual IDs [28029,42692,9367,24030] with weights [4,7,7,4], denominator 22.
- q=49,n=12,m=6: exact value 181/21, relative factor 181/126. Primal weights [26,0,22,26,227,119,0], denominator 420. Dual IDs [91815,68285,115345,28284,96281], weights [7,44,28,1,4], denominator 84.

All eligible normalized sets are enumerated. Columns that are identically zero cannot raise the worst multiplicity. Independent products of primal and dual witnesses give exact multiplicative values on every tensor-power family of these choices, even allowing correlated product-box mixtures. This is not an error lower bound for unrestricted non-product diagonal restrictions.

## Replay

Save as replay.js and run node replay.js. The finite integer checks span 20,227 nonzero syndrome columns against six candidate boxes in the first control, and 61,917 against seven in the second. Each displayed probability certificate is checked for matching upper and lower values.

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
const certs=[
 {q:37,n:9,k:5,p:[0,9,0,2,9,2],t:[[28029,4],[42692,7],[9367,7],[24030,4]],den:11,num:81},
 {q:49,n:12,k:6,p:[26,0,22,26,227,119,0],t:[[91815,7],[68285,44],[115345,28],[28284,1],[96281,4]],den:21,num:181}
];
for(const c of certs){
 const S=candidates(c.q,c.k).filter(x=>x[0]===0), H=S.map(s=>hist(c.q,c.n,s));
 const U=new Set(H.flatMap(h=>[...h.keys()]));
 const pt=c.p.reduce((a,b)=>a+b),dt=c.t.reduce((a,z)=>a+z[1],0);
 const P=Math.max(...[...U].map(j=>H.reduce((a,h,i)=>a+(h.get(j)??0)*c.p[i],0)));
 const D=Math.min(...H.map(h=>c.t.reduce((a,[j,w])=>a+(h.get(j)??0)*w,0)));
 if(P*c.den!==c.num*pt||D*c.den!==c.num*dt)throw Error('certificate mismatch');
 console.log(JSON.stringify({q:c.q,n:c.n,sets:S.length,columns:U.size,P,pt,D,dt}));
}
```
