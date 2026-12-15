'use strict';

const B=247,P=[1n],E=[0n,1n],F=[[],[1n]];
for(let i=1;i<=B;i++)P.push(3n*P[i-1]);
for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const desc=(a,b)=>a>b?-1:a<b?1:0;
const assert=(r,x='bad')=>{if(!r)throw Error(x)};
for(let b=2;b<=16;b++){const Z=new Set();for(let i=1;i<=b-i;i++)for(const x of F[i])for(const y of F[b-i]){Z.add(x+y);Z.add(x*y);} F[b]=[...Z];}
function shells(a,d){
 const S=[[],[1n]];
 for(let b=2;b<=B;b++){
  const high=x=>d*x>a*E[b],Z=new Set();
  if(b<=15)for(const n of F[b]){if(high(n))Z.add(n);}
  else for(let i=1;i<=b-i;i++){
   const j=b-i;
   assert(E[i]*E[j]<=E[b],'growth not supermult');
   if(high(E[i]+E[j])){
    assert(i<=2,'need larger small sum');
    for(const x of F[i]){
     assert(a*E[b]-d*x>=a*E[j],'not inherited');
     for(const y of S[j]){if(!high(x+y))break;Z.add(x+y);}
    }
   }
   for(const x of S[i]){
    if(!high(x*E[j]))break;
    for(const y of S[j]){if(!high(x*y))break;Z.add(x*y);}
   }
  }
  S[b]=[...Z].sort(desc);
  if(b<=16){
   const t=F[b].filter(high).sort(desc);assert(t.length===S[b].length&&t.every((x,j)=>x===S[b][j]),'small mismatch');
  }
 }
 return S;
}

function setup(){
 const defs=[[1n,1n],[4n,5n],[2n,3n],[8n,15n],[1n,2n],[7n,15n]];
 const t=Date.now(), packs=defs.map(([a,d],i)=>{
  const S=i===0?Array.from({length:B+1},()=>[]):shells(a,d);
  return {a,d,S,cap:E.map(v=>a*v/d)};
 });
 const weak=packs.at(-1), W=weak.S.map(x=>new Set(x));
 return {packs, W, setupMs:Date.now()-t,entries:packs.reduce((n,p)=>n+p.S.reduce((z,r)=>z+r.length,0),0)};
}
function lower(A,x,strict){
 let l=0,r=A.length;
 while(l<r){
  const m=(l+r)>>1;
  if(strict?A[m]>=x:A[m]>x)l=m+1;
  else r=m;
 }return l;
}
function product(n,b,{packs,W},adapt){
 const init=packs.find(p=>p.a<p.d&&p.d*p.d*n>p.a*p.a*E[b]);
 if(!init)return null;
 const R=new Set();let hits=0,pairs=0,checks=0,choice=0;
 const bound=(p,i,j)=>{
  const lo=lower(p.S[i],n,true);
  const hi=lower(p.S[i],(n+E[j]-1n)/E[j]-1n,false);
  return [lo,Math.max(lo,hi)];
 };
 const ordered=(x,y,i,j)=>{
  if(x>y){[x,y]=[y,x];[i,j]=[j,i];}
  if(x===y&&i>j)[i,j]=[j,i];
  return [String(x),i,j].join(':');
 }
 function scan(p,i,j,lim){
  for(let k=lim[0];k<lim[1];k++){
   const x=p.S[i][k];if(x<=1n||x>=n)continue;
   checks++;
   if(n%x)continue;
   const y=n/x;if(y<2n||y>E[j])continue;
   const w=packs.at(-1);
   if(y>w.cap[j]&&!W[j].has(y))continue;
   hits++;R.add(ordered(x,y,i,j));
  }
 }
 for(let i=1;2*i<=b;i++){
  const j=b-i;
  if(E[i]*E[j]<n)continue;
  pairs++;
  if(!adapt){
   scan(init,i,j,bound(init,i,j));
   if(i!==j)scan(init,j,i,bound(init,j,i));
   continue;
  }
  const L=packs.map(p=>bound(p,i,j)),G=i===j?L:packs.map(p=>bound(p,j,i));
  let best=null;
  for(let x=0;x<packs.length;x++)for(let y=0;y<packs.length;y++){
   if(packs[x].cap[i]*packs[y].cap[j]>=n)continue;
   if(i===j&&x!==y)continue;
   choice++;
   const v=(L[x][1]-L[x][0])+(i===j?0:G[y][1]-G[y][0]);
   if(!best||v<best.v)best={x,y,v};
  }
  assert(best,'no coverage pair');
  scan(packs[best.x],i,j,L[best.x]);
  if(i!==j)scan(packs[best.y],j,i,G[best.y]);
 }
 return {roots:[...R].sort(),hits,pairs,checks,choice};
}
function replay(need,timed=false){
 const s=setup(), results=[],times=[];
 const small=Array.from({length:14},(_,i)=>i+2);
 let smallTests=0;
 for(const b of small)for(let n=2n;n<=E[b];n++){
  if(225n*n<=49n*E[b])continue;
  const p=product(n,b,s,true);
  const truth=new Set();
  for(let i=1;2*i<=b;i++)for(const x of F[i])for(const y of F[b-i]){
   if(x<=1n||y<=1n||x*y!==n)continue;
   if(x<y)truth.add(String(x)+':'+i+':'+(b-i));
   else if(y<x)truth.add(String(y)+':'+(b-i)+':'+i);
   else truth.add(String(x)+':'+i+':'+(b-i));
  }
  // Screened roots can include an unproved low-magnitude companion, never omit an attainable root.
  A([...truth].every(r=>p.roots.includes(r)),'small lost product');
  const v=product(n,b,s,false);
  A(v.roots.join()===p.roots.join(),'small adaptive mismatched result');
  smallTests++;
 }
 const t=Date.now;
 for(const [n,b] of need){
  const a=product(BigInt(n),b,s,false),c=product(BigInt(n),b,s,true);
  A(a.roots.join()===c.roots.join(),'frontier mismatched result');
  results.push({n,b,roots:a.roots,baseline:a.checks,adaptive:c.checks,splitChecks:a.pairs,options:c.choice});
 }
 if(timed){
  function sweep(use){const e=t();let v=0;for(const [n,b] of need)v+=product(BigInt(n),b,s,use).checks;return [t()-e,v];}
  sweep(false);sweep(true);
  for(let i=0;i<5;i++){const a=sweep(i%2===0),b=sweep(i%2!==0);times.push(i%2===0?{base:b,opt:a}:{base:a,opt:b});}
 }
 return timed?{setupMs:s.setupMs,times}:{smallTests,catalogEntries:s.entries,results};
}
const A=assert;

console.log(JSON.stringify(replay(require('./obligations.json'),process.argv.includes('--timing')),null,2));
