"use strict";
const assert=(x,s)=>{if(!x)throw Error(s||'assert');};
const lit=x=>({x:BigInt(x)}),hole=i=>({i}),node=(op,l,r)=>({op,l,r});
function ev(t,A){
 if('i'in t)return A[t.i];if('x'in t)return t.x;
 const x=ev(t.l,A),y=ev(t.r,A);return t.op==='+'?x+y:x*y;
}
function mask(t){if('i'in t)return 1<<t.i;return 'x'in t?0:mask(t.l)|mask(t.r);}
function direct(t,A,S){
 if(!S)return ev(t,A);if(S&~mask(t))return 0n;
 if('i'in t)return 1n;
 const a=S&mask(t.l),b=S&mask(t.r);
 if(t.op==='+')return a&&b?0n:a?direct(t.l,A,a):direct(t.r,A,b);
 return direct(t.l,A,a)*direct(t.r,A,b);
}
function bySamples(t,A,S){
 let tot=0n;
 for(let M=S;;M=(M-1)&S){
  let q=0;const B=A.map((v,i)=>{if((S^M)&1<<i)q++;return v+BigInt((M>>i)&1);});
  tot+=(q%2?-1n:1n)*ev(t,B);
  if(!M)return tot;
 }
}
const val=(x,p)=>{if(!x)return Infinity;let i=0;while(x%p===0n){i++;x/=p;}return i;};
let seed=77243;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>10)%n;
let claims=0,expansions=0,unique=0;
for(let j=0;j<260;j++){
 const n=2+rnd(4);let L=Array.from({length:n},(_,i)=>hole(i));for(let i=0;i<4;i++)L.push(lit(1+rnd(21)));
 while(L.length>1){const a=L.splice(rnd(L.length),1)[0],b=L.splice(rnd(L.length),1)[0];L.push(node(rnd(2)?'+':'*',a,b));}
 const t=L[0],A=Array.from({length:n},()=>BigInt(5+rnd(19))),D=Array.from({length:n},()=>BigInt(-3+rnd(8))),terms=[];
 for(let S=1;S<1<<n;S++){
  const c=direct(t,A,S);assert(c===bySamples(t,A,S),'mixed coefficient');
  terms.push(D.reduce((z,x,i)=>(S>>i&1)?z*x:z,c));claims++;
 }
 const delta=ev(t,A.map((x,i)=>x+D[i]))-ev(t,A);
 assert(terms.reduce((a,x)=>a+x,0n)===delta);expansions++;
 for(const p of [2n,3n,5n,7n]){
  const v=terms.map(x=>val(x,p)),m=Math.min(...v);
  assert(val(delta,p)>=m);
  if(Number.isFinite(m)&&v.filter(x=>x===m).length===1){assert(val(delta,p)===m);unique++;}
 }
}
const rotate=(X,Y,Z)=>[node('+',lit(X),node('*',lit(Y),lit(Z))),node('*',node('+',lit(X),lit(Y)),lit(Z))].map(t=>ev(t,[]));
const A=rotate(1,2,3),B=rotate(1,1,2);
const F=(i,j)=>A[i]*B[j],left=[F(1,0)-F(0,0),F(1,1)-F(1,0)],right=[F(0,1)-F(0,0),F(1,1)-F(0,1)];
assert(left.map(x=>val(x,2n)).join()==='1,0'&&right.map(x=>val(x,2n)).join()==='0,3');
const controls=[];
for(const p of [2n,3n,5n,7n])for(let h=1;h<=5;h++){
 const R=p**BigInt(h),[x,y]=rotate(R,2,2),old=y;
 const L0=x+R,L1=y+R,R0=y,R1=x;
 assert(L0===R0&&L1-L0===R&&R1-R0===-R);
 assert((L1*R1-L0*R0)===-(R**2n)&&L1+R1===L0+R0);
 controls.push([Number(p),h,val(L1*R1-L0*R0,p)]);
}
console.log(JSON.stringify({claims,expansions,unique,left:left.map(String),right:right.map(String),controls},null,2));
