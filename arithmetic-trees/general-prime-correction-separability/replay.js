"use strict";
const ok=x=>{if(!x)throw Error('mismatch')};
const mod=(x,m)=>(x%m+m)%m;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function run(m,n,x,y,E){
 const op=(a,b)=>[mod(a[0]+b[0],m),mod(a[1]+b[1],n)];
 const ix=a=>a[0]*n+a[1], G=Array.from({length:m*n},(_,i)=>[Math.floor(i/n),i%n]);
 const Z=G.map(()=>Infinity);Z[0]=0;
 for(let k=1;k<G.length;k++)for(const g of G)for(const [a,b,w] of E){
  const u=ix(g),v=ix(op(g,[a,b]));Z[v]=Math.min(Z[v],Z[u]+w);
 }
 ok(Z.every(Number.isFinite));
 const ord=a=>m/gcd(m,a[0])* (n/gcd(n,a[1]))/gcd(m/gcd(m,a[0]),n/gcd(n,a[1]));
 const cyc=a=>Array.from({length:ord(a)},(_,i)=>[mod(i*a[0],m),mod(i*a[1],n)]);
 const K=G.filter(g=>Z[ix(g)]===0);
 const cl=g=>Math.min(...K.map(k=>ix(op(g,k))));
 const A=cyc(x),B=cyc(y),OA=new Set(A.map(cl)),OB=new Set(B.map(cl));
 const P=Array(G.length).fill(null);let sep=true,mix=0;
 for(const a of A)for(const b of B){
   const g=ix(op(a,b)),p=Z[ix(a)]+Z[ix(b)];
   if(Z[g]!==p){sep=false;mix++}P[g]=p;
 }
 let reason='separable';
 if([...OA].filter(x=>OB.has(x)).length>1)reason='intersection';
 else outer:for(const g of G)for(const [a,b,w] of E)if(P[ix(op(g,[a,b]))]>P[ix(g)]+w){reason='shortcut';break outer;}
 ok(sep===(reason==='separable'));
 return {reason,mix};
}
let seed=5101;const r=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
const counts={intersection:0,shortcut:0,separable:0};
for(let i=0;i<405;i++){
 const m=2+r(4),n=2+r(4),x=[1,r(n)],y=[0,1],E=[[-x[0],-x[1],1+r(3)],[0,-1,1+r(3)]];
 for(let k=0;k<5;k++)E.push([r(m),r(n),r(7)]);
 counts[run(m,n,x,y,E).reason]++;
}
ok(run(2,2,[1,0],[0,1],[[-1,0,1],[0,-1,1],[1,1,1]]).reason==='shortcut');
console.log(JSON.stringify(counts));
