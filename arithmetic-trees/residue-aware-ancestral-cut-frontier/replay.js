"use strict";
const assert=require("node:assert/strict");
const pow=k=>3n**BigInt(k);
const E=b=>b===1?1n:b%3===0?pow(b/3):b%3===1?4n*pow((b-4)/3):2n*pow((b-2)/3);
const cost=[0,1,2,3,4,5,5,6,6,6], mods=[8,9,72];
const lt=(x,y)=>x[0]*y[1]<y[0]*x[1],eq=(x,y)=>!lt(x,y)&&!lt(y,x),min=(x,y)=>!x||lt(y,x)?y:x;
let seed=817149;
const rand=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>11)%n};
function gen(n,s){
 if(!n){const x=1+rand(9);return ["c",x];}
 if(n>1&&rand(3)<2){const k=1+rand(n-1);return ["*",gen(k,s),gen(n-k,s)];}
 return ["+",gen(n-1,s),rand(s),1+rand(2),1+rand(9)];
}
function bind(T,lo,hi) {
 const [o,a,b,i,c]=T;
 if(o==="c")return {o,b:cost[a],low:BigInt(a),high:BigInt(a)};
 if(o==="*"){const L=bind(a,lo,hi),R=bind(b,lo,hi);return {o,L,R,b:L.b+R.b,low:L.low*R.low,high:L.high*R.high};}
 const L=bind(a,lo,hi),p=pow(lo[b]*i),q=pow(hi[b]*i),z=BigInt(c),v=L.low*p;
 if(p%72n!==q%72n)throw Error("nonconstant generator residue");
 return {o,L,p,q,z,a:cost[c],b:L.b+3*hi[b]*i+cost[c],low:v+z,high:L.high*q+z,lam:[v+z,v]};
}
const tests=[];
for(let i=0;i<256;i++){
 const s=2+rand(4),lo=Array.from({length:s},()=>rand(4)),hi=lo.map(x=>x>=2&&i%4===0&&rand(4)===0?x+2:x);
 const T=gen(4+rand(11),s);tests.push({T,lo,hi,V:bind(T,lo,hi)});
}
for(let i=0;i<80;i++){
 const lo=[1+rand(4),1+rand(4),rand(4)],hi=lo.slice();
 const T=gen(1+rand(5),lo.length);tests.push({T,lo,hi,V:bind(T,lo,hi)});
}
const B=Math.max(...tests.map(t=>t.V.b));
function table(m){
 const t=[[...Array(m)].fill(0n)], order=[[]], mx=[0n],G=(a,b)=>b?G(b,a%b):a;
 for(let b=1;b<=B;b++){
  const row=t[b-1].slice();if(b===1)row[1]=1n;
  let min=row.reduce((x,y)=>x<y?x:y), by=new Map();
  for(let d=1;d<=m;d++)if(m%d===0){let z=row[0];for(let i=d;i<m;i+=d)if(row[i]<z)z=row[i];by.set(d,z);}
  for(let a=1;a<=b-a;a++){
   const e=b-a,X=t[a],Y=t[e],canAdd=mx[a]+mx[e]>min;
   for(const j of order[a]){
    const x=X[j],s=canAdd?min-x:mx[e],p=by.get(G(j,m))/x;
    if(s>=mx[e]&&p>=mx[e])continue;
    for(const k of order[e]){
     const y=Y[k];
     if(y<=s&&y<=p)break;
     if(y>s){const w=x+y,r=(j+k)%m;if(w>row[r])row[r]=w;}
     if(y>p){const w=x*y,r=j*k%m;if(w>row[r])row[r]=w;}
    }
   }
  }
  t.push(row);order.push(row.map((_,j)=>j).filter(j=>row[j]>0n).sort((i,j)=>row[i]>row[j]?-1:row[i]<row[j]?1:0));
  mx.push(row[order[b][0]]);assert.equal(mx[b],E(b));
 }
 return t;
}
const D=new Map(mods.map(m=>[m,table(m)]));
for(const m of mods) {
 const U=[Array(m).fill(0n),Array(m).fill(0n)];U[1][1]=1n;
 for(let b=2;b<=Math.min(B,19);b++){
  const R=U[b-1].slice();
  for(let a=1;a<=b-a;a++)for(let j=0;j<m;j++)if(U[a][j])for(let k=0;k<m;k++)if(U[b-a][k]){
   const x=U[a][j],y=U[b-a][k];
   const r=(j+k)%m,p=(j*k)%m;
   if(x+y>R[r])R[r]=x+y;
   if(x*y>R[p])R[p]=x*y;
  }
  U[b]=R;for(let r=0;r<m;r++)assert.equal(R[r],D.get(m)[b][r]);
 }
}
const run={B,trees:0,uniformCells:0,explicitCuts:0,dpCandidates:0,paretoCandidates:0,statesFull:0,statesPareto:0,paretoDrops:0,strictVsScalar:0,strictVsScalarPlusUncut:0,jointStrictVsSeparate:0,fixedSlotSamples:0,firstStrict:null};
const md=(v,m)=>Number(v%BigInt(m));
function cuts(t,doDP,m,prune=false){
 const acc=new Map(),out=[];
 const put=(d,w,n,z)=>{
  if(!doDP){out.push([d,w,n,z]);return;}
  const k=m*d+w;run[prune?'paretoCandidates':'dpCandidates']++;
  if(!acc.has(k)||lt([n,z],acc.get(k).slice(2)))acc.set(k,[d,w,n,z]);
 }
 if(t.o==="c"||t.o==="+")put(0,md(t.low,m),1n,1n);
 if(t.o==="+")for(const [d,w,n,z] of cuts(t.L,doDP,m,prune))put(d+t.a,w*md(t.p,m)%m,n*t.lam[0],z*t.lam[1]);
 if(t.o==="*")for(const [d,w,n,z] of cuts(t.L,doDP,m,prune))for(const [e,v,p,q] of cuts(t.R,doDP,m,prune))put(d+e,w*v%m,n*p,z*q);
 if(!doDP)return out;
 const A=[...acc.values()];
 if(!prune){run.statesFull+=A.length;return A;}
 A.sort((u,v)=>u[1]-v[1]||v[0]-u[0]);
 const P=[],rBest=new Map();
 for(const z of A){
  const v=z.slice(2),r=z[1],old=rBest.get(r);
  if(!old||lt(v,old)){P.push(z);rBest.set(r,v);}else run.paretoDrops++;
 }
 run.statesPareto+=P.length;return P;
}
const grid=[1n,2n,3n,4n,5n,6n,7n,8n,9n].map(x=>[x,10n]);
const extra=grid.map(()=>0);
for(const {T,lo,hi,V:t} of tests){
 run.trees++;const uniform=hi.some((x,k)=>x!==lo[k]);if(uniform)run.uniformCells++;
 const full=cuts(t,false,72);
 run.explicitCuts+=full.length;
 for(let s=0;s<3;s++){
  const sample=lo.map((x,i)=>rand(2)?x:hi[i]);
  const W=bind(T,sample,sample);assert.equal(md(W.low,72),md(t.low,72));
  run.fixedSlotSamples++;
 }
 let scalar;
 for(const [d,w,n,z] of full)scalar=min(scalar,[n*E(t.b-d),z]);
 let uncut=scalar,separate,joint;
 for(const m of mods){
  let bound, brute,pruned;
  for(const [d,w,n,z] of cuts(t,true,m)){
   const e=D.get(m)[t.b-d][w];assert.ok(e>0n);bound=min(bound,[n*e,z]);
  }
  for(const [d,w,n,z] of cuts(t,true,m,true))pruned=min(pruned,[n*D.get(m)[t.b-d][w],z]);
  assert.ok(eq(bound,pruned));
  for(const [d,w,n,z] of full) brute=min(brute,[n*D.get(m)[t.b-d][w%m],z]);
  assert.ok(eq(bound,brute)&&!lt(bound,[t.high,1n]));
  uncut=min(uncut,[D.get(m)[t.b][md(t.low,m)],1n]);
  if(m!==72)separate=min(separate,bound);else joint=bound;
 }
 if(lt(joint,scalar))run.strictVsScalar++;
 if(lt(joint,separate))run.jointStrictVsSeparate++;
 if(lt(joint,uncut)){
  run.strictVsScalarPlusUncut++;
  if(!run.firstStrict&&t.b<=26)run.firstStrict={T,lo,hi,b:t.b,high:String(t.high),uncut:uncut.map(String),joint:joint.map(String)};
 }
 for(let i=0;i<grid.length;i++){const [a,b]=grid[i],z=E(t.b);if(b*joint[0]<=a*z*joint[1]&&b*uncut[0]>a*z*uncut[1])extra[i]++;}
}
console.log(JSON.stringify({run,extra},null,2));
