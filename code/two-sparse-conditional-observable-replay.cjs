'use strict';
const C=typeof require==='function'?require('./two-sparse-composite-contraction-replay.cjs'):compositeInput;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,Q)=>(a%Q+Q)%Q,gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function bez(a,b){let x=1n,y=0n,u=0n,v=1n;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,u]=[u,x-q*u];[y,v]=[v,y-q*v];}return[a,x,y];}
function reverse(z,B){let x=z.slice();for(let i=B.steps.length-1;i>=0;i--){let S=B.steps[i];for(let[j,q]of S.clears)x[S.j]-=q*x[j];x[S.j]=mod(x[S.j],B.Q);}return x;}
function observe(F,l){assert(l.length===F.m,'observable dimensions');let blocks=F.blocks.map(B=>{let L=l.map(x=>mod(x,B.Q)),D=Array(F.m).fill(1n);
 for(let S of B.steps){D[S.j]=S.D;for(let[j,q]of S.clears)L[j]=mod(L[j]-q*L[S.j],B.Q);}
 let weights=L.map((a,j)=>mod(a*D[j],B.Q)),g=B.Q,chain=[];for(let a of weights){let[d,u,v]=bez(g,a);chain.push({u,v});g=d;}
 return{B,L,D,g,chain};});let g=blocks.reduce((a,b)=>a*b.g,1n);return{F,blocks,g,order:F.Q/g,count:F.kernel/(F.Q/g)};}
function center(O,h,t){let {F}=O,q=F.Q,x=Array(F.m).fill(0n),base=0n;
 for(let {B,L,D,g,chain}of O.blocks){let H=h.map(x=>mod(x,B.Q)),z=Array(F.m).fill(0n);
  for(let S of B.steps){if(H[S.v]%S.g)return{ok:false,reason:'base'};z[S.j]=mod(H[S.v]/S.g*S.ui,S.D);if(S.row)H[S.row.w]=mod(H[S.row.w]-S.row.q*H[S.v],B.Q);}
  if(B.zeroRows.some(v=>H[v]))return{ok:false,reason:'base'};
  let y=mod(z.reduce((a,b,j)=>a+b*L[j],0n),B.Q),w=q/B.Q,k=w*mod(bez(w,B.Q)[1],B.Q);base=mod(base+k*y,q);
  if(t!==undefined){let delta=mod(t-y,B.Q);if(delta%g)return{ok:false,reason:'observable'};let a=delta/g;for(let j=F.m-1;j>=0;j--){z[j]=mod(z[j]+D[j]*chain[j].v*a,B.Q);a=mod(a*chain[j].u,B.Q);}}
  let X=reverse(z,B);for(let j=0;j<x.length;j++)x[j]=mod(x[j]+k*X[j],q);
 }return{ok:true,base,divisor:O.g,order:O.order,count:O.count,x};}
function direct(n,M,l,Q,periods){let q=Number(Q),R=new Map([[0,1n]]);for(let j=0;j<M.length;j++){let S=new Map;for(let [key,w]of R){let y=key,h=[];for(let v=0;v<=n;v++){h.push(y%q);y=Math.floor(y/q);}for(let a=0;a<Number(periods[j]);a++){let H=h.slice();for(let[v,b]of [...M[j],[n,l[j]]])H[v]=Number(mod(BigInt(H[v])+BigInt(a)*b,Q));let k=H.reduceRight((x,v)=>x*q+v,0);S.set(k,(S.get(k)??0n)+w);}}R=S;}return R;}
let seed=1132027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,queries=0,admitted=0,baseQueries=0,periodFixtures=0,largeQueries=0,splitFixtures=0,properCosets=0,pointCosets=0;
for(let r=0;r<500;r++){let q=[4,6,8,9,10,12,15][rand(7)],Q=BigInt(q),n=1+rand(q>10?2:3),m=1+rand(6),M=[],l=[],periods=[];for(let j=0;j<m;j++){let p=Array.from({length:q},(_,i)=>i+1).filter(i=>q%i===0),L=r%3===0?BigInt(p[rand(p.length)]):Q,s=Q/L,u=rand(n),v=n===1?u:(u+1+rand(n-1))%n;periods.push(L);l.push(BigInt(rand(Number(L)))*s);M.push([[u,BigInt(rand(Number(L)))*s],...(n>1&&rand(2)?[[v,BigInt(rand(Number(L)))*s]]:[])]);}
 let F=C.plan(n,M,Q),O=observe(F,l),R=direct(n,M,l,Q,periods),count=periods.reduce((a,b)=>a*b,1n)/F.image/O.order;assert(R.size===Number(F.image*O.order),'joint image size');for(let w of R.values())assert(w===count,'period fiber');if(r%3===0)periodFixtures++;if(F.splits)splitFixtures++;if(O.g>1n)properCosets++;if(O.g===Q)pointCosets++;
 for(let k=0;k<q**n;k++){let h=[],v=k;for(let i=0;i<n;i++){h.push(BigInt(v%q));v=Math.floor(v/q);}let A=center(O,h);baseQueries++;for(let t=0;t<q;t++){let k2=k+t*q**n,T=center(O,h,BigInt(t));assert(T.ok===R.has(k2),'joint membership');assert(R.has(k2)===(A.ok&&mod(BigInt(t)-A.base,O.g)===0n),'coset membership');if(T.ok){let x=T.x.map((a,j)=>mod(a,periods[j]));assert(C.apply(n,M,x,Q).every((a,i)=>a===h[i]),'base witness');assert(mod(x.reduce((a,b,j)=>a+b*l[j],0n),Q)===BigInt(t),'observable witness');admitted++;}queries++;}}fixtures++;}
for(let r=0;r<100;r++){let Q=2n**BigInt(30+rand(70))*3n**BigInt(20+rand(50))*((1n<<61n)-1n),n=5+rand(10),m=2*n,M=[],l=[];for(let j=0;j<m;j++){let u=rand(n),v=(u+1+rand(n-1))%n;M.push([[u,2n**BigInt(rand(100))*BigInt(rand(20))],[v,3n**BigInt(rand(70))*BigInt(rand(20))]]);l.push(BigInt(rand(1000)));}let F=C.plan(n,M,Q),O=observe(F,l);for(let i=0;i<15;i++){let x=M.map(()=>BigInt(rand(100000))),h=C.apply(n,M,x,Q),t=mod(x.reduce((a,b,j)=>a+b*l[j],0n),Q);if(i%2)t+=1n;let R=center(O,h,t);if(i%2===0)assert(R.ok,'constructed large witness');if(R.ok){assert(C.apply(n,M,R.x,Q).every((a,j)=>a===h[j]),'large base witness');assert(mod(R.x.reduce((a,b,j)=>a+b*l[j],0n),Q)===mod(t,Q),'large observation witness');}largeQueries++;}}
let out={fixtures,queries,admitted,baseQueries,periodFixtures,splitFixtures,properCosets,pointCosets,largeQueries};if(typeof module!=='undefined'){module.exports={observe,center,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
