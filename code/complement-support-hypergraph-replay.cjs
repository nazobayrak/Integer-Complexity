"use strict";
// Complement-hypergraph support optimization; exact finite controls, not the proof.
function replay(){
let state=372981;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function solve(n,edges,r){
 const full=(1<<n)-1,N=Array(n).fill(0);let base=0n;
 for(const [e,w] of edges){if(!e){base+=w;continue}for(let i=0;i<n;i++)if(e>>i&1)N[i]|=e^(1<<i)}
 const delta=Math.max(...N.map(pop)),L=r*(delta+1)*Math.max(1,delta)**(2*Math.max(0,r-1))+1;
 const score=x=>edges.reduce((s,[e,w])=>s+(e&&(e&x)===e?w:0n),0n);
 const near=x=>{let a=x;for(let i=0;i<n;i++)if(x>>i&1)a|=N[i];return a};
 let sets=new Set(Array.from({length:n},(_,i)=>1<<i)), keep=[];
 for(let i=1;i<=r;i++){let list=[...sets].map(x=>({x,v:score(x),a:near(x),i}));list.sort((a,b)=>a.v===b.v?a.x-b.x:a.v>b.v?-1:1);keep.push(...list.slice(0,L));let next=new Set;for(let x of sets){let a=near(x)&~x;while(a){let b=a&-a;a^=b;next.add(x|b)}}sets=next}
 let best=-1n,wit=0;function recurse(j,x,ban,k,v){if(k===r){if(v>best){best=v;wit=x}return}if(k>r)return;for(let t=j;t<keep.length;t++){let c=keep[t];if(c.i+k<=r&&!(c.x&ban))recurse(t+1,x|c.x,ban|c.a,k+c.i,v+c.v)}}recurse(0,0,0,0,0n);if(best<0n)throw Error("no solution");return [best+base,wit,keep.length,L,full]
}
let cases=0,subsets=0,decisions=0,retained=0,trimmed=0;
for(let t=0;t<1500;t++){
 const n=2+rand(8),r=rand(n+1),edges=[];if(rand(2))edges.push([0,1n+BigInt(rand(99))]);
 // A path-local support family plus arbitrary sparse hyperedges.
 for(let i=0;i<n;i++){if(rand(3))edges.push([1<<i,BigInt(1+rand(99))]);if(i+1<n&&rand(3))edges.push([3<<i,BigInt(1+rand(99))]);if(i+2<n&&rand(5)===0)edges.push([7<<i,(1n<<80n)+BigInt(rand(99))])}
 if(t%3===0)for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rand(7)===0)edges.push([(1<<i)|(1<<j),BigInt(1+rand(99))])
 const full=(1<<n)-1,[answer,wit,kept,L]=solve(n,edges,r);retained+=kept;
 let opt=-1n;const val=x=>edges.reduce((s,[e,w])=>s+((e&x)===e?w:0n),0n);
 for(let x=0;x<=full;x++)if(pop(x)===r){subsets++;const w=val(x),I=full^x,via=edges.reduce((s,[e,a])=>s+(((full^e)&I)===I?a:0n),0n);if(w!==via)throw Error("complement");if(w>opt)opt=w}
 if(answer!==opt||pop(wit)!==r||val(wit)!==opt)throw Error("DP");cases++;
 for(let j=0;j<5;j++){const tau=BigInt(rand(300));if((answer>=tau)!==(opt>=tau))throw Error("decision");decisions++}
 if(kept>r*L)throw Error("catalogue")
}
 // Explicit pruning controls: disjoint singletons and pairs, r=1 or 2.
 for(let n=8;n<=14;n++)for(let r of [1,2]){
  let edges=Array.from({length:n},(_,i)=>[1<<i,BigInt(i+1)]);if(r===2)for(let i=0;i+1<n;i+=2)edges.push([3<<i,BigInt(i+2)]);
  let [ans,wit,kept,L]=solve(n,edges,r),opt=-1n;for(let x=0;x<1<<n;x++)if(pop(x)===r){subsets++;let v=edges.reduce((s,[e,w])=>s+((e&x)===e?w:0n),0n);if(v>opt)opt=v}
  if(ans!==opt)throw Error("pruning");if(r===1&&kept!==2)throw Error("trim count");if(r===1)trimmed++;cases++;
 }
 // Unit-coefficient graph formula with full monomial baseline, clique threshold.
 let graphCases=0,graphSubsets=0;
 for(let n=2;n<=6;n++)for(let t=0;t<100;t++){
   let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(rand(3))E.push([(1<<i)|(1<<j),1n]);
   let k=2+rand(n-1),tau=1n+BigInt(k*(k-1)/2),full=(1<<n)-1;let clique=false,pass=false;
   for(let x=0;x<=full;x++)if(pop(x)===k){let cnt=E.filter(([e])=>(e&x)===e).length;let I=full^x, W=1n+BigInt(E.filter(([e])=>((full^e)&I)===I).length);if(W!==BigInt(cnt)+1n)throw Error("graph map");clique||=cnt===k*(k-1)/2;pass||=W>=tau;graphSubsets++}
   if(clique!==pass)throw Error("clique");graphCases++;
 }
 return {cases,subsets,decisions,retained,trimmed,graphCases,graphSubsets}
}
console.log(JSON.stringify(replay()));
