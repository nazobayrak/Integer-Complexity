"use strict";

function bits(P){let a=[];for(let i=0;i<32;i++)if(P>>>i&1)a.push(i);return a}
function prod(A,B){let x=0;for(let a of bits(A))for(let b of bits(B)){if(a&b)throw Error("overlap");x^=1<<(a|b)}return x>>>0}
function shift(A,t){let x=0;for(let a of bits(A)){if(a&t)throw Error("overlap shift");x^=1<<(a|t)}return x>>>0}
function minimize(par,P){let n=par.length,child=Array.from({length:n},()=>[]),roots=[],D=new Array(n).fill(0);for(let i=0;i<n;i++)(par[i]<0?roots:child[par[i]]).push(i);for(let i=n-1;i>=0;i--){D[i]|=1<<i;if(par[i]>=0)D[par[i]]|=D[i]}
 let memo=new Map;function run(R,Q){let key=R.join(",")+":"+Q;if(memo.has(key))return memo.get(key);let v=[Infinity,Infinity];
  if(!R.length)v=Q===1?[0,Infinity]:v;
  else if(R.length===1){let i=R[0],t=1<<i,X=0,ok=true;for(let b of bits(Q)){if(b&t)X^=1<<(b^t);else if(b)ok=false}if(ok){let c=Q&1?0:1,t=run(child[i],X>>>0);v=[c+t[c],c+t[1^c]]}}
  else{let mask=(1<<R.length)-1;for(let q=1;q<mask;q+=2){let A=R.filter((_,i)=>q>>i&1),B=R.filter((_,i)=>!(q>>i&1)),ma=A.reduce((m,i)=>m|D[i],0),mb=B.reduce((m,i)=>m|D[i],0),X=0,Y=0;
    for(let b of bits(Q)){if((b&mb)===mb)X^=1<<(b&ma);if((b&ma)===ma)Y^=1<<(b&mb)}
    let Z=prod(X>>>0,Y>>>0);if(Z===Q||((Z^1)>>>0)===Q){let c=Z===Q?0:1,x=run(A,X>>>0),y=run(B,Y>>>0);for(let i=0;i<2;i++)for(let j=0;j<2;j++){let k=i^j^c;v[k]=Math.min(v[k],x[i]+y[j]+c)}}
  }}memo.set(key,v);return v
 }return run(roots,P)
}
let records=new Map,cases=0,counts=0,dt=0;
for(let n=1;n<=7;n++){
 function parents(par){if(par.length<n){for(let j=-1;j<par.length;j++)parents([...par,j]);return}
  let c=Array.from({length:n},()=>[]),roots=[];for(let i=0;i<n;i++)(par[i]<0?roots:c[par[i]]).push(i);
  for(let mask=1;mask<1<<n;mask++){let pos=[],id=Array(n).fill(-1);for(let i=0;i<n;i++)if(mask>>i&1){id[i]=pos.length;pos.push(i)}let r=pos.length,z=n-r;if(r>4||z>3)continue;
   let has=Array.from({length:n},(_,i)=>id[i]>=0);for(let i=n-1;i>=0;i--)if(par[i]>=0&&has[i])has[par[i]]=true;if(has.some(v=>!v))continue;
   let pf=[],pp=[];for(let i of pos){let j=par[i];while(j>=0&&id[j]<0)j=par[j];pp.push(j<0?-1:id[j])}
   let N=Array(n),eps=Array(n);
   for(let i=n-1;i>=0;i--){let q=c[i].reduce((a,j)=>prod(a,pf[j]),1),m=c[i].reduce((a,j)=>a*N[j],1),b=c[i].every(j=>eps[j]);if(id[i]>=0){pf[i]=(shift(q,1<<id[i])^1)>>>0;N[i]=1+m;eps[i]=1}else{pf[i]=(q^1)>>>0;N[i]=m+1-2*Number(b);eps[i]=Number(!b)}if(bits(pf[i]).length!==N[i]||(pf[i]&1)!==eps[i])throw Error("count mismatch");counts++}
   let Q=roots.reduce((a,i)=>prod(a,pf[i]),1),key=pp.join(",")+":"+Q;cases++;let old=records.get(key);if(old===undefined){old={pp,Q,z:[Infinity,Infinity]};records.set(key,old)}old.z[z%2]=Math.min(old.z[z%2],z);
  }
 }parents([])
}
for(let {pp,Q,z} of records.values()){let v=minimize(pp,Q);for(let i=0;i<2;i++)if(Math.min(v[i],4)!==Math.min(z[i],4))throw Error("parity minimal mismatch "+[pp,Q,z,v]);dt+=2}
if([cases,counts,records.size,dt].join(",")!=="11012,73846,1393,2786")throw Error("count mismatch");console.log({cases,counts,profiles:records.size,dt});
