"use strict";
const assert=require("node:assert/strict");
const B=135, pow=[1n], E=[0n,1n], F=[[],[1n]], H=[[],[1n]];
for(let i=1;i<=B;i++)pow.push(3n*pow.at(-1));
for(let b=2;b<=B;b++)E.push(b%3===0?pow[b/3]:b%3===1?4n*pow[(b-4)/3]:2n*pow[(b-2)/3]);
const desc=(a,b)=>a<b?1:a>b?-1:0;
for(let b=2;b<15;b++){const a=new Set();for(let i=1;i<=b-i;i++)for(const x of F[i])for(const y of F[b-i]){a.add(x+y);a.add(x*y);}F[b]=[...a];}
let checked=0,structured=0,other=0;const endpoints=[];
for(let b=2;b<=B;b++){
 const h=x=>2n*x>E[b],V=new Set();
 if(b<15)for(const x of F[b]){if(h(x))V.add(x);}
 else for(let i=1;i<=b-i;i++){
  const j=b-i;
  if(h(E[i]+E[j])){
   assert.ok(i<=2);
   for(const y of H[j]){const n=y+BigInt(i);if(!h(n))break;V.add(n);}
  }
  for(const x of H[i]){if(!h(x*E[j]))break;
   for(const y of H[j]){const n=x*y;if(!h(n))break;V.add(n);}
  }
 }
 H[b]=[...V].sort(desc);
 if(b<18||b%3===0)continue;
 const t=(b-(b%3===2?2:4))/3;
 const cs=b%3===2?[[1n,1n,1n]]:[[2n,1n,1n],[1n,2n,1n],[1n,1n,2n]];
 const product=new Set(),nested=new Set();
 for(const [a,c,d] of cs)for(let u=1;u<t;u++)for(let v=1;u+v<=t;v++){
  // In the only case that creates a ternary carry, use a separate O(t) exceptional lane.
  const p=a*pow[t-u-v]*(c*pow[u]+1n)*(d*pow[v]+1n),q=a*pow[t-u-v]*(c*pow[u]*(d*pow[v]+1n)+1n);
  if(u!==v)product.add(p);
  nested.add(q);
 }
 const half=Math.floor((t-1)**2/4),diag=Math.floor(t/2),ordered=t*(t-1)/2;
 assert.equal(product.size,b%3===2?half:half+ordered-diag);
 assert.equal(nested.size,cs.length*ordered);
 for(const n of product){assert.ok(!nested.has(n));assert.ok(V.has(n));}
 for(const n of nested)assert.ok(V.has(n));
 checked++;structured+=product.size+nested.size;other+=V.size-product.size-nested.size;
 if(b>B-8)endpoints.push({b,t,exactShell:V.size,product:product.size,nested:nested.size,remainder:V.size-product.size-nested.size});
}
console.log(JSON.stringify({B,checked,structured,other,endpoints},null,2));