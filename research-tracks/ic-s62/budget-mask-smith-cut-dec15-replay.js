"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=(a,m)=>(a%m+m)%m;
function rank(A,p){A=A.map(r=>r.slice());let h=0;for(let j=0;j<(A[0]?.length||0)&&h<A.length;j++){let i=h;while(i<A.length&&!mod(A[i][j],p))i++;if(i===A.length)continue;[A[i],A[h]]=[A[h],A[i]];let inv=1;while(mod(inv*A[h][j],p)!==1)inv++;for(i=h+1;i<A.length;i++){let c=mod(A[i][j]*inv,p);for(let k=j;k<A[i].length;k++)A[i][k]=mod(A[i][k]-c*A[h][k],p)}h++}return h}
function orbit(g,m,L){let a=[],x=1n;for(let i=0;i<L;i++){a.push(x);x=x*BigInt(g)%BigInt(m)}assert(x===1n&&new Set(a).size===L,"order");return a}
let stats={cases:0,entries:0,rankChecks:0,raises:0,graphChecks:0},example=[];
for(let [L,m,g] of [[2,3,2],[3,7,2],[4,5,2],[9,19,4]]){let v=orbit(g,m,L);
for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let t=0;t<L;t++)for(let cap=0;cap<=24;cap++){
 let w=x=>1+(x%3),K=a+b-1,full=new Set(),blocks=new Map(),graph=new Set();
 let T=v.map((x,i)=>v.map((y,j)=>{let ok=x**BigInt(a)*y**BigInt(b)%BigInt(m)===v[t];assert(ok===(mod(a*i+b*j-t,L)===0),"arithmetic");if(ok)full.add(mod(a*i,L));return +(ok&&K+a*w(i)+b*w(j)<=cap)}));
 for(let i=0;i<L;i++){let k=T[i].reduce((s,x)=>s+x,0),u=mod(a*i,L);if(k){if(!blocks.has(u))blocks.set(u,new Set());blocks.get(u).add(k)}}
 let R=[...blocks.values()].reduce((s,x)=>s+x.size,0);
 for(let p of [2,3,5,37]){assert(rank(T,p)===R,"Ferrers");stats.rankChecks++}
 // Actual deterministic input-output graph under cap, target-independent.
 let M=v.flatMap((x,i)=>v.map((y,j)=>{let z=mod(a*i+b*j,L),ok=K+a*w(i)+b*w(j)<=cap;if(ok)graph.add(z);return v.map((_,k)=>+(ok&&z===k))}));
 assert(rank(M,3)===graph.size,"graph rank");stats.graphChecks++;
 stats.cases++;stats.entries+=L*L;stats.raises+=+(R>full.size);
 if(L===2&&a===2&&b===2&&t===0&&[7,9,11].includes(cap))example.push({cap,T,R,full:full.size,graphRank:graph.size});
}}
assert(example.map(x=>x.R).join()==="1,2,1","minimal example");
console.log(JSON.stringify({stats,example}));