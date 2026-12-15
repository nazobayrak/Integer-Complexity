"use strict";
let seed=11947;
const rnd=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
const mod=(x,p)=>(x%p+p)%p;
const primes=[2,3,5,37];
const assert=(b,m)=>{if(!b)throw Error(m||'assert');};
function rank(A,p){
 A=A.map(r=>r.map(x=>mod(x,p)));let z=0;
 for(let c=0;c<(A[0]?.length??0)&&z<A.length;c++){
  let i=z;while(i<A.length&&!A[i][c])i++;if(i===A.length)continue;
  [A[i],A[z]]=[A[z],A[i]];const inv=Array.from({length:p},(_,i)=>i).find(i=>mod(i*A[z][c],p)===1);
  for(i=z+1;i<A.length;i++){const w=mod(A[i][c]*inv,p);for(let j=c;j<A[i].length;j++)A[i][j]=mod(A[i][j]-w*A[z][j],p);}
  z++;
 }
 return z;
}
function test(L,R,H){
 const A=L.map(l=>R.map(r=>+(l.every((v,i)=>v+r[i]<=H[i]))));
 const P=Array.from({length:R.length+1},(_,i)=>i);let z=0,nonempty=0;
 const root=i=>i===P[i]?i:(P[i]=root(P[i]));
 for(const row of A){
  const f=row.indexOf(1);if(f<0)continue;nonempty++;
  const t=row.lastIndexOf(1)+1;
  assert(row.every((v,i)=>v===+(i>=f&&i<t)));
  const a=root(f),b=root(t);if(a!==b){P[a]=b;z++;}
 }
 for(const p of primes)assert(rank(A,p)===z,'rank');
 return {entries:L.length*R.length,z,nonempty,A};
}
let entries=0,positive=0,checked=0;
for(let t=0;t<1600;t++){
 const n=1+(rnd(47)%16),m=1+(rnd(59)%18);
 let a=rnd(9),b=50+3*n+rnd(9),R=[];
 for(let i=0;i<n;i++){a+=1+rnd(4);b-=1+rnd(4);R.push([a,b]);}
 const L=Array.from({length:m},()=>[rnd(84),rnd(145)]),H=[rnd(112),rnd(165)];
 const r=test(L,R,H);entries+=r.entries;positive+=r.nonempty;checked++;
}
// Explicit one-row, repeated-prefix, genuine interval and non-prefix controls.
const samples=[
 {R:[[0,3],[1,2],[2,1],[3,0]],L:[[0,0],[2,0],[0,2],[1,1]],H:[3,3]},
 {R:[[0,3],[1,2],[2,1],[3,0]],L:[[2,2],[2,2],[4,0],[0,4]],H:[3,3]},
 {R:[[0,3],[1,2],[2,1]],L:[[1,1],[2,0],[0,2]],H:[2,3]}
].map(({L,R,H})=>test(L,R,H));
function det(A){if(!A.length)return 1;return A[0].reduce((s,v,j)=>s+(j%2?-1:1)*v*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j))),0);}
let minors=0;
for(const {A} of samples)for(let x=1;x<1<<A.length;x++)for(let y=1;y<1<<A[0].length;y++){
 const M=A.filter((_,i)=>x>>i&1).map(r=>r.filter((_,i)=>y>>i&1));
 if(M.length===M[0].length){assert(Math.abs(det(M))<=1);minors++;}
}
const L=[[1,0,0],[0,1,0],[0,0,1]], R=L, H=[1,1,1];
const bad=L.map(l=>R.map(r=>+(l.every((v,i)=>v+r[i]<=H[i]))));
assert(det(bad)===2&&rank(bad,2)===2&&rank(bad,3)===3);
console.log(JSON.stringify({checked,entries,positive,matchingFieldRanks:primes.length*(checked+samples.length),minors,samples,bad,determinant:det(bad),ranks:primes.map(p=>[p,rank(bad,p)])},null,2));
