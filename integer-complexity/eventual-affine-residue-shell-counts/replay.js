'use strict';
const B=222,P=[1n],E=[0n,1n],F=[[],[1n]];
for(let i=1;i<=B;i++)P.push(P[i-1]*3n);
for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
for(let b=2;b<=16;b++){const Z=new Set();for(let i=1;i<=b-i;i++)for(const x of F[i])for(const y of F[b-i]){Z.add(x+y);Z.add(x*y);}F[b]=[...Z];}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function period(m){let q=m;while(q%3===0)q/=3;if(q===1)return 1;let x=3%q,p=1;while(x!==1){x=x*3%q;p++;}return p;}
const mods=[1,4,9,13,24,27,72,80];
const out=[];
for(const [a,d] of [[8n,15n],[9n,16n],[3n,5n],[2n,3n],[3n,4n]]){
 const X=[[],[1n]], counts=mods.map(()=>[[],[]]);
 for(let b=2;b<=B;b++){
  const high=n=>d*n>a*E[b], Z=new Set();
  if(b<=16)for(const n of F[b]){if(high(n))Z.add(n);}
  else for(let i=1;i<=b-i;i++){
   const j=b-i;
   if(high(E[i]+E[j])){
    // Prove the search retains all possible additive children on this horizon.
    if(i!==1||a*E[b]-d<a*E[j])throw Error('additive inheritance '+b);
    for(const y of X[j]){if(!high(y+1n))break;Z.add(y+1n);}
   }
   if(E[i]*E[j]>E[b])throw Error('multiplication inheritance');
   for(const x of X[i]){if(!high(x*E[j]))break;
    for(const y of X[j]){const n=x*y;if(!high(n))break;Z.add(n);}}
  }
  X[b]=[...Z].sort((x,y)=>x>y?-1:x<y?1:0);
  for(const [k,m] of mods.entries()){
   const M=BigInt(m), C=Array(m).fill(0);for(const n of Z)C[Number(n%M)]++;counts[k][b]=C;
  }
 }
 const rows=[];
 for(const [k,m] of mods.entries()){
  const p=period(m), step=3*p, min=96+2*step;
  let cells=0,maxLateDiff=0;
  for(let b=min;b<=B;b++)for(let r=0;r<m;r++){
   const ds=counts[k][b][r]-2*counts[k][b-step][r]+counts[k][b-2*step][r];maxLateDiff=Math.max(maxLateDiff,Math.abs(ds));cells++;
  }
  const d1=3*p, summary=[];
  for(let s=0;s<3;s++){
   let b=3*60+s;
   summary.push({b,total:counts[k][b].reduce((a,b)=>a+b),gainPerPeriod:counts[k][b].map((v,r)=>v-counts[k][b-d1][r])});
  }
  rows.push({m,p,cells,maxLateDiff,summary});
 }
 out.push({threshold:a+'/'+d,B,rows});
}
console.log(JSON.stringify(out,null,2));
