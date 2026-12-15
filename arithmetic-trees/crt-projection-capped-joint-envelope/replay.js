"use strict";
const assert=require("node:assert/strict");
const perf=()=>globalThis.performance?.now?.()??Date.now();
const G=(a,b)=>b?G(b,a%b):a;
function extend(m,B,aCap=null,bCap=null) {
 const D=[Array(m).fill(0n)], O=[[]], mx=[0n];
 const stat={candidates:0,adds:0,products:0,skipAdd:0,skipProduct:0,capRows:0,allSaturated:0,upperSlots:0};
 const g=Array.from({length:m},(_,i)=>G(i,m)),sum=Array(m*m),prod=Array(m*m),B1=aCap?.m,B2=bCap?.m;
 for(let j=0;j<m;j++)for(let k=0;k<m;k++){
  sum[j*m+k]=(j+k)%m;prod[j*m+k]=j*k%m;
 }
 for(let b=1;b<=B;b++){
  const R=D[b-1].slice();if(b===1)R[1]=1n;
  let C,free,full=b===1?true:false,live=null;
  if(aCap&&b>1){
   stat.capRows++;
   C=Array(m);free=new Uint8Array(m);live=0;
   for(let r=0;r<m;r++){
    const x=aCap.D[b][r%B1],y=bCap.D[b][r%B2];C[r]=x<y?x:y;
    assert.ok(R[r]<=C[r]);
    if(R[r]<C[r]){free[r]=1;live++;}
   }
   stat.upperSlots+=live;
  }
  function push(flag,r,z){
   if(z>R[r]){
    R[r]=z;
    if(free){
     assert.ok(z<=C[r]);
     if(z===C[r]){free[r]=0;live--;}
    }
   }
  }
  const low=R.reduce((u,v)=>u<v?u:v),minP={};
  for(let k=1;k<=m;k++)if(m%k===0){let z=R[0];for(let r=k;r<m;r+=k)if(R[r]<z)z=R[r];minP[k]=z;}
  if(!full)outer:for(let a=1;a<=b-a;a++){
   if(live===0){stat.allSaturated++;break;}
   const e=b-a,X=D[a],Y=D[e],canAdd=mx[a]+mx[e]>low;
   for(const j of O[a]){
    const x=X[j],s=canAdd?low-x:mx[e],p=minP[g[j]]/x,off=j*m;
    if(s>=mx[e]&&p>=mx[e])continue;
    for(const k of O[e]){
     const y=Y[k],as=y>s,ms=y>p,idx=off+k;
     if(!as&&!ms)break;
     stat.candidates++;
     if(as){const r=sum[idx];if(!free||free[r]){stat.adds++;push(1,r,x+y);}else stat.skipAdd++;}
     if(ms){const r=prod[idx];if(!free||free[r]){stat.products++;push(0,r,x*y);}else stat.skipProduct++;}
     if(live===0){stat.allSaturated++;break outer;}
    }
   }
  }
  O.push(R.map((_,r)=>r).filter(r=>R[r]).sort((x,y)=>R[x]>R[y]?-1:R[x]<R[y]?1:x-y));
  mx.push(R[O[b][0]]); D.push(R);
 }
 return {m,D,stat};
}
const c0=extend(72,7),c1=extend(8,7),c2=extend(9,7);
assert.equal(c0.D[7][1],1n);assert.equal(c1.D[7][1],9n);assert.equal(c2.D[7][1],10n);
const fixtures=[[8,9,140],[16,9,140],[8,27,140],[9,25,140],[16,27,120]],report=[];
for(const [a,b,B] of fixtures){
 const t=perf(),base=extend(a*b,B),s=perf(),pa=extend(a,B),pb=extend(b,B),mid=perf(),opt=extend(a*b,B,pa,pb),n=perf();
 let checks=0,strictCRTUpper=0;
 for(let z=0;z<=B;z++)for(let r=0;r<a*b;r++){
  assert.equal(base.D[z][r],opt.D[z][r]);checks++;
  if(base.D[z][r]<pa.D[z][r%a]&&base.D[z][r]<pb.D[z][r%b])strictCRTUpper++;
 }
 // Deterministic, lower-bound structural storage counts; rss is runtime-specific.
 report.push({a,b,B,checks,strictCRTUpper,base:base.stat,cap:opt.stat,projection:({candidates:pa.stat.candidates+pb.stat.candidates,adds:pa.stat.adds+pb.stat.adds,products:pa.stat.products+pb.stat.products}),extraProjectionCells:(a+b)*(B+1),transientCapEntries:a*b});
 const elapsed={a,b,B,baselineMs:Math.round(s-t),setupMs:Math.round(mid-s),cappedMs:Math.round(n-mid),peakRSS:typeof process==="undefined"?null:(process.resourceUsage?.().maxRSS??null)};
 if(typeof process!=="undefined"&&process.argv.includes("--timing"))console.error(JSON.stringify(elapsed));
}
console.log(JSON.stringify(report,null,2));
