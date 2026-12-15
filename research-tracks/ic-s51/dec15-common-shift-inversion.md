# Dec 15: forced-factor inversion with common shifts

General lemma. For N=E*b^s*prod F_j, F_j=1+A_j*b^u_j*prod_i(1+C_ji*b^v_ji), positive fixed coefficients, b>=2, nonnegative exponents and total occurrence exponent sum <=L, a forced block value f with assignment charge t requires Ef|N and residual Q=N/(Ef) with budget L-t. If multiple assignments give f retain their admissible charges and any shared-slot constraints (minimum charge suffices only for independent remaining slots). Invert a fixed additive block G against G-1, dividing by its root coefficient first; successively divide by selected singleton factors and require the final remainder to be exactly a base power with its exponent charged. For outer product likewise consume factors exactly and require terminal base power. Necessity and sufficiency for the numerical template follow by reversing these divisions, not for an original formula unless all costs and structural constraints hold. A factor value alone is not a witness.

Identical coefficients with identical domains, costs and no distinguishing synchronization constraints may be sorted. For k sorted exponents write v_i=h+d_i with h=min v_i and 0=d_1<=...<=d_k. This is bijective on sorted tuples; cost is k*h+sum d_i, not h+sum d_i. Cutoff and individual domains still apply. For a genuinely shared shift use one common h across all affected slots and charge every occurrence. If weights differ or other constraints distinguish slots, do not sort unless permutations preserve all constraints. If forced block shares a shift with remaining blocks, retain the actual shift assignment, not just f or its minimum cost.

## Distinct pinned test
Source: https://github.com/nazobayrak/Integer-Complexity/blob/a6f7ee8bd1675ad9f032dcee1ab334424763c10c/research-tracks/ic-s60/residue-cut-peer.json
Exact ID: row v=[5,1,0,0,0,0,0,0,0,0,0,0,0], a=7,h=0,f=8,t=96; P=[4,3], tw=[3,0,0,0,2,0,0], pos=[0], E=1, scan=4:2:195. First block off=0 masks=[0,1,3,5,7,9,11,13,15], singleton children at 1,2,3. Second block off=4 masks=[0,1,3,5,7], singleton children at 1,2. Each child masks=[0,1], child=[].
N=265613988875874769338781322035779625222295408394404220432612869397929888379099189211591863742625.
Source fixed cost 22, effective 607, room 195, all 128 cells remaining. Second block root coefficient 4 from tw[4]=2, no odd atom there; children coefficients 1. Numerical obligation: F=1+4*3^u*(1+3^v)*(1+3^w) divides N, u>=0, v,w>=4 (cutoff >45), u+v+w<=195. Entire remaining exponent budget given to smaller block, a relaxation; no need to resolve other block. Sorted v<=w, equivalently v=h,w=h+d. Checked 567055 triples, zero exact divisor hits. Thus this single pinned placement is excluded conditional on inherited normalization; no claim about other placements or entire 608 lane. No S49/S51 closed cofactor rescans. Did not regenerate upstream catalogue or check whether another later track already excluded this ID.

Replay (same loops as executed, plus assertions):
```js
const N=3n**200n-2n**200n;
const p=Array.from({length:196},(_,i)=>3n**BigInt(i));
let hits=[],count=0;
for(let v=4;v<=195;v++)for(let w=v;v+w<=195;w++)
for(let u=0;u+v+w<=195;u++){
 const F=1n+4n*p[u]*(1n+p[v])*(1n+p[w]);count++;
 if(N%F===0n)hits.push({u,v,w,F:String(F),Q:String(N/F)});
}
if(count!==567055||hits.length!==0)throw Error('mismatch');
console.log({count,hits});
```
