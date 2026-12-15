"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
let n=0,changed=0,proper=0;
for(let d=2;d<=5;d++){
 const M=3**d,Q=5,N=Q**d;
 const A=Array.from({length:d},(_,i)=>Q**i),B=Array.from({length:d},(_,i)=>3**i);
 const coords=(i,S,b)=>S.map(a=>Math.floor(i/a)%b);
 const G=Array.from({length:M},(_,i)=>coords(i,B,3));
 const s=G.map(x=>x.reduce((z,v)=>z*[0,1,-1][v],1));
 const P=[],F=[];
 for(let sign of [1,-1]){
  const menu=G.slice(1).map((x,k)=>[x,3*x.reduce((a,b)=>a+b,0)+3-(s[k+1]===sign?1:0)]);
  A.forEach((_,k)=>menu.push([B.map((_,i)=>i===k?3:0),9]));
  const D=new Int32Array(N), H=s.map((v,k)=>k===0?0:3-(v===sign?1:0));
  for(let i=1;i<N;i++){
   const x=coords(i,A,Q);let best=Infinity;
   for(const [v,w] of menu){
    let j=i;for(let k=0;k<d;k++)j-=Math.min(x[k],v[k])*A[k];
    if(j<i)best=Math.min(best,D[j]+w);
   }
   D[i]=best;let r=x.reduce((z,v,k)=>z+(v%3)*B[k],0);
   ok(best===3*x.reduce((a,b)=>a+b,0)+H[r]);n++;
  }
  F.push(H);P.push(D);
 }
 for(let i=1;i<N;i++)if(P[0][i]!==P[1][i])changed++;
 for(let a=0;a<d;a++)for(let i=0;i<M;i++)if(!G[i][a]){
  const l=[0,1,2].map(k=>i+k*B[a]);
  ok(l.reduce((z,j)=>z+F[0][j]-F[1][j],0)===0);proper++;
 }
}
console.log(JSON.stringify({dimensions:[2,3,4,5],exactChecks:n,differentPrices:changed,equalOneAxisMarginalEntries:proper}));
