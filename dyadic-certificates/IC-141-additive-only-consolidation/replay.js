"use strict";
const assert=require("node:assert/strict");
const P=[3n,7n,197n,1733n,4664509977443441n,165389807681234219n];
const mul=(a,b)=>a*b, N=P.reduce(mul,1n);
assert.equal(N,((2n**141n-1n)/7n-1n)/72n-2n);
const opens=[3n,7n,21n,1733n,12131n], mask=(1<<P.length)-1;
const out=Array.from({length:mask+1},(_,s)=>P.reduce((q,p,i)=>s>>i&1?q*p:q,1n));
function* partitions(s){
 if(!s){yield [];return;}
 const j=s&-s;
 for(let u=s;u;u=(u-1)&s)if(u&j)for(const rest of partitions(s^u))yield [u,...rest];
}
function roots(Q){
 const all=[];
 for(let i=1;i<1<<(Q.length-1);i++){
  const d=Q.reduce((x,v,j)=>x|(i>>j&1?v:0),0),p=out[d],q=N/p;
  all.push(p<q?p:q);
 }
 return all.sort((a,b)=>a<b?-1:a>b?1:0);
}
const S=12131,C=new Uint16Array(S+1),A=new Uint16Array(S+1);C[1]=1;
for(let n=2;n<=S;n++){
 let a=n,p=n;
 for(let i=1;i<=n-i;i++)a=Math.min(a,C[i]+C[n-i]);
 for(let d=2;d*d<=n;d++)if(n%d===0)p=Math.min(p,C[d]+C[n/d]);
 A[n]=a;C[n]=Math.min(a,p);
}
const counts=Array.from({length:7},()=>0),allowed=[],caps=new Map(),targetMap=new Map();
let tests=0;
for(const Q of partitions(mask)){
 counts[Q.length]++;
 if(Q.length<2)continue;
 const R=roots(Q);tests+=R.length;
 if(R.some(r=>!opens.includes(r)))continue;
 const V=Q.map(d=>out[d]).sort((a,b)=>a<b?-1:a>b?1:0);
 const big=V.pop();
 assert.ok(V.every(d=>d<=BigInt(S)));assert.ok(big>BigInt(S));
 const cost=V.map(d=>A[Number(d)]), cap=259-cost.reduce((a,b)=>a+b,0);
 caps.set(String(big),Math.max(caps.get(String(big))??0,cap));
 targetMap.set(String(big),String(N/big));
 allowed.push({small:V.map(String),additiveCost:cost,big:String(big),cap,rootIDs:R.map(String)});
}
assert.equal(counts.reduce((a,b)=>a+b,0),203);
assert.equal(tests,1012);
assert.equal(allowed.length,7);
assert.equal(allowed.filter(x=>x.small.length===2).length,2);
assert.equal(caps.size,5);
const obligations=Array.from(caps,([target,cap])=>({factor:targetMap.get(target),target,cap})).sort((a,b)=>Number(a.factor)-Number(b.factor));
console.log(JSON.stringify({counts,tests,small:opens.map(x=>[String(x),C[Number(x)],A[Number(x)]]),allowed,obligations},null,2));