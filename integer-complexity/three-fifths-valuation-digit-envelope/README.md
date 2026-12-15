# Joint valuation and digit-sum envelope for the three-fifths shell

Combine the [exact three-fifths grammar](https://github.com/nazobayrak/Integer-Complexity/blob/c0fb601fcd5ddc97cb17a706c5af08de54c52191/integer-complexity/three-fifths-growth-shell/README.md) with the [four continuing families and two exceptions](https://github.com/nazobayrak/Integer-Complexity/blob/12a28fd372223e1dc8906d8a3cdf01509b514022/integer-complexity/three-fifths-exact-inversion/README.md). Fix budget b and desired 3-valuation v. For prefix value u at cost d and normal large atom 1+c·3^j at cost h+3j, the outside pure ternary exponent r is forced by v: since j≥1, the atom is a 3-adic unit, so r=v−v_3(u). Then e=(b−d−h)/3 fixes j=e−r. Test the exact bounds on e,r,j and the whole shell threshold, then evaluate the ternary digit sum of the unique family member. For a fixed exception use r=v−v_3(u z), where z is its literal value; prefix-only is the same without z. The conditional maximum of these values is the exact digit-sum envelope in the valuation fiber; empty fibers also exclude targets. The test applies only to the strict shell, and passing the envelope does not prove membership. The fixed valuation prevents combining one high digit-sum witness with an incompatible valuation witness.

## Matched check

Save as replay.js and run node replay.js. On 18 budgets through 232, match 749 exact valuation-indexed maxima (731 nonempty) against independently generated exact root-split shell sets. Test immediate two-integer neighbors of shell members, retaining only actual nonmembers within the stipulated magnitude window. The global digit-sum cap rejects 4,752 such controls; the joint cap rejects 7,338, including empty fibers. The compiled queries evaluate 69,737 normal family values. This finite corpus measures strict gain over the same global cap, not superiority to full inversion, a real frontier exclusion, timing, or a new bound for targets below the shell.

```js
const B=232,P=[1n],E=[0n,1n];for(let i=1;i<=B;i++)P.push(3n*P.at(-1));for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const gt=(n,b)=>5n*n>3n*E[b], X=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])],A=[];
const pc=b=>b%3===0?[8n*P[(b-6)/3],E[b]]:b%3===1?[10n*P[(b-7)/3],32n*P[(b-10)/3],E[b]]:[15n*P[(b-8)/3],16n*P[(b-8)/3],E[b]];
for(let b=2;b<=B;b++){
 const Z=new Set(),U=new Set();A[b]=[];
 for(let i=1;i<=b-i;i++){
  if(b<=18)for(const x of F[i])for(const y of F[b-i]){U.add(x+y);U.add(x*y);}
  if(b<=11)continue;
  if(gt(E[i]+E[b-i],b)){if(i!==1)throw Error('addition cap');for(const x of X[b-1])if(gt(x+1n,b)){Z.add(x+1n);A[b].push(x+1n);}}
  for(const a of X[i])for(const c of X[b-i])if(gt(a*c,b))Z.add(a*c);
 }
 if(b<=18){F[b]=U;const vals=[...U].filter(n=>gt(n,b));if(b<=11)for(const x of vals)Z.add(x);if(vals.length!==Z.size||vals.some(x=>!Z.has(x)))throw Error('full '+b);}
 X[b]=Z;
}
const T=[];for(let b=1;b<=11;b++)for(const x of X[b])if(x**3n!==P[b]){if(x**3n*1000000n>P[b]*912673n)throw Error('small ratio');T.push([b,x]);}
const profiles=new Map(),seen=new Set();
function gen(lo,b,n){const k=b+':'+n,sk=lo+':'+k;if(seen.has(sk))return;seen.add(sk);profiles.set(k,[b,n]);for(let j=lo;j<T.length;j++){const [d,c]=T[j],x=n*c;if(b+d<=B&&125000n*x**3n>19683n*P[b+d])gen(j,b+d,x);}}gen(0,0,1n);
const modes=[[8n,7],[1n,1],[4n,5],[2n,3]], fringe=[[12,49n],[13,65n]];
function valuation(x){let v=0;while(x%3n===0n){x/=3n;v++;}return v;}
function digits(x){let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;}
function valuationEnvelope(b,v,s){
 let max=0;
 const take=x=>{if(gt(x,b))max=Math.max(max,digits(x));};
 for(const [d,u] of profiles.values()){
  if(d>b)continue;const dec=v-valuation(u);
  if(dec<0)continue;
  if(3*dec===b-d)take(u*P[dec]);
  if(64n*u**3n<=27n*P[d])continue;
  for(const [a,z] of fringe)if(3*(dec-valuation(z))===b-d-a&&dec>=valuation(z))take(u*z*P[dec-valuation(z)]);
  for(const [c,h] of modes){
   const e=(b-d-h)/3,min=Math.max(1,Math.ceil((12-h)/3)),j=e-dec;
   if(!Number.isInteger(e)||j<min)continue;s.eval++;
   take(u*(c*P[e]+P[dec]));
  }
 }
 return max;
}
const U={valuations:0,exact:0,globalReject:0,jointReject:0,eval:0};
for(const b of [18,19,20,47,48,49,79,80,81,140,141,142,199,200,201,230,231,232]){
 const map=new Map();for(const n of X[b]){const v=valuation(n);map.set(v,Math.max(map.get(v)??0,digits(n)));}
 const G=Math.max(...map.values());
 const mx=[];for(let v=0;v<=Math.floor(b/3)+1;v++){
  const got=valuationEnvelope(b,v,U);if(got!==(map.get(v)??0))throw Error('envelope mismatch');mx.push(got);U.valuations++;if(got)U.exact++;
 }
 const tests=new Set();for(const n of X[b])for(let j=-2n;j<=2n;j++){const y=n+j;if(gt(y,b)&&y<=E[b]&&!X[b].has(y))tests.add(y);}
 for(const n of tests){const d=digits(n);if(d>G)U.globalReject++;if(d>(mx[valuation(n)]??0))U.jointReject++;}
}
console.log(JSON.stringify(U));
```
