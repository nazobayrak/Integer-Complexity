"use strict";
const assert=require("node:assert/strict");
const gcd=(a,b)=>b?gcd(b,a%b):a;
function compile(C,cnt){
 if(!C.length)return b=>b<0?null:0;
 const g=C.reduce(gcd,0),w=[...new Set(C.map(a=>a/g))].sort((a,b)=>a-b),m=w[0];
 const D=Array(m).fill(Infinity),done=Array(m).fill(false);D[0]=0;
 for(let i=0;i<m;i++){
  let v=-1;
  for(let j=0;j<m;j++){cnt.minComparisons++;if(!done[j]&&(v<0||D[j]<D[v]))v=j;}
  assert.ok(v>=0&&D[v]<Infinity);done[v]=true;
  for(const a of w){const r=(v+a)%m;if(D[v]+a<D[r])D[r]=D[v]+a;cnt.relax++;}
 }
 return b=>{
  if(b<0)return null;
  const n=Math.floor(b/g);let best=0;
  for(let r=0;r<m;r++){
   cnt.probes++;
   if(D[r]<=n)best=Math.max(best,n-((n-r)%m));
  }
  return best*g;
 };
}
let seed=32524;
const rnd=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>13)%n;};
const ct={families:0,queries:0,strictVsGcd:0,relax:0,probes:0,minComparisons:0};
function test(C){
 const top=240,p=compile(C,ct),S=Array(top+1).fill(false);S[0]=true;
 for(let b=0;b<=top;b++){if(S[b])for(const c of C)if(b+c<=top)S[b+c]=true;}
 let oracle=0;
 for(let b=0;b<=top;b++){
  if(S[b])oracle=b;
  assert.equal(oracle,p(b));
  if(C.length&&oracle<b-b%C.reduce(gcd,0))ct.strictVsGcd++;
  ct.queries++;
 }
 ct.families++;
}
for(const C of [[],[6],[6,10],[12,18,30],[18,24,42],[3,6,8,15],[12,18,21,33]])test(C);
for(let i=0;i<500;i++){const g=1+rnd(5),w=Array.from({length:1+rnd(6)},()=>g*(1+rnd(17)));test(w);}
assert.equal(compile([6,10],ct)(14),12);
assert.equal(compile([6],ct)(3),0); // two occurrences of one shared exponent, each charged 3.
let placement={};
if(process.argv[2]){
 const j=JSON.parse(require("node:fs").readFileSync(process.argv[2],"utf8"));
 const before=j.runs.find(x=>x.cap===608).rows,after=j.runs.find(x=>x.cap===607).rows;
 assert.equal(j.fixed,22);assert.equal(j.effective,607);assert.equal(before.length,128);assert.equal(after.length,128);
 const capHist={},seen=new Set(),compare=()=>({relax:0,probes:0,minComparisons:0});
 const find=compile([6],compare());
 let effective=0;
 for(const phase of before){
  assert.equal(phase.low.length,7);
  const b=j.fixed+3*phase.low.reduce((a,b)=>a+b,0);
  const exact=b+find(608-b);capHist[exact]=(capHist[exact]??0)+1;
  seen.add(phase.low.map(e=>e%2).join(''));
  const v=after.find(x=>x.mask===phase.mask);
  assert.deepEqual(v.low,phase.low);
  const [N,D]=v.best.map(BigInt);
  assert.ok(N<BigInt(j.N)*D&&!phase.excl&&v.excl);
  effective=Math.max(effective,exact);
 }
 assert.equal(seen.size,128);assert.equal(effective,607);assert.deepEqual(capHist,{604:64,607:64});
 placement={phases:seen.size,capHist,certifiedByExisting607Replay:128,extraExclusionsBeyondExistingReplay:0};
}
console.log(JSON.stringify({ct,placement},null,2));
