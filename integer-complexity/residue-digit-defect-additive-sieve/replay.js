"use strict";
const assert=(v,msg)=>{if(!v)throw Error(msg||'failed');};
const M=27,B=258,ex=[0n,1n],p3=[1n],p8=[1n],p9=[1n];
for(let i=1;i<=4*B;i++)p3.push(3n*p3.at(-1));
for(let i=1;i<=80;i++){p8.push(8n*p8.at(-1));p9.push(9n*p9.at(-1));}
for(let b=2;b<=B;b++)ex[b]=b%3===0?p3[b/3]:b%3===1?4n*p3[(b-4)/3]:2n*p3[(b-2)/3];
const U=Array.from({length:B+1},()=>new Array(M).fill(0n));U[1][1]=1n;
for(let b=2;b<=B;b++){
 const w=U[b];for(let r=0;r<M;r++)w[r]=U[b-1][r];
 for(let i=1;2*i<=b;i++)for(let r=0;r<M;r++)if(U[i][r])for(let s=0;s<M;s++)if(U[b-i][s]){
  const x=U[i][r],y=U[b-i][s],a=x+y,c=x*y;
  if(a>w[(r+s)%M])w[(r+s)%M]=a;
  if(c>w[(r*s)%M])w[(r*s)%M]=c;
 }
 assert(w.reduce((x,y)=>x>y?x:y)===ex[b]);
}
const dig=(n)=>{let s=0;while(n){s+=Number(n%3n);n/=3n;}return s;};
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
// Digits of the upper endpoint or decrease the first differing digit and fill the suffix with twos.
function rangeMax(lo,hi){
 assert(lo>=0n&&lo<=hi);
 let ans=dig(hi),tail=hi,i=0;
 while(tail){
  if(tail%3n>0n){
   const n=tail*p3[i]-1n;
   if(n>=lo)ans=Math.max(ans,dig(tail)-1+2*i);
  }
  tail/=3n;i++;
 }
 return ans;
}
function rDigit(lo,hi,r){
 const q=BigInt(r),m=BigInt(M);
 lo=max(0n,(lo+m-1n-q)/m);hi=(hi-q)/m;
 assert(lo<=hi);
 return dig(q)+rangeMax(lo,hi);
}
const GRID=4;const grid=Array.from({length:2*B+2},(_,i)=>BigInt(i)**4n);
function defectCap(lo,b,R){
 const lhs=lo**12n,rhs=p3[4*b];
 let a=0,z=R+1;
 while(z-a>1){
  const t=(a+z)>>>1;let k=grid[t].toString(2).length-1;
  if(lhs*p9[k]<=rhs*p8[k])a=t;else z=t;
 }
 return a;
}
function ceilResidue(t,r){return t+BigInt((r-Number(t%27n)+27)%27);}
function sieve(n,b){
 const d=dig(n), f=[0,0,0,0];let best=0;const removed=[];
 for(let i=1;2*i<=b;i++){
  const j=b-i,s0=Number(n%27n);
  for(let r=0;r<M;r++){
   const s=(s0-r+M)%M,x=U[i][r],y=U[j][s];
   if(!x||!y||x+y<n)continue;
   const hiX=min(x,n-BigInt(s||27)),hiY=min(y,n-BigInt(r||27));
   const l=ceilResidue(max(1n,n-hiY),r),k=ceilResidue(max(1n,n-hiX),s);
   if(l>hiX||k>hiY)continue;
   f[0]++;
   const dx=rDigit(l,hiX,r),dy=rDigit(k,hiY,s);
   if(dx+dy<d)continue;
   f[1]++;
   const c=defectCap(l,i,dx),e=defectCap(k,j,dy);
   if(c+e>=d){f[2]++;best=Math.max(best,c+e);}
   if(c+e<d){removed.push({i,j,r,s,c,e,d,loX:String(l),loY:String(k),hiX:String(hiX),hiY:String(hiY)});f[3]=1;}
  }
 }
 return {counts:f.slice(0,3),best,removed};
}
// Independently generated exact minimum cost table and true additive roots.
const S=4096,C=[0,1];
for(let n=2;n<=S;n++){
 let v=n;
 for(let a=1;2*a<=n;a++)v=Math.min(v,C[a]+C[n-a]);
 for(let a=2;a*a<=n;a++)if(n%a===0)v=Math.min(v,C[a]+C[n/a]);C[n]=v;
}
let controls=0,intervals=0,tableControls=0;
for(let b=1;ex[b]<=BigInt(S);b++){
 const ref=new Array(M).fill(0n);for(let n=1;n<=Number(ex[b]);n++)if(C[n]<=b)ref[n%M]=BigInt(n);
 assert(ref.every((v,r)=>v===U[b][r]));tableControls+=M;
}
for(let b=2;b<=23;b++)for(let n=2;n<=Math.min(S,Number(ex[b]));n++)
 if(C[n]<=b){
  let yes=false;for(let a=1;2*a<=n;a++)if(C[a]+C[n-a]<=b){yes=true;break;}
  if(yes){assert(sieve(BigInt(n),b).counts[2]>0);controls++;}
 }
for(let lo=0;lo<=310;lo+=3)for(let hi=lo;hi<=lo+140;hi+=7){
 let h=0;for(let x=lo;x<=hi;x++)h=Math.max(h,dig(BigInt(x)));
 assert(rangeMax(BigInt(lo),BigInt(hi))===h);intervals++;
}
const corp={small:[],mixed:[],frontier:[]};
for(const b of [32,64,95,128,200,257])for(let j=0;j<32;j++){
 const n=ex[b-1]+1n-27n*BigInt(j);
 corp.small.push({n:String(n),b,...sieve(n,b)});
}
for(const k of [20,40,100,200])for(const u of [0,1,3,7,8]){
 const n=3n**BigInt(k)-2n**BigInt(k),b=3*k+u;if(b<=B)corp.mixed.push({n:String(n),b,...sieve(n,b)});
}
const W=263378037586576709438016325026553778179n,N=W-1n;
for(const [a,b] of [[2,247],[3,246],[6,244],[163,234],[326,232],[489,231],[978,229],[2234,225]]){
 const n=N/BigInt(a);corp.frontier.push({n:String(n),b,...sieve(n,b)});
}
const summaries=Object.fromEntries(Object.entries(corp).map(([k,v])=>[k,{targets:v.length,allocations:[0,1,2].map(i=>v.reduce((s,x)=>s+x.counts[i],0)),empty:[0,1,2].map(i=>v.filter(x=>!x.counts[i]).length)}]));
console.log(JSON.stringify({M,B,controls,intervals,tableControls,summaries,corp},null,2));
