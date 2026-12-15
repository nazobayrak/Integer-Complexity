'use strict';
const ceil=(a,m)=>Math.floor((a+m-1)/m);
function setup(n,L,C){
 return Array.from({length:n},(_,i)=>L.reduce((v,x,j)=>v+Math.min(C[j],(i+1)*x),0));
}
function fit(e,t,m,n,l,u,K,stats){
 const z=n-l-u,k=ceil(e-t,m),r=t+m*k-e;
 if((k>0&&(l||z))||(k===0&&l))return false;
 for(let d=1;d<=n;d++){
  const U=Math.min(d,u),Z=Math.min(d-U,z);
  const need=k>0?d*r:k===0?d*r+m*U:d*r+m*((1-k)*U-k*Z);
  stats.cuts++;
  if(need>K[d-1])return false;
 }return true;
}
function squash(A,B,t,m,klo,khi){
 const a=Math.max(A,klo===null?-Infinity:t+m*(klo-1)+1),b=Math.min(B,khi===null?Infinity:t+m*khi);
 if(a>b)return [];
 const j=Math.floor((b-t)/m),e=t+m*j;
 return e>=a&&e<b?[b,e]:[b];
}
function indexed(A,B,t,m,n,l,u,K,stats){
 const choices=[...squash(A,B,t,m,null,-1),...squash(A,B,t,m,0,0),...squash(A,B,t,m,1,null)];
 for(const e of choices){stats.e++;if(fit(e,t,m,n,l,u,K,stats))return true;}return false;
}
function flow(s,L,C){
 const n=s.length;
 if(s.some(x=>x<0))return false;
 const q=s.slice().sort((a,b)=>b-a),caps=setup(n,L,C);
 let u=0;return q.every((v,i)=>{u+=v;return u<=caps[i];});
}
function direct(A,B,t,m,n,l,u,L,C,stats){
 for(let e=A;e<=B;e++){
  stats.e++;
  const k=ceil(e-t,m),a=Array(n).fill(0);
  for(let i=0;i<l;i++)a[i]=k<=-1?k:Infinity;
  for(let i=l;i<l+u;i++)a[i]=Math.max(1,k);
  if(a.some(x=>!isFinite(x)))continue;
  stats.cuts+=n;
  if(flow(a.map(x=>t+m*x-e),L,C))return true;
 }return false;
}
let seed=32174;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%n;}
const ds={e:0,cuts:0},is={e:0,cuts:0};let cases=0,feasible=0,maxChoices=0;
for(let it=0;it<190;it++){
 const m=2+rand(17),n=1+rand(7),t=rand(101)-37,s=1+rand(5);
 const L=Array.from({length:s},()=>rand(31));
 const C=L.map(x=>rand(n*x+1)),K=setup(n,L,C);
 for(let w=0;w<11;w++){
  const A=rand(140)-60,B=A+rand(136);
  const actual=[...squash(A,B,t,m,null,-1),...squash(A,B,t,m,0,0),...squash(A,B,t,m,1,null)];
  maxChoices=Math.max(maxChoices,actual.length);
  for(let l=0;l<=n;l++)for(let u=0;u<=n-l;u++){
   const a=direct(A,B,t,m,n,l,u,L,C,ds),b=indexed(A,B,t,m,n,l,u,K,is);
   if(a!==b)throw Error('wrong prescribed winding counts');
   cases++;feasible+=Number(a);
  }
 }
}
for(let it=0;it<80;it++){
 // Independent finite allocation check for a small instance and all target count splits.
 const n=2,m=2+rand(6),t=rand(15)-6,A=rand(7)-3,B=A+rand(12);
 const L=[rand(6),rand(6)],C=L.map(x=>rand(2*x+1)),K=setup(n,L,C);
 const actual=new Set();
 for(let e=A;e<=B;e++)for(let i=0;i<=L[0];i++)for(let j=0;j<=L[1];j++)for(let k=0;k<=L[0];k++)for(let h=0;h<=L[1];h++){
  if(i+k>C[0]||j+h>C[1])continue;
  const x=(e+i+j-t)/m,y=(e+k+h-t)/m;
  if(!Number.isInteger(x)||!Number.isInteger(y))continue;
  actual.add((Number(x<0)+Number(y<0))+':'+(Number(x>0)+Number(y>0)));
 }
 for(let l=0;l<=n;l++)for(let u=0;u<=n-l;u++)if(indexed(A,B,t,m,n,l,u,K,{e:0,cuts:0})!==actual.has(l+':'+u))throw Error('exact allocation disagreement');
}
console.log(JSON.stringify({cases,feasible,direct:ds,indexed:is,maxChoices,independentAllocationCases:480}));
