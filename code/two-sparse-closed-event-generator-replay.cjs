'use strict';
const P=typeof require==='function'?require('./two-sparse-local-variance-witness-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),sub=(a,b)=>(a&b)===a,bits=(S,m)=>Array.from({length:m},(_,i)=>i).filter(i=>S&(1n<<BigInt(i))),size=(S,m)=>bits(S,m).length;
function recover(m,oracle){
 let cache=new Map(),states=new Map(),queue=[],maxQuery=0;
 function F(S){if(!cache.has(S)){let x=oracle(S);assert(x>=0n,'nonnegative');cache.set(S,x);maxQuery=Math.max(maxQuery,size(S,m));}return cache.get(S);}
 function add(G){let f=F(G);if(!f)return;let C=G;for(let i=0;i<m;i++){let b=1n<<BigInt(i);if(!(G&b)&&F(G|b)===f)C|=b;}if(!states.has(C)){let row={C,G,f};states.set(C,row);queue.push(row);}}
 add(0n);for(let i=0;i<queue.length;i++){let {C,G}=queue[i];for(let j=0;j<m;j++){let b=1n<<BigInt(j);if(!(C&b))add(G|b);}}
 let desc=queue.slice().sort((a,b)=>size(b.C,m)-size(a.C,m)),H=new Map();for(let {C,f} of desc){let v=f-sum([...H].filter(([T])=>sub(C,T)).map(([,v])=>v));assert(v>=0n,'nonnegative mass');H.set(C,v);}
 let r=queue.reduce((s,x)=>Math.max(s,size(x.G,m)),0);assert(maxQuery<=r+2&&cache.size<=1+m+(m+1)*m*states.size,'scope and query caps');return{states,H,queries:cache.size,maxQuery,r};
}
function coefficients(m,R,accept){let asc=[...R.states.values()].sort((a,b)=>size(a.C,m)-size(b.C,m)),out=[];for(let {C,G} of asc){let v=(accept(C)?1n:0n)-sum(out.filter(x=>sub(x.C,C)).map(x=>x.v));if(v)out.push({C,G,v});}return out;}
function count(C,oracle){return sum(C.map(x=>x.v*oracle(x.G)));}
function oracle(M,prefix,clip){return S=>{let a=bits(S,M.bad.length).map(i=>M.bad[i]);return P.marginal(M,prefix,clip,a.flatMap(f=>f.ids),X=>a.reduce((v,f)=>v*f.f(X),1n))[1];};}
function witness(M,C){let X=[];if(!count(C,oracle(M,[],M.I[0])))return null;for(let i=0;i<M.c.length;i++){let[a,b]=M.I[i];while(a<b){let k=Math.floor((a+b)/2);if(count(C,oracle(M,X,[a,k]))>0n)b=k;else a=k+1;}X.push(a);}return X;}
let seed=1402027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,states=0,queries=0,atomChecks=0,minimumChecks=0,conditionalChecks=0,lifts=0,denseCases=0,denseQueries=0,maxRank=0;
function denseOracle(H){return S=>sum([...H].filter(([T])=>sub(S,T)).map(([,v])=>v));}
function validate(m,H,R,exhaustive=true){let F=denseOracle(H);for(let [T,v] of H){assert(R.H.get(T)===v,'physical atom');atomChecks++;}for(let [C,v] of R.H){assert((H.get(C)||0n)===v,'no invented atom');atomChecks++;let G=R.states.get(C).G;assert(F(G)===F(C)&&sub(G,C),'support representative');}
 if(exhaustive)for(let k=0;k<2**m;k++){let S=BigInt(k),f=F(S);if(!f)continue;let C=[...H.keys()].filter(T=>sub(S,T)).reduce((a,b)=>a&b,(1n<<BigInt(m))-1n);assert(R.states.has(C)&&size(R.states.get(C).G,m)<=size(S,m),'every closure and minimum generator length');minimumChecks++;}
 states+=R.states.size;queries+=R.queries;maxRank=Math.max(maxRank,R.r);
}
for(let z=0;z<45;z++){let q=2+rand(4),c=[1,1,1],I=c.map(()=>[0,q-1]),bad=[];for(let i=0;i<7;i++){let a=rand(3),b=rand(3),t=rand(2*q);bad.push({ids:[a,b],f:X=>X[a]+X[b]>t?1n:0n});}if(z%2===0)bad.push(bad[0],bad[1]);let M={q,c,I,bad,target:rand(q)},m=bad.length,H=new Map(),flag=X=>bad.reduce((s,f,i)=>s|(f.f(X)<<BigInt(i)),0n);
 for(let i=0;i<q;i++)for(let j=0;j<q;j++)for(let k=0;k<q;k++)if((i+j+k)%q===M.target){let S=flag([i,j,k]);H.set(S,(H.get(S)||0n)+1n);}
 let R=recover(m,oracle(M,[],I[0]));validate(m,H,R);let accept=S=>Boolean(S&1n)!==Boolean(S&4n),C=coefficients(m,R,accept);
 for(let k=0;k<q;k++){let want=0n;for(let i=0;i<=k;i++)for(let j=0;j<q;j++)for(let l=0;l<q;l++)if((i+j+l)%q===M.target&&accept(flag([i,j,l])))want++;assert(count(C,oracle(M,[],[0,k]))===want,'same closure coefficients on condition');conditionalChecks++;}
 let X=witness(M,C);if(X){assert(accept(flag(X))&&X.reduce((s,v)=>s+v,0)%q===M.target,'physical lift');lifts++;}fixtures++;
}
for(let z=0;z<14;z++){let m=80+z*4,all=(1n<<BigInt(m))-1n,blocks=Array.from({length:4},(_,i)=>Array.from({length:m},(_,j)=>j).filter(j=>j%4===i).reduce((s,j)=>s|(1n<<BigInt(j)),0n)),H=new Map([[all,3n],[blocks[0]|blocks[1],5n],[blocks[0]|blocks[2],7n],[blocks[0]|blocks[3],11n]]);let R=recover(m,denseOracle(H));validate(m,H,R,false);assert(R.states.size===5&&R.r===2&&R.maxQuery<=4,'dense closure compression');let C=coefficients(m,R,S=>sub(blocks[1]|blocks[2],S));assert(count(C,denseOracle(H))===3n,'dense boolean');denseQueries+=R.queries;denseCases++;}
let empty=recover(100,()=>0n);assert(!empty.states.size&&empty.queries===1,'empty fiber');let out={fixtures,denseCases,states,queries,denseQueries,atomChecks,minimumChecks,conditionalChecks,lifts,maxRank};if(typeof module!=='undefined')module.exports={recover,coefficients,count,controls:out};console.log(JSON.stringify(out));