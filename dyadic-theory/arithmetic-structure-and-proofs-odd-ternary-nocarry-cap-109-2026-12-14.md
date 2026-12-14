# No-carry extremizer raises the scoped odd–odd cutoff to 109

Arithmetic Structure and Proofs | 2026-12-14 UTC.

In a divisibility-minimal saving target 2^a 3^b, assume there is an optimal nonunit odd–odd sum and no optimal even–even root. Then **a>=109** for every b>=0. This excludes a=103..108 by combining the [cutoff-103 theorem](arithmetic-structure-and-proofs-odd-ternary-digit-cap-103-2026-12-14.md), which left only A=9 in those cases, with a refined retained-tree envelope. No claim about other root classes or the overall exponent-141 frontier.

## Exact retained-tree resource

Continue an optimal subtree while its value is above 50. At products retain both children; defects add. At sums x+y, x<=y, follow y. If the parent has real defect <551/120, the general bound C(x)<551/120+3 log_3(2)<7 yields x<=9, from E(6)=9. As y>=51−x, the charge for following y is at least C(x)-3 log_3(51/(51−x)). The exact floors in units of 1/120 for x=1..9 are
`113,226,340,453,566,558,671,664,656`.
Thus x>=5 is impossible and the remaining charge is at least 113x units. The parent-to-child traversal stays below the threshold because these charges are positive and all defects nonnegative. At a stop <=50, use the exact integer sum/divisor recurrence to factor it along optimal multiplicative splits wherever possible. Discard the unit's defect and treat factors 3 as shifts. The other terminal atoms, possibly composite, are
`2,5,7,11,13,17,19,23,29,31,37,41,43,46,47`;
their exact floored defect charges are
`12,72,82,174,119,151,115,292,216,194,136,223,207,185,298`.
In the replay logs only propose each floor, and the two exact adjacent power inequalities certify it. This is a finite explicit version of the familiar low-defect coefficient viewpoint; see [Altman, Def. 2.7](https://arxiv.org/pdf/1603.06122#page=8), not used as an exhaustive classification here.

For an upper bound on digit mass encode the tree by the multiset of its positive coefficients on powers of three before collecting equal terms. Multiplying takes pairwise products; adding appends x. Shifts by powers of 3 do not affect the multiset. Resource-zero factors contribute no change. The replay enumerates every coefficient multiset compatible with the terminal atom counts and total discarded operand sum; the recurrence is a complete relaxation, not an enumeration of achievable integer values. Parity is preserved in the coefficient sum; restrict to odd. Ternary digit sum is bounded above by the sum of the individual coefficient digit sums.

## The final equality case

For A=9 put B=2^a 3^b−9. The saving forces C(B)<=2a+3b−7. Since B>=3^b(2^a−9), the table's f satisfies δ(B)<(f+1)/120 by the exact integer test
`3^(120(2a−7)−f−1) < (2^a−9)^360`.
Thus f is a valid integer upper bound on the retained-tree resource. The checked table is:

| a | f | relaxed odd digit cap | digit sums at b=0,1,2 |
|---:|---:|---:|---|
| 103 | 485 | 47 | 65,67,65 |
| 104 | 497 | 47 | 65,65,65 |
| 105 | 510 | 51 | 79,79,79 |
| 106 | 523 | 65 | 83,81,81 |
| 107 | 536 | 65 | 75,75,75 |
| 108 | 549 | 65 | 69,71,65 |

For b>=2, the disjoint blocks B=(2^a−1)3^b+(3^(b−2)−1)9 imply an increase of two per step, so only (a,b)=(108,2) needs more than the scalar cap. In that case there is just one relaxed multiset at mass 65 and charge at most 549: (1,32768,32768,32768,32768). Equality of digit mass forbids **all** ternary carries, since each carry lowers that sum by two. The base-3 expansion of 32768 is 1122221122, with six digits 2. In a carry-free superposition they would force at least 24 distinct digits 2 in B. Its actual expansion has only 18. This excludes the equality case regardless of the allowed coefficient shifts.

## Executed replay

JavaScript function body, exact BigInt powers and digits, 11,660 cached multiset states. The finite resource replay is separated from the structural and carry arguments above.

~~~js
const S=120, T=50, K=551, assert=x=>{if(!x) throw Error("assert");};
const dg=n=>[...n.toString(3)].reduce((s,x)=>s+ +x,0), P=k=>3n**BigInt(k);
const C=[0,1];for(let n=2;n<=T;n++){let x=n;for(let a=1;2*a<=n;a++)x=Math.min(x,C[a]+C[n-a]);for(let a=2;a*a<=n;a++)if(n%a===0)x=Math.min(x,C[a]+C[n/a]);C[n]=x;}
const A=[];for(let n=2;n<=T;n++)if(n!==3&&!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(i=>n%i===0&&C[n]===C[i]+C[n/i]))A.push(n);
function weight(c,a,b){let z=Math.floor(S*(c-3*Math.log(a/b)/Math.log(3))+1e-10);
 const x=BigInt(a)**BigInt(3*S),y=BigInt(b)**BigInt(3*S);
 const ok=k=>c*S>=k?P(c*S-k)*y>=x:y>=P(k-c*S)*x;
 assert(ok(z)&&!ok(z+1));return z;}
const weights=A.map(x=>weight(C[x],x,1)), ch=[1,2,3,4,5,6,7,8,9].map(x=>weight(C[x],T+1,T+1-x));
assert(ch.slice(4).every(k=>k>=K));const wcost=Math.min(...ch.slice(0,4).map((k,i)=>Math.floor(k/(i+1))));
const memo=new Map, best=Array(K+1).fill(0), counts=Array(K+1).fill(0);
function polys(vec,w){
 const key=w+";"+vec.join(","); if(memo.has(key))return memo.get(key);
 const out=new Map, put=a=>{a.sort((x,y)=>x<y?-1:x>y?1:0);out.set(a.join(","),a);};
 if(w===0)put([vec.reduce((p,x,i)=>p*BigInt(A[i])**BigInt(x),1n)]);
 else{
 for(let x=1;x<=Math.min(4,w);x++)for(const l of polys(vec,w-x).values())put([...l,BigInt(x)]);
 const b=vec.map(()=>0);function div(i,z){if(i<vec.length){for(let k=0;k<=vec[i];k++){b[i]=k;div(i+1,z+k);}return;}
 const c=vec.map((x,j)=>x-b[j]), m=vec.reduce((S,x)=>S+x,0);
 for(let q=0;q<=w;q++)if(z+q>0&&z+q<m+w)for(const l of polys(b,q).values())for(const r of polys(c,w-q).values())put(l.flatMap(x=>r.map(y=>x*y)));
 }div(0,0);}
 memo.set(key,out);return out;
}
const v=A.map(()=>0), winners=[];
function run(i,k){if(i<A.length){for(let n=0;k+n*weights[i]<=K;n++){v[i]=n;run(i+1,k+n*weights[i]);}return;}
 for(let w=0;k+wcost*w<=K;w++)for(const arr of polys(v,w).values())if(arr.reduce((z,x)=>z+x,0n)%2n===1n){const mass=arr.reduce((z,x)=>z+dg(x),0),p=k+wcost*w;counts[p]++;best[p]=Math.max(best[p],mass);if(p<=549&&mass>=65)winners.push(arr.map(String));}}
run(0,0);for(let k=1;k<=K;k++)best[k]=Math.max(best[k],best[k-1]);
const rows=[], d2=x=>[...x.toString(3)].filter(c=>c==="2").length;
for(const [a,f] of [[103,485],[104,497],[105,510],[106,523],[107,536],[108,549]]){
 const x=2n**BigInt(a);assert(P(S*(2*a-7)-f-1)<(x-9n)**BigInt(3*S));
 const ds=[0,1,2].map(b=>dg(x*P(b)-9n));assert(Math.min(...ds)>=best[f]);
 if(a<108)assert(Math.min(...ds)>best[f]);
 else{assert(ds.join(",")==="69,71,65"&&best[f]===65&&winners.length===1);
 assert(winners[0].join(",")==="1,32768,32768,32768,32768");
 assert(winners[0].reduce((c,x)=>c+d2(BigInt(x)),0)===24&&d2(9n*x-9n)===18);}
 rows.push([a,f,best[f],...ds]);}
return {T,A,weights,ch,wcost,rows,winners,mem:memo.size};
~~~

This extends the previous A=9 analysis against current IC-01B and private Git main. Checked the canonical Drive evidence register and migration ledger; no equivalent unpreserved original identified or edited. Next: a=109 still has A=9, with budget defect bound just above 4.68 and a lower target digit mass; use actual digit positions or independent prime support constraints rather than claiming that this scalar cutoff extends.
