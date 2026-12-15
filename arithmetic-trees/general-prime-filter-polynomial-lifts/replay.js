"use strict";
const assert=(v,s)=>{if(!v)throw Error(s||'assert');};
const P=(c,x)=>c.reduceRight((s,t)=>s*x+t,0n);
const val=(x,p)=>{if(x===0n)return Infinity;let v=0;while(x%p===0n){v++;x/=p;}return v;};
const choose=(n,k)=>{let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c;};
function normalize(c,a,h,p){
 const t=c.map((_,j)=>c.reduce((s,x,i)=>i<j?s:s+x*choose(i,j)*a**BigInt(i-j),0n)*p**BigInt(h*j));
 const w=Math.min(...t.slice(1).map(x=>val(x,p)));
 assert(w!==Infinity,'constant');
 return {w,F:t.map((x,i)=>i?x/p**BigInt(w):0n),constant:t[0]};
}
const mod=(x,m)=>(x%m+m)%m;
const deriv=c=>c.slice(1).map((x,i)=>x*BigInt(i+1));
function classify(F,p){
 const f=[],d=[];for(let x=0n;x<p;x++){f.push(Number(mod(P(F,x),p)));d.push(Number(mod(P(deriv(F),x),p)));}
 return {f,d,b:new Set(f).size===Number(p),U:d.every(x=>x!==0)};
}
function inverse(F,p,m,t){
 let a=null;const z=classify(F,p);assert(z.b&&z.U);
 for(let x=0n;x<p;x++)if(mod(P(F,x)-t,p)===0n)a=x;
 let q=p;
 for(let k=1;k<m;k++){
  const n=q*p;
  let b=null;for(let i=0n;i<p;i++)if(mod(P(F,a+i*q)-t,n)===0n){assert(b===null);b=a+i*q;}
  assert(b!==null);a=b;q=n;
 }
 return a;
}
const samples=[];
for(const [p0,h] of [[2,1],[3,1],[5,1],[3,2],[7,1]]){
 const p=BigInt(p0),H=p**BigInt(h);
 // A polynomial with tied Taylor degrees at the normalization order.
 const t=new Array(p0+1).fill(0n);t[1]=H**BigInt(p0-1);t[p0]=1n;
 const {w,F,constant}=normalize(t,0n,h,p),cl=classify(F,p);
 assert(w===p0*h&&cl.b===(p0>2)&&cl.U);
 let lifts=0;
 for(let k=1;k<=3;k++){
  const m=p**BigInt(k),S=new Set();
  for(let x=0n;x<m;x++){
   assert(P(t,H*x)===constant+p**BigInt(w)*P(F,x));
   S.add(mod(P(F,x),m));
   if(cl.b&&cl.U){assert(inverse(F,p,k,P(F,x))===x);lifts++;}
  }
  assert((S.size===Number(m))===(p0>2));
 }
 samples.push({p:p0,h,w,...cl,lifts});
}
const q=3n, G=[0n,0n,0n,1n];const g=classify(G,q);
assert(g.b&&!g.U);assert(new Set(Array.from({length:9},(_,i)=>mod(P(G,BigInt(i)),9n))).size===3);
let control=0,permutations=0;
for(const p of [2n,3n,5n]){
 for(let a=0n;a<p;a++)for(let b=0n;b<p;b++)for(let c=0n;c<p;c++)for(let d=0n;d<p;d++){
  const F=[a,b,c,d],k=classify(F,p),m=p*p;
  const R=new Set(Array.from({length:Number(m)},(_,x)=>mod(P(F,BigInt(x)),m)));
  assert((R.size===Number(m))===(k.b&&k.U));
  permutations+=+(k.b&&k.U);control++;
 }
}
const weighted=[];
for(const p of [3n,5n]){
 const h=1,P0=Array(Number(p)+1).fill(0n);P0[1]=p**(p-1n);P0[Number(p)]=1n;
 const {w,F}=normalize(P0,0n,h,p);
 for(let k=1;k<=3;k++){
  const m=p**BigInt(k);
  for(let j=0n;j<m;j+=1n+(m/12n)){
   const r=inverse(F,p,k,j);
   const min=r>=1n?r:r+m;
   let brute=null;for(let x=1n;x<=m;x++)if(mod(P(P0,p*x)-p**BigInt(w)*j,p**BigInt(w+k))===0n){brute=x;break;}
   assert(brute===min);
   weighted.push([Number(p),k,Number(j),String(p*(4n+2n*min))]);
  }
 }
}
console.log(JSON.stringify({samples,frobeniusCounterexample:g,control,permutations,weighted},null,2));
