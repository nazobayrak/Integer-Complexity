"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
const support=e=>e[0].reduce((z,x,i)=>x?z.concat(i):z,[]);
function dims(M){let N=1;const S=M.map(m=>{const d=N;N*=m;return d});return [S,N]}
function vertex(g,k,S,M){return Math.floor(g/S[k])%M[k]}
function graph(M,E,stats){
 const [S,N]=dims(M), D=new Float64Array(N).fill(Infinity),heap=[];
 const up=(d,g)=>{let i=heap.length;heap.push([d,g]);while(i){let p=(i-1)>>1;if(heap[p][0]<=d)break;heap[i]=heap[p];i=p;}heap[i]=[d,g];stats.peak=Math.max(stats.peak,heap.length)};
 const pop=()=>{const a=heap[0],b=heap.pop();if(heap.length){let i=0;while(2*i+1<heap.length){let c=2*i+1;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=b[0])break;heap[i]=heap[c];i=c}heap[i]=b}return a};
 const F=E.map(e=>[e,...support(e)]);
 D[0]=0;up(0,0);stats.states+=N;
 while(heap.length){
  const [d,g]=pop();if(d!==D[g])continue;
  for(const [[x,w],...K] of F){stats.edges++;let h=g;
    for(const k of K){const r=vertex(g,k,S,M);h+=((r+x[k])%M[k]-r)*S[k]}
    if(d+w<D[h]){D[h]=d+w;up(d+w,h)}
  }
 }return D;
}
function block(M,E,stats){
 const L=M.map((m,i)=>graph([m],E.filter(e=>{const K=support(e);return K.length===1&&K[0]===i}).map(([x,w])=>[[x[i]],w]),stats));
 for(const e of E){
  const [x,w]=e,K=support(e);if(K.length<2)continue;
  let k=0;for(const i of K){let d=-Infinity;for(let t=0;t<M[i];t++){stats.certificate++;d=Math.max(d,L[i][(t+x[i])%M[i]]-L[i][t])}k+=d;}
  if(k>w){stats.fallback++;return {D:graph(M,E,stats)}}
 }
 return {L};
}
let seed=54341;const r=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
const X=[];
for(let z=0;z<132;z++){
 const M=Array.from({length:3+Math.floor(z/4)%4},()=>2+r(4)),U=(i,d)=>M.map((m,j)=>i===j?d%m:0),E=[];
 M.forEach((m,i)=>{E.push([U(i,m-1),2],[U(i,1),1+r(6)])});
 for(let k=0;k<8;k++){const x=M.map(m=>r(m));E.push([x,1+x.reduce((z,a,i)=>z+2*((M[i]-a)%M[i]),0)]);}
 if(z%4===0)E.push([M.map(()=>1),1]);
 X.push({M,E});
}
const tally=()=>({states:0,edges:0,certificate:0,peak:0,fallback:0}),a=tally(),b=tally();
let checks=0,baseMs=0,certMs=0;
for(const {M,E} of X){
 const [S,N]=dims(M);let t=Date.now(),D=graph(M,E,a);baseMs+=Date.now()-t;
 t=Date.now();const y=block(M,E,b);certMs+=Date.now()-t;
 for(let g=0;g<N;g++){ok(D[g]===(y.D?y.D[g]:y.L.reduce((z,L,i)=>z+L[vertex(g,i,S,M)],0)));checks++;}
}
console.log(JSON.stringify({instances:X.length,checks,baseline:a,partition:b}));
if(typeof process!=="undefined"&&process.argv.includes("--timing"))console.error({baseMs,certMs});
