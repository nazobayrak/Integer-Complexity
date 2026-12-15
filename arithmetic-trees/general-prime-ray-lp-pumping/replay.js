"use strict";
const ok=x=>{if(!x)throw Error('mismatch')};
function best(A,b){
 let B=null;const use=(z,p,k)=>{if(p<=0||z.some(x=>x<0))return;const u=A.reduce((r,[a],i)=>r+a[0]*z[i],0),v=A.reduce((r,[a],i)=>r+a[1]*z[i],0);if(u<p*b[0]||v<p*b[1])return;const c=A.reduce((r,[_a,w],i)=>r+w*z[i],0);if(!B||c*B.p<B.c*p)B={p,c,z,k}};
 for(let i=0;i<A.length;i++){
  const [a]=A[i];for(let k=0;k<2;k++)if(a[k]){const z=A.map((_,j)=>j===i?b[k]:0);use(z,a[k],1);}
  for(let j=0;j<i;j++){
   const [[u,v]]=A[j],p=a[0]*v-a[1]*u;if(!p)continue;
   const sn=Math.sign(p),z=A.map((_,h)=>h===i?sn*(b[0]*v-b[1]*u):h===j?sn*(a[0]*b[1]-a[1]*b[0]):0);
   use(z,Math.abs(p),2);
  }
 }return B;
}
function dp(A,Q,R){
 const M=Array.from({length:Q+1},()=>Array(R+1).fill(Infinity));M[0][0]=0;
 for(let x=0;x<=Q;x++)for(let y=0;y<=R;y++)if(x||y)for(const [[u,v],c] of A){
  const i=Math.max(0,x-u),j=Math.max(0,y-v);if(i<x||j<y)M[x][y]=Math.min(M[x][y],c+M[i][j]);
 }return M;
}
let seed=14449;const rn=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
let checks=0,two=0,delta=0,inf=0;
for(let j=0;j<330;j++){
 const a=[rn(7),rn(7)],o=[rn(8),rn(8)],b=[1+rn(3),1+rn(3)];
 const A=Array.from({length:2+rn(5)},()=>[[rn(6),rn(6)],1+rn(12)]);
 const B=best(A,b);if(!B){inf++;continue}if(B.k===2)two++;
 const Q=50,H=k=>[Math.max(0,a[0]+k*b[0]-o[0]),Math.max(0,a[1]+k*b[1]-o[1])], [x,y]=H(Q),D=dp(A,x,y);
 const f=k=>{const [i,j]=H(k);return D[i][j]};
 const L=Math.max(0,...b.map((v,i)=>Math.ceil((o[i]-a[i])/v)));
 for(let n=0;n<=Q;n++){
  ok(f(n)*B.p>=B.c*Math.max(0,n-L));checks++;
  if(n+B.p<=Q){ok(f(n+B.p)<=f(n)+B.c);delta++;}
 }
}
console.log(JSON.stringify({branches:330,infeasible:inf,twoAtomLP:two,lowerChecks:checks,pumpChecks:delta}));
