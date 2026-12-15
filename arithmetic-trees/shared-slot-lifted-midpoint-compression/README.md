# Exact midpoint compression for shared-slot gain records

The [OpenAI arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) describes a multiway wire sharing the same index across sites. The arithmetic analogue here is strictly narrower: the same exponent slot must be boosted in both polynomial children at a fixed admissible phase tuple. This is an exact arithmetic lemma, not a transfer of the preprint's geometric wire cost. The [read-once postorder fold](https://github.com/nazobayrak/Integer-Complexity/blob/117ffc39fec95580844a23caadd4d0229f4e99e1/arithmetic-trees/linear-read-once-vertex-fold/README.md) assumes disjoint slots and cannot use disjoint maxima here. The [exact residue-conditioned vertex lemma](https://github.com/nazobayrak/Integer-Complexity/blob/d31f48c1ffb0a92c0602843fbcc14f7b085813fa/arithmetic-trees/residue-conditioned-vertex-envelope/README.md) provides the admissible candidate vertices for one common period and one total budget, including frozen preperiod slots.

## Compression lemma

Fix a joined phase tuple, the same allowed gain action in both children, and the same exponent budget for all actions. For each action i (boosting a specified eligible global slot, or doing nothing) let u_i and v_i be its exact nonnegative child gains from baseline values L,R. After global slot matching form the lifted triple g_i = (u_i,v_i,u_i v_i). For a sum parent the increment is the linear functional (1,1,0)·g_i; for a product it is (R,L,1)·g_i. In particular these have nonnegative coefficients.

If g_i is coordinatewise no greater than a convex combination of retained records g_j, then omit i. For each admissible parent functional its increment is at most the corresponding weighted mean, hence at most the maximum over retained actions. The actual maximum therefore still comes from a feasible individual action. The robust criterion uses no assumed ratio of L and R. The replay uses the special combination (g_j+g_k)/2 tested with exact integers: compare g_j+g_k to 2g_i. The one-pass comparison only uses earlier *retained* actions, so no deletion dependency can be circular. Use this only **after** shared slot coherence is enforced; this does not compress phase tuples or erase slot IDs needed by another join. Signed contexts do not have the required nonnegative score directions.

**Strict control.** Take L=1+9x+2y+4z and R=1+2x+9y+4z, all baseline values of x,y,z equal to 1; boost one slot to 3. The gain pairs are (18,4),(4,18),(8,8), so simple coordinate dominance cannot omit the last pair. Their product increments lift the triples to (18,4,72),(4,18,72),(8,8,64). The midpoint (11,11,72) dominates the third, so z can be dropped without changing either maximum. With L=R=16 the exact product maximum is 680. Evaluating the average gain pair instead would give 729, which is not a reachable vertex. Thus the lift is used for comparison, not as an invented action. The graph of the product coordinate must not be recomputed from averaged gains.

## Matched exact replay

Across 362 phase cells (including 178 frozen slot occurrences), compare exhaustive 13,310 integral allocations against all 1,977 candidate vertices, a one-pass coordinate-dominance control (1,183 retained), and the lifted midpoint screen (1,176 retained). Both parent maxima agree in every case. The midpoint screen helps strictly in 7 cells, and does not claim runtime improvement: it can do more comparisons than the small vertex scan. The formulas include repeated shared slots, nonnegative quadratic cross terms, unequal baselines, and noninvertible residues with a preperiod. The scope is fixed cells and fixed budget, not joined-state search, sparse slot generation, signed circuits, or any new dyadic or literal-one complexity bound. As a safe upper bound it can be used inside a positive-formula solver once an exhaustive cost-labelled template and its exact residue cell have already been justified.

Save the code as `replay.js` and run `node replay.js`.

```js
let seed=19123;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function poly(P,x){let t=0n;for(const [c,I] of P){let q=BigInt(c);for(const i of I)q*=x[i];t+=q;}return t;}
function gains(L,R,x,A,b,p,T){const l=poly(L,x),r=poly(R,x);return A.map(i=>{
 const y=x.slice();if(i>=0)y[i]*=b**BigInt(p*T);
 const u=poly(L,y)-l,v=poly(R,y)-r;return {i,g:[u,v,u*v]};
 });}
function compress(list,mix){
 let kept=[];
 for(const t of list){
  let gone=false;
  for(let i=0;i<kept.length&&!gone;i++){
   const a=kept[i].g;
   if(a.every((v,j)=>v>=t.g[j])){gone=true;break;}
   if(mix)for(let k=i+1;k<kept.length;k++)if(a.every((v,j)=>v+kept[k].g[j]>=2n*t.g[j])){gone=true;break;}
  }
  if(!gone)kept.push(t);
 }
 return kept;
}
function orbit(b,m){let a=1%m,e=0,j=new Map();while(!j.has(a)){j.set(a,e++);a=a*b%m;}return [j.get(a),e-j.get(a)];}
function exhaustive(L,R,x,A,b,p,T,m){
 const result=[0n,0n];let checks=0;
 const residue=(poly(L,x)*poly(R,x))%m;
 function go(i,rem,y){
  if(i===A.length){
   const l=poly(L,y),r=poly(R,y),s=l+r,t=l*r;
   if(t%m!==residue)throw Error('not same product residue');
   if(s>result[0])result[0]=s;if(t>result[1])result[1]=t;
   checks++;return;
  }
  const s=A[i],v=y[s];
  for(let q=0;q<=rem;q++){y[s]=v*b**BigInt(p*q);go(i+1,rem-q,y);}
  y[s]=v;
 }
 go(0,T,x.slice());return {result,checks};
}
let ctr={cases:0,vertices:0,pareto:0,compressed:0,allocations:0,frozen:0,strictlyImproved:0};
function check(L,R,E,A,b,p,T,m){
 const x=E.map(e=>b**BigInt(e)),l=poly(L,x),r=poly(R,x);
 const list=gains(L,R,x,[-1,...A],b,p,T);
 const pa=compress(list,false),co=compress(list,true);
 const scores=z=>z.reduce(([s,t],{g:[u,v,w]})=>[s>l+r+u+v?s:l+r+u+v,t>l*r+r*u+l*v+w?t:l*r+r*u+l*v+w],[0n,0n]);
 const e=exhaustive(L,R,x,A,b,p,T,m);
 for(const rows of [list,pa,co])if(scores(rows).some((x,i)=>x!==e.result[i]))throw Error('maximum mismatch');
 ctr.cases++;ctr.vertices+=list.length;ctr.pareto+=pa.length;ctr.compressed+=co.length;ctr.allocations+=e.checks;
 ctr.frozen+=E.length-A.length;ctr.strictlyImproved+=co.length<pa.length;
 return [pa.length,co.length];
}
const L0=[[1,[]],[9,[0]],[2,[1]],[4,[2]]],R0=[[1,[]],[2,[0]],[9,[1]],[4,[2]]];
if(check(L0,R0,[0,0,0],[0,1,2],3n,1,1,2n).join()!=='4,3')throw Error('strict midpoint control');
const L1=[[1,[]],[7,[0]],[2,[1]],[10,[2]]],R1=[[1,[]],[2,[0]],[9,[1]],[1,[2]]];
if(check(L1,R1,[0,0,0],[0,1,2],3n,1,2,2n).join()!=='4,4')throw Error('undominated control');
for(let k=0;k<360;k++){
 const n=3+rnd(5),bb=2+rnd(2),m=[4,5,7,8,9,11,13][k%7],b=BigInt(bb),[pre,p]=orbit(bb,m);
 const E=Array.from({length:n},(_,i)=>pre&&i%3===0?rnd(pre):pre+rnd(p));
 const A=E.flatMap((e,i)=>e>=pre?[i]:[]);
 const L=[[1,[]]],R=[[1,[]]];
 for(let i=0;i<n;i++){L.push([1+rnd(11),[i]]);R.push([1+rnd(11),[i]]);}
 for(let i=0;i<4;i++){L.push([1+rnd(5),[rnd(n),rnd(n)]]);R.push([1+rnd(5),[rnd(n),rnd(n)]]);}
 check(L,R,E,A,b,p,k%5,BigInt(m));
}
console.log(JSON.stringify(ctr));
```
