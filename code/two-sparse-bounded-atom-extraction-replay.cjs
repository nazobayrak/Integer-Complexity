'use strict';
const K=typeof require==='function'?require('./two-sparse-priced-generator-compression-replay.cjs'):compressionInput;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(x,p)=>(x%p+p)%p;
function extract(n,M,L,Q,c,cap,query){
 const I=M.map(()=>[0n,Q-1n]),S=K.compress(n,M,L,Q,I,c),G=S.reps.slice().sort((a,b)=>S.price[a]<S.price[b]?-1:S.price[a]>S.price[b]?1:a-b),A=[],rows=[];
 for(let i of G){
  let J=[...S.free,...A],P=K.compress(n,J.map(j=>M[j]),L.map(row=>J.map(j=>row[j])),Q,J.map(()=>[0n,Q-1n]),J.map(j=>c[j])),v=S.colv[i],T=K.project(P,v.slice(0,n),v.slice(n)),W=T?query(P,T,S.price[i]):null;
  if(W){assert(W.cost<=S.price[i],'replacement budget');rows.push({i,w:W.cost});}
  else {A.push(i);if(A.length>cap)return{atoms:A,rows,overflow:true,S};}
 }return{atoms:A,rows,overflow:false,S};
}
let candidateChecks=0;
function enumQuery(S,T,budget){let best=null,y=[];function go(j,c){if(c>budget)return;if(j===S.reps.length){candidateChecks++;if(!K.member(S,T,y))return;let w=K.witness(S,T,y);assert(w&&w.cost===c,'exact lattice lift');if(!best||best.cost>w.cost)best=w;return;}let lambda=S.price[S.reps[j]];for(let x=0n;x<S.ord[j];x++){y.push(x);go(j+1,c+x*lambda);y.pop();}}go(0,0n);return best;}
function oneQuery(S,T,budget){assert(S.reps.length<=1,'dimension one');let y=T.ref.map((v,i)=>mod(v,S.ord[i])),w=K.witness(S,T,y);assert(w,'one-generator feasible');return w.cost<=budget?w:null;}
let seed=1242027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,tests=0,thresholds=0,huge=0,largeRemovals=0;
for(let z=0;z<190;z++){let q=2+rand(5),Q=BigInt(q),n=1+rand(2),d=rand(2),m=2+rand(5),M=[],L=Array.from({length:d},()=>[]),c=[];for(let j=0;j<m;j++){M.push(Array.from({length:n},(_,i)=>[i,BigInt(rand(q))]));for(let row of L)row.push(BigInt(rand(q)));c.push(BigInt(rand(9)));}
 let R=extract(n,M,L,Q,c,m,enumQuery),S=R.S,G=S.reps,N=q**(n+d),V=Array.from({length:N},(_,i)=>{let a=[];for(let j=0;j<n+d;j++){a.push(BigInt(i%q));i=Math.floor(i/q);}return a;}),enc=a=>a.reduceRight((s,x)=>s*q+Number(mod(x,Q)),0);
 function dist(J){let D=Array(N).fill(Infinity),done=new Set();D[0]=0;while(true){let x=-1;for(let i=0;i<N;i++)if(!done.has(i)&&D[i]<Infinity&&(x<0||D[i]<D[x]))x=i;if(x<0)break;done.add(x);for(let j of [...S.free,...J]){let y=enc(V[x].map((v,i)=>v+S.colv[j][i]));D[y]=Math.min(D[y],D[x]+Number(S.price[j]));}}return D;}
 let D=dist(G),F=dist(R.atoms);assert(D.join(',')===F.join(','),'all target values');tests+=N;for(let j of R.atoms)assert(dist(R.atoms.filter(k=>j!==k))[enc(S.colv[j])]>Number(S.price[j]),'atom indispensable');
 let a=rand(m+1),C=extract(n,M,L,Q,c,a,enumQuery);assert(C.overflow===(a<R.atoms.length)&&C.atoms.join(',')===R.atoms.slice(0,Math.min(a+1,R.atoms.length)).join(','),'atom cap exact');thresholds++;fixtures++;
}
for(let t=0;t<100;t++){let Q=2n**BigInt(60+rand(160)),N=8+rand(20),M=[[[0,2n]],[[0,1n]]],c=[0n,1n];for(let i=2;i<N;i++){M.push([[0,BigInt(1+2*rand(500))]]);c.push(BigInt(1+rand(500)));}let R=extract(1,M,[],Q,c,1,oneQuery);assert(!R.overflow&&R.atoms.length===1,'single atom huge quotient');largeRemovals+=N-2;huge++;}
for(let t=0;t<100;t++){let Q=2n**BigInt(60+rand(160)),N=7+rand(16),M=[[[0,1n]]],c=[1n];for(let i=1;i<N;i++){let x=2n+BigInt(rand(100000))*2n+BigInt(rand(2));M.push([[0,x]]);c.push(x+BigInt(rand(4)));}let R=extract(1,M,[],Q,c,1,oneQuery);assert(!R.overflow&&R.atoms.length===1,'single atom huge full order');largeRemovals+=R.rows.length;huge++;}
let out={fixtures,tests,thresholds,candidateChecks,huge,largeRemovals};if(typeof module!=='undefined')module.exports={extract,controls:out};console.log(JSON.stringify(out));
