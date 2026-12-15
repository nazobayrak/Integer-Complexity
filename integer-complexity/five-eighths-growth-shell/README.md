# Exact five-eighths growth shell

Let E(b) be the largest value attainable with b ones, and call a value n high at budget b if 8n>5E(b). Cost is at most b, equivalently exactly b because an expression can be padded by multiplication by a single 1. This loosens the [two-thirds shell](https://github.com/nazobayrak/Integer-Complexity/blob/8f9a88ed42055e129673e8ba5f1020754bf9a59c/integer-complexity/two-thirds-growth-shell/README.md) while retaining a linear-width grammar.

**Grammar.** Multiply a pure ternary power at its pure cost, any selection of small high factors at costs 1–11, and at most one larger atom of cost a≥12 of the form x+1, where x belongs to the [exact four-fifths shell](https://github.com/nazobayrak/Integer-Complexity/blob/12f6596935accd6e52024194f05965b21319283c/integer-complexity/four-fifths-growth-shell/README.md) at a−1. Omit pure ternary factors from the small profiles, reject large atoms that are not themselves high at a, and filter the final product at budget b.

**Proof.** A high product has both children high, since E(i)E(j)≤E(i+j). At a≥12 an additive root with smaller budget i=2 has normalized value at most 9/16+2/E(a), less than 5/8 because E(a)≥81. When i≥3, the normalized cap is 1/3+(3/4)^6<5/8: the larger budget is ≤a−3 and the smaller ≤floor(a/2), using E(a−3)=E(a)/3 and E(k−1)≤(3/4)E(k) for k≥2. Thus only the unit addition remains. Its child satisfies x>(5/8)E(a)−1>(3/5)E(a)≥(4/5)E(a−1).

Every high value has normalized ratio n/3^(b/3)>9/16: at all budgets E(b)/3^(b/3)>9/10 except b=1, for which n=1 is directly handled. The assertion for b≥2 follows by cubing the three explicit maximum formulas. A large atom has normalized ratio ≤3^(−1/3)+1/81<3/4, by its unit-add structure. Therefore two large atoms in the product cannot survive; if there is one, the small prefix must have normalized ratio >3/4. For small whole-budget types through cost 11, the exhaustive table gives 46 nonpure types and confirms that each has normalized ratio ≤97/100 by cubing; (97/100)^19<9/16 gives a constant cap of 18 on their total number. The pure ternary factor is determined by leftover budget and the large atom has uniformly at most three possibilities per cost, giving O(b) width. Conversely every retained record gives an expression at stated cost.

**Matched replay.** Full exact positive-formula sets verify the recurrence to cost 18. The product grammar and shell recurrence agree on all 30,677 values at budgets 12–232, maximum width 385. In the historical 14-root factor-5199 batch pinned at [6f7de7f](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json), scalar bounds admit 77 allocations, the two-thirds shell removes 21, and the five-eighths shell removes 24. All 24 still overlap exact mod 8/27/32 exclusions, so the combined 48 survivors do not change. No fresh dyadic root or endpoint. This is an applicability check on a retired control: the factor-5199 branch was subsequently [closed by other methods](https://github.com/nazobayrak/Integer-Complexity/blob/95384e22ccef541e44e26b080f644565a1019f8f/dyadic-certificates/IC-141-factor5199-Tminus1-closed/README.md).

Save the following as replay.js and run node replay.js.

```js
// node replay.js; exact shell sets and matched factor-5199 allocations
const r=(function verify(rec){
const B=232,P=[1n],E=[0n,1n];for(let i=1;i<=B;i++)P.push(3n*P.at(-1));for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const gt=(n,b)=>8n*n>5n*E[b], X=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])],A=[];
const pc=b=>b%3===0?[8n*P[(b-6)/3],E[b]]:b%3===1?[10n*P[(b-7)/3],32n*P[(b-10)/3],E[b]]:[15n*P[(b-8)/3],16n*P[(b-8)/3],E[b]];
for(let b=2;b<=B;b++){
 const Z=new Set(),U=new Set();A[b]=[];
 for(let i=1;i<=b-i;i++){
  if(b<=18)for(const x of F[i])for(const y of F[b-i]){U.add(x+y);U.add(x*y);}
  if(b<=11)continue;
  if(gt(E[i]+E[b-i],b)){if(i!==1)throw Error('addition cap');for(const x of (pc(b-1)))if(gt(x+1n,b)){Z.add(x+1n);A[b].push(x+1n);}}
  for(const a of X[i])for(const c of X[b-i])if(gt(a*c,b))Z.add(a*c);
 }
 if(b<=18){F[b]=U;const vals=[...U].filter(n=>gt(n,b));if(b<=11)for(const x of vals)Z.add(x);if(vals.length!==Z.size||vals.some(x=>!Z.has(x)))throw Error('full '+b);}
 X[b]=Z;
}
const T=[];for(let b=1;b<=11;b++)for(const x of X[b])if(x**3n!==P[b]){if(x**3n*1000000n>P[b]*912673n)throw Error('small ratio');T.push([b,x]);}
const profiles=new Map(),seen=new Set();
function gen(lo,b,n){const k=b+':'+n,sk=lo+':'+k;if(seen.has(sk))return;seen.add(sk);profiles.set(k,[b,n]);for(let j=lo;j<T.length;j++){const [d,c]=T[j],x=n*c;if(b+d<=B&&4096n*x**3n>729n*P[b+d])gen(j,b+d,x);}}gen(0,0,1n);
let total=0,max=0,legacy=0;for(let b=12;b<=B;b++){
 const z=new Set();function put(d,n){if(d<=b&&(b-d)%3===0){const x=n*P[(b-d)/3];if(gt(x,b))z.add(x);}}
 for(const [d,c] of profiles.values()){if(d>b)continue;put(d,c);if(64n*c**3n>27n*P[d])for(let a=12+(b-d)%3;a+d<=b;a+=3)for(const x of A[a])put(a+d,c*x);}
 if(z.size!==X[b].size||[...z].some(x=>!X[b].has(x)))throw Error('grammar '+b);
 const atMost=new Set([...X[b],...[...X[b-1]].filter(n=>gt(n,b))]);if(b<=18){const check=new Set([...F[b],...F[b-1]].filter(n=>gt(n,b)));if(atMost.size!==check.size||[...check].some(n=>!atMost.has(n)))throw Error('at most');}
 total+=z.size;max=Math.max(max,z.size);legacy+=atMost.size-z.size;
}const [s,bb,ids]=rec,N=BigInt(s); const ms=[8,27,32];const R=ms.map(m=>{const Q=[[],Array(m).fill(0n)];Q[1][1]=1n;for(let b=2;b<B;b++){const a=Q[b-1].slice();for(let i=1;i<=b-i;i++)for(let u=0;u<m;u++)if(Q[i][u])for(let v=0;v<m;v++)if(Q[b-i][v]){let j=(u+v)%m,z=Q[i][u]+Q[b-i][v];if(z>a[j])a[j]=z;j=u*v%m;z=Q[i][u]*Q[b-i][v];if(z>a[j])a[j]=z;}Q[b]=a;}return Q;});
 const pass=(n,b)=>ms.every((m,i)=>n<=R[i][b][Number(n%BigInt(m))]);const hit=(n,b)=>gt(n,b)&&!X[b].has(n);let raw=0,old=0,shell=0,extra=[];
 for(const j of ids){const v=BigInt(j),w=N/v;if(N%v)throw Error('factor');for(let b=1;b<bb;b++){const c=bb-b;if(v>E[b]||w>E[c])continue;raw++;const h=hit(v,b)||hit(w,c);if(h)shell++;if(pass(v,b)&&pass(w,c)){old++;if(h)extra.push([j,b,c]);}}}
 return {B,smallTypes:T.length,profiles:profiles.size,total,max,atMostExtra:legacy,raw,old,shell,extra};
})(["1063846660765168474360135184758151440",232,[2,4,5,8,10,13,16,20,26,40,52,80,104,208]]);
if(JSON.stringify(r)!=='{"B":232,"smallTypes":46,"profiles":916,"total":30677,"max":385,"atMostExtra":0,"raw":77,"old":48,"shell":24,"extra":[]}')throw Error("counter mismatch");
console.log(JSON.stringify(r));

```
