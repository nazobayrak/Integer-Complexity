'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
let seed=722027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
function flow(weights,neigh,dem){let n=weights.length,t=dem.length,N=n+t+2,s=N-2,z=N-1,C=Array.from({length:N},()=>Array(N).fill(0));let total=dem.reduce((a,b)=>a+b,0),sup=weights.reduce((a,b)=>a+b,0);
 for(let i=0;i<n;i++){C[s][i]=weights[i];for(let j of neigh[i])C[i][n+j]=sup+total+1;}for(let j=0;j<t;j++)C[n+j][z]=dem[j];
 let value=0;for(;;){let prev=Array(N).fill(-1),Q=[s];prev[s]=s;for(let k=0;k<Q.length&&prev[z]<0;k++){let u=Q[k];for(let v=0;v<N;v++)if(C[u][v]>0&&prev[v]<0){prev[v]=u;Q.push(v);}}if(prev[z]<0)break;let d=Infinity;for(let v=z;v!==s;v=prev[v])d=Math.min(d,C[prev[v]][v]);for(let v=z;v!==s;v=prev[v]){let u=prev[v];C[u][v]-=d;C[v][u]+=d;}value+=d;}return value;
}
function hall(weights,neigh,dem){for(let S=1;S<1<<dem.length;S++){let a=dem.reduce((v,w,j)=>v+(S>>j&1?w:0),0),b=weights.reduce((v,w,i)=>v+(neigh[i].some(j=>S>>j&1)?w:0),0);if(a>b)return false;}return true;}
function assignment(weights,neigh,dem){let loads=Array(dem.length).fill(0);function rec(i){if(i===weights.length)return loads.every((v,j)=>v>=dem[j]);if(rec(i+1))return true;for(let j of neigh[i]){loads[j]+=weights[i];let yes=rec(i+1);loads[j]-=weights[i];if(yes)return true;}return false;}return rec(0);}
function round(weights,cost,x,D){let n=weights.length,t=x[0].length,slots=[],meta=[],fractionCost=0;
 for(let j=0;j<t;j++){let order=Array.from({length:n},(_,i)=>i).filter(i=>x[i][j]>0).sort((a,b)=>weights[b]-weights[a]||a-b),cur={m:0,mass:0,items:[]},local=[],load=0;
 for(let i of order){let left=x[i][j];load+=left*weights[i];fractionCost+=left*cost[i][j];while(left){let a=Math.min(left,D-cur.m);cur.m+=a;cur.mass+=a*weights[i];cur.items.push(i);left-=a;if(cur.m===D){local.push(cur);cur={m:0,mass:0,items:[]};}}}
 if(cur.m)local.push(cur);let full=local.filter(s=>s.m===D),first=local[0]?.mass??0,last=full.at(-1)?.mass??0,partial=cur.mass,cap=order.length?weights[order[0]]:0;
 for(let s of full)slots.push({j,items:[...new Set(s.items)]});meta.push({load,first,last,partial,cap,full:full.length});
 }
 let memo=new Map;function dp(k,mask){if(k===slots.length)return {cost:0,choices:[]};let key=k+','+mask;if(memo.has(key))return memo.get(key);let best={cost:Infinity,choices:[]};for(let i of slots[k].items)if(!(mask>>i&1)){let q=dp(k+1,mask|(1<<i)),c=q.cost+cost[i][slots[k].j];if(c<best.cost)best={cost:c,choices:[i,...q.choices]};}memo.set(key,best);return best;}let b=dp(0,0);assert(Number.isFinite(b.cost),'full slots no matching');assert(b.cost*D<=fractionCost,'cost');
 let loads=Array(t).fill(0),counts=Array(t).fill(0);for(let k=0;k<slots.length;k++){loads[slots[k].j]+=weights[b.choices[k]];counts[slots[k].j]++;}
 for(let j=0;j<t;j++){let m=meta[j],L=loads[j]*D;assert(counts[j]===m.full,'floor count');assert(L>=m.load-m.first,'first-slot lower');if(m.full)assert(L<=m.load+D*m.cap-m.last-m.partial,'upper');else assert(L===0,'empty round');}
 return{loads,counts,cost:b.cost,meta,slots:slots.length};
}
let graphs=0,cutChecks=0,uniformChecks=0,weightedGap=0,roundFixtures=0,targetChecks=0,slots=0,sharp=0,dualSupportChecks=0;
for(let z=0;z<1500;z++){let n=1+rand(7),t=1+rand(4),w=Array.from({length:n},()=>1+rand(8)),nei=Array.from({length:n},()=>Array.from({length:t},(_,j)=>j).filter(()=>rand(3)>0)),dem=Array.from({length:t},()=>rand(10)),yes=hall(w,nei,dem);
 assert(yes===(flow(w,nei,dem)===dem.reduce((a,b)=>a+b,0)),'weighted cut');graphs++;cutChecks+=(1<<t)-1;
 let u=1+rand(5),k=dem.map(b=>Math.ceil(b/u)),U=Array(n).fill(1);assert(hall(U,nei,k)===assignment(Array(n).fill(u),nei,dem),'uniform exact Hall');uniformChecks++;
 if(yes&&!assignment(w,nei,dem))weightedGap++;
}
for(let z=0;z<2000;z++){let n=1+rand(8),t=1+rand(4),D=6,weights=Array.from({length:n},()=>1+rand(15)),cost=Array.from({length:n},()=>Array.from({length:t},()=>rand(10))),x=Array.from({length:n},()=>Array(t).fill(0));
 for(let i=0;i<n;i++)for(let k=0;k<D;k++){let j=rand(t+2);if(j<t)x[i][j]++;}let a=round(weights,cost,x,D);roundFixtures++;targetChecks+=t;slots+=a.slots;
}
for(let t=2;t<=20;t++){let n=t-1,x=Array.from({length:n},()=>Array(t).fill(1)),w=Array(n).fill(1),c=Array.from({length:n},()=>Array(t).fill(0));let a=round(w,c,x,t);assert(a.loads.some(v=>v===0)&&a.meta.every(m=>m.load===t-1),'sharp family');sharp++;}
assert(hall([2,2,2],[[0,1],[0,1],[0,1]],[3,3])&&!assignment([2,2,2],[[0,1],[0,1],[0,1]],[3,3]),'partition failure');
for(let z=0;z<400;z++){let n=1+rand(6),t=1+rand(3),w=Array.from({length:n},()=>1+rand(8)),nei=Array.from({length:n},()=>Array.from({length:t},(_,j)=>j).filter(()=>rand(2))),cost=Array.from({length:n},()=>Array.from({length:t},()=>[rand(5),rand(5)])),lam=Array.from({length:t},()=>rand(9)-4),mu=[rand(4),rand(4)];
 let f=(i,j)=>lam[j]*w[i]-mu[0]*cost[i][j][0]-mu[1]*cost[i][j][1],expected=nei.reduce((a,v,i)=>a+Math.max(0,...v.map(j=>f(i,j))),0),best=-Infinity;
 function rec(i,c){if(i===n){best=Math.max(best,c);return;}rec(i+1,c);for(let j of nei[i])rec(i+1,c+f(i,j));}rec(0,0);assert(best===expected,'dual support');dualSupportChecks++;
}

console.log(JSON.stringify({graphs,cutChecks,uniformChecks,weightedGap,roundFixtures,targetChecks,slots,sharp,dualSupportChecks}));