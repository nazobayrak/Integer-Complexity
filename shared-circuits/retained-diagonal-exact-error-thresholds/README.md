# Exact retained-diagonal error thresholds for seven fixed restrictions

This is a finite consequence of the [mixed-size averaging model](https://github.com/nazobayrak/Integer-Complexity/blob/9d497d9180cd68ed7c72aa73f14cc2b61cc382bc/shared-circuits/mixed-size-retained-diagonals/README.md) for the modulus-37, n=9 shared-copy circuit. We fix its seven boxes: six normalized five-label boxes and one four-label box, {0,1,6,7}. The [OpenAI Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) motivates the shared-index wire, local maps, and approximation models; the discrete thresholds below are independently checked for integer entrywise errors and are not claims of the preprint.

For a box distribution λ, write Q(λ,ρ) = min_σ Σ_B λ_B(m_B − ρ M[B,σ]). Since integer squared error dominates the number of error entries, random graph translation followed by erasing one common label per error entry guarantees some translated restriction with at least max(0,ceil Q) intact labels. As before, any application of a p-local wire bound requires separately p-integral approximating summands. The following are **sharp thresholds for this averaging certificate**, not sharp thresholds for existence of a restriction, arbitrary boxes, fractional errors, Euclidean metric wire bounds, or literal-one formulas.

| Required intact labels k | Largest open threshold for relative squared error ρ |
|---|---|
| 5 | 11/81 |
| 4 | 253/845 |
| 3 | 431/812 |
| 2 | 809/1060 |
| 1 | 1 |

At each threshold τ, put s_B=m_B−k+1. The reported box weights have Σ_B λ_B(s_B−τ M[B,σ])≥0 for every syndrome σ. They have positive mean slack Σ λ_B s_B, so for any 0≤ρ<τ the same expression is bounded below by (1−ρ/τ)Σ λ_B s_B>0 uniformly in σ. Hence Q>k−1 below τ. The reported syndrome weights μ satisfy Σ_σ μ_σ(s_B−τ M[B,σ])≤0 for **every** box. Thus every mixture has some syndrome with Q≤k−1 at τ, and also above it by monotonicity. The thresholds are open because this is a ceiling guarantee. In particular, four intact labels can be guaranteed for every ρ<253/845, not merely the previously checked 7/24; three for every ρ<431/812, not merely 1/2. The k=1 upper witness is syndrome zero: M[B,0]=m_B. At k=5 the four-label box remains in the dual test even though it has zero slack.

**Prior fixed-size comparison.** The best five-label-only threshold is (6−k)·11/81, using the fixed-size exact minimax multiplicity 81/11; the single four-label control gives (5−k)/4 for k≤4. Mixing strictly extends the open threshold for k=2,3,4; for k=1 or 5 the best size alone suffices.

**Transfer to positive arithmetic trees.** Nothing here lowers literal-one complexity: the error-to-erasure argument counts shared labels of a signed circuit after graph translations. Literal-one formulas have neither measured global integer error nor reusable graph-translation labels. A valid transfer would need a separate theorem assigning a positive-tree budget to a shared-label restriction with its cost tracked. No abc assumption enters.

## Replay

Save the block as `replay.js` and run `node replay.js`. It regenerates the exact seven boxes, computes the syndrome histograms, and checks integer-weighted primal and dual inequalities over 20,771 active columns. All arithmetic is exact within the JS safe integer range. Syndromes omitted from the active union have zero multiplicity for every box and are included by a separate slack test.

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

const certs=[
 {
  "k": 1,
  "a": 1,
  "b": 1,
  "P": [
   0,
   0,
   0,
   0,
   0,
   0,
   1
  ],
  "D": [
   1
  ],
  "J": [
   0
  ]
 },
 {
  "k": 2,
  "a": 809,
  "b": 1060,
  "P": [
   18,
   0,
   18,
   16,
   0,
   16,
   179
  ],
  "D": [
   329,
   2154,
   4239,
   4596,
   91,
   726
  ],
  "J": [
   42692,
   30947,
   38693,
   13366,
   9367,
   21112
  ]
 },
 {
  "k": 3,
  "a": 431,
  "b": 812,
  "P": [
   26,
   4,
   26,
   24,
   4,
   24,
   269
  ],
  "D": [
   374,
   121,
   241,
   2051,
   645,
   379,
   499
  ],
  "J": [
   13366,
   42692,
   30947,
   38693,
   36027,
   9367,
   21112
  ]
 },
 {
  "k": 4,
  "a": 253,
  "b": 845,
  "P": [
   13,
   9,
   13,
   9,
   9,
   9,
   129
  ],
  "D": [
   2415,
   8710,
   16063,
   872,
   15787,
   8825,
   458
  ],
  "J": [
   25327,
   42692,
   16032,
   28029,
   36027,
   9367,
   24030
  ]
 },
 {
  "k": 5,
  "a": 11,
  "b": 81,
  "P": [
   0,
   9,
   0,
   2,
   9,
   2
  ],
  "D": [
   4,
   7,
   4,
   7
  ],
  "J": [
   24030,
   42692,
   28029,
   9367
  ]
 }
];
for(const {k,a,b,P,D,J} of certs){
 const p=P.reduce((a,b)=>a+b,0), d=D.reduce((a,b)=>a+b,0);
 const f=(i,j)=>b*(boxes[i].length-k+1)-a*(H[i].get(j)??0);
 const primal=Math.min(0+b*P.reduce((s,v,i)=>s+v*(boxes[i].length-k+1),0),...U.map(j=>P.reduce((v,w,i)=>v+w*f(i,j),0)));
 const dual=Math.max(...H.map((_,i)=>J.reduce((v,j,z)=>v+D[z]*f(i,j),0)));
 if(primal!==0||dual!==0||!p||!d||P.some(v=>v<0)||D.some(v=>v<0)) throw Error('threshold mismatch');
 console.log({k,openErrorThreshold:a+'/'+b,columns:U.length,primal,dual});
}
```
