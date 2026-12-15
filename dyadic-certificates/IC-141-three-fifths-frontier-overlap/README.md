# Three-fifths shell overlap on the 22-root dyadic frontier

Apply [exact three-fifths inversion](https://github.com/nazobayrak/Integer-Complexity/blob/12a28fd372223e1dc8906d8a3cdf01509b514022/integer-complexity/three-fifths-exact-inversion/README.md) to the [inherited R−2 product census](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json) at budget 259, less the four roots 5199, 4137, 2389807 and 7169421 already closed in scoped proof packets. This audit uses scalar bounds, exact modular maxima, and the exact shell only. It does not replace the full saved solver or duplicate its stronger imported proofs.

The 22 products admit 196 scalar-feasible allocations. The three-fifths test alone rejects 57. The mod 8/27/32 screen retains 133, and the shell rejects exactly one of those: d=1379 with costs 21 and 238. Indeed 1379 is above the three-fifths threshold at 21 but cannot be inverted in that shell. The stronger mod 8/27/32/64/81 screen retains 117 and already rejects that allocation: at cost 21 the exact mod-64 maximum for residue 35 is 931. The shell rejects none of these 117. Thus no newly excluded root; the matched evidence identifies when the structural shell can serve as a cheap earlier test, but proves no end-to-end speedup.

## Replay
Save as replay.js and run node replay.js. The code protects integer IDs as decimal strings until BigInt conversion, builds exact at-most modular tables, and records the precise overlap. There are 61 queried high operands after memoizing; no state is pruned by the shell outside the domain where the grammar is exact.

```js
const B=259,P=[1n],E=[0n,1n];for(let i=1;i<=B;i++)P.push(3n*P.at(-1));for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const gt=(n,b)=>5n*n>3n*E[b], X=[new Set(),new Set([1n])],F=[new Set(),new Set([1n])],A=[];
const pc=b=>b%3===0?[8n*P[(b-6)/3],E[b]]:b%3===1?[10n*P[(b-7)/3],32n*P[(b-10)/3],E[b]]:[15n*P[(b-8)/3],16n*P[(b-8)/3],E[b]];
for(let b=2;b<=11;b++){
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
const factors=["3","7","21","197","591","1379","1733","12131","4664509977443441","13993529932330323","32651569842104087","97954709526312261","165389807681234219","496169423043702657","918908465556357877","1157728653768639533","2756725396669073631","3473185961305918599","6432359258894505139","19297077776683515417","32581792113203141143","56585170536366382771"],N=5530938789318110898198342825557629341759n;
const ms=[8,27,32,64,81];
const tabs=ms.map(m=>{
 const D=[[],Array(m).fill(0n)];D[1][1]=1n;
 for(let b=2;b<B;b++){const row=D[b-1].slice();
  for(let i=1;i<=b-i;i++){const a=D[i],c=D[b-i];for(let u=0;u<m;u++)if(a[u])for(let v=0;v<m;v++)if(c[v]){
   let j=(u+v)%m,n=a[u]+c[v];if(n>row[j])row[j]=n;j=u*v%m;n=a[u]*c[v];if(n>row[j])row[j]=n;
  }}D.push(row);
 }return D;
});
const s={profileVisits:0,modeChecks:0,powerChecks:0}, memo=new Map(), answer={scalar:0,three:0,five:0,shell:0,extraThree:[],extraFive:[]};
function cut(x,b){if(!gt(x,b))return false;const key=b+':'+x;if(!memo.has(key))memo.set(key,!invert(x,b,s));return memo.get(key);}
for(const d of factors){const x=BigInt(d),y=N/x;if(N%x)throw Error('factor');
 for(let b=1;b<B;b++){const c=B-b;if(x>E[b]||y>E[c])continue;answer.scalar++;
  const pass=ms.map((m,i)=>x<=tabs[i][b][Number(x%BigInt(m))]&&y<=tabs[i][c][Number(y%BigInt(m))]);
  const p=pass.slice(0,3).every(Boolean),q=pass.every(Boolean);if(p)answer.three++;if(q)answer.five++;
  if(cut(x,b)||cut(y,c)){answer.shell++;if(p)answer.extraThree.push([d,b,c]);if(q)answer.extraFive.push([d,b,c]);}
 }}
console.log(JSON.stringify({answer,distinct:memo.size,...s}));
```
