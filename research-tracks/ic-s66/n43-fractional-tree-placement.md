# S66 peer check: finite fractional separation on a weighted tree

Sources: 58dc79d380b027702f7833579ecb62f0f3856905 shared-circuits/tree-metric-wire-cost/README.md (blob d3541a7e0850c75349d7bab3123bc8d720218667); cade02b4c8ffc41561ea56336c79190544fe6a75 shared-circuits/fractional-two-error-determinant-bound/README.md; d6b9b3591d857be2b18f35ed34b2ecdc4414feb8 research-tracks/ic-s66/n43-fractional-placement.md.

Use six-leaf caterpillar with four internal vertices on a path, two leaves at each end, one leaf at each middle vertex. All nine edges have length 1. Leaf slots 0,1 attach to first vertex, 2 to second, 3 to third, 4,5 to fourth. Edge sides are six singleton slots and {0,1},{0,1,2},{4,5}. Grouped placement [x0,x1,x2,y0,y1,y2]; alternating [x0,y0,x1,y1,x2,y2]. Same reduced grounded W=[[43,43,43],[-44,-43,130],[44,-130,43]], primes 5,7, relation horizon k=2, h=20, B=1, relative Frobenius error <=1/10, all as in prior collinear comparison. Y=Z+G+L, p^B Z,p^B L integral, G entrywise multiple of p^h. Local linear maps at all tree vertices, including scalar branch factors. Compare single wire-product restrictions only.

For each edge cut of Y, subgroup cosets give disjoint equal-size all-one rectangles; exact ranks are products of modular image sizes of crossed submatrices, computed by Smith valuations of minors. Flattening preserves the Frobenius norm, so the pinned fractional determinant theorem bounds rank(Z_e) >= c_p R_e for the same global approximation at every cut, with c_p >= (.99/21)(20-log_p sqrt(11/9)) > 938/1000. The last inequality follows from 11^5<5*9^5 and 19701/21000>938/1000. No diagonal wire-sum theorem used.

Each pair wire crossing an edge cut contributes its dimension to the product capacity of that cut; same-side wires have rank one, local maps cannot increase rank. Sum log capacity inequalities with edge lengths to count each wire's tree-path price exactly. The argument also covers copy wires charged by spanning subtree length, as in the pinned tree theorem. Thus the approximate cost is at least sum_e log2 ceil(938 R_e/1000). Exact grouped realization is admissible and its cost equals sum_e log2 R_e by the pinned exact attainment theorem. No assumption that the lower bound is attained.

Computed nine ranks (six pendant then three internal):
5 grouped: [25,25,25,25,25,25,625,625,625]
5 alternating: [25,25,25,25,25,25,625,15625,625]
7 grouped: [49,49,49,49,49,49,2401,16807,2401]
7 alternating: [49,49,49,49,49,49,2401,117649,2401]
Exact grouped products G5=59604644775390625=5^24, G7=1341068619663964900807=7^25.
Alternating lower products L5=965136500721451008 and L7=5307150318195519702720. Both L>G by exact integer comparison. Hence approximate grouped infimum strictly below alternating infimum at both primes, with guaranteed gaps log2(L/G) approximately 4.01724 and 1.98455 bit-distance units. Exact alternating costs 26 log2 p. Compared to collinear prior result the four extra singleton cuts contribute identical exact cost to both but four additional rank-loss penalties to the lower bound. Separation nevertheless survives. No classification of all approximate optima or of arbitrary weighted trees; no leaf-count interpretation.

## Standalone replay (Node)
```js
const assert=require('node:assert/strict');
const W=[[43,43,43],[-44,-43,130],[44,-130,43]],pick=(a,k)=>k===0?[[]]:a.flatMap((v,i)=>pick(a.slice(i+1),k-1).map(z=>[v,...z])),det=a=>a.length===0?1:a[0].reduce((s,v,i)=>s+(i%2?-1:1)*v*det(a.slice(1).map(r=>r.filter((_,j)=>j!==i))),0),vg=(d,p)=>{if(!d)return Infinity;let j=0;while(d%p===0){d/=p;j++;}return j;},set=m=>[0,1,2].filter(i=>m>>i&1);
function ps(I,J,p){let last=0,out=[];for(let d=1;d<=Math.min(I.length,J.length);d++){let v=Infinity;for(const a of pick(J,d))for(const b of pick(I,d))v=Math.min(v,vg(det(a.map(i=>b.map(j=>W[i][j]))),p));if(v===Infinity)break;out.push(v-last);last=v;}return out;}
const sides=[[0],[1],[2],[3],[4],[5],[0,1],[0,1,2],[4,5]],prod=a=>a.reduce((s,r)=>s*BigInt(r),1n);
function ranks(p,o){return sides.map(s=>{let m=s.reduce((m,i)=>m|1<<o[i],0);return p**[...ps(set(m&7),set(~m>>3&7),p),...ps(set(~m&7),set(m>>3&7),p)].reduce((s,a)=>s+Math.max(2-a,0),0)})}
assert(11n**5n<5n*9n**5n);
assert(19701n*1000n>938n*21000n);
for(const p of [5,7]){
 let g=ranks(p,[0,1,2,3,4,5]),a=ranks(p,[0,3,1,4,2,5]),l=a.map(r=>Math.floor((938*r+999)/1000)),G=prod(g),L=prod(l);
 assert.deepEqual(g,p===5?[25,25,25,25,25,25,625,625,625]:[49,49,49,49,49,49,2401,16807,2401]);
 assert.deepEqual(a,p===5?[25,25,25,25,25,25,625,15625,625]:[49,49,49,49,49,49,2401,117649,2401]);
 assert.equal(G,p===5?59604644775390625n:1341068619663964900807n);
 assert.equal(L,p===5?965136500721451008n:5307150318195519702720n);
 assert(L>G);
 console.log(p,g,a,l,String(G),String(L));
}
```
Core rank and BigInt comparison executed in session. Saved replay adds explicit expected-value assertions. Full grounded realization and unrestricted wire sums not checked. Only this S66 path written.
