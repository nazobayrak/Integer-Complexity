# Weighted-phase maxima have an injective sub-sum box

This strengthens the [pair conflict filter](https://github.com/nazobayrak/Integer-Complexity/blob/b042de5501c762410fa64cbb736db8e209ccbdfd/arithmetic-trees/weighted-phase-conflict-filter/README.md) for a positive polynomial with fixed affine exponent phases, positive period charges c, integer increments u≥0, and single upper budget c·u≤B. There are no individual upper caps. A maximum chosen to maximize Σu_i² among ties has the following property: the sum map a↦c·a is injective on all lattice points 0≤a≤u.

If a≠b in this box collide, put v=a−b. Both u+v and u−v remain nonnegative and have unchanged cost. The boundary phases remain fixed because the changes are in whole periods. As a positive sum of exponentials on this line, the objective is convex, so both endpoints must be maximizers. One has strictly larger squared norm, contradiction. In particular Π(u_i+1)≤c·u+1≤B+1. Testing the injectivity by shifting a bitset detects any duplicate bounded subset sum, not merely pairwise clashes. Example: c=(2,3,5), u=(1,1,1) passes each pair exchange check but fails because 2+3=5. The bitset test combines the old mask at all shifts j c_i for 0≤j≤u_i; an intersection proves a collision. This checks one synchronized exact phase and preserves a maximum, not every optimal allocation or every target witness.

## Replay

Save as replay.js and run node replay.js. On the same 901 weighted benchmark queries, the matched pair filter leaves 12,274 distinct candidates; 1,196 further cuts leave 11,078. All maxima match exhaustive enumeration. The extra filter executes 71,456 BigInt shifts; bit length grows with budget. The replay still evaluates the old candidates for comparison; these counts alone do not show runtime gain or a new root exclusion.

```js
function unique(c,u,s){
 let t=1n;
 for(let i=0;i<c.length;i++)if(u[i]){
  let next=t;
  for(let k=1;k<=u[i];k++){
   const z=t<<BigInt(c[i]*k);s.shifts++;
   if((z&next)!==0n)return false;
   next|=z;
  }
  t=next;
 }
 return true;
}
if(unique([2,3,5],[1,1,1],{shifts:0}))throw Error('three-way control');
let seed=538123;
const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0, (seed>>>8)%n);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const prod=(a,b)=>['*',a,b], sum=(a,b)=>['+',a,b];
function val(f,b){if(typeof f==='number')return b[f];if(typeof f==='bigint')return f;const a=val(f[1],b),c=val(f[2],b);return f[0]==='+'?a+c:a*c}
const arrays=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const count={cases:0,windows:0,brute:0,anchorsRaw:0,anchorsDistinct:0,screenedRaw:0,screenedDistinct:0,shifts:0,collisionCulls:0,injectiveDistinct:0,conflicts:0,compares:0,unweightedControl:""};
function compare(f,p,w,base,B){
 const d=w.map((x,i)=>x*p[i]),n=d.length,idx=arrays(n,i=>i);
 const bound=d.map((x,i)=>idx.filter(j=>j!==i).reduce((m,j)=>Math.max(m,d[j]/gcd(x,d[j])),1));
 const v=idx.map(i=>arrays(1+Math.floor(B/d[i]),t=>3n**BigInt(base[i]+p[i]*t)));
 const carry=Array(n).fill(0);const evalv=()=>val(f,carry.map((x,i)=>v[i][x]));
 let all=0n,best=0n,screened=0n,inj=0n;
 function slow(i,left){if(i===n){count.brute++;const y=evalv();if(y>all)all=y;return;}for(let j=0;j*d[i]<=left;j++){carry[i]=j;slow(i+1,left-j*d[i]);}}
 const seen=new Set();
 function fast(i,left,k){
  if(i===n){carry[k]=Math.floor(left/d[k]);count.anchorsRaw++;const K=String(carry);
   if(!seen.has(K)){seen.add(K);count.anchorsDistinct++;const y=evalv();if(y>best)best=y;}return;
  }
  if(i===k)return fast(i+1,left,k);
  for(let j=0;j<bound[i]&&j*d[i]<=left;j++){carry[i]=j;fast(i+1,left-j*d[i],k);}
 }
 slow(0,B);idx.forEach(k=>fast(0,B,k));
 const limits=d.map((x,i)=>idx.map(j=>d[j]/gcd(x,d[j])));
 const short=new Set();
 function pair(i,j){count.compares++;return carry[i]>=limits[i][j]&&carry[j]>=limits[j][i];}
 function faster(i,left,k){
  if(i===n){
   carry[k]=Math.floor(left/d[k]);
   if(idx.some(j=>j!==k&&pair(k,j))){count.conflicts++;return;}
   count.screenedRaw++;const K=String(carry);
   if(!short.has(K)){short.add(K);count.screenedDistinct++;const y=evalv();if(y>screened)screened=y;if(unique(d,carry,count)){count.injectiveDistinct++;if(y>inj)inj=y;}else count.collisionCulls++;}return;
  }
  if(i===k)return faster(i+1,left,k);
  for(let j=0;j<bound[i]&&j*d[i]<=left;j++){
   carry[i]=j;
   if(idx.some(t=>t<i&&t!==k&&pair(i,t))){count.conflicts++;continue;}
   faster(i+1,left-j*d[i],k);
  }
 }
 idx.forEach(k=>faster(0,B,k));if(screened!==all||inj!==all)throw Error('packing mismatch');
 if(all!==best)throw Error('mismatch');
 count.windows++;return best;
}
const ctrl=prod(prod(0,0),prod(1,prod(1,1)));
if(compare(ctrl,[1,1],[2,3],[0,0],5)!==243n)throw Error('mixed vertex expected');
const anchorOnly=[val(ctrl,[9n,1n]),val(ctrl,[1n,3n])];
if(anchorOnly[0]!==81n||anchorOnly[1]!==27n)throw Error('control');
count.unweightedControl="243>81";
for(let q=0;q<180;q++){
 const n=2+rand(3), p=arrays(n,()=>1+rand(3)),w=arrays(n,()=>1+rand(4)),base=arrays(n,()=>rand(4));
 const factors=w.map((x,i)=>arrays(x,()=>i).reduce((g,j)=>prod(g,j),1n));
 let f=factors.reduce((g,x)=>rand(2)?sum(g,x):prod(g,x),1n);
 count.cases++;
 for(const B of [10,17,24,31,38])compare(f,p,w,base,B);
}
console.log(JSON.stringify(count));
```
