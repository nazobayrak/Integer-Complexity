"use strict";
let seed=11947;
const rnd=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n;
const mod=(x,p)=>(x%p+p)%p;
const primes=[2,3,5,37];
const assert=(b,m)=>{if(!b)throw Error(m||'assert');};
function rank(A,p){
 A=A.map(r=>r.map(x=>mod(x,p)));let z=0;
 for(let c=0;c<(A[0]?.length??0)&&z<A.length;c++){
  let i=z;while(i<A.length&&!A[i][c])i++;if(i===A.length)continue;
  [A[i],A[z]]=[A[z],A[i]];const inv=Array.from({length:p},(_,i)=>i).find(i=>mod(i*A[z][c],p)===1);
  for(i=z+1;i<A.length;i++){const w=mod(A[i][c]*inv,p);for(let j=c;j<A[i].length;j++)A[i][j]=mod(A[i][j]-w*A[z][j],p);}
  z++;
 }
 return z;
}

function dense({L,R,H},K){
 const A=L.map(l=>R.map(r=>{K.pairs++;return +(l[0]+r[0]<=H[0]&&l[1]+r[1]<=H[1]);}));
 return rank(A,37);
}
function prepare({L,R,H}){
 const Q=[...R].sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
 const D=[];for(const b of Q)if(!D.length||D.at(-1)[0]!==b[0]||D.at(-1)[1]!==b[1])D.push(b);
 if(!D.every((b,i)=>!i||D[i-1][0]<b[0]&&D[i-1][1]>b[1]))return null;
 return {L,R:D,H};
}
function fast({L,R,H},K){
 const P=Int32Array.from({length:R.length+1},(_,i)=>i),S=new Int32Array(P.length).fill(1);
 const root=x=>{while(P[x]!==x){P[x]=P[P[x]];x=P[x];}return x;};
 const idx=(kn,good)=>{let a=0,b=R.length;while(a<b){const c=(a+b)>>>1;K.probes++;if(good(R[c][kn]))a=c+1;else b=c;}return a;};
 let z=0;
 for(const [a,b] of L){
  const r=idx(0,x=>x<=H[0]-a),l=idx(1,x=>x>H[1]-b);
  if(l>=r)continue;
  let x=root(l),y=root(r);
  if(x!==y){if(S[x]<S[y])[x,y]=[y,x];P[y]=x;S[x]+=S[y];z++;}
 }
 return z;
}
function both(f){
 const k={pairs:0,probes:0},p=prepare(f),truth=dense(f,k),r=p===null?dense(f,k):fast(p,k);
 assert(r===truth,'matched rank');
 return {r,k,fallback:!p};
}
// Shared tuple has already been verified by an exact join. No projection of crossing keys.
const data=[];
for(let t=0;t<28;t++){
 const n=96+rnd(65),m=110+rnd(52),R=[],L=[];
 let a=0,b=5*n+10;
 for(let i=0;i<n;i++){a+=1+rnd(17)%3;b-=1+rnd(11)%3;R.push([a,b]);if(i%19===0)R.push([a,b]);}
 for(let i=0;i<m;i++)L.push([rnd(5*n+10),rnd(6*n+10)]);
 for(let i=R.length-1;i>0;i--){const j=rnd(i+1);[R[i],R[j]]=[R[j],R[i]];}
 data.push({id:'phase:'+t,L,R,H:[5*n-17-rnd(21),6*n-11-rnd(101)]});
}
const C=data.map(both);assert(C.every(x=>!x.fallback));
const F=[
 {L:[[0,0],[1,3]],R:[[1,0],[2,0],[2,3]],H:[3,4]},
 {L:[[1,1],[0,4]],R:[[1,3],[1,2]],H:[3,4]},
 {L:[[1,1]],R:[],H:[0,0]},
].map(both);
assert(F[0].fallback&&F[1].fallback&&!F[2].fallback);
const matched=data.map((f,i)=>[f.id,C[i].r]);
const labelA=5,labelB=21;
const sid=e=>[Number(3n**BigInt(e)%64n),Number(3n**BigInt(e)%81n)].join(',');
assert(sid(labelA)===sid(labelB));
const CT=[[1,0],[0,1]], merged=[[1,1],[1,1]];
assert(rank(CT,37)===2&&rank(merged,37)===1);
const summary={phaseCollision:{indices:[labelA,labelB],moduli:[64,81],jointResidue:sid(labelA),exactRank:2,mergedRank:1},matched,control:F,baselinePairs:C.reduce((a,v)=>a+v.k.pairs,0),binaryProbes:C.reduce((a,v)=>a+v.k.probes,0),denseMaxCells:Math.max(...data.map(f=>f.L.length*f.R.length)),fastMaxInt32Cells:Math.max(...data.map(f=>2*(1+prepare(f).R.length))),fastOrderReferences:Math.max(...data.map(f=>f.R.length+prepare(f).R.length))};
if((typeof process!=='undefined'&&process.argv.includes('--timing'))||typeof BENCH!=='undefined'){
 const stats=[];
 for(let run=0;run<7;run++){
  let b,t,pr=[];const runDense=()=>{const a=Date.now();const out=data.map(f=>[f.id,dense(f,{pairs:0})]);b=Date.now()-a;assert(JSON.stringify(out)===JSON.stringify(matched));};
  const runFast=()=>{const a=Date.now();pr=data.map(prepare);const c=Date.now();const out=pr.map((p,i)=>[data[i].id,fast(p,{probes:0})]);t=[c-a,Date.now()-c];assert(JSON.stringify(out)===JSON.stringify(matched));};
  if(run%2){runFast();runDense();}else{runDense();runFast();}
  stats.push([b,...t]);
 }
 console.log(JSON.stringify({stats},null,2));
}else console.log(JSON.stringify(summary,null,2));
