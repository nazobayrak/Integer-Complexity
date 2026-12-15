# All fixed growth shells above 9/16 have a linear-width grammar

For fixed θ with 9/16<θ<1, consider attainable n at budget b with n>θE(b), where E is the exact maximal integer growth. This extends the [three-fifths shell](https://github.com/nazobayrak/Integer-Complexity/blob/c0fb601fcd5ddc97cb17a706c5af08de54c52191/integer-complexity/three-fifths-growth-shell/README.md), using the [three-quarters grammar](https://github.com/nazobayrak/Integer-Complexity/blob/6dc0328f2ba73d85d6c72a0a870b40df2e243d2d/integer-complexity/three-quarters-growth-shell/README.md).

**Structure.** Choose a large fixed cutoff depending on θ. High product roots have individually high children. At a large additive root of cost a, smaller child cost two gives a cap 2+(9/16)E(a); both costs at least three give E(a)/3+(3/4)^ceil(a/2) E(a). Below sufficiently large relative error these are strictly below θE(a), hence the root must be x+1. Then x>θE(a)−1>(3/4)E(a−1) because (3/4)E(a−1)≤(9/16)E(a).

The strict three-quarters grammar writes x as U·3^r, or U·3^r(1+3^j) with j≥3. U belongs to its finite small-prefix catalogue. In the second case the leading term U·3^(r+j) has a construction at cost a−2 (remove the one inside the large atom, retaining the ternary powers). Consequently x+1≤(9/16)E(a)(1+3^(−j))+1. Since θ>9/16, above a suitably large cutoff every surviving j is bounded by a constant depending only on θ. Absorb all those finitely many permitted 1+3^j into an extended predecessor prefix list. Thus at each large cost there are only a bounded number of candidates for x+1.

The large atoms have normalized value at most 3^(−1/3)+3^(−a/3), hence below 7/10 for a sufficiently large. For b≥2, E(b)/3^(b/3)>9/10, so any global shell value has normalized ratio >.9θ>.49. A product cannot use two large atoms. Every nonpure small type, of which there are finitely many, has normalized ratio strictly below one; normalizing the whole shell therefore bounds the length of its small nonpure prefix. Pure ternary factors combine into one power with cost determined by the leftover budget. These facts prove an exact grammar with O(b) candidates, by testing the threshold on every candidate constructed. This particular proof assumes θ>9/16. The later [sharp width-transition theorem](../half-growth-shell-width-transition/README.md) extends the linear-width result to every fixed θ>1/2 using exact two-step growth ratios and the two-thirds predecessor grammar, and proves quadratic width at θ=1/2 along a budget class. Use that result for the full range; retain this earlier cutoff argument for its explicit seven-twelfths specialization and replay.

## Seven-twelfths check

At θ=7/12 take cutoff a=15. The additive unit argument holds with E(a)≥243, and j≥4 is impossible because (9/16)(1+1/81)+1/243<7/12. Thus at most the single extra predecessor atom 28=1+3³ at cost 10 is needed. A large atom has normalized ratio below 7/10; the entire shell exceeds 21/40, so any small prefix paired with a large atom must exceed 3/4. Exact enumeration through cost 14 supplies 104 nonpure small types. The replay independently generates root-split shell sets and matches 84,780 values from 15 through 232, peak width 1,041, with exact equality of the compiled large-atom lists. On the same retired factor-5199 batch, 29 allocations fail the seven-twelfths shell versus 26 at three-fifths, but the combined mod 8/27/32 frontier stays at 48. No new dyadic closure. Save the block as replay.js and run node replay.js.

```js
// node replay.js
function threeQuarters(){
const E=b=>b===1?1n:b%3===0?3n**BigInt(b/3):b%3===1?4n*3n**BigInt((b-4)/3):2n*3n**BigInt((b-2)/3);
const H=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])];
for(let b=2;b<=232;b++){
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
return [H,prefixes];
}
const [H75,pr]=threeQuarters();
const r=(function verify(rec){
const B=232,P=[1n],E=[0n,1n];for(let i=1;i<=B;i++)P.push(3n*P.at(-1));for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const gt=(n,b)=>12n*n>7n*E[b], X=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])],A=[];
const pc=b=>b%3===0?[8n*P[(b-6)/3],E[b]]:b%3===1?[10n*P[(b-7)/3],32n*P[(b-10)/3],E[b]]:[15n*P[(b-8)/3],16n*P[(b-8)/3],E[b]];
for(let b=2;b<=B;b++){
 const Z=new Set(),U=new Set();A[b]=[];
 for(let i=1;i<=b-i;i++){
  if(b<=18)for(const x of F[i])for(const y of F[b-i]){U.add(x+y);U.add(x*y);}
  if(b<=14)continue;
  if(gt(E[i]+E[b-i],b)){if(i!==1)throw Error('addition cap');for(const x of X[b-1])if(gt(x+1n,b)){Z.add(x+1n);A[b].push(x+1n);}}
  for(const a of X[i])for(const c of X[b-i])if(gt(a*c,b))Z.add(a*c);
 }
 if(b<=18){F[b]=U;const vals=[...U].filter(n=>gt(n,b));if(b<=14)for(const x of vals)Z.add(x);if(vals.length!==Z.size||vals.some(x=>!Z.has(x)))throw Error('full '+b);}
 X[b]=Z;
}
const T=[];for(let b=1;b<=14;b++)for(const x of X[b])if(x**3n!==P[b]){if(x**3n*1000000n>P[b]*912673n)throw Error('small ratio');T.push([b,x]);}
const profiles=new Map(),seen=new Set();
function gen(lo,b,n){const k=b+':'+n,sk=lo+':'+k;if(seen.has(sk))return;seen.add(sk);profiles.set(k,[b,n]);for(let j=lo;j<T.length;j++){const [d,c]=T[j],x=n*c;if(b+d<=B&&64000n*x**3n>9261n*P[b+d])gen(j,b+d,x);}}gen(0,0,1n);
const A2=[];
for(let a=15;a<=B;a++){
 const z=new Set();
 for(const [d,u] of pr)for(const [h,v] of [[d,u],[d+10,u*28n]]){
  if(h<=a-1&&(a-1-h)%3===0){const x=v*P[(a-1-h)/3]+1n;if(gt(x,a))z.add(x);}
 }
 if(z.size!==A[a].length||A[a].some(x=>!z.has(x))||[...z].some(x=>!H75[a-1].has(x-1n)))throw Error('finite atom '+a);
 A2[a]=z;
}
let total=0,max=0,legacy=0;for(let b=15;b<=B;b++){
 const z=new Set();function put(d,n){if(d<=b&&(b-d)%3===0){const x=n*P[(b-d)/3];if(gt(x,b))z.add(x);}}
 for(const [d,c] of profiles.values()){if(d>b)continue;put(d,c);if(64n*c**3n>27n*P[d])for(let a=15+(b-d)%3;a+d<=b;a+=3)for(const x of A2[a])put(a+d,c*x);}
 if(z.size!==X[b].size||[...z].some(x=>!X[b].has(x)))throw Error('grammar '+b);
 const atMost=new Set([...X[b],...[...X[b-1]].filter(n=>gt(n,b))]);if(b<=18){const check=new Set([...F[b],...F[b-1]].filter(n=>gt(n,b)));if(atMost.size!==check.size||[...check].some(n=>!atMost.has(n)))throw Error('at most');}
 total+=z.size;max=Math.max(max,z.size);legacy+=atMost.size-z.size;
}const [s,bb,ids]=rec,N=BigInt(s); const ms=[8,27,32];const R=ms.map(m=>{const Q=[[],Array(m).fill(0n)];Q[1][1]=1n;for(let b=2;b<B;b++){const a=Q[b-1].slice();for(let i=1;i<=b-i;i++)for(let u=0;u<m;u++)if(Q[i][u])for(let v=0;v<m;v++)if(Q[b-i][v]){let j=(u+v)%m,z=Q[i][u]+Q[b-i][v];if(z>a[j])a[j]=z;j=u*v%m;z=Q[i][u]*Q[b-i][v];if(z>a[j])a[j]=z;}Q[b]=a;}return Q;});
 const pass=(n,b)=>ms.every((m,i)=>n<=R[i][b][Number(n%BigInt(m))]);const hit=(n,b)=>gt(n,b)&&!X[b].has(n);let raw=0,old=0,shell=0,extra=[];
 for(const j of ids){const v=BigInt(j),w=N/v;if(N%v)throw Error('factor');for(let b=1;b<bb;b++){const c=bb-b;if(v>E[b]||w>E[c])continue;raw++;const h=hit(v,b)||hit(w,c);if(h)shell++;if(pass(v,b)&&pass(w,c)){old++;if(h)extra.push([j,b,c]);}}}
 return {B,smallTypes:T.length,profiles:profiles.size,total,max,atMostExtra:legacy,raw,old,shell,extra};
})(["1063846660765168474360135184758151440",232,[2,4,5,8,10,13,16,20,26,40,52,80,104,208]]);
const result=JSON.stringify(r);
console.log(result);

```
