# An exact quotient-and-digit index for the eight-fifteenths shell

The [explicit $8/15$ grammar](https://github.com/nazobayrak/Integer-Complexity/blob/cfadf4e071fe33be9cc7e7f30a451c8253e37d74/integer-complexity/half-growth-shell-width-transition/README.md) says a large shell formula is either $p3^s$, or $p(1+u3^r)3^s$, for fixed finite lists of $(p,d)$ and $(u,k)$ with their base costs. The second case has total cost $d+k+1+3(r+s)$. This can answer exact membership without materializing all attainable shell members at each queried budget. A separate scalar and strict shell-threshold check is **not** sufficient: this index tests the fully joined value and cost.

Write $p=q3^w$, with $3\nmid q$. For $r\ge1$, $3\nmid(1+u3^r)$, so after stripping the query's ternary valuation $v$, its normalized value is $q+qu3^r$. The normalized cost $C'=b-3v$ is $f+3r$ for $f=d+k+1-3w$. For each such price $f$ there is therefore at most one viable $r$, determined before visiting any template. Pick a fixed cutoff $R$ with $3^R>\max q$. For $r\ge R$, the quotient and remainder upon division of the normalized value by $3^r$ are **exactly** $(qu,q)$. One dictionary lookup at price $f$ tests coefficient identity and cost simultaneously. Precompute all $r<R$ directly, normalizing with the actual valuation (which includes the exceptional $r=0$ possibility). Use a separate table for the pure scaling branch. Every retained row is a literal-one construction; it is harmless for that direction to include valid construction profiles whose outer atom on its own does not enter the shell, since the final threshold is tested on the queried value.

The two lists are generated from exact small formula shells by the prior theorem, with the safe $24/35$ normalized prefix cutoff when a large atom occurs. This implementation includes all prefixes needed through the matched horizon 259. The constants do not depend on the requested budget when the finite prefix lists are fully compiled. To extend the code beyond 259, extend its power table and root-DP validation separately. Repeated query work is bounded by the number of distinct normalized prices, not the number of shell members or all coefficient pairs.

## Replay

The verifier builds the reference shell from independent root splits and compares **150,424 exact members** and **585,396 neighboring in-window controls** through budget 259. Of the controls, 6,561 are actual members and must be accepted; none are dropped. It compiles 242 pure keys, 11,731 short keys and 8,080 distinct long keys at 122 prices. The computed cutoff is $R=6$. Across all queries, the maximum number of long-key probes used in a query was 41. Counts are exact; no runtime or memory advantage over a pre-materialized finite table is asserted. On-demand membership is a distinct interface. This packet makes no new dyadic root claim.

Save as `replay.js` and run `node replay.js`.

```js
const B=259,cut=15,P=[1n],E=[0n,1n];
for(let i=1;i<=B;i++)P.push(3n*P.at(-1));
for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const desc=(a,b)=>a<b?1:a>b?-1:0;
const gt=(n,b)=>15n*n>8n*E[b],gt2=(n,b)=>3n*n>2n*E[b];
const F=[[],[1n]];
for(let b=2;b<=18;b++){const z=new Set();for(let i=1;i<=b-i;i++)for(const x of F[i])for(const y of F[b-i]){z.add(x+y);z.add(x*y);} F[b]=[...z].sort(desc);}
function shell(high,start){
 const X=[[],[1n]],A=[];
 for(let b=2;b<=B;b++){
  const z=new Set();A[b]=[];
  if(b<start)for(const v of F[b]){if(high(v,b))z.add(v);}
  else for(let i=1;i<=b-i;i++){
   const j=b-i;
   if(high(E[i]+E[j],b)){
    if(i!==1)throw Error('non-unit '+b);
    for(const v of X[b-1]){if(!high(v+1n,b))break;z.add(v+1n);A[b].push(v+1n);}
   }
   for(const x of X[i]){
    if(!high(x*E[j],b))break;
    for(const y of X[j]){const v=x*y;if(!high(v,b))break;z.add(v);}
   }
  }
  X[b]=[...z].sort(desc);
  if(b<=18){const Y=F[b].filter(x=>high(x,b));if(Y.length!==X[b].length||Y.some((x,i)=>x!==X[b][i]))throw Error('exact small');}
 }
 return [X,A];
}
const [X,A]=shell(gt,cut),[Y]=shell(gt2,9);
const shell2Types=[];
for(let b=1;b<=8;b++)for(const x of Y[b])if(x**3n!==P[b])shell2Types.push([b,x]);
function prefix(T,c,d){
 const profiles=new Map(),seen=new Set(),c3=BigInt(c)**3n,d3=BigInt(d)**3n;
 function gen(i,b,n){
  const k=b+':'+n,sk=i+':'+k;if(seen.has(sk))return;seen.add(sk);profiles.set(k,[b,n]);
  for(let j=i;j<T.length;j++){
   const [v,x]=T[j],t=b+v,y=n*x;
   if(t<=B&&d3*y**3n>c3*P[t])gen(j,t,y);
  }
 }
 gen(0,0,1n);return [...profiles.values()];
}
const pr2=prefix(shell2Types,3,5),A2=[];
for(let a=cut;a<=B;a++){
 const z=new Set();for(const [d,u] of pr2){const r=a-1-d;if(r<0||r%3!==0)continue;const x=u*P[r/3];if(gt(x+1n,a)&&gt2(x,a-1))z.add(x+1n);}
 if(A[a].length!==z.size||A[a].some(x=>!z.has(x)))throw Error('large grammar '+a);
 A2[a]=[...z];
}
const T=[];
for(let b=1;b<cut;b++)for(const x of X[b])if(x**3n!==P[b])T.push([b,x]);
const pr=prefix(T,12,25);
function norm(n){let v=0;while(n%3n===0n){n/=3n;v++;}return [n,v];}
const pure=new Set(),short=new Set(),plans=new Map(),eligible=pr.filter(([d,p])=>42875n*p**3n>13824n*P[d]);
let maxp=0n;for(const [,p] of eligible){const [w]=norm(p);if(w>maxp)maxp=w;}
let R0=1;while(P[R0]<=maxp)R0++;
for(const [d,p] of pr){const [q,v]=norm(p);pure.add((d-3*v)+':'+q);}
for(const [d,p] of eligible){const [q,v]=norm(p);
 for(const [k,u] of pr2){
  const base=d+k+1-3*v,lead=q*u;
  if(!plans.has(base))plans.set(base,new Set());plans.get(base).add(q+':'+lead);
  for(let r=0;r<R0;r++){const [w,vv]=norm(p*(1n+u*P[r]));short.add((d+k+1+3*r-3*vv)+':'+w);}
 }
}
let probes=0;
function query(n,b){
 if(n<1n||n>E[b]||!gt(n,b))return false;
 const [w,v]=norm(n),c=b-3*v,k=c+':'+w;
 if(pure.has(k)||short.has(k))return true;
 for(const [d,g] of plans){
  const t=c-d;
  if(t%3||t<3*R0)continue;
  const X=P[t/3];if(!X)continue;
  probes++;
  if(g.has((w%X)+':'+(w/X)))return true;
 }
 return false;
}
let values=0,neighbors=0,neighborHits=0,maxProbes=0;
for(let b=cut;b<=B;b++){
 const S=new Set(X[b]),Q=new Set();
 function check(n,ans){const old=probes;if(query(n,b)!==ans)throw Error('inverse '+b+' '+n);maxProbes=Math.max(probes-old,maxProbes);}
 for(const n of S){check(n,true);values++;for(const k of [-2n,-1n,1n,2n])if(n+k>0n&&gt(n+k,b)&&n+k<=E[b])Q.add(n+k);}
 for(const n of Q){check(n,S.has(n));neighbors++;if(S.has(n))neighborHits++;}
}
let keys=0;for(const g of plans.values())keys+=g.size;
console.log(JSON.stringify({B,pure:pure.size,short:short.size,planCharges:plans.size,keys,R0,values,neighbors,neighborHits,probes,maxProbes}));
```
