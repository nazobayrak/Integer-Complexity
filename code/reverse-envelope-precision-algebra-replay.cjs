'use strict';
// Exact reverse-envelope normalized precision algebra, independent rational controls.
const assert=(x,m)=>{if(!x)throw Error(m)};
let seed=712027;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
const mod=(x,m)=>(x%m+m)%m;
function eg(a,b){if(!b)return [a,1n,0n];let [g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
function inv(a,m){let [g,x]=eg(mod(a,m),m);assert(g===1n,'nonunit');return mod(x,m)}
function vp(x,p,r){if(x===0n)return r;let v=0;while(v<r&&x%p===0n){x/=p;v++;}return v}
function model(p,r,P,N){
 let m=p**BigInt(r),powers=Array.from({length:r},(_,j)=>p**BigInt(j));
 const norm=(a,d)=>{if(!a)return [0n,0];while(d>0&&a%p===0n){a/=p;d--;}return[a,d]};
 const add=(x,y)=>{let d=Math.max(x[1],y[1]);return norm(x[0]*p**BigInt(d-x[1])+y[0]*p**BigInt(d-y[1]),d)};
 const mul=(x,y)=>norm(x[0]*y[0],x[1]+y[1]),neg=x=>[-x[0],x[1]];
 P=P.map(x=>norm(...x));
 let G=Array(N+1).fill(0),S=P.map((x,i)=>({i,a:x[0],d:x[1]})).filter(x=>x.i&&x.a);
 for(let t=1;t<=N;t++){G[t]=G[t-1];for(let {i,d} of S)if(i<=t)G[t]=Math.max(G[t],d+G[t-i]);}
 const scaled=(x,g)=>{assert(g>=x[1],'under depth');return g-x[1]>=r?0n:mod(x[0]*powers[g-x[1]],m)};
 const product=(A,B)=>{let C=Array(N+1).fill(0n);for(let t=0;t<=N;t++)for(let i=0;i<=t;i++){let gap=G[t]-G[i]-G[t-i];assert(gap>=0,'superadditivity');if(gap<r)C[t]=mod(C[t]+A[i]*B[t-i]*powers[gap],m);}return C};
 let I=[1n];
 for(let t=1;t<=N;t++){let a=0n;for(let {i,d,a:u} of S)if(i<=t){let gap=G[t]-G[t-i]-d;assert(gap>=0,'inverse gap');if(gap<r)a-=u*I[t-i]*powers[gap];}I.push(mod(a,m))}
 const weight=(t,j)=>{let gap=G[t]-G[t-j];return gap>=r?0n:mod(I[t-j]*powers[gap],m)};
 const uncertainty=t=>Math.min(r,...Array.from({length:t},(_,j)=>vp(weight(t,j+1),p,r)));
 const output=H=>Array.from({length:N+1},(_,t)=>{let a=I[t];for(let j=1;j<=t;j++)a+=BigInt(H[j]||0)*weight(t,j);return mod(a,m)});
 const exact=H=>{let Q=[[1n,0]];for(let t=1;t<=N;t++){let a=[BigInt(H[t]||0),0];for(let i=1;i<=Math.min(t,P.length-1);i++)a=add(a,neg(mul(P[i],Q[t-i])));Q.push(a);}return Q};
 return {m,G,I,P,product,scaled,weight,uncertainty,output,exact};
}
function diagonal(matrix,target,p,r){
 let m=p**BigInt(r),A=matrix.map(row=>row.map(x=>mod(x,m))),b=target.map(x=>mod(x,m)),h=A.length,w=A[0]?.length??0,rank=0,count=1n,sig=[];
 for(let k=0;k<Math.min(h,w);k++){let best=r,ri=-1,cj=-1;for(let i=k;i<h;i++)for(let j=k;j<w;j++){let v=vp(A[i][j],p,r);if(v<best){best=v;ri=i;cj=j;}}if(ri<0)break;
  [A[k],A[ri]]=[A[ri],A[k]];[b[k],b[ri]]=[b[ri],b[k]];for(let i=0;i<h;i++)[A[i][k],A[i][cj]]=[A[i][cj],A[i][k]];
  let d=p**BigInt(best),u=inv(A[k][k]/d,m);A[k]=A[k].map(x=>mod(x*u,m));b[k]=mod(b[k]*u,m);assert(A[k][k]===d,'pivot');
  for(let i=k+1;i<h;i++){assert(A[i][k]%d===0n,'row div');let c=A[i][k]/d;A[i]=A[i].map((x,j)=>mod(x-c*A[k][j],m));b[i]=mod(b[i]-c*b[k],m);}
  for(let j=k+1;j<w;j++){assert(A[k][j]%d===0n,'col div');let c=A[k][j]/d;for(let i=0;i<h;i++)A[i][j]=mod(A[i][j]-c*A[i][k],m);}
  sig.push(best);count*=p**BigInt(r-best);rank++;
 }
 let feasible=b.every((v,i)=>i<rank?v%(p**BigInt(sig[i]))===0n:v===0n);
 return {count,feasible,sig};
}
let random=0,coeffChecks=0,productChecks=0,assocChecks=0,records=0,sharpDigits=0,extraPrecision=0,jointFixtures=0,enumerated=0,jointChecks=0,scalarChecks=0,sharpFamily=0;
for(let z=0;z<1000;z++){
 let p=BigInt([2,3,5,7][rand(4)]),r=1+rand(6),N=5+rand(16),P=[[1n,0]];
 for(let i=1;i<=1+rand(7);i++)P.push([BigInt(rand(11)-5),rand(5)]);
 let M=model(p,r,P,N),H=[1,...Array.from({length:N},()=>rand(9)-4)],I=M.exact([1]),Q=M.exact(H),q=M.output(H),A=Array.from({length:N+1},(_,i)=>M.scaled(M.P[i]||[0n,0],M.G[i])),B=M.product(A,q);
 for(let t=0;t<=N;t++){assert(M.I[t]===M.scaled(I[t],M.G[t]),'inverse');assert(q[t]===M.scaled(Q[t],M.G[t]),'cofactor');assert(B[t]===M.scaled([BigInt(H[t]),0],M.G[t]),'product');coeffChecks+=2;productChecks++;
  if(t){let jump=Math.min(r,M.G[t]-M.G[t-1]),tau=M.uncertainty(t);assert(tau>=jump,'jump');if(jump)records++;if(tau)sharpDigits++;if(tau>jump)extraPrecision++;}
 }
 let vec=()=>Array.from({length:N+1},()=>BigInt(rand(100))),x=vec(),y=vec(),w=vec();let L=M.product(M.product(x,y),w),R=M.product(x,M.product(y,w));assert(L.every((v,i)=>v===R[i]),'associativity');assocChecks+=N+1;random++;
}
for(let z=0;z<120;z++){
 let p=BigInt(2+rand(2)),r=1+rand(2),N=2+rand(3),P=[[1n,0]];for(let i=1;i<=N;i++)P.push([BigInt(rand(7)-3),rand(3)]);
 let M=model(p,r,P,N),m=Number(M.m),T=[1+rand(N),1+rand(N)].sort((a,b)=>a-b),A=T.map(t=>Array.from({length:N},(_,j)=>j+1<=t?M.weight(t,j+1):0n)),sets=Array.from({length:N+1},()=>new Set),joint=new Set;
 let H=[1];function visit(){if(H.length<=N){for(let a=0;a<m;a++){H.push(a);visit();H.pop()}return;}let q=M.output(H);enumerated++;for(let t=1;t<=N;t++)sets[t].add(String(mod(q[t]-M.I[t],M.m)));joint.add(T.map(t=>String(mod(q[t]-M.I[t],M.m))).join(','));}visit();
 for(let t=1;t<=N;t++){let tau=M.uncertainty(t),d=p**BigInt(tau);assert(BigInt(sets[t].size)===M.m/d,'scalar image');assert([...sets[t]].every(x=>BigInt(x)%d===0n),'scalar ideal');scalarChecks++;}
 let diag=diagonal(A,[0n,0n],p,r);assert(diag.count===BigInt(joint.size),'joint count');
 for(let a=0;a<m;a++)for(let b=0;b<m;b++){let yes=diagonal(A,[BigInt(a),BigInt(b)],p,r).feasible;assert(yes===joint.has(a+','+b),'joint membership');jointChecks++;}
 jointFixtures++;
}
for(let p of [2n,3n,5n])for(let q=1;q<=4;q++)for(let n=3;n<=12;n++){let r=q*(n-1)+1,P=Array.from({length:n},(_,i)=>[1n,q*i]),M=model(p,r,P,n);assert(M.G[n]===q*n&&M.uncertainty(n)===q*(n-1),'sharp plateau gap');assert(M.I[n]===1n,'sharp inverse');sharpFamily++;}
{
 let M=model(2n,2,[[1n,0],[1n,1]],2),A=[[M.weight(1,1),0n],[M.weight(2,1),M.weight(2,2)]];
 assert(M.uncertainty(1)===1&&M.uncertainty(2)===1,'joint scalar');
 assert(diagonal(A,[0n,0n],2n,2).count===2n,'joint correlated');
 assert(!diagonal(A,[2n,0n],2n,2).feasible,'joint impossible');
}
console.log(JSON.stringify({random,coeffChecks,productChecks,assocChecks,records,sharpDigits,extraPrecision,jointFixtures,enumerated,jointChecks,scalarChecks,sharpFamily}));