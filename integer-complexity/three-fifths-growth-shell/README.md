# Exact three-fifths growth shell: the one boundary atom

Write E(b) for the largest value at cost b and call integers high at b when 5n>3E(b). The [five-eighths grammar](https://github.com/nazobayrak/Integer-Complexity/blob/8e47aaae6b13cf7aaeb9976cae06e6164a94be5f/integer-complexity/five-eighths-growth-shell/README.md) extends down to three-fifths after adding exactly one exceptional large atom: **65 at cost 13**.

Take a pure ternary power, any multiset of small shell factors at costs 1–11 (omit pure ternary factors), and at most one large atom of cost a≥12. Its form is x+1 with x in the exact four-fifths list at cost a−1, or the exceptional 65 at cost 13. Require the large atom and the final product to pass their stated thresholds. Cost at most b equals exact-budget attainability by padding with ones via product.

**Proof.** Apply the product-inheritance argument and the two nonunit additive-root caps from the [five-eighths proof](../five-eighths-growth-shell/README.md). At a≥12 these caps are 9/16+2/81 and 1/3+(3/4)^6, respectively; both are strictly below 3/5 as well. Hence only x+1 remains at the lower threshold. The new issue is whether its predecessor lies in the strict four-fifths list. If a is not 1 modulo 3, then E(a−1)=(2/3)E(a), so x>(3/5)E(a)−1>(4/5)E(a−1). Otherwise a=3m+1 and E(a−1)=3^m with m≥4. The only candidate outside the strict four-fifths shell is x=floor(4·3^m/5). It belongs to the strict three-quarters magnitude window for m≥4. By the [three-quarters grammar](https://github.com/nazobayrak/Integer-Complexity/blob/6dc0328f2ba73d85d6c72a0a870b40df2e243d2d/integer-complexity/three-quarters-growth-shell/README.md), a possible representation there has the form 3^r U or 3^r U(3^j+1), where U is in its finite prefix catalogue. The exact catalogue has 1,860 profiles and max ternary digit sum 8, so either form has digit sum at most 16 by carry subadditivity. The ternary expansion of 4/5 repeats 2101, giving the floor a digit sum at least 4 floor(m/4). This exceeds 16 for m≥20. Exact replay for m=1,…,19 finds membership only at m=2,3,4; m=2,3 are below the large-atom cutoff. The remaining value 64=4³ has cost at most 12 and gives 65 at cost 13.

For b≥2, E(b)/3^(b/3)>9/10, so a whole high product has normalized ratio >27/50. Budget 1 is a direct base case. A large unit atom has normalized ratio ≤3^(−1/3)+1/81<18/25. Two such factors would give ratio <(18/25)^2<27/50, impossible even with all other ratios at 1. With one large factor, the prefix ratio must exceed 3/4. Small types have normalized ratio at most 97/100 by the exact eleven-budget table, hence prefixes are finite. At most a constant number of x per large budget and one extra atom yield O(b) width.

## Matched controls

The code compares the grammar against a root-split recurrence sourcing unit predecessors from the strictly wider three-fifths shell rather than the four-fifths list. It checks full positive formula sets through budget 18, then matches 32,408 exact values at budgets 12–232. On the same retired 14-root k=141 control, the three-fifths shell removes 26 of 77 scalar-feasible allocations, compared to 24 at five-eighths; all 26 already fail mod 8, 27 or 32. No new root exclusion. Save as replay.js and run node replay.js.

```js
// node replay.js
function fringe(){
const E=b=>b===1?1n:b%3===0?3n**BigInt(b/3):b%3===1?4n*3n**BigInt((b-4)/3):2n*3n**BigInt((b-2)/3);
const H=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])];
for(let b=2;b<=200;b++){
 const z=new Set(),w=new Set(),add=(x)=>{if(4n*x>3n*E(b))z.add(x)};
 for(let i=1;i<=b-i;i++){
  if(b<=8)for(const a of F[i])for(const c of F[b-i]){w.add(a+c);w.add(a*c);}
  else {
   if(4n*(E(i)+E(b-i))>3n*E(b)){if(i!==1)throw Error('unexpected additive');add(E(b-1)+1n);}
   for(const a of H[i])for(const c of H[b-i])add(a*c);
  }
 }
 if(b<=8)for(const v of w)add(v);
 H.push(z);F.push(w);
}
function v3(x){let r=0;while(x%3n===0n){x/=3n;r++;}return [x.toString(),r];}
const types=[];
for(let b=1;b<=8;b++)for(const n of H[b])if(n**3n!==3n**BigInt(b)){
 if(100n**3n*n**3n>97n**3n*3n**BigInt(b))throw Error('small ratio');
 types.push([b,n]);
}
const prefixes=[];
function gen(lo,b,n){prefixes.push([b,n]);for(let i=lo;i<types.length;i++){let [d,z]=types[i],t=n*z,f=b+d;if(27n*t**3n>8n*3n**BigInt(f))gen(i,f,t);}}
gen(0,0,1n);
function digits(n){let s=0;while(n){s+=Number(n%3n);n/=3n;}return s;}
const D=2*Math.max(...prefixes.map(([b,n])=>digits(n))), M=4*(Math.floor(D/4)+1), exceptional=[];
if(3*(M-1)>200)throw Error('horizon');
for(let m=1;m<M;m++){
 const x=(4n*3n**BigInt(m))/5n;
 if(H[3*m].has(x))exceptional.push(m);
 if(m>=4&&digits(x)!==m-(m%4)+[0,2,3,3][m%4])throw Error('digit period');
}
return {D,M,exceptional};
}
const f=fringe();
// node replay.js; exact shell sets and matched factor-5199 allocations
const r=(function verify(rec){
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
let total=0,max=0,legacy=0;for(let b=12;b<=B;b++){
 const z=new Set();function put(d,n){if(d<=b&&(b-d)%3===0){const x=n*P[(b-d)/3];if(gt(x,b))z.add(x);}}
 for(const [d,c] of profiles.values()){if(d>b)continue;put(d,c);if(64n*c**3n>27n*P[d])for(let a=12+(b-d)%3;a+d<=b;a+=3)for(const x of [...pc(a-1).map(x=>1n+x),...(a===13?[65n]:[])].filter(x=>gt(x,a)))put(a+d,c*x);}
 if(z.size!==X[b].size||[...z].some(x=>!X[b].has(x)))throw Error('grammar '+b);
 const atMost=new Set([...X[b],...[...X[b-1]].filter(n=>gt(n,b))]);if(b<=18){const check=new Set([...F[b],...F[b-1]].filter(n=>gt(n,b)));if(atMost.size!==check.size||[...check].some(n=>!atMost.has(n)))throw Error('at most');}
 total+=z.size;max=Math.max(max,z.size);legacy+=atMost.size-z.size;
}const [s,bb,ids]=rec,N=BigInt(s); const ms=[8,27,32];const R=ms.map(m=>{const Q=[[],Array(m).fill(0n)];Q[1][1]=1n;for(let b=2;b<B;b++){const a=Q[b-1].slice();for(let i=1;i<=b-i;i++)for(let u=0;u<m;u++)if(Q[i][u])for(let v=0;v<m;v++)if(Q[b-i][v]){let j=(u+v)%m,z=Q[i][u]+Q[b-i][v];if(z>a[j])a[j]=z;j=u*v%m;z=Q[i][u]*Q[b-i][v];if(z>a[j])a[j]=z;}Q[b]=a;}return Q;});
 const pass=(n,b)=>ms.every((m,i)=>n<=R[i][b][Number(n%BigInt(m))]);const hit=(n,b)=>gt(n,b)&&!X[b].has(n);let raw=0,old=0,shell=0,extra=[];
 for(const j of ids){const v=BigInt(j),w=N/v;if(N%v)throw Error('factor');for(let b=1;b<bb;b++){const c=bb-b;if(v>E[b]||w>E[c])continue;raw++;const h=hit(v,b)||hit(w,c);if(h)shell++;if(pass(v,b)&&pass(w,c)){old++;if(h)extra.push([j,b,c]);}}}
 return {B,smallTypes:T.length,profiles:profiles.size,total,max,atMostExtra:legacy,raw,old,shell,extra};
})(["1063846660765168474360135184758151440",232,[2,4,5,8,10,13,16,20,26,40,52,80,104,208]]);
const result=JSON.stringify({fringe:f,shell:r});
if(result!=="{\"fringe\":{\"D\":16,\"M\":20,\"exceptional\":[2,3,4]},\"shell\":{\"B\":232,\"smallTypes\":49,\"profiles\":1186,\"total\":32408,\"max\":394,\"atMostExtra\":0,\"raw\":77,\"old\":48,\"shell\":26,\"extra\":[]}}")throw Error("counter mismatch");
console.log(result);

```
