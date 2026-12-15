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
function countOne(b,a,d,Z){
 const k=Math.floor(b/3),S=new Set(), lead=liveLeading(b,a,d);
 let introduced=0, slope=0;
 for(const [c,t] of lead){
  for(let f=1;f<=c;f++)if(c%f===0){
   slope++;
   for(let r=0;r<=t-2;r++){
    const n=BigInt(c)*pow[t]+BigInt(f)*pow[r];
    assert.ok(d*n>a*E[b]&&Z.has(n));
    S.add(n);introduced++;
   }
  }
 }
 assert.equal(S.size,introduced);
 return [S.size,slope,Z.size-slope*k];
}
const results=[];
for(const [a,d] of [[61n,100n],[2n,3n],[7n,10n],[3n,4n],[4n,5n]]){
 const X=[[],[1n]],diff=Array.from({length:3},()=>new Map());let shells=0,families=0,worked=0;
 for(let b=2;b<=B;b++){
  const high=n=>d*n>a*E[b], Z=new Set();
  if(b<=18)for(const n of F[b]){if(high(n))Z.add(n);}
  else
   for(let i=1;i<=b-i;i++){
    const j=b-i;
    if(high(E[i]+E[j])){
     assert.equal(i,1);
     assert.ok(a*E[b]-d>=a*E[j]);
     for(const y of X[j]){if(!high(y+1n))break;Z.add(y+1n);}
    }
    for(const x of X[i]){if(!high(x*E[j]))break;
     for(const y of X[j]){const n=x*y;if(!high(n))break;Z.add(n);}
    }
   }
  X[b]=[...Z].sort(desc);
  if(b>=27){
   const [k,s,e]=countOne(b,a,d,Z);families+=k;shells+=Z.size;worked++;
   if(b>=51)diff[b%3].set(e,(diff[b%3].get(e)??0)+1);
  }
 }
 results.push({fraction:a+"/"+d,horizon:B,matchedBudgets:worked,shells,families,lateOffsets:diff.map(x=>[...x])});
}
console.log(JSON.stringify(results,null,2));
