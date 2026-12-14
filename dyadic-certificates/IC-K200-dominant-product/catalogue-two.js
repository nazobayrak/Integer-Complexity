'use strict';
const fs=require('fs'),assert=require('assert/strict'),pow3=[1n];for(let i=1;i<=410;i++)pow3.push(3n*pow3[i-1]);
const range=x=>Array.from({length:x+1},(_,i)=>i);
const ispow=new Map(pow3.map((x,j)=>[x,j]));
function make(){
 const T=new Map();
 const addLinear=(coef,b)=>{const k=[1,...coef,0,0].join();if(!T.has(k)||T.get(k).b>b)T.set(k,{tag:1,coef,b,minX:0,minY:0});};
 const add=(tag,coef,b,minX=0,minY=0)=>{
  if(tag===1){const [a,q,d]=coef;coef=[1n,a*q*pow3[minX],a*d];minY=0;return addLinear(coef,b+3*minX);}
  const k=[tag,...coef,minX,minY].join();
  if(!T.has(k)||T.get(k).b>b)T.set(k,{tag,coef,b,minX,minY});
 };
 for(const u of range(18))for(const v of range(3))for(const w of range(2)){
  const b=2*u+5*v+6*w, n=2n**BigInt(u)*5n**BigInt(v)*7n**BigInt(w);
  const allow=h=>(3*b<=h||pow3[3*b-h]<=n**9n);
  if(!allow(6))continue;add(0,[n],b);
  for(const x of range(u))for(const y of range(v))for(const z of range(w)){
   const A=2n**BigInt(x)*5n**BigInt(y)*7n**BigInt(z), Q=n/A;
   for(const a of [1,2])if(allow(a===1?4:2))add(1,[A,Q,BigInt(a)],b+a,Q===1n?1:0);
   if(!allow(2))continue;
   for(const i of range(u-x))for(const j of range(v-y))for(const k of range(w-z)){
    const B=2n**BigInt(i)*5n**BigInt(j)*7n**BigInt(k),D=Q/B;
    add(2,[A,B,D],b+2,D===1n?1:0);add(3,[A,B,D],b+2,B===1n?1:0,D===1n?1:0);
   }
  }
 }
 return [...T.values()];
}
const start=process.hrtime.bigint(),T=make(),setup=Number(process.hrtime.bigint()-start)/1e6;
const distribution=[0,1,2,3].map(t=>T.filter(x=>x.tag===t).length);
assert.deepEqual([distribution[0],distribution[1],distribution[2]+distribution[3]],[71,231,174]);
function decide(n,b){
 if(n===1n)return b>=1;if(b<1)return false;
 for(const {tag,coef, b:c,minX,minY} of T){
  const [A,B,D]=coef,D2=n/A;if(n%A)continue;
  for(let k=0,Z=D2;c+3*k<=b;k++,Z/=3n){
   const h=Math.floor((b-c)/3)-k;
   if(tag===0&&Z===1n)return true;
   if(tag===1&&Z>D&&(Z-D)%B===0n){const ix=ispow.get((Z-D)/B);if(ix!==undefined&&ix>=minX&&ix<=h)return true;}
   if(tag>=2){for(let i=minX;i+minY<=h;i++){
    let y;
    if(tag===2){const X=B*(D*pow3[i]+1n);if(Z>1n&&(Z-1n)%X===0n)y=ispow.get((Z-1n)/X);}
    else {const X=B*pow3[i]+1n;if(Z%X===0n&&Z/X>1n&&(Z/X-1n)%D===0n)y=ispow.get((Z/X-1n)/D);}
    if(y!==undefined&&y>=minY&&i+y<=h)return true;
   }}
   if(Z%3n)break;
  }
 }
 return false;
}
const C=[0,1];for(let i=2;i<=3500;i++){let c=i;for(let a=1;2*a<=i;a++)c=Math.min(c,C[a]+C[i-a]);for(let a=2;a*a<=i;a++)if(i%a===0)c=Math.min(c,C[a]+C[i/a]);C[i]=c;}
let small=0;
for(let n=1;n<=3500;n++){const x=BigInt(n);let b=C[n];if(b<2||pow3[b-2]<=x**3n){assert(decide(x,b));assert(!decide(x,b-1));small++;}else{b=2;while(pow3[b-1]<=x**3n)b++;assert(!decide(x,b));}}
const gone=new Map(JSON.parse(fs.readFileSync('rank-two-results.json')).rows.map(([k,_,cuts])=>[k,new Set(cuts.map(([a])=>a))]));
const data=JSON.parse(fs.readFileSync('root-matrix-large.json')).items, fit=[];let checks=0;
const t0=process.hrtime.bigint();
for(const {k,large} of data){const n=2n**BigInt(k);for(const a of large){if(gone.get(k)?.has(a))continue;const x=n-BigInt(a),b=2*k-1-C[a];if(pow3[b-2]>=x**3n)continue;checks++;fit.push({k,a,b,construction:decide(x,b)});}}
const query=Number(process.hrtime.bigint()-t0)/1e6;
console.error(JSON.stringify({setup,query}));
console.log(JSON.stringify({distribution,small,checks,fit}));
