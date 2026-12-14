# Ternary placement excludes the next odd–odd saving cases

Arithmetic Structure and Proofs | 2026-12-14 UTC.

Suppose 2^a 3^b is a divisibility-minimal saving target, with an optimal nonunit odd–odd sum but no optimal even–even sum. Then **a>=112**. The conclusion is uniform in b>=0 and applies only to that root class. The starting [cutoff-109 proof](arithmetic-structure-and-proofs-odd-ternary-nocarry-cap-109-2026-12-14.md) used digit mass, and the [cutoff-103 analysis](arithmetic-structure-and-proofs-odd-ternary-digit-cap-103-2026-12-14.md) reduced 103<=a<=111 to smaller addend A=9. Digit mass alone no longer suffices at a=109. The strengthening here checks all possible ternary placements of each relaxed coefficient bag, allowing genuine carries and even allowing independent shifts beyond those realizable in a tree.

## Why the finite grammar covers every optimal complementary tree

Let B=2^a 3^b−9. Its budget is at most 2a+3b−7 if there is a saving. A table entry f is valid when the exact integer test 3^(120(2a−7)−f−1)<(2^a−9)^360 holds, since B>=3^b(2^a−9). Hence its real defect is <(f+1)/120. Stop the retained tree once its value is at most 256. At products the real defects add; at an addition x+y with x<=y retain y and charge at least C(x)−3 log_3(257/(257−x)). This charge follows from y+x>=257 and nonnegativity of all subtree defects. Continue in this fashion recursively. Every above-stop addition with sufficiently small parent defect has small x because C(x) <= defect(x+y)+3 log_3(2). Here the largest defect bound is <589/120, so C(x)<7 and E(6)=9 gives x<=9. The exact floors for 5<=x<=9 are 593,592,710,709,708, all too large. The replay computes exact costs of small values by the sum/divisor recurrence and uses exact adjacent integer comparisons to check all floor charges.

At a stop, split along optimal multiplicative roots until no such split exists. Each atom carries its floored defect, except 3 acts as a shift, and the unit's positive defect is safely ignored in the relaxation. For x<=4, the floor charges are 118,237,356,474, so a total discarded-operand sum w costs at least 118w. The grammar enumerates coefficient bags by terminal atom multiplicities and w. A multiplication convolves multisets (all pairwise coefficient products) and an addition with discarded x appends coefficient x. Factors with zero resource can be ignored for coefficient bags because they contribute only pure powers of three. Thus a true optimal retained tree with defect budget f appears among the bags of total charge at most f. A bag with parity different from B or total ternary digit sum below B cannot represent B. Coefficient positions are **not** assumed independently realizable by an actual tree; allowing arbitrary nonnegative shifts makes the impossibility proof stronger.

## Exact finite placement test

For each remaining bag, the recursion places a largest unassigned numeric term first. If the remainder is n with k terms left, that largest term is at least ceil(n/k) and at most the lesser of n and the previous term. For each distinct coefficient c, enumerate all nonnegative shifts j with c*3^j in this interval, subtract it, and recurse. The cap enforces a descending order without losing any sum. Terminal success requires no terms and remainder zero. The step count is bounded by the finite powers list, and memoization only merges identical remaining bag, value, and cap.

The additional prune is rigorous even with carries. Write s and t for the sum of the individual digits and number of digit-2 tokens in all the coefficients, and s',t' for the remainder. Normalize ternary digit tokens in pairs at each place: 1+1 -> 2, 1+2 -> one token at the next place, and 2+2 -> a 1 here and a 1 next. Each of the last two reductions loses exactly two digit mass and at most two digit-2 tokens; the first loses no mass and increases the number of 2s. Consequently s'>s, odd s−s', or t'<t−(s−s') is impossible. As a regression check the recursion also accepted 180 constructed shifted sums, including carries. Neither the pruning rule nor the enumeration relies on randomized testing.

For b>=2, the disjoint ternary blocks (2^a−1)3^b and 3^b−9 write B as their sum. The latter block consists of b−2 digits 2 with two trailing zeros. Thus its digit mass increases by two after every increment in b. Once the table first exceeds the global bag digit cap at b>=2, all larger b follow.

## Executed result

| a | charge budget f | max relaxed digit mass | first b excluded by scalar cap and monotonicity | finite b checked exactly |
|---:|---:|---:|---:|---|
|109|562|65|8|0 through 7|
|110|575|67|10|0 through 9|
|111|588|71|11|0 through 10|

All 29 targets in the finite ranges were ruled out. At 1,939 target/bag pairs meeting the mass screen the search took 131,333 recursion visits and found no fit. The generator kept 404 distinct odd bags with mass at least 53 at the broad scan cutoff K=589, across 148,603 memoized states; smaller bags cannot meet the least target mass 53. The search used the applicable tighter budget f separately for each row. The finite coverage plus digit monotonicity proves the uniform statement. The next exponent 112 is not claimed here; the earlier smaller-addend candidate reduction ended at 111.

JavaScript function body, run as an immediately invoked function in Node.js and print the return value:

~~~js
const S=120, T=256, K=589, assert=x=>{if(!x) throw Error("assert");};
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
const winner=new Map,v=A.map(()=>0);let evals=0;
function scan(i,k){if(i<A.length){for(let n=0;k+n*weights[i]<=K;n++){v[i]=n;scan(i+1,k+n*weights[i]);}return;}
for(let w=0;k+wcost*w<=K;w++)for(const arr of polys(v,w).values())if(arr.reduce((z,x)=>z+x,0n)%2n===1n){
evals++;const mass=arr.reduce((z,x)=>z+dg(x),0),p=k+wcost*w;if(mass>=53){const key=arr.join(","),old=winner.get(key);if(!old||p<old.p)winner.set(key,{arr:arr.map(String),p,mass});}}}
scan(0,0);
const dgs=x=>{let s=0,t=0;for(let c of x.toString(3)){const n=+c;s+=n;if(n===2)t++;}return [s,t];};
function fit0(arr,N){
 const lists=new Map;for(const c of arr)if(!lists.has(c)) {const L=[];for(let v=c;v<=N;v*=3n)L.push(v);lists.set(c,L);}
 const weights=new Map(arr.map(x=>[x,dgs(x)]));let steps=0,fail=new Set;
 function go(a,n,cap,s,t){steps++;if(!a.length)return n===0n?[]:null;if(n<=0n)return null;
  const [sn,tn]=dgs(n);
  if(sn>s||((s-sn)&1)||tn<t-(s-sn))return null;
  const key=a.join(',')+';'+n+';'+cap;if(fail.has(key))return null;
  const lo=(n+BigInt(a.length)-1n)/BigInt(a.length),hi=n<cap?n:cap;
  for(let i=0;i<a.length;i++){if(i&&a[i]===a[i-1])continue;const c=a[i],ls=lists.get(c),[ds,dt]=weights.get(c);
   for(let j=ls.length-1;j>=0;j--){const v=ls[j];if(v>hi)continue;if(v<lo)break;
    const r=go(a.slice(0,i).concat(a.slice(i+1)),n-v,v,s-ds,t-dt);if(r)return [[String(c),j],...r];}
  }fail.add(key);return null;
 }
 const w=arr.map(c=>weights.get(c));
 return {fit:go(arr,N,N,w.reduce((p,q)=>p+q[0],0),w.reduce((p,q)=>p+q[1],0)),steps};
}

let trials=0;
for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)for(let k=0;k<5;k++){
 const a=[BigInt(i),BigInt(j),BigInt(1+(i+j+k)%7)].sort((a,b)=>a<b?-1:a>b?1:0);
 const N=a[0]*P(k%3)+a[1]*P((k+i)%6)+a[2]*P((k+j)%7);assert(fit0(a,N).fit!==null);trials++;
}
const rows=[],resultByExponent=[];
for(const [a,f] of [[109,562],[110,575],[111,588]]){
 const x=2n**BigInt(a);assert(P(120*(2*a-7)-f-1)<(x-9n)**360n);
 const W=[...winner.values()].filter(w=>w.p<=f),max=Math.max(...W.map(w=>w.mass));
 let end=0,fits=0;
 for(let b=0;b<40;b++){
  const n=x*P(b)-9n,[s,t]=dgs(n);
  if(b>=2&&s>max){end=b;break;}
  let steps=0,tested=0;
  assert(s>=53);
  for(const w of W)if(w.mass>=s){tested++;const p=fit0(w.arr.map(BigInt),n);steps+=p.steps;if(p.fit)fits++;}
  rows.push([a,b,s,t,tested,steps]);
 }
 assert(end>=2);
 assert(fits===0); resultByExponent.push([a,f,max,end,fits]);
}
return {T,wcost,mem:memo.size,evals,winners:winner.size,rows,resultByExponent,trials};

~~~

Compared IC-01B, the prior certificate, canonical Drive evidence register and private migration ledger. No equivalent unpreserved Drive original was identified or modified. Next: extend the small-child classification to cost 11, and allow the shallow rare x=5 or x=6 additions that become affordable just above defect 5.
