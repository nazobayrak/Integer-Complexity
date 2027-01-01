'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},min=(a,b)=>a<b?a:b,sum=a=>a.reduce((s,x)=>s+x,0n),pop=m=>{let c=0;while(m){m&=m-1;c++}return c};
const fl=(x,w)=>(x>=0n?x/w:(x-w+1n)/w)*w;
function structure(t,groups){let full=(1<<t)-1,G=[...new Set([...groups,full,...Array.from({length:t},(_,i)=>1<<i)])].sort((a,b)=>pop(a)-pop(b)||a-b),children=new Map(G.map(x=>[x,[]]));for(let a of G)for(let b of G)assert(!(a&b)||(a&b)===a||(a&b)===b,'laminar');for(let x of G)if(x!==full){let p=G.find(y=>x!==y&&(x&y)===x);children.get(p).push(x)}return{G,children,full};}
function profile(w,B,mask){return w.map(v=>sum(B.filter((_,i)=>mask>>i&1).map(b=>b/v*v)));}
function solve(w,B,groups,jobs,real=false){
 let {G,children,full}=structure(B.length,groups),P=new Map,feas=true,ops=0;
 for(let g of G){let kids=children.get(g),U=kids.length?w.map((_,k)=>sum(kids.map(c=>P.get(c)[k]))):profile(w,B,g),C=w.map(()=>0n);
  for(let j of jobs)if(j.g===g)C[j.j]+=j.C;
  let W=0n;for(let k=w.length-1;k>=0;k--){W+=C[k]*w[k];U[k]-=W;ops++;}
  for(let k=1;k<w.length;k++){U[k]=min(U[k],real?U[k-1]:fl(U[k-1],w[k]));ops++;}
  if(U.some(x=>x<0n))feas=false;P.set(g,U);
 }return{P,ok:feas,root:P.get(full),ops};
}
function seq(w,B,groups,jobs,reverse=false){
 let {G,children,full}=structure(B.length,groups),P=new Map;
 for(let g of G){let kids=children.get(g),U=kids.length?w.map((_,k)=>sum(kids.map(c=>P.get(c)[k]))):profile(w,B,g),local=jobs.filter(x=>x.g===g).slice().sort((a,b)=>reverse?b.j-a.j:a.j-b.j);for(let x of local){let v=x.C*w[x.j];if(U[x.j]<v)return{ok:false};let d=U[x.j]-v;U=U.map((z,k)=>k<=x.j?z-v:min(z,fl(d,w[k])));}P.set(g,U);}
 return{ok:true,P,root:P.get(full)};
}
function brute(w,B,jobs){let list=[];for(let j of jobs)for(let c=0;c<Number(j.C);c++)list.push(j);let R=B.slice();function rec(i){if(i===list.length)return true;let x=list[i];for(let t=0;t<R.length;t++)if(x.g>>t&1&&R[t]>=w[x.j]){R[t]-=w[x.j];if(rec(i+1))return true;R[t]+=w[x.j];}return false;}return rec(0);}
let seed=772027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let controls=0,feasible=0,bruteTests=0,gapChecks=0,lpFalsePositive=0,huge=0,ops=0;
for(let z=0;z<2200;z++){let t=1+rand(5),L=1+rand(5),w=[1n];for(let j=0;j<L;j++)w.push(w.at(-1)*BigInt(2+rand(4)));let groups=[],gen=(lo,hi)=>{groups.push(((1<<hi)-1)^((1<<lo)-1));if(hi-lo>1){let mid=lo+1+rand(hi-lo-1);gen(lo,mid);gen(mid,hi);}};gen(0,t);
 let N=rand(8),jobs=Array.from({length:N},()=>({g:groups[rand(groups.length)],j:rand(L),C:BigInt(1+rand(2))})),B=Array.from({length:t},()=>BigInt(rand(Math.min(35,Number(w.at(-1))))));
 if(z%5===0){B=B.map(()=>0n);for(let j of jobs){let ts=B.map((_,i)=>i).filter(i=>j.g>>i&1);B[ts[rand(ts.length)]]+=w[j.j]*j.C;}while(w.at(-1)<=B.reduce((a,b)=>a>b?a:b,0n))w.push(w.at(-1)*2n);}
 const a=solve(w,B,groups,jobs),b=seq(w,B,groups,jobs),c=seq(w,B,groups,jobs,true),d=solve(w,B,groups,jobs,true);
 assert(a.ok===b.ok&&a.ok===c.ok,'feasibility');if(a.ok){feasible++;for(let [g,U]of a.P)assert(U.every((v,k)=>v===b.P.get(g)[k]&&v===c.P.get(g)[k]),'exact profile');}
 if(z<750){assert(a.ok===brute(w,B,jobs),'brute');bruteTests++;}
 for(let[g,U]of a.P)for(let k=0;k<w.length;k++){let R=d.P.get(g)[k];assert(R>=U[k]&&R-U[k]<=BigInt(pop(g))*(w[k]-1n),'signed rounding gap');gapChecks++;}
 if(d.ok&&!a.ok)lpFalsePositive++;ops+=a.ops;controls++;
}
for(let z=0;z<100;z++){let a=10n**BigInt(20+rand(60)),w=[1n,a,2n*a,12n*a],B=[9n*a+3n,7n*a+5n],groups=[1,2,3],jobs=[{g:1,j:0,C:7n*a},{g:2,j:1,C:3n},{g:3,j:2,C:2n}];let A=solve(w,B,groups,jobs),B0=seq(w,B,groups,jobs);assert(A.ok===B0.ok&&(!A.ok||A.root.every((v,k)=>v===B0.root[k])),'huge batch');huge++;}
let sharp=0;for(let a of [2n,3n,5n,10n,37n,10n**70n+9n])for(let t=2;t<=6;t++){let full=(1<<t)-1,w=[1n,a,2n*a],B=Array(t).fill(a),groups=Array.from({length:t},(_,i)=>1<<i),jobs=groups.map(g=>({g,j:0,C:1n}));let A=solve(w,B,groups,jobs),R=solve(w,B,groups,jobs,true);assert(A.root[1]===0n&&R.root[1]===BigInt(t)*(a-1n),'sharp gap');let C=R.root[1]/a;if(C){let J=[...jobs,{g:full,j:1,C}],a0=solve(w,B,groups,J),r0=solve(w,B,groups,J,true);assert(!a0.ok&&r0.ok,'LP false feasibility');}sharp++;}
const out={controls,feasible,bruteTests,gapChecks,lpFalsePositive,huge,ops,sharp};
if(typeof module!=='undefined'){module.exports={solve,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
