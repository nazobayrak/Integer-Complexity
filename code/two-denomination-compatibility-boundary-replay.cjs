'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
let seed=742027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
function alloc(unitAdj,B,heavyGroups,groupOf,d){
 let n=unitAdj.length,t=B.length,L=Array(t).fill(0),order=unitAdj.map((_,i)=>i).sort((a,b)=>unitAdj[a].length-unitAdj[b].length);
 function rec(k){if(k===n){let need=Array(heavyGroups.length).fill(0);for(let j=0;j<t;j++){let x=B[j]-L[j];if(x<0||x%d)return false;need[groupOf[j]]+=x/d;}return need.every((v,g)=>v===heavyGroups[g]);}
  let i=order[k];for(let j of unitAdj[i])if(L[j]<B[j]){L[j]++;let yes=rec(k+1);L[j]--;if(yes)return true;}return false;}
 return rec(0);
}
function matchGadget(unitAdj,B,H){
 let n=unitAdj.length,S=B.reduce((s,x)=>s+x,0);if(n+2*H!==S)return false;let edges=Array.from({length:n+S},()=>[]),link=(a,b)=>{edges[a].push(b);edges[b].push(a);},slots=[],at=n;
 for(let j=0;j<B.length;j++){let a=Array.from({length:B[j]},()=>at++);slots.push(a);for(let k=0;k+1<a.length;k+=2)link(a[k],a[k+1]);}
 for(let i=0;i<n;i++)for(let j of unitAdj[i])for(let s of slots[j])link(i,s);
 let memo=new Map,full=(1n<<BigInt(edges.length))-1n;
 function rec(mask){if(!mask)return true;if(memo.has(mask))return memo.get(mask);let best=-1,opts=[];for(let i=0;i<edges.length;i++)if(mask>>BigInt(i)&1n){let e=edges[i].filter(j=>mask>>BigInt(j)&1n);if(best<0||e.length<opts.length){best=i;opts=e;if(!e.length)break;}}
 let yes=opts.some(j=>rec(mask^(1n<<BigInt(best))^(1n<<BigInt(j))));memo.set(mask,yes);return yes;}
 return rec(full);
}
function source3D(n,trip){let X=new Set,Y=new Set;function rec(z){if(z===n)return true;for(let [x,y,w] of trip)if(w===z&&!X.has(x)&&!Y.has(y)){X.add(x);Y.add(y);let yes=rec(z+1);X.delete(x);Y.delete(y);if(yes)return true;}return false;}return rec(0);}
function destBinary(n,trip){let groups=Array(n).fill(-1),groupOf=[],adj=Array.from({length:2*n},()=>[]);for(let j=0;j<trip.length;j++){let [x,y,z]=trip[j];groups[z]++;groupOf.push(z);adj[x].push(j);adj[n+y].push(j);}if(groups.some(v=>v<0))return false;return alloc(adj,Array(trip.length).fill(2),groups,groupOf,2);}
function destTernary(n,trip){let m=trip.length;if(m<n)return false;let adj=Array.from({length:3*n},()=>[]);for(let j=0;j<m;j++){let [x,y,z]=trip[j];adj[x].push(j);adj[n+y].push(j);adj[2*n+z].push(j);}return alloc(adj,Array(m).fill(3),[m-n],Array(m).fill(0),3);}
function destQuaternary(n,trip){let sets=[];for(let q of trip)for(let d=0;d<n;d++)sets.push([...q,d]);let m=sets.length;if(m<n)return false;let adj=Array.from({length:4*n},()=>[]);for(let j=0;j<m;j++){let s=sets[j];for(let k=0;k<4;k++)adj[k*n+s[k]].push(j);}return alloc(adj,Array(m).fill(4),[m-n],Array(m).fill(0),4);}
let binary=0,binaryYes=0,oddDemand=0,reductions=0,yes=0,quaternary=0;
for(let z=0;z<1400;z++){let t=1+rand(5),B=Array.from({length:t},()=>1+rand(4)),D=B.reduce((s,x)=>s+x,0);if(D>14)continue;let H=rand(1+Math.floor(D/2)),n=D-2*H,adj=Array.from({length:n},()=>Array.from({length:t},(_,j)=>j).filter(()=>rand(3)>0));
 let a=alloc(adj,B,[H],Array(t).fill(0),2),b=matchGadget(adj,B,H);assert(a===b,'binary global matching');binary++;if(a)binaryYes++;if(B.some(x=>x%2))oddDemand++;
}
for(let z=0;z<1200;z++){let n=1+rand(3),trip=[];for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let w=0;w<n;w++)if(rand(4)===0)trip.push([x,y,w]);
 if(z%3===0)for(let i=0;i<n;i++)if(!trip.some(v=>v[0]===i&&v[1]===i&&v[2]===i))trip.push([i,i,i]);
 if(trip.length>10)continue;let a=source3D(n,trip);assert(a===destBinary(n,trip)&&a===destTernary(n,trip),'3DM reductions');reductions++;if(a)yes++;
 if(n<=2){assert(a===destQuaternary(n,trip),'binary skipped-denomination reduction');quaternary++;}
}
let even=[[0,0,0],[0,1,1],[1,0,1],[1,1,0]];assert(!source3D(2,even)&&!destBinary(2,even)&&!destTernary(2,even),'fractional parity counterexample');
for(let t of even){let count=t.reduce((a,b)=>a+b,0);assert(count%2===0,'even');} // Each element occurs twice, so half each incidence meets all unit demands.
function pricedBrute(adj,B,price,heavy){
 let L=Array(B.length).fill(0),best=Infinity;
 function rec(i,c){if(i===adj.length){let h=0;for(let j=0;j<B.length;j++){let r=B[j]-L[j];if(r%2)return;h+=r/2;}if(h<=heavy.length)best=Math.min(best,c+heavy.slice(0,h).reduce((a,b)=>a+b,0));return;}rec(i+1,c);for(let j of adj[i])if(L[j]<B[j]){L[j]++;rec(i+1,c+price[i][j]);L[j]--;}}
 rec(0,0);return best;
}
function pricedGadget(adj,B,price,heavy){
 let n=adj.length,S=B.reduce((a,b)=>a+b,0),best=Infinity;
 for(let h=0;h<=heavy.length;h++){let U=S-2*h;if(U<0||U>n)continue;let N=n+S+(n-U),E=Array.from({length:N},()=>[]),link=(a,b,c)=>{E[a].push([b,c]);E[b].push([a,c]);},slots=[],at=n;
 for(let j=0;j<B.length;j++){let a=Array.from({length:B[j]},()=>at++);slots.push(a);for(let k=0;k+1<a.length;k+=2)link(a[k],a[k+1],0);}
 for(let i=0;i<n;i++){for(let j of adj[i])for(let s of slots[j])link(i,s,price[i][j]);for(let d=n+S;d<N;d++)link(i,d,0);}
 let memo=new Map;function rec(mask){if(!mask)return 0;if(memo.has(mask))return memo.get(mask);let i=-1,opts=[];for(let j=0;j<N;j++)if((mask>>>j)&1){let a=E[j].filter(([k])=>(mask>>>k)&1);if(i<0||a.length<opts.length){i=j;opts=a;if(!opts.length)break;}}let v=Infinity;for(let [j,c] of opts){let a=rec(mask^(1<<i)^(1<<j));v=Math.min(v,a+c);}memo.set(mask,v);return v;}
 let v=rec((1<<N)-1);best=Math.min(best,v+heavy.slice(0,h).reduce((a,b)=>a+b,0));}
 return best;
}
let priced=0,pricedFeasible=0;
for(let z=0;z<600;z++){let n=rand(7),t=1+rand(3),B=Array.from({length:t},()=>1+rand(3));if(B.reduce((a,b)=>a+b,0)>8)continue;let adj=Array.from({length:n},()=>Array.from({length:t},(_,j)=>j).filter(()=>rand(3)>0)),price=Array.from({length:n},()=>Array.from({length:t},()=>rand(12))),heavy=Array.from({length:rand(5)},()=>rand(12)).sort((a,b)=>a-b);let a=pricedBrute(adj,B,price,heavy),b=pricedGadget(adj,B,price,heavy);assert(a===b,'optional priced matching');priced++;if(Number.isFinite(a))pricedFeasible++;}

console.log(JSON.stringify({binary,binaryYes,oddDemand,reductions,yes,quaternary,priced,pricedFeasible}));