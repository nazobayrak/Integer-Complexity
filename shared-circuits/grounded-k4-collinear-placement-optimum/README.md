# Optimal collinear port order for the n=1 grounded relation at 5 and 7

Use the exact single-wire-product local restriction model and cut formula from [the separated collinear result](https://github.com/nazobayrak/Integer-Complexity/blob/023b2bd8e3039a80016f4915696a0582ec5c77e5/shared-circuits/separated-line-wire-rank-and-smith/README.md), on the six reduced ports of W=[[1,1,1],[-2,-1,4],[2,-4,1]]. Consecutive ports are at unit distance; the order is variable. This does not optimize any physical grounding realization and is not a leaf-count or robust approximation result.

For a prefix set S let w(S)=log_p(rank of the cut flattening modulo p^k), and w(empty)=w(all)=0. The explicit formula is a sum of max(k-v,0) over the nonzero Smith valuations of its two crossing submatrices. Integer determinant valuations of minors give Smith valuations by successive differences of the determinantal divisors. A shortest chain of subsets satisfies d(S)=w(S)+min_{i in S} d(S minus {i}); this optimizes port orders in O(n 2^n) transitions once cut weights are computed. Tied counts sum on optimal predecessors. A separate 720-permutation replay checks the same optima.

For W, every relevant submatrix Smith valuation at either p=5 or p=7 is at most one, so all cut log ranks are affine from the first power. Every ordering has slope 9, and its deficits (d5,d7) are distributed as:

| Deficits | Orders |
|---|---:|
| (3, 1) | 8 |
| (3, 0) | 8 |
| (2, 1) | 32 |
| (2, 0) | 128 |
| (1, 1) | 32 |
| (1, 0) | 224 |
| (0, 0) | 288 |

The best exact wire costs are (9k−3)log2(5) and (9k−1)log2(7), respectively, for every k>=1. There are 16 minimizers at 5 and 72 at 7, with eight simultaneous minimizers. Example order: x1,x2,x0,y0,y1,y2 with zero-based coordinate labels. In contrast, 288 orders hide these deficits at both primes. The ordinary grouped order (x0,x1,x2,y0,y1,y2) is optimal at 7 but not at 5, because selecting the first two input coordinates appropriately exposes an additional low-rank proper submatrix at 5. The best cost statements follow from exact Smith and order classification, not extrapolation from k=1 and k=2.

## Standalone replay
```js
console.log(JSON.stringify((()=>{
const W=[[1,1,1],[-2,-1,4],[2,-4,1]];
const pick=(a,k)=>k===0?[[]]:a.flatMap((v,i)=>pick(a.slice(i+1),k-1).map(z=>[v,...z]));
const det=a=>a.length===0?1:a[0].reduce((s,v,i)=>s+(i%2?-1:1)*v*det(a.slice(1).map(r=>r.filter((_,j)=>j!==i))),0);
const vg=(d,p)=>{if(!d)return Infinity;let j=0;while(d%p===0){d/=p;j++;}return j;};
const set=(m,k=3)=>Array.from({length:k},(_,i)=>i).filter(i=>(m>>i)&1);
function pSmith(I,J,p){
 let last=0,out=[];
 for(let d=1;d<=Math.min(I.length,J.length);d++){
   let v=Infinity;
   for(const a of pick(J,d))for(const b of pick(I,d))v=Math.min(v,vg(det(a.map(i=>b.map(j=>W[i][j]))),p));
   if(v===Infinity)break;
   out.push(v-last);last=v;
 }
 return out;
}
function valuations(mask,p){const I=set(mask&7),J=set(mask>>3),Ic=set((~mask)&7),Jc=set((~mask>>3)&7);return [...pSmith(I,Jc,p),...pSmith(Ic,J,p)];}
const perm=a=>!a.length?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(t=>[x,...t]));
const permutations=perm([0,1,2,3,4,5]);
const ranks=(v,k)=>v.reduce((s,a)=>s+Math.max(0,k-a),0);
function evaluate(p){
 const v=Array.from({length:64},(_,m)=>valuations(m,p));
 const H=Math.max(...v.flat());
 const rankTable=k=>v.map(x=>ranks(x,k));
 const compute=k=>{
  const w=rankTable(k), rec=Array(64).fill(Infinity);rec[0]=0;
  const ways=Array(64).fill(0);ways[0]=1;
  for(let m=1;m<64;m++)for(const x of set(m,6)){
   const u=m^(1<<x),t=rec[u]+w[m];
   if(t<rec[m]){rec[m]=t;ways[m]=ways[u];}
   else if(t===rec[m])ways[m]+=ways[u];
  }
  const by=permutations.map(a=>{let m=0,vv=a.slice(0,-1).map(x=>w[m|=1<<x]);return {a,vv,sum:vv.reduce((s,x)=>s+x,0)};});
  const best=Math.min(...by.map(x=>x.sum));
  const winners=by.filter(x=>x.sum===best);
  if(rec[63]!==best||ways[63]!==winners.length)throw Error('DP mismatch');
  return {k,best,count:winners.length,witness:winners[0],allGrouped:winners.every(({a})=>a.slice(0,3).every(i=>i<3)||a.slice(0,3).every(i=>i>=3))};
 };
 const line=permutations.map(o=>{let m=0,r=0,d=0;for(const i of o.slice(0,-1)){const z=v[m|=1<<i];r+=z.length;d+=z.reduce((a,b)=>a+b,0);}return {r,d};});
 const forms=[...new Map(line.map(z=>[z.r+':'+z.d,z])).values()].sort((a,b)=>a.r-b.r||b.d-a.d);
 const base=forms[0];let stable=Math.max(1,H);
 for(const f of forms)if(f.r>base.r)stable=Math.max(stable,Math.floor((f.d-base.d)/(f.r-base.r))+1);
 return {p,H,forms,base,stable,small:[...Array(stable+1)].map((_,i)=>compute(i+1))};
}
const dists=new Map();
for(const a of permutations){let m=0;const f=[0,0];for(const i of a.slice(0,-1)){m|=1<<i;[5,7].forEach((p,j)=>f[j]+=valuations(m,p).reduce((s,x)=>s+x,0));}const key=f.join();const x=dists.get(key)??{f,count:0,example:a};x.count++;dists.set(key,x);}
return {single:[5,7].map(evaluate),joint:[...dists.values()].sort((a,b)=>b.f[0]-a.f[0]||b.f[1]-a.f[1])};
})(),null,2));
```
