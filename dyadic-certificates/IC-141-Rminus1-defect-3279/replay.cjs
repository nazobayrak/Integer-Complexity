'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const h=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
const priorCode=fs.readFileSync('previous.cjs','utf8'),cut=priorCode.indexOf('const before=base.reduce');
assert(cut>0);
const {C,T,N,B,base,pairs,nums,memo,pp,less,cost12,upper228,rays,split3}=Function('require',priorCode.slice(0,cut)+';return {C,T,N,B,base,pairs,nums,memo,pp,less,cost12,upper228,rays,split3};')(require);
const prev=JSON.parse(fs.readFileSync('previous.json','utf8'));
assert(7n**3000n>2n**3000n*pp(3279)); // 3 log_3(7/2) > 3.279
assert(8193n**3000n<8187n**3000n*pp(721)); // 4 - 3 log_3(8193/8187) > 3.279
assert(8193n**3000n<8192n**3000n*3n); // 1 - 3 log_3(8193/8192) > .999
const ratioCache=new Map;
function quick(n,k,d,num){
 const j=Math.floor(k/3),r=k%3,e=d*r-num,S=1000000000n,key=[d,num,r].join(':');
 if(!ratioCache.has(key)){
  const s=S**BigInt(3*d), left=e>=0?s*pp(e):s,right=e>=0?1n:pp(-e);
  let a=0n,b=3n*S+1n;
  while(a+1n<b){const m=(a+b)/2n;if(right*m**BigInt(3*d)<=left)a=m;else b=m;}
  assert(right*a**BigInt(3*d)<=left&&right*b**BigInt(3*d)>left);
  ratioCache.set(key,[a,b]);
 }
 const [a,b]=ratioCache.get(key),z=n*S,t=pp(j);
 if(z<=a*t)return false;
 if(z>=b*t)return true;
 return less(n,k,d,num);
}
const oldMemo=new Map();
function old(n){if(!oldMemo.has(n))oldMemo.set(n,upper228(n,x=>memo.get(x),nums));return oldMemo.get(n);}
const before=[];
for(const [id,lo,hi] of base){
 const [a,b]=pairs.get(id);
 const ok=[];
 for(let k=lo;k<=hi;k++){
  const t=B-k;
  if(quick(a,k,25,57)&&old(a)>k || quick(b,t,25,57)&&old(b)>t)continue;
  ok.push(k);
 }
 if(ok.length){assert.equal(ok.length,ok.at(-1)-ok[0]+1);before.push([id,ok[0],ok.at(-1)]);}
}
assert.equal(h(before),prev.wide.after.hash);

const allFactors=[2n,5n,13n,23n,67n,89n,397n,683n,2113n,20857n,312709n,599479n,4327489n];
const smallPrime=[];
for(let x=2;x<=T;x++)if(smallPrime.every(p=>p*p>x||x%p))smallPrime.push(x);
const smallB=smallPrime.map(BigInt), primorial=smallB.reduce((x,p)=>x*p,1n);
function gcd(a,b){while(b){const r=a%b;a=b;b=r;}return a;}
function factor(n,primes){
 let x=n;const fs=[];
 for(const p of primes){
  if(x===1n)break;
  let e=0;while(x%p===0n){x/=p;e++;}
  if(e)fs.push([p,e]);
 }
 assert.equal(x,1n);return fs;
}
function divs(f){
 let ds=[1n];for(const [p,e] of f)ds=ds.flatMap(x=>Array.from({length:e+1},(_,i)=>x*p**BigInt(i)));
 return ds.sort((a,b)=>a<b?-1:a>b?1:0);
}
const fact=factor(N,allFactors);
assert.equal(divs(fact).length,nums.length);assert.deepEqual(divs(fact),nums);
function exactSmooth(n){
 if(n<=BigInt(T))return C[Number(n)];
 for(let r=n;r>1n;){const d=gcd(r,primorial);if(d===1n)return Infinity;r/=d;}
 const D=divs(factor(n,smallB)),short=D.filter(x=>x>1n&&x<=BigInt(T)), M=new Map([[1n,0]]);
 for(const z of D.slice(1)){
  let b=z<=BigInt(T)?C[Number(z)]:Infinity;
  if(z>BigInt(T))for(const a of short)if(z%a===0n)b=Math.min(b,C[Number(a)]+M.get(z/a));
  M.set(z,b);
 }
 return M.get(n);
}
const put=(m,n,k)=>m.set(n,Math.min(k,m.get(n)??Infinity)),coef=new Map(rays);
for(let a=0;a<=2;a++)for(let b=0;a+b<=2;b++)for(let j=1;;j++){
 const z=2n**BigInt(a)*(1n+2n**BigInt(b)*pp(j));if(z>N)break;
 put(coef,z,2*(a+b)+3*j+1);
}
const coeff=[...coef].filter(([z,k])=>quick(z,k,1000,1281)).sort((a,b)=>a[0]<b[0]?-1:1);
const cache12=new Map(),cache228=new Map(),cache3279=new Map();
function low12(n){if(!cache12.has(n)){
 const k=cost12(n);cache12.set(n,Number.isFinite(k)&&quick(n,k,1000,1281)?k:Infinity);
 }return cache12.get(n);}
function nofactor228(n){
 if(n<=BigInt(T))return C[Number(n)];
 if(cache228.has(n))return cache228.get(n);
 let v=exactSmooth(n);
 const [q,e]=split3(n);
 for(const [a,k] of coeff){
  if(a>q)break;if(q%a)continue;
  for(let j=0;j<=e;j++){
   const W=a*pp(j),F=n/W;
   if(F<=BigInt(T))break;
   const g=k+3*j;
   v=Math.min(v,g+low12(F),g+1+low12(F-1n),g+2+low12(F-2n));
  }
 }
 cache228.set(n,v);return v;
}
function cap228(n){
 const t=nofactor228(n);
 return Number.isFinite(t)&&quick(n,t,25,57)?t:Infinity;
}
function upper3279(n,small,divisors){
 if(n<=BigInt(T))return C[Number(n)];
 let best=small;
 for(const W of divisors){
  if(W*BigInt(T+1)>n)break;
  assert.equal(n%W,0n);const F=n/W,w=W===1n?0:cap228(W);
  if(!Number.isFinite(w))continue;
  for(const a of [1n,2n,3n])best=Math.min(best,w+Number(a)+cap228(F-a));
 }
 return best;
}
const directMatched=[];
for(const [n,r] of oldMemo){const o=nofactor228(n);assert.equal(o,r);directMatched.push([String(n),r]);}
let dp=0,above=0,div3=0;
for(let i=2;i<C.length;i++){
 const n=BigInt(i),k=C[i];if(!quick(n,k,1000,3279))continue;
 const D=[1n,n];if(i>T)for(let d=2;d*d<=i;d++)if(i%d===0){D.push(BigInt(d));if(d*d!==i)D.push(BigInt(i/d));}D.sort((a,b)=>a<b?-1:a>b?1:0);
 assert.equal(upper3279(n,i>T?exactSmooth(n):k,D),k);
 assert.equal(quick(n,k,1000,3279),less(n,k,1000,3279));
 dp++;above+=+(i>T);div3+=+(i%3===0);
}
function expanded(n){if(!cache3279.has(n))cache3279.set(n,upper3279(n,memo.get(n),divs(factor(n,allFactors))));return cache3279.get(n);}
const after=[],rejected=[],closed=[],positives=[],newDetails=[];
let applicable=0,exA=0,exB=0,both=0;
for(const [id,lo,hi] of before){
 const [a,b]=pairs.get(id),ok=[];
 for(let k=lo;k<=hi;k++){
  const t=B-k,p=quick(a,k,1000,3279),q=quick(b,t,1000,3279);
  if(p||q)applicable++;
  const r=p&&expanded(a)>k,s=q&&expanded(b)>t;
  if(r)exA++;if(s)exB++;if(r&&s)both++;
  if(r||s){
   rejected.push(id+':'+k);
   if(newDetails.length<14)newDetails.push([id,k,r?[String(a),k,expanded(a)]:null,s?[String(b),t,expanded(b)]:null]);
  }else{ok.push(k);if(p||q)positives.push(id+':'+k);}
 }
 if(!ok.length)closed.push(id);
 else{assert.equal(ok.length,ok.at(-1)-ok[0]+1);after.push([id,ok[0],ok.at(-1)]);}
}
const sum=A=>A.reduce((x,[_,l,r])=>x+r-l+1,0);
assert.equal(sum(before)-sum(after),rejected.length);
console.log(JSON.stringify({previousHash:h(before),before:{roots:before.length,alloc:sum(before)},after:{roots:after.length,alloc:sum(after),hash:h(after),edges:after.filter(r=>r[0]==='2'||r[0]==='4')},rejected:rejected.length,applicable,positive:positives.length,left:exA,right:exB,both,closed,targets3279:cache3279.size,targetsHelper228:cache228.size,targetsHelper12:cache12.size,dp:{dp,above,div3},matched228:{count:directMatched.length,hash:h(directMatched)},rejectedHash:h(rejected),first:newDetails},null,2));
