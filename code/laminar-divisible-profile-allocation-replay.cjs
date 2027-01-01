'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},min=(a,b)=>a<b?a:b,sum=a=>a.reduce((s,x)=>s+x,0n),pop=m=>{let c=0;while(m){m&=m-1;c++}return c};
let seed=752027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
function structure(t,groups){let full=(1<<t)-1,G=[...new Set([...groups,full,...Array.from({length:t},(_,i)=>1<<i)])].sort((a,b)=>pop(a)-pop(b)||a-b);for(let a of G)for(let b of G)assert(!(a&b)||(a&b)===a||(a&b)===b,'laminar');let children=new Map(G.map(x=>[x,[]]));for(let x of G)if(x!==full){let p=G.find(y=>x!==y&&(x&y)===x);children.get(p).push(x)}return {G,children,full};}
function profile(w,B,mask){return w.map(v=>sum(B.filter((_,i)=>mask>>i&1).map(b=>b/v*v)));}
function batch(U,w,j,C){let v=C*w[j];if(U[j]<v)return null;let a=U[j]-v;return U.map((x,k)=>k<=j?x-v:min(x,a/w[k]*w[k]));}
function solve(w,B,groups,jobs,reverse=false){
 let {G,children,full}=structure(B.length,groups),P=new Map;for(let g of G){let kids=children.get(g),U=kids.length?w.map((_,k)=>sum(kids.map(c=>P.get(c)[k]))):profile(w,B,g),local=jobs.filter(x=>x.g===g).slice().sort((a,b)=>reverse?b.j-a.j:a.j-b.j);for(let x of local){let v=batch(U,w,x.j,x.C);if(!v)return {ok:false,g,j:x.j};U=v;}P.set(g,U);}return{ok:true,P,root:P.get(full)};
}
function reconstruct(w,B,groups,jobs,reverse=false){
 let {G,full}=structure(B.length,groups),R=B.slice(),chunks=[],P=new Map;
 for(let g of G){let local=jobs.filter(x=>x.g===g).slice().sort((a,b)=>reverse?b.j-a.j:a.j-b.j);
  for(let x of local){let C=x.C;while(C){let k=-1,l=w.length;for(let i=0;i<R.length;i++)if(g>>i&1&&R[i]>=w[x.j]){let a=x.j;while(a<w.length-1&&(R[i]/w[a])%(w[a+1]/w[a])===0n)a++;if(a<l){l=a;k=i;}}if(k<0)return{ok:false};assert(l<w.length-1,'sentinel');let avail=(R[k]%w[l+1])/w[x.j],d=min(C,avail);assert(d>0n,'positive chunk');R[k]-=d*w[x.j];C-=d;chunks.push({g,j:x.j,target:k,count:d});}}
  P.set(g,profile(w,R,g));
 }return{ok:true,R,chunks,P,root:P.get(full)};
}
function brute(w,B,jobs,mask){let list=[];for(let x of jobs)if((x.g&mask)===x.g)for(let z=0;z<Number(x.C);z++)list.push(x);list.sort((a,b)=>pop(a.g)-pop(b.g));let R=B.slice(),max=null,visits=0,solutions=0;function rec(i){visits++;if(i===list.length){solutions++;let U=profile(w,R,mask);max=max?max.map((x,k)=>x>U[k]?x:U[k]):U;return;}let x=list[i];for(let t=0;t<R.length;t++)if(x.g>>t&1&&R[t]>=w[x.j]){R[t]-=w[x.j];rec(i+1);R[t]+=w[x.j];}}
 rec(0);return{max,visits,solutions};}
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
let fixtures=0,feasible=0,subtrees=0,dominanceChecks=0,bruteVisits=0,solutions=0,reverseChecks=0,batchChecks=0,huge=0,chunks=0;
for(let z=0;z<1100;z++){let t=1+rand(5),w=[1n];for(let j=0;j<3;j++)w.push(w.at(-1)*BigInt(2+rand(3)));let groups=[],gen=(lo,hi)=>{let m=((1<<hi)-1)^((1<<lo)-1);groups.push(m);if(hi-lo>1){let mid=lo+1+rand(hi-lo-1);gen(lo,mid);gen(mid,hi);}};gen(0,t);let N=rand(9),jobs=Array.from({length:N},()=>({g:groups[rand(groups.length)],j:rand(3),C:1n})),B=Array(t).fill(0n);
 if(z%3===0){for(let x of jobs){let a=Array.from({length:t},(_,i)=>i).filter(i=>x.g>>i&1),i=a[rand(a.length)];B[i]+=w[x.j];}B=B.map(x=>x+BigInt(rand(3)));}else B=B.map(()=>BigInt(rand(15)));while(B.some(x=>x>=w.at(-1)))w.push(w.at(-1)*2n);
 let a=solve(w,B,groups,jobs),b=solve(w,B,groups,jobs,true),c=reconstruct(w,B,groups,jobs),full=(1<<t)-1;assert(a.ok===b.ok&&a.ok===c.ok,'order/reconstruction');reverseChecks++;
 for(let g of groups){let childJobs=jobs.filter(x=>(x.g&g)===x.g),oracle=brute(w,B,childJobs,g);bruteVisits+=oracle.visits;solutions+=oracle.solutions;subtrees++;if(a.ok){assert(oracle.max&&eq(a.P.get(g),oracle.max)&&eq(c.P.get(g),oracle.max),'subtree dominance');dominanceChecks+=w.length;}else if(g===full)assert(!oracle.max,'false failure');}
 if(a.ok){assert(eq(a.root,b.root),'order-independent maximal profiles');feasible++;chunks+=c.chunks.length;}fixtures++;
}
for(let z=0;z<1200;z++){let w=[1n];for(let j=0;j<4;j++)w.push(w.at(-1)*BigInt(2+rand(3)));let B=Array.from({length:1+rand(5)},()=>BigInt(rand(Number(w.at(-1))))),U=profile(w,B,(1<<B.length)-1),j=rand(4),C=BigInt(rand(12)),v=batch(U,w,j,C),x=U;for(let i=0n;i<C&&x;i++)x=batch(x,w,j,1n);assert(v===null?x===null:!!x&&eq(v,x),'batch');batchChecks++;}
for(let z=0;z<100;z++){let w=[1n];for(let j=0;j<80;j++)w.push(w.at(-1)*BigInt(2+rand(4)));let t=4,groups=[1,2,4,8,3,12,15],jobs=[],B=Array(t).fill(0n);for(let i=0;i<20;i++){let g=groups[rand(groups.length)],j=rand(70),C=10n**BigInt(20+rand(60))+BigInt(rand(100)),a=Array.from({length:t},(_,i)=>i).filter(i=>g>>i&1),k=a[rand(a.length)];jobs.push({g,j,C});B[k]+=C*w[j];}
 while(B.some(x=>x>=w.at(-1)))w.push(w.at(-1)*2n);let a=solve(w,B,groups,jobs),c=reconstruct(w,B,groups,jobs);assert(a.ok&&c.ok&&c.R.every(x=>x===0n)&&a.root.every(x=>x===0n),'huge exact');huge++;chunks+=c.chunks.length;
}
console.log(JSON.stringify({fixtures,feasible,subtrees,dominanceChecks,bruteVisits,solutions,reverseChecks,batchChecks,huge,chunks}));