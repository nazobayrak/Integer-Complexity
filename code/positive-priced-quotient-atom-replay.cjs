'use strict';
// Finite exact controls for the canonical positive-price Cayley generator theorem.
// No fixed integer-complexity target; states are arbitrary finite joint phase groups.
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,q)=>(x%q+q)%q;
function metric(q,d,G){
 const N=q**d,decode=x=>Array.from({length:d},()=>{let r=x%q;x=Math.floor(x/q);return r;}),encode=x=>x.reduceRight((s,a)=>s*q+mod(a,q),0),V=Array.from({length:N},(_,x)=>decode(x)),add=(a,b)=>encode(V[a].map((v,i)=>v+V[b][i]));
 let D=Array(N).fill(Infinity),done=new Set();D[0]=0;
 while(true){let a=-1;for(let z=0;z<N;z++)if(!done.has(z)&&D[z]<Infinity&&(a<0||D[z]<D[a]))a=z;if(a<0)break;done.add(a);for(let [g,w] of G){let b=add(a,g);D[b]=Math.min(D[b],D[a]+w);}}
 return{D,add,N};
}
function canonical(q,d,G){
 let cheapest=new Map();for(let[g,w]of G){assert(w>0,'positive slopes');if(g&&(!cheapest.has(g)||w<cheapest.get(g)))cheapest.set(g,w);}
 let K=[],removed=[];for(let [g,w] of [...cheapest].sort((a,b)=>a[1]-b[1]||a[0]-b[0])){let M=metric(q,d,K);if(M.D[g]<=w)removed.push([g,w]);else K.push([g,w]);}
 return {K,removed};
}
let seed=1232027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,states=0,atoms=0,deletions=0,pairRemoved=0,combinationOnly=0,metricChecks=0,decompositionChecks=0;
for(let z=0;z<500;z++){
 let q=2+rand(10),d=1+rand(2),N=q**d,G=Array.from({length:3+rand(14)},()=>[rand(N),1+rand(30)]),M=metric(q,d,G),{K,removed}=canonical(q,d,G),R=metric(q,d,K);
 for(let g=0;g<N;g++){assert(M.D[g]===R.D[g],'all distances');metricChecks++;if(!g||!Number.isFinite(M.D[g]))continue;states++;let indecomp=true;for(let a=1;a<N;a++)if(Number.isFinite(M.D[a]))for(let b=1;b<N;b++)if(Number.isFinite(M.D[b])&&M.add(a,b)===g){decompositionChecks++;if(M.D[a]+M.D[b]===M.D[g])indecomp=false;}assert(indecomp===K.some(([h,w])=>h===g&&w===M.D[g]),'metric atoms');if(indecomp)atoms++;}
 for(let [g,w]of K){let H=metric(q,d,K.filter(([h])=>h!==g));assert(H.D[g]>w,'essential retained atom');deletions++;}
 for(let[g,w]of removed){let pair=false;for(let[h,p]of K)if(p<w){let a=h;for(let k=1;k*p<=w&&a!==0;k++,a=M.add(a,h))if(a===g)pair=true;}if(pair)pairRemoved++;else combinationOnly++;}
 fixtures++;
}
let A=canonical(11,1,[[2,2],[3,3],[5,5]]);assert(A.K.length===2&&!A.K.some(x=>x[0]===5),'multi-generator example');assert(metric(11,1,[[2,2]]).D[5]===16&&metric(11,1,[[3,3]]).D[5]===27,'neither single generator dominates');
let out={fixtures,states,atoms,deletions,pairRemoved,combinationOnly,metricChecks,decompositionChecks};if(typeof module!=='undefined')module.exports={metric,canonical,controls:out};console.log(JSON.stringify(out));
