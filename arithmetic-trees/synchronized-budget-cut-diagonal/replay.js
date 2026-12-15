'use strict';
const assert=(x,m='assert')=>{if(!x)throw Error(m)};
const choose=(n,k)=>{let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return x;};
function tuples(k,K){
 const out=[], a=[];
 function f(i,left){
  if(i===k){out.push(a.slice());return;}
  for(let h=0;h<=left;h++){a[i]=h;f(i+1,left-h);}
 }f(0,K);return out;
}
function rank(A,p){
 const mod=x=>(x%p+p)%p, W=A.map(r=>r.map(mod));
 let d=0;
 for(let j=0;j<W[0].length&&d<W.length;j++){
  let i=d;while(i<W.length&&!W[i][j])i++;
  if(i===W.length)continue;
  [W[i],W[d]]=[W[d],W[i]];
  let inv=1;while(mod(inv*W[d][j])!==1)inv++;
  for(let c=j;c<W[0].length;c++)W[d][c]=mod(W[d][c]*inv);
  for(let u=d+1;u<W.length;u++){
   const c=W[u][j];if(!c)continue;
   for(let k=j;k<W[0].length;k++)W[u][k]=mod(W[u][k]-c*W[d][k]);
  }
  d++;
 }return d;
}
let boxes=0, ordered=0, falseResiduePairs=0, distinctTargets=0;
for(const [m,p,a] of [[8,2,0],[18,1,2],[40,4,0]])for(let k=1;k<=4;k++)for(let K=0;K<=6;K++){
 const states=tuples(k,K),N=choose(K+k,k),M=BigInt(m);
 assert(states.length===N);
 const A=3n**BigInt(a+p*K+1), B=A**BigInt(k);
 const es=states.map(z=>z.map(t=>3n**BigInt(a+p*t)));
 const U=es.map(v=>v.reduce((x,b,i)=>x+b*A**BigInt(i),0n));
 const good=new Set(), seen=new Set();
 for(const v of es)assert(v.every(x=>x%M===es[0][0]%M));
 for(const x of U){assert(x<B);good.add(String(x+B*x));}
 for(const x of U)for(const y of U){
  const z=x+B*y;
  const key=String(z);
  assert(z%B===x&&z/B===y&&good.has(key)===(x===y)&&!seen.has(key));
  seen.add(key);ordered++;if(x!==y)falseResiduePairs++;
 }
 distinctTargets+=N;
 boxes++;
}
let matrices=0,sharp=0;
for(const p of [3,5,7])for(const d of [1,2,3,5,7])for(const n of [2,4,9,16])for(let seed=0;seed<11;seed++){
 if(d%p===0)continue;
 const k=seed%(n+1), R=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{
  if(seed%2===0)return i===j&&i<k?d:0;
  return ((i*37+j*19+seed*13)%23===0)?((i+j)%5-2):0;
 }));
 const Z=R.map((row,i)=>row.map((v,j)=>d*Number(i===j)-v-d*p*((i+2*j+seed)%5-2)));
 const energy=R.flat().reduce((t,x)=>t+x*x,0);
 const r=rank(Z,p);assert(r>=n-energy);matrices++;
 if(seed%2===0){assert(r===n-k);sharp++;}
}
// Denominator counterexamples: G=(d-1)I/d is divisible by p in Z_(p),
// norm error is 1/d, and Z=0. This attains the normalized bound 0 at denominator d.
const counter=[];
for(const p of [3,5,7])for(const d of [p+1,p*p+1,p**4+1]){
 assert((d-1)%p===0&&d%p===1);counter.push({p,d,relativeError:'1/'+d,rank:0});
}
console.log(JSON.stringify({boxes,ordered,distinctTargets,falseResiduePairs,matrices,sharp,counter},null,2));
