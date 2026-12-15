"use strict";
const assert=require("node:assert/strict");
const B=232,pow=[1n],E=[0n,1n],F=[[],[1n]];
for(let i=1;i<=B;i++)pow.push(pow.at(-1)*3n);
for(let b=2;b<=B;b++)E.push(b%3===0?pow[b/3]:b%3===1?4n*pow[(b-4)/3]:2n*pow[(b-2)/3]);
for(let b=2;b<=18;b++){const Z=new Set();for(let i=1;i<=b-i;i++)for(const x of F[i])for(const y of F[b-i]){Z.add(x+y);Z.add(x*y);} F[b]=[...Z];}
const desc=(a,b)=>a>b?-1:a<b?1:0;
function liveLeading(b,a,d) {
 const k=Math.floor(b/3);
 const fam=b%3===0?[[2,k-1]]:b%3===2?[[4,k-1]]:[[1,k],[8,k-2]];
 return fam.filter(([c,t])=>t>=0&&BigInt(c)*pow[t]*d>=a*E[b]);
}

const mods=[8,9,13,24,72,100];
function period(m){
 let a=0,q=m;while(q%3===0){q/=3;a++;}
 let p=1,n=3%q;
 if(q>1)while(n!==1){n=n*3%q;p++;}
 return [a,p];
}
function profile(b,a,d,m){
 const [alpha,p]=period(m),D=Array(m).fill(0),L=Array(m).fill(0),mb=BigInt(m),sig=[];
 for(const [c,t] of liveLeading(b,a,d)){
  const W=BigInt(c)*pow[t];
  for(let f=1;f<=c;f++)if(c%f===0){
   const residue=r=>Number((W+BigInt(f)*pow[r])%mb);
   for(let r=0;r<alpha&&r<=t-2;r++)D[residue(r)]++;
   for(let j=0;j<p;j++){
    const r=alpha+j,Lr=residue(r);L[Lr]++;
    if(r<=t-2)D[Lr]+=1+Math.floor((t-2-r)/p);
   }
   sig.push([c,t,f]);
  }
 }
 return [D,L,p,sig];
}
const results=[];
for(const [a,d] of [[61n,100n],[2n,3n],[7n,10n],[3n,4n],[4n,5n]]){
 const X=[[],[1n]], stats=mods.map(m=>({m,p:period(m)[1],cells:0,verifiedFamilyValues:0,zeroSlopeCells:0,nonemptyZeroSlope:0,maxResidual:0,maxInterceptTimesPeriod:0}));
 for(let b=2;b<=B;b++){
  const high=n=>d*n>a*E[b],Z=new Set();
  if(b<=18)for(const n of F[b]){if(high(n))Z.add(n);}
  else for(let i=1;i<=b-i;i++){
   const j=b-i;
   if(high(E[i]+E[j])){
    assert.equal(i,1);
    assert.ok(a*E[b]-d>=a*E[j]);
    for(const y of X[j]){if(!high(y+1n))break;Z.add(y+1n);}
   }
   for(const x of X[i]){if(!high(x*E[j]))break;for(const y of X[j]){const n=x*y;if(!high(n))break;Z.add(n);}}
  }
  X[b]=[...Z].sort(desc);
  if(b<27)continue;
  const K=Math.floor(b/3);
  for(let i=0;i<mods.length;i++){
   const m=mods[i],mb=BigInt(m),v=stats[i],[P,L,p,S]=profile(b,a,d,m),direct=Array(m).fill(0),actual=Array(m).fill(0),keys=new Set();
   for(const [c,t,f] of S)for(let r=0;r<=t-2;r++){
    const N=BigInt(c)*pow[t]+BigInt(f)*pow[r];assert.ok(Z.has(N)&&!keys.has(N));keys.add(N);direct[Number(N%mb)]++;
   }
   for(const N of Z)actual[Number(N%mb)]++;
   assert.deepEqual(direct,P);
   for(let r=0;r<m;r++){
    assert.ok(actual[r]>=P[r]);v.cells++;v.verifiedFamilyValues+=P[r];
    if(!L[r]){v.zeroSlopeCells++;if(actual[r])v.nonemptyZeroSlope++;}
    v.maxResidual=Math.max(v.maxResidual,actual[r]-P[r]);
    v.maxInterceptTimesPeriod=Math.max(v.maxInterceptTimesPeriod,Math.abs(p*actual[r]-K*L[r]));
   }
  }
 }
 results.push({threshold:a+"/"+d,B,stats});
}
const ex=[];
for(const m of [8,9,13]){
 const p=period(m)[1];
 for(let s=0;s<3;s++){
  const rows=[];
  for(let j=0;j<p;j++){const K=20*p+j;const [,L]=profile(3*K+s,2n,3n,m);rows.push(L);}
  ex.push({m,s,p,strictTwoThirdsNumerators:rows});
 }
}
console.log(JSON.stringify({results,examples:ex},null,2));
