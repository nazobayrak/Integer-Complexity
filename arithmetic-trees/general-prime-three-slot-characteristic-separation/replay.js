'use strict';
const mod=(a,p)=>(a%p+p)%p;
function pow(x,n,p){let v=1;while(n--)v=v*x%p;return v;}
function det(a,p){
 a=a.map(r=>r.slice());let z=1;
 for(let j=0;j<a.length;j++){
  let i=j;while(i<a.length&&a[i][j]===0)i++;
  if(i===a.length)return 0;
  if(i!==j){[a[i],a[j]]=[a[j],a[i]];z=mod(-z,p);}
  const t=a[j][j];z=z*t%p;const w=pow(t,p-2,p);
  for(let i=j+1;i<a.length;i++){
   const u=a[i][j]*w%p;
   for(let k=j;k<a.length;k++)a[i][k]=mod(a[i][k]-u*a[j][k],p);
  }
 }return z;
}
let valuationCells=0,determinants=0,fourierCells=0;
for(const [p,l] of [[2,3],[3,7],[5,11],[7,29]]){
 const P=Array.from({length:p},(_,i)=>i),M=p*p;
 let w=2;while(pow(w,p,l)!==1)w++;
 if(w>=l)throw Error('no primitive root');
 for(const i of P)for(const j of P)for(const k of P){
  const before=(1+p*i)*(1+p*j)*(1+p*k);
  if(before%p!==1||(before%M===1)!==((i+j+k)%p===0))throw Error('arithmetic lift');
  let v=0;for(const a of P)v=(v+pow(w,a*(i+j+k),l))%l;
  if(v!==(before%M===1?p:0))throw Error('Fourier');
  valuationCells++;fourierCells++;
 }
 const choices=p<=5?p**p:1100;
 for(let key=0;key<choices;key++){
  let n=p<=5?key:((Math.imul(key,131523)+23221)>>>0)%(p**p);
  const a=P.map(()=>{const r=n%p;n=Math.floor(n/p);return r;});
  const actual=det(P.map(i=>P.map(j=>a[mod(i-j,p)])),p);
  if(actual!==pow(a.reduce((x,y)=>x+y)%p,p,p))throw Error('slice determinant');
  determinants++;
 }
}
console.log(JSON.stringify({valuationCells,determinants,fourierCells}));
