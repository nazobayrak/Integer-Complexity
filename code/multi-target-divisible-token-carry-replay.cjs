'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},min=(a,b)=>a<b?a:b;
let seed=732027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
const sum=A=>A.reduce((x,y)=>x+y,0n);
function solve(w,B,coins){
 let L=w.length-1;assert(w[0]===1n&&w.every((v,i)=>!i||v>w[i-1]&&v%w[i-1]===0n),'radix chain');
 assert(B.every(v=>v>=0n),'demand');assert(B.every(v=>v<w[L]),'sentinel');let n=Array(L).fill(0),costs=Array.from({length:L},()=>[]);
 for(let x of coins){assert(x.j<L,'coin index');n[x.j]++;costs[x.j].push(x.c);}
 let target=sum(B),total=sum(n.map((k,j)=>BigInt(k)*w[j])),cap=w.map(v=>sum(B.map(b=>b/v))*v),fine=0n,cut=true;
 for(let j=0;j<=L;j++){if(fine<target-cap[j])cut=false;if(j<L)fine+=BigInt(n[j])*w[j];}
 let A=0n;for(let j=L-1;j>=0;j--)A=min(cap[j],A+BigInt(n[j])*w[j]);assert(cut===(A===target),'greedy cut');
 let b=Array.from({length:L},(_,j)=>sum(B.map(v=>(v/w[j])%(w[j+1]/w[j]))));
 let dp=new Map([[0n,{cost:0,chosen:[]}]]),states=1;
 for(let j=0;j<L;j++){let P=[0];for(let c of costs[j].sort((a,b)=>a-b))P.push(P.at(-1)+c);let r=w[j+1]/w[j],next=new Map;
  for(let [carry,o] of dp)for(let u=0;u<=n[j];u++){let s=carry+BigInt(u)-b[j];if(s<0n||s%r)continue;let c=s/r,price=o.cost+P[u];assert(c<=BigInt(coins.length),'carry cap');if(!next.has(c)||next.get(c).cost>price)next.set(c,{cost:price,chosen:[...o.chosen,u]});}
  dp=next;states+=dp.size;
 }
 let optimum=dp.get(0n)??null;assert(!!optimum===cut,'carry feasibility');
 if(optimum){let remain=B.slice();for(let j=L-1;j>=0;j--)for(let k=0;k<optimum.chosen[j];k++){let t=remain.findIndex(x=>x>=w[j]);assert(t>=0,'greedy reconstruct');remain[t]-=w[j];}assert(remain.every(x=>!x),'empty remainder');}
 return {cut,all:cut&&total===target,optimum,A,states};
}
function brute(w,B,coins,all){let rem=B.slice(),best=Infinity,max=0n,total=sum(B);
 function rec(i,c){if(i===coins.length){let a=total-sum(rem);if(a>max)max=a;if(a===total)best=Math.min(best,c);return;}
  let q=coins[i];if(!all)rec(i+1,c);for(let t=0;t<rem.length;t++)if(rem[t]>=w[q.j]){rem[t]-=w[q.j];rec(i+1,c+q.c);rem[t]+=w[q.j];}}
 rec(0,0);return {best,max};
}
let fixtures=0,feasible=0,allFeasible=0,costChecks=0,states=0,maxFillChecks=0,huge=0,mixed=0;
for(let z=0;z<1800;z++){let L=2+rand(4),w=[1n];for(let j=0;j<L;j++)w.push(w.at(-1)*BigInt(2+rand(3)));let n=rand(9),t=1+rand(4),coins=Array.from({length:n},()=>({j:rand(L),c:rand(20)})),B=Array(t).fill(0n);
 if(z%3===0){for(let i=0;i<coins.length;i++){let a=rand(t+1);if(a<t&&B[a]+w[coins[i].j]<w[L])B[a]+=w[coins[i].j];}}
 else B=B.map(()=>BigInt(rand(Math.min(20,Number(w[L])))));
 let r=solve(w,B,coins),b=brute(w,B,coins,false),a=brute(w,B,coins,true);
 assert(r.cut===Number.isFinite(b.best),'optional');assert(r.all===Number.isFinite(a.best),'mandatory');assert(r.A===b.max,'maximum fill');maxFillChecks++;assert((r.optimum?.cost??Infinity)===b.best,'minimum price');costChecks++;if(r.cut)feasible++;if(r.all)allFeasible++;states+=r.states;fixtures++;if(new Set(w.slice(1).map((x,i)=>String(x/w[i]))).size>1)mixed++;
}
for(let z=0;z<100;z++){let w=[1n];for(let j=0;j<200;j++)w.push(w.at(-1)*BigInt(2+rand(4)));let coins=Array.from({length:25},()=>({j:rand(200),c:rand(25)})),B=Array(3).fill(0n);for(let i=0;i<coins.length;i++)B[i%3]+=w[coins[i].j];while(B.some(b=>b>=w.at(-1)))w.push(w.at(-1)*2n);
 let r=solve(w,B,coins);assert(r.all&&r.optimum.cost===coins.reduce((s,x)=>s+x.c,0),'huge mandatory');huge++;states+=r.states;
}
console.log(JSON.stringify({fixtures,feasible,allFeasible,costChecks,states,maxFillChecks,huge,mixed}));