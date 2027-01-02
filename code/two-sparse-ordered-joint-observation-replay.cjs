'use strict';
const C=typeof require==='function'?require('./two-sparse-composite-contraction-replay.cjs'):compositeInput;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,Q)=>(a%Q+Q)%Q,gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function bez(a,b){let x=1n,y=0n,u=0n,v=1n;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,u]=[u,x-q*u];[y,v]=[v,y-q*v];}return[a,x,y];}
// Ordered observation-row image plan. Do not remove the pivot generator:
// its annihilator multiple may have nonzero later coordinates.
function thin(K,Q,m){let A=K.map(r=>r.map(x=>mod(x,Q))),steps=[],orders=[],image=1n,operations=0;
 for(let i=0;i<A.length;i++){let R=A[i],p=R.findIndex(x=>x!==0n);if(p<0){steps.push(null);orders.push(1n);continue;}let changes=[];
  for(let j=0;j<m;j++)if(j!==p&&R[j]){let a=R[p],b=R[j],[h,u,v]=bez(a,b),r=-b/h,s=a/h;
   for(let k=i;k<A.length;k++){let x=A[k][p],y=A[k][j];A[k][p]=mod(u*x+v*y,Q);A[k][j]=mod(r*x+s*y,Q);}
   assert(R[j]===0n&&R[p]===h,'unimodular pair');changes.push({j,u,v,r,s});operations++;}
  let a=R[p],g=gcd(a,Q),D=Q/g,inv=mod(bez(a/g,D)[1],D),column=A.slice(i).map(r=>r[p]);steps.push({p,g,D,inv,changes,column});orders.push(D);image*=D;
  for(let k=i;k<A.length;k++)A[k][p]=mod(D*A[k][p],Q);assert(A[i].every(x=>!x),'prefix kernel');
 }return{Q,m,k:K.length,steps,orders,image,prefix:orders.reduce((a,v)=>(a.push(a.at(-1)*v),a),[1n]),operations};}
function thinSolve(H,t){let {Q,m,steps}=H,b=t.map(x=>mod(x,Q)),used=[];
 for(let i=0;i<t.length;i++){let S=steps[i];if(!S){if(b[i])return null;used.push(0n);continue;}if(b[i]%S.g)return null;let z=mod(b[i]/S.g*S.inv,S.D);used.push(z);for(let j=i;j<t.length;j++)b[j]=mod(b[j]-z*S.column[j-i],Q);}
 let x=Array(m).fill(0n);for(let i=t.length-1;i>=0;i--){let S=steps[i];if(!S)continue;x[S.p]=mod(S.D*x[S.p]+used[i],Q);for(let j=S.changes.length-1;j>=0;j--){let T=S.changes[j],a=x[S.p],b=x[T.j];x[S.p]=mod(T.u*a+T.r*b,Q);x[T.j]=mod(T.v*a+T.s*b,Q);}}
 return x;}
function prepare(F,L){let blocks=F.blocks.map(B=>{let A=L.map(r=>r.map(x=>mod(x,B.Q))),D=Array(F.m).fill(1n);
 for(let S of B.steps){D[S.j]=S.D;for(let r of A)for(let[j,q]of S.clears)r[j]=mod(r[j]-q*r[S.j],B.Q);}
 let K=A.map(r=>r.map((a,j)=>mod(a*D[j],B.Q))),T=thin(K,B.Q,F.m);return{B,A,D,T};});
 let prefix=Array.from({length:L.length+1},(_,i)=>blocks.reduce((a,b)=>a*b.T.prefix[i],1n));return{F,L,blocks,prefix,orders:prefix.slice(1).map((x,i)=>x/prefix[i]),joint:F.image*prefix.at(-1)};}
function solve(O,h,t){let {F}=O,x=Array(F.m).fill(0n);
 for(let{B,A,D,T}of O.blocks){let H=h.map(x=>mod(x,B.Q)),z=Array(F.m).fill(0n);for(let S of B.steps){if(H[S.v]%S.g)return null;z[S.j]=mod(H[S.v]/S.g*S.ui,S.D);if(S.row)H[S.row.w]=mod(H[S.row.w]-S.row.q*H[S.v],B.Q);}
  if(B.zeroRows.some(v=>H[v]))return null;let y=thinSolve(T,t.map((v,i)=>v-A[i].reduce((a,b,j)=>a+b*z[j],0n)));if(!y)return null;
  for(let j=0;j<F.m;j++)z[j]=mod(z[j]+D[j]*y[j],B.Q);for(let i=B.steps.length-1;i>=0;i--){let S=B.steps[i];for(let[j,q]of S.clears)z[S.j]-=q*z[j];z[S.j]=mod(z[S.j],B.Q);}
  let w=F.Q/B.Q,c=w*mod(bez(w,B.Q)[1],B.Q);for(let j=0;j<x.length;j++)x[j]=mod(x[j]+c*z[j],F.Q);
 }return x;}
function direct(n,M,L,Q,period){let q=Number(Q),R=new Map([[0,1n]]),d=n+L.length;for(let j=0;j<M.length;j++){let S=new Map;for(let[key,w]of R){let y=key,h=[];for(let v=0;v<d;v++){h.push(y%q);y=Math.floor(y/q);}for(let a=0;a<Number(period[j]);a++){let H=h.slice();for(let[v,b]of [...M[j],...L.map((r,i)=>[n+i,r[j]])])H[v]=Number(mod(BigInt(H[v])+BigInt(a)*b,Q));let k=H.reduceRight((x,v)=>x*q+v,0);S.set(k,(S.get(k)??0n)+w);}}R=S;}return R;}
let seed=1142027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,queries=0,admitted=0,prefixChecks=0,nonproduct=0,periodFixtures=0,operations=0,largeQueries=0;
for(let r=0;r<480;r++){let q=[4,6,8,9,10,12][rand(6)],Q=BigInt(q),n=1+rand(2),d=2+rand(q>8?1:2),m=1+rand(6),M=[],L=Array.from({length:d},()=>[]),period=[];for(let j=0;j<m;j++){let p=Array.from({length:q},(_,i)=>i+1).filter(i=>q%i===0),P=r%3===0?BigInt(p[rand(p.length)]):Q,s=Q/P,u=rand(n),v=n===1?u:(u+1+rand(n-1))%n;period.push(P);for(let a of L)a.push(BigInt(rand(Number(P)))*s);M.push([[u,BigInt(rand(Number(P)))*s],...(n>1&&rand(2)?[[v,BigInt(rand(Number(P)))*s]]:[])]);}
 let F=C.plan(n,M,Q),O=prepare(F,L),R=direct(n,M,L,Q,period),total=period.reduce((a,b)=>a*b,1n);assert(BigInt(R.size)===O.joint,'joint image');for(let i=0;i<=d;i++){let D=new Map;for(let[k,w]of R){let s=k%(q**(n+i));D.set(s,(D.get(s)??0n)+w);}let size=F.image*O.prefix[i];assert(BigInt(D.size)===size&&[...D.values()].every(w=>w===total/size),'ordered prefix size and fiber');prefixChecks++;
  for(let a=0;a<Math.min(q**(n+i),200);a++){let k=a<100?a:rand(q**(n+i)),v=k,h=[],t=[];for(let j=0;j<n+i;j++){(j<n?h:t).push(BigInt(v%q));v=Math.floor(v/q);}let x=solve(O,h,t);assert(!!x===D.has(k),'ordered prefix membership');if(x){x=x.map((a,j)=>mod(a,period[j]));assert(C.apply(n,M,x,Q).every((v,j)=>v===h[j]),'base witness');assert(t.every((a,i)=>a===mod(L[i].reduce((s,b,j)=>s+b*x[j],0n),Q)),'joint observation witness');admitted++;}queries++;}}
 let marginal=L.reduce((a,l)=>a*prepare(F,[l]).prefix[1],1n);if(marginal!==O.prefix.at(-1))nonproduct++;if(r%3===0)periodFixtures++;operations+=O.blocks.reduce((a,b)=>a+b.T.operations,0);fixtures++;}
for(let r=0;r<100;r++){let Q=2n**BigInt(24+rand(70))*3n**BigInt(20+rand(60))*((1n<<61n)-1n),n=5+rand(10),m=2*n,L=Array.from({length:4},()=>[]),M=[];for(let j=0;j<m;j++){let u=rand(n),v=(u+1+rand(n-1))%n;M.push([[u,2n**BigInt(rand(90))*BigInt(rand(20))],[v,3n**BigInt(rand(70))*BigInt(rand(20))]]);for(let a of L)a.push(BigInt(rand(1000)));}let F=C.plan(n,M,Q),O=prepare(F,L);for(let i=0;i<15;i++){let x=M.map(()=>BigInt(rand(100000))),h=C.apply(n,M,x,Q),t=L.map(l=>mod(l.reduce((a,b,j)=>a+b*x[j],0n),Q));if(i%2)t[i%4]+=1n;let y=solve(O,h,t);if(!(i%2))assert(y,'large constructed witness');if(y){assert(C.apply(n,M,y,Q).every((a,j)=>a===h[j]),'large base');assert(t.every((a,j)=>mod(a,Q)===mod(L[j].reduce((s,b,k)=>s+b*y[k],0n),Q)),'large joint');}largeQueries++;}}
let out={fixtures,queries,admitted,prefixChecks,nonproduct,periodFixtures,operations,largeQueries};if(typeof module!=='undefined'){module.exports={thin,thinSolve,prepare,solve,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
