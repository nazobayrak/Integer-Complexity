'use strict';
const assert=require('node:assert/strict');
const N=3n**200n-2n**200n,p=Array.from({length:199},(_,i)=>3n**BigInt(i));
const C=[0,1];for(let n=2;n<=45;n++){C[n]=n;for(let j=1;j*2<=n;j++)C[n]=Math.min(C[n],C[j]+C[n-j]);for(let j=2;j*j<=n;j++)if(n%j===0)C[n]=Math.min(C[n],C[j]+C[n/j]);}
const T=Array.from({length:44},(_,i)=>i+2).filter(n=>n!==3&&!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(a=>n%a===0&&C[a]+C[n/a]===C[n]));
assert.equal(T[6],19);assert.equal(C[19],9);
const rooms=[Math.floor((608-8-3*C[2])/3),Math.floor((608-7-3*C[2]-C[19])/3)];
assert.deepEqual(rooms,[198,195]);
for(const room of rooms){let count=0,h=[];for(let u=0;u<=room;u++)for(let v=0;v<=room-u;v++){if(1n+p[v]<=45n)continue;count++;const f=1n+p[u]*(1n+p[v]);if(N%f===0n)h.push([u,v,String(f)]);}assert.deepEqual(h,[[1,7,'6565']]);assert.notEqual(N%(6565n**2n),0n);assert.equal(count,room===198?19110:18528);console.log({room,count,h});}
for(const b of [152,76,2]){let count=0,h=[];for(let v=4;v<=195;v++)for(let w=v;w<=195-v;w++){const t=(1n+p[v])*(1n+p[w]);for(let u=0;u<=195-v-w;u++){count++;const f=1n+BigInt(b)*p[u]*t;if(N%f===0n)h.push([u,v,w,String(f)]);}}assert.equal(count,567055);assert.deepEqual(h,[]);console.log({b,count,h});}
