# S64 CRT saturation audit

Pinned rule: 4af91c20bed15799f2def8242d8c966f424b933f. Existing S64 synthetic group m=12, all original b,k,B,r IDs. Adaptation to phase-vertex evaluation: same feasible exponent family for all projections, so each joint candidate bounded by min of exact projected maxima. When an attained value equals cap, skip remaining magnitude evaluations for that residue. Strict improvement and identical traversal preserve first maximizing exponent triple, not all maximizers. m=4 belongs to original corpus but no serialized table was available in S64 README; regenerated once and reused across capped runs. m=3 new projection. m=64 real controls not eligible for nontrivial coprime split. No new exclusion or dyadic claim. Timing is coarse wall clock, 100 alternating warm paired joint runs, projections separately repeated; no general speed claim. Phase construction and vertex list overhead remains in both modes; counts distinguish magnitude evaluations from group/cell visits. Cold marginal cost includes m=3, fully cold includes both projections. No independent exhaustive oracle in this audit.

Results:
```json
{
  "reps": 100,
  "fixtures": 140,
  "strict": 333,
  "positive": 694,
  "empty": 986,
  "p4": {
    "setup": 3,
    "query": 1,
    "groups": 682,
    "cells": 1404,
    "evals": 3138,
    "skips": 0,
    "capTests": 0,
    "checks": 560
  },
  "p3": {
    "setup": 1,
    "query": 1,
    "groups": 595,
    "cells": 745,
    "evals": 2177,
    "skips": 0,
    "capTests": 0,
    "checks": 420
  },
  "base": {
    "setup": 0,
    "query": 5,
    "groups": 1634,
    "cells": 2711,
    "evals": 4985,
    "skips": 0,
    "capTests": 0,
    "checks": 1680
  },
  "cap": {
    "setup": 1,
    "query": 4,
    "groups": 1634,
    "cells": 2711,
    "evals": 2760,
    "skips": 2225,
    "capTests": 4985,
    "checks": 1680
  },
  "times": {
    "p4": 309,
    "p3": 229,
    "base": 534,
    "cap": 479
  },
  "queryIDs": "(b,k,B,m=12,r); witness exponent triple, first strict improvement"
}
```

Replay (Node JS):
```js
function audit(reps=100){
const clock=()=>Date.now();
function phases(b,m,l){let seen=new Map(),a=[],r=b**BigInt(l)%BigInt(m);while(!seen.has(r)){seen.set(r,a.length);a.push({e:l+a.length,r,p:0});r=r*b%BigInt(m)}let h=seen.get(r);for(let i=h;i<a.length;i++)a[i].p=a.length-h;return a}
const fixtures=[];for(const b of [2n,3n])for(let k=0;k<10;k++)for(let B=2;B<=8;B++)fixtures.push({b,k,B,low:[k%2,(k>>1)%2,(k>>2)%2]});
function solve(m,projections=null){let setup=0,query=0,groups=0,cells=0,evals=0,skips=0,checks=0,capTests=0,rows=[];for(let idx=0;idx<fixtures.length;idx++){const {b,k,B,low}=fixtures[idx],M=BigInt(m),f=([x,y,z])=>(1n+BigInt(k+1)*x)*(2n*y+z+x*z*z);let t=clock(),sets=low.map(l=>phases(b,m,l)),blocks=[];for(const x of sets[0]){let by=new Map();for(const y of sets[1])for(const z of sets[2]){if(x.e+y.e+z.e>B)continue;let r=(2n*y.r+z.r+x.r*z.r*z.r)%M;if(!by.has(r))by.set(r,[]);by.get(r).push([x,y,z])}for(const [r,a] of by)blocks.push({r:Number((1n+BigInt(k+1)*x.r)*r%M),a})}let best=Array(m).fill(0n),ids=Array(m).fill(null),caps=projections?best.map((_,r)=>{let a=projections[0].rows[idx].best[r%4],b=projections[1].rows[idx].best[r%3];return a<b?a:b}):null;setup+=clock()-t;t=clock();for(const {r,a} of blocks){groups++;for(const c of a){cells++;let e=c.map(v=>v.e),sp=e.reduce((a,b)=>a+b,0),vertices=[e];for(let j=0;j<3;j++)if(c[j].p&&B-sp>=c[j].p){let v=e.slice();v[j]+=Math.floor((B-sp)/c[j].p)*c[j].p;vertices.push(v)}for(const v of vertices){if(caps){capTests++;if(best[r]===caps[r]){skips++;continue}}evals++;let n=f(v.map(e=>b**BigInt(e)));if(n>best[r]){best[r]=n;ids[r]=v.join(",")}if(caps&&best[r]>caps[r])throw Error("bad cap")}}}query+=clock()-t;checks+=m;rows.push({best,ids})}return {setup,query,groups,cells,evals,skips,capTests,checks,rows}}
let p4=solve(4),p3=solve(3),base=solve(12),cap=solve(12,[p4,p3]);let strict=0,positive=0,empty=0;for(let i=0;i<fixtures.length;i++)for(let r=0;r<12;r++){let x=base.rows[i],y=cap.rows[i];if(x.best[r]!==y.best[r]||x.ids[r]!==y.ids[r])throw Error("mismatch");let u=p4.rows[i].best[r%4],v=p3.rows[i].best[r%3];if(x.best[r]<(u<v?u:v))strict++;if(x.best[r])positive++;else empty++}
let times={p4:0,p3:0,base:0,cap:0};for(let i=0;i<reps;i++){for(const mode of (i%2?["cap","base"]:["base","cap"])){let t=clock();solve(12,mode==="cap"?[p4,p3]:null);times[mode]+=clock()-t}let t=clock();solve(4);times.p4+=clock()-t;t=clock();solve(3);times.p3+=clock()-t}
const stats=x=>{let {rows,...s}=x;return s};return {reps,fixtures:fixtures.length,strict,positive,empty,p4:stats(p4),p3:stats(p3),base:stats(base),cap:stats(cap),times,queryIDs:"(b,k,B,m=12,r); witness exponent triple, first strict improvement"};
}
console.log(JSON.stringify(audit(100),null,2));
```
