'use strict';
function vec(i,p,n){return Array.from({length:n},()=>{const j=i%p;i=Math.floor(i/p);return j;});}
function pow(a,e,p){let r=1;while(e--)r=r*a%p;return r;}
let entries=0,checks=0;
const bench=[];
for(const [p,nMax] of [[2,4],[3,3],[5,2],[7,2],[11,1]]){
 for(let n=1;n<=nMax;n++){
  const V=Array.from({length:p**n},(_,i)=>vec(i,p,n));
  for(const a of V)for(const b of V)for(const c of V){
   let direct=1,expanded=1;
   for(let j=0;j<n;j++){
    const z=(1+p*a[j])*(1+p*b[j])*(1+p*c[j]);
    if(z%(p*p)!==1)direct=0;
    expanded=(expanded*(p+1-pow(a[j]+b[j]+c[j],p-1,p)))%p;
   }
   if(direct!==expanded)throw Error('arithmetic tensor identity');
   entries++;
  }
 }
 const A=BigInt(p-1),B=BigInt(p),d=BigInt(p-1);
 let S=0n;for(let i=0n;i<=d;i++)S+=A**i*B**(d-i);
 if(S**3n>=B**3n*A**d*B**(2n*d))throw Error('no strict entropy gap');
 let row=[1n];
 for(let n=1;n<=64;n++){
  const next=Array(row.length+p-1).fill(0n);
  for(let j=0;j<row.length;j++)for(let i=0;i<p;i++)next[j+i]+=row[j];
  row=next;
  const v=row.slice(0,Math.floor((p-1)*n/3)+1).reduce((a,b)=>a+b,0n);
  if(row.reduce((a,b)=>a+b,0n)!==B**BigInt(n))throw Error('monomial count');
  if(n===64)bench.push({p,ambient:(B**64n).toString(),upper:(3n*v).toString()});
  checks++;
 }
}
console.log(JSON.stringify({entries,checks,bench}));
