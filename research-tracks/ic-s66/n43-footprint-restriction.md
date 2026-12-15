# S66 footprint peer check (integral only)

Source f3d225ce3298a479371b3aa80147fc7e4ec8ef84 shared-circuits/footprint-weighted-diagonal-retention/README.md. Retain six-leaf unit-edge caterpillar and n=43 W from S66 n43-fractional-tree-placement.md. Choose p=5, k_relation=2, q=25. This is a single explicit integral approximation, not a transfer of q=37 mixture coefficients or fractional bounds.

Let Y(x,y)=[Wx=y mod25], W=[[43,43,43],[-44,-43,130],[44,-130,43]]. Label all three inputs by t and outputs by 129t,43t,-43t respectively (row sums); all multipliers are units modulo25. Restrict each port to its image of S={0,1,4}, using coordinate projections (integer matrices). Exhaustively enumerate 3^6=729 entries: footprints of sizes 1,2,3 have counts 3,186,540; zero syndrome only the three constant tuples. Thus the restricted target is the three-label diagonal. This support hypothesis is checked, not assumed from the n=9 source.

Define E on the full six-port tensor with value +1 at exactly the two physical tuples encoded by label tuples a=(0,1,4,0,1,4), b=(0,1,0,0,0,0), zero elsewhere. Z=Y+E, equivalently Y=Z+L with L=-E and G=0. Syndromes y-Wx modulo25 are (10,16,11) and (7,18,5); both off support. Z equals Y on support but has extra off-support entries (not identical support). Full squared Frobenius relative error 2/25^3=2/15625. First box retains both errors, relative squared error 2/3; relative norm bound is NOT preserved under arbitrary restriction. Exact-on-support property and integrality do survive coordinate projection.

For target clean size 2, choose weights w1=2,w2=1,w3=0. Minimum obstruction T=min_d [2d+binom(3-d,2)]=3 (d=0,1,2,3 costs 3,3,4,6). Indeed singleton deletion costs 2 each and each surviving pair must itself be dirty. Actual weight is 1, so a clean pair exists. Explicitly {0,1} retains b, {0,4} and {1,4} retain neither. Restrict to {0,4}: exact two-label diagonal, zero error, all nine tree edge ranks 2 and exact wire cost 9 bits-distance by pinned tree theorem. Dirty pair {0,1} has relative squared error 1/2. No translated averaging coefficient needed for this single box check.

Individual p-integrality: choose a genuinely integral summand decomposition Z=Y+e_a+e_b (basis products for the latter). Each target basis coordinate and coordinate projection is integral; Y itself has an integral tree representation by routing complete support-word labels along all tree edges (not claimed optimal). Thus each summand is p-integral before and after restriction. This does not follow merely from Z integral: e.g. (1/5)e_a+(4/5)e_a=e_a is integral but its two summands are not p-integral at 5, and projection retaining a does not repair that. No downstream diagonal wire-sum bound is invoked. Fractional error weighting cannot use unit cost per nonzero entry: a 1/5 error has square 1/25. No claims on arbitrary fractional approximation, arbitrary box support, or leaf count.

## Exact replay (Node)
```js
const assert=require('node:assert/strict');
const W=[[43,43,43],[-44,-43,130],[44,-130,43]],S=[0,1,4],q=25,mod=x=>(x%q+q)%q;
function syn(t){return W.map((r,i)=>mod([129,43,-43][i]*t[i+3]-r.reduce((s,a,j)=>s+a*t[j],0)))}
let hist=[0,0,0,0],zero=[];
for(let a of S)for(let b of S)for(let c of S)for(let x of S)for(let y of S)for(let z of S){let t=[a,b,c,x,y,z];hist[new Set(t).size]++;if(syn(t).every(v=>!v))zero.push(t)}
assert.deepEqual(hist,[0,3,186,540]);assert.deepEqual(zero,S.map(t=>Array(6).fill(t)));
let E=[[0,1,4,0,1,4],[0,1,0,0,0,0]];
assert.deepEqual(E.map(syn),[[10,16,11],[7,18,5]]);
assert.deepEqual([[0,1],[0,4],[1,4]].map(u=>E.filter(t=>t.every(x=>u.includes(x))).length),[1,0,0]);
assert.equal(Math.min(...[0,1,2,3].map(d=>2*d+(3-d)*(2-d)/2)),3);
console.log(hist,zero,E.map(syn));
```
Core enumeration executed in session; replay adds expected assertions. Norms are exact support counts. No other paths edited.
