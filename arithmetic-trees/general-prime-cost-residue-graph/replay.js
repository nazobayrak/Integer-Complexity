"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
const mod=(a,m)=>(a%m+m)%m;
function paths(M){
 const [v,c]=M.reduce((a,b)=>a[1]*b[0]<=b[1]*a[0]?a:b);
 const D=Array(v).fill(Infinity),Z=Array(v).fill(0),done=Array(v).fill(false);
 D[0]=0;
 for(let i=0;i<v;i++){
  let u=-1;for(let r=0;r<v;r++)if(!done[r]&&(u<0||D[r]<D[u]))u=r;
  done[u]=true;
  for(const [d,w] of [...M,[-1,0]]){
   const j=mod(u+d,v),B=D[u]+v*w-c*d;
   if(B<D[j]){ok(!done[j]);D[j]=B;Z[j]=Z[u]+d;}
  }
 }
 const H=Math.max(1,...Z),old=Math.max(1,(v-1)*Math.max(...M.map(x=>x[0])));
 ok(H<=old);
 return {H,old,v,at:q=>(c*q+D[q%v])/v};
}
const C=[0,1];
for(let n=2;n<=220;n++){
 let k=n;for(let a=1;a<=n/2;a++)k=Math.min(k,C[a]+C[n-a],a>1&&n%a===0?C[a]+C[n/a]:Infinity);
 C[n]=k;
}
function val(n,p){let v=0;while(n%p===0){v++;n/=p}return v}
let seed=73671;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>10)%n;
let checks=0,earlier=0,oldSum=0,newSum=0,real=0;
for(let i=0;i<620;i++){
 const p=[3,5,7,11][i%4];
 const M=i<220?Array.from({length:5},()=>{const n=p*(1+rnd(Math.floor(220/p)));return [val(n,p),C[n]]}):Array.from({length:2+rnd(5)},()=>[1+rnd(16),1+rnd(42)]);
 if(i<220)real++;
 const a=paths(M),D=[0];
 for(let q=1;q<=a.old+40;q++){
  D[q]=Math.min(...M.map(([d,w])=>w+D[Math.max(0,q-d)]));
  if(q>=a.H){ok(a.at(q)===D[q]);checks++}
 }
 earlier+=a.H<a.old?1:0;oldSum+=a.old;newSum+=a.H;
}
console.log(JSON.stringify({menus:620,nonDyadicCatalogueMenus:real,checks,earlier,oldSum,newSum}));
