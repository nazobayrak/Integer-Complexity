# Reuse audit after the two large dyadic sibling closures

The [three latest exact proof inventories](https://github.com/nazobayrak/Integer-Complexity/blob/9adb7ffeabae4fd35a86de1e67d88c5db486ea03/dyadic-certificates/IC-141-large-prime-sibling-closures/README.md) (two sibling children and the [2389807 packet](https://github.com/nazobayrak/Integer-Complexity/tree/bc27a696d70f00826dd52b9237797c43bb7f8e68/dyadic-certificates/IC-141-factor2389807-closed)) share exact child IDs with six of the 20 open R−2 product roots. The table records the largest imported bound across these inventories. An excluded budget b imports C≥b+1, so a parent at 259 allows the other child budget at most 259 minus the imported bound.

| Already bounded child | Lower bound | Complement | Trial |
|---:|---:|---:|---:|
| 4777405112427504602523 | 142 | 1157728653768639533 | 117 |
| 1592468370809168200841 | 139 | 3473185961305918599 | 120 |
| 6432359258894505139 | 122 | 859861610134736704581 | 137 |
| 19297077776683515417 | 125 | 286620536711578901527 | 134 |
| 169755511609099148313 | 131 | 32581792113203141143 | 128 |
| 56585170536366382771 | 128 | 97745376339609423429 | 131 |

**Matched negative result.** All six complementary children survive exact scalar and residue maxima modulo 8,27,32,64,81,125,128. Each is below the magnitude gate for the [exact three-fifths shell](https://github.com/nazobayrak/Integer-Complexity/blob/12a28fd372223e1dc8906d8a3cdf01509b514022/integer-complexity/three-fifths-exact-inversion/README.md). Inversion below that gate must not be used to exclude them. The six budgets are sound exact recursion targets, not new closures. Other older proof imports and larger moduli are outside this audit. No change to the 20-root frontier.

## Replay
Save as replay.js and run node replay.js. Replaying the linked source packets proves the imported bounds; this code independently reproduces the scalar, shell-scope and seven modular comparisons.

```js
const B=147,P=[1n],E=[0n,1n];for(let i=1;i<=B;i++)P.push(3n*P.at(-1));for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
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
const pairs=[["4777405112427504602523","1157728653768639533",142],["1592468370809168200841","3473185961305918599",139],["6432359258894505139","859861610134736704581",122],["19297077776683515417","286620536711578901527",125],["169755511609099148313","32581792113203141143",131],["56585170536366382771","97745376339609423429",128]], ans=pairs.map(([d,y,l])=>({d,y,l,b:259-l,mods:[],shell:null}));const s={profileVisits:0,modeChecks:0,powerChecks:0};
for(const z of ans){const y=BigInt(z.y);z.shell=y>E[z.b]?'scalar':!gt(y,z.b)?'below':invert(y,z.b,s)?'member':'excluded';}
for(const m of [8,27,32,64,81,125,128]){
 const D=[[],Array(m).fill(0n)];D[1][1]=1n;
 for(let b=2;b<=Math.max(...ans.map(x=>x.b));b++){const row=D[b-1].slice();
  for(let i=1;i<=b-i;i++){const a=D[i],c=D[b-i];for(let u=0;u<m;u++)if(a[u])for(let v=0;v<m;v++){
   let j=(u+v)%m,n=a[u]+c[v];if(n>row[j])row[j]=n;j=u*v%m;n=a[u]*c[v];if(n>row[j])row[j]=n;
  }}D.push(row);
 }
 for(const z of ans){const y=BigInt(z.y),v=D[z.b][Number(y%BigInt(m))];if(y>v)z.mods.push([m,String(v)]);}
}
console.log(JSON.stringify(ans));
```
