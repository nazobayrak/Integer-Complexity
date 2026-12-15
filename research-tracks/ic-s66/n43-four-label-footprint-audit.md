# S66 Dec15: four-label footprint restriction audit

Pinned d6ff5b3559685458e3368304cf84dcd55894bc38 four-label robust frontier (q=37,n=9) uses weights (5,2,1) on pairs, triples, quadruples and zero on larger footprints. Transfer only the combinatorial obstruction, not its field-projective coefficient or optimality. Use S66 grounded n=43 six-leaf unit-edge caterpillar, W=[[43,43,43],[-44,-43,130],[44,-130,43]], q=25,p=5, relation horizon 2. Encode common labels by (t,t,t,129t,43t,-43t), each coordinate scaling a unit modulo25. Choose S={0,1,2,5,8}. Exact enumeration of 5^6=15625 entries yields footprint counts (5,620,5400,7800,1800), and zero syndrome only the five constant tuples. Thus this is a real clean box with four-label candidates, not a seven-label q37 transfer.

For five labels the nonsingleton covering minimum T(5)=5: five quadruples cost 1 each; each pair covers three quadruples for cost 5, each triple covers two for cost 2, each quadruple one for cost 1. Every footprint costs at least the number of quadruples covered. T(4)=1, T(<4)=0. With singleton weight 4, obstruction H=min_d [4d+T(5-d)]=5, list [5,5,8,12,16,20]. This exactly matches the size-five covering row of the pinned combinatorial argument.

Integral approximation Z=Y+E, G=0, L=-E, where E is +1 at label tuples a=(8,8,8,8,8,8) and b=(0,1,2,5,8,0), zero elsewhere. Syndromes respectively (0,0,0),(16,2,19). One diagonal error and one off-support error with footprint five. Weighted count 4<5, so clean four labels guaranteed. Dropping 8 eliminates both; every other four-subset retains the singleton. Z restricted to {0,1,2,5} is exact four-label diagonal. Nine edge ranks 4, exact single-product cost 18 bit-distance units by pinned weighted-tree theorem; not a sum lower bound or original tensor cost.

Conditioning costs: global ||Y||_F²=25³=15625, ||E||²=2, rho0=rho1=1/15625. In the chosen five-label box target squared norm 5, both errors survive, rho0=rho1=1/5, each amplified by 3125; total squared relative error 2/5, relative norm sqrt(2/5), vs global sqrt(2/15625). Frobenius error absolute norm unchanged, target norm shrinks by sqrt(3125). Clean four-label restriction retains 4 of 5 diagonal labels, loses one of 15625 full support entries only in the box sense (globally retains 4/15625), and removes both errors. Integral entry count <= squared energy survives coordinate projection; relative budget does not. No fractional or p-integral summand inference from total integrality. If summands are individually p-integral, these coordinate projections preserve it.

For optional single-box translation check, actual weighted nonzero syndrome maximum M=28 over all 25³ syndromes (index 10986); zero coefficient 20. Uniform translation by graph support gives expected weighted count <=20rho0+28rho1=48/15625<5, independently of chosen translation. This is the q25 coefficient, not 175/6 from q37 field dilation. Translation proof: each tuple of fixed syndrome in the box runs bijectively through its entire syndrome coset under adding (u,Wu); each coset has q³ entries. Sum weighted squared errors, use integrality. No field projective argument needed. This expectation ensures existence, not preservation of relative norm for every translated box.

## Replay (Node)
```js
const assert=require('node:assert/strict');
const q=25,W=[[43,43,43],[-44,-43,130],[44,-130,43]],S=[0,1,2,5,8],mod=x=>(x%q+q)%q;
const syn=t=>W.map((r,i)=>mod([129,43,-43][i]*t[i+3]-r.reduce((s,a,j)=>s+a*t[j],0)));
let zero=[],counts=[0,0,0,0,0,0],H=Array(q**3).fill(0);
for(let a of S)for(let b of S)for(let c of S)for(let x of S)for(let y of S)for(let z of S){
 let t=[a,b,c,x,y,z],f=new Set(t).size,s=syn(t);counts[f]++;
 if(s.every(v=>!v))zero.push(t);else H[(s[0]*q+s[1])*q+s[2]]+=[0,0,5,2,1,0][f];
}
assert.deepEqual(counts,[0,5,620,5400,7800,1800]);
assert.deepEqual(zero,S.map(t=>Array(6).fill(t)));
assert.equal(Math.max(...H),28);
const E=[[8,8,8,8,8,8],[0,1,2,5,8,0]];
assert.deepEqual(E.map(syn),[[0,0,0],[16,2,19]]);
assert.deepEqual(S.map(a=>E.filter(t=>!t.includes(a)).length),[1,1,1,1,0]);
assert(4<5 && 48<5*q**3);
console.log(counts,zero,Math.max(...H),E.map(syn));
```
Core clean-box enumeration, syndrome histogram and error syndromes executed in session; final two-error retention follows directly from footprints (replay adds assertions). No full source frontier replay, full grounded realization, fractional counting or wire-sum theorem claimed. Only this path written.
