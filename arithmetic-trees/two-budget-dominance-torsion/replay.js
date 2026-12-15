"use strict";
const assert=(x,m)=>{if(!x)throw Error(m||'assert');};
function det(A){
 let n=A.length;A=A.map(x=>x.map(BigInt));let p=1n,h=1n;
 for(let i=0;i<n-1;i++){
  let j=i;while(j<n&&!A[j][i])j++;if(j===n)return 0n;
  if(j!==i){[A[i],A[j]]=[A[j],A[i]];h=-h;}
  for(j=i+1;j<n;j++){for(let k=i+1;k<n;k++)A[j][k]=(A[j][k]*A[i][i]-A[j][i]*A[i][k])/p;A[j][i]=0n;}
  p=A[i][i];
 }
 return h*A[n-1][n-1];
}
function* perms(n,A=[]){
 if(A.length===n){yield A;return;}
 for(let i=0;i<n;i++)if(!A.includes(i))yield* perms(n,[...A,i]);
}
function* choose(S,k,i=0,B=[]){
 if(!k){yield B;return;}
 for(let j=i;j<=S.length-k;j++)yield* choose(S,k-1,j+1,[...B,S[j]]);
}
const minimal=[];
for(let n=1;n<=4;n++){
 let checked=0,bad=0,max=0n,control=null;
 for(const p of perms(n)){
  const M=new Set();
  for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){
   let u=0;for(let i=0;i<a;i++)if(p[i]<b)u|=1<<i;
   if(u)M.add(u);
  }
  for(const rs of choose([...M],n)){
   const A=rs.map(r=>p.map((_,i)=>(r>>i)&1)),d=det(A),v=d<0n?-d:d;
   checked++;if(v>1n){bad++;control??={p,rs,A,d:String(d)};}if(v>max)max=v;
  }
 }
 assert(n===4?bad>0:bad===0);
 minimal.push({n,checked,bad,maximum:String(max),control});
}
function block(m){
 const R=Array.from({length:m},(_,i)=>[i+1,m-i]),L=R.map(([a,b])=>[b,a]);
 R.push([0,0]);L.push([0,0]);
 return L.map(l=>R.map(r=>+(l.every((v,i)=>v+r[i]<=m+1))));
}
const small=[];
for(let m=2;m<=35;m++){
 const Y=block(m);
 assert(Y.every((row,i)=>row.every((v,j)=>v===+(i===j||i===m||j===m))));
 assert(det(Y)===BigInt(1-m));
 const Z=Y.map((r,i)=>r.map((v,j)=>i===m&&j===m?m:v));
 assert(det(Z)===0n);
 small.push({m,det:String(1-m),divisibleResidual:1-m,integerRankZ:m});
}
const higher=[];
for(const [p,q] of [[2,1],[2,5],[3,3],[5,2],[37,1]]){
 const m=p**q+1,Y=block(m);
 const Z=Y.map((r,i)=>r.map((v,j)=>i===m&&j===m?m:v));
 assert(det(Y)===BigInt(1-m)&&det(Z)===0n&&(1-m)%p**q===0);
 higher.push({p,q,m,rankY:m+1,rankZ:m});
}
console.log(JSON.stringify({minimal,small,higher},null,2));
