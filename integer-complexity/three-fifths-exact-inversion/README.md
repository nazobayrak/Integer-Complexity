# Exact target inversion for the three-fifths shell

Use the verified [three-fifths shell grammar](https://github.com/nazobayrak/Integer-Complexity/blob/c0fb601fcd5ddc97cb17a706c5af08de54c52191/integer-complexity/three-fifths-growth-shell/README.md). This is an exact membership test only for targets with 5n>3E(b), not a criterion below that threshold.

For a normal large atom x=c·3^j+1 at cost a=h+3j, its own admissibility is (15c−3E(h+3))·3^j+15>0. Use the eight families from the [compiled shell algorithm](https://github.com/nazobayrak/Integer-Complexity/blob/bd9f5cd218eccaee025a654b01a5678220d96d2a/integer-complexity/four-mode-compiled-shell-maxima/README.md), with minimum j such that a≥12. The four families (8,7),(1,1),(4,5),(2,3) pass for all eligible j. The others fail at their minimum and thereafter, except (16,9), which passes only at j=1: the atom 49 at cost 12. Together with the independent boundary atom 65 at cost 13, this gives exactly two finite exceptions to the four continuing families.

For a fixed small prefix u at cost d and total allowed cost b, let e=(b−d−h)/3. For the normal family the entire value is u·c·3^e+u·3^r, with 0≤r≤e−j_min. Instead of enumerating the admissible internal exponent j=e−r, subtract u·c·3^e from the target and divide by u if it divides exactly. Membership in this family is equivalent to the quotient being a power of three with the required exponent bound. The replay uses a bounded exact power dictionary. Prefix-only and finite-atom cases are tested by exact equality at their forced ternary scaling. The whole-target shell check is a precondition, and all prefix budget and normalization filters are inherited from the exact grammar, not heuristic.

## Matched replay

Save as replay.js and run node replay.js. Against exact root-split sets, 7,562 distinct target/budget queries (members and immediate integer neighbors, filtered to the shell and E ceiling) match, including 2,591 members and 4,971 nonmembers. The inversion visits 5,718,213 prefixes, runs 661,523 compiled mode tests and looks up 10,114 power quotients. A non-short-circuit enumeration would visit 44,489,083 normal-family exponents on these same input queries; this is an operation count against full enumeration, **not timing or a comparison against a short-circuiting or preindexed list**. No new frontier exclusion was measured. The proof covers membership for arbitrary b via the pinned grammar, while the benchmark is bounded to b≤232.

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
const POW=new Set(P), modes=[[8n,7],[1n,1],[4n,5],[2n,3]], fringe=[[12,49n],[13,65n]];
function invert(n,b,s){
 if(!gt(n,b))throw Error('scope');
 if(b<12)return X[b].has(n);
 for(const [d,u] of profiles.values()){
  if(d>b)continue;
  s.profileVisits++;
  if((b-d)%3===0&&n===u*P[(b-d)/3])return true;
  if(64n*u**3n<=27n*P[d])continue;
  for(const [a,z] of fringe)if(b>=d+a&&(b-d-a)%3===0&&n===u*z*P[(b-d-a)/3])return true;
  for(const [c,h] of modes){
   const e=(b-d-h)/3, j=Math.max(0,Math.ceil((12-h)/3));
   if(!Number.isInteger(e)||e<j)continue;
   s.modeChecks++;const v=n-u*c*P[e];
   if(v<u||v>u*P[e-j]||v%u!==0n)continue;
   s.powerChecks++;if(POW.has(v/u))return true;
  }
 }
 return false;
}
let counts={queries:0,positive:0,negative:0,profileVisits:0,modeChecks:0,powerChecks:0,explicitJ:0};
for(const b of [18,19,20,47,48,49,79,80,81,140,141,142,199,200,201,230,231,232]){
 let N=new Set();
 for(const x of X[b])for(const t of [x-1n,x,x+1n])if(t<=E[b]&&gt(t,b))N.add(t);
 for(const t of N){
  counts.queries++;if(invert(t,b,counts)!==X[b].has(t))throw Error('mismatch '+[b,t]);
  if(X[b].has(t))counts.positive++;else counts.negative++;
 }
 for(const [d,u] of profiles.values())if(d<=b&&64n*u**3n>27n*P[d])for(const [c,h] of modes){
  const e=(b-d-h)/3,j=Math.max(0,Math.ceil((12-h)/3));
  if(Number.isInteger(e)&&e>=j)counts.explicitJ+=(e-j+1)*N.size;
 }
}
console.log(JSON.stringify(counts));
```
