'use strict';
const P=typeof require==='function'?require('./two-sparse-local-variance-witness-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},bits=(S,m)=>Array.from({length:m},(_,i)=>i).filter(i=>S&(1n<<BigInt(i))),sum=a=>a.reduce((s,x)=>s+x,0n);
function recover(m,oracle){
 let F=new Map(),Z=new Set(),level=[],queries=0,attempts=0,K=0;
 function query(S){let v=oracle(S);queries++;assert(v>=0n,'nonnegative intersections');if(v)F.set(S,v);else Z.add(S);return v;}
 if(query(0n))level=[0n];while(level.length){let next=[];for(let S of level){let ids=bits(S,m),last=ids.length?ids.at(-1):-1;K=Math.max(K,ids.length);
 for(let i=last+1;i<m;i++){let T=S|(1n<<BigInt(i));attempts++;if(!bits(T,m).every(j=>F.has(T^(1n<<BigInt(j)))))continue;
 if(query(T))next.push(T);
 }}level=next;}
 return{F,Z,K,queries,attempts,H:invert(m,F)};
}
function invert(m,F){let H=new Map(F);for(let i=0;i<m;i++){let b=1n<<BigInt(i);for(let [S,v] of H)if(!(S&b)&&H.has(S|b))H.set(S,v-H.get(S|b));}assert(Array.from(H.values()).every(x=>x>=0n),'nonnegative exact patterns');return H;}
function coefficients(m,F,accept){let C=new Map(Array.from(F.keys(),S=>[S,accept(S)?1n:0n]));for(let i=0;i<m;i++){let b=1n<<BigInt(i);for(let [S,v] of C)if(S&b)C.set(S,v-C.get(S^b));}return new Map(Array.from(C).filter(([,v])=>v));}
function count(C,oracle){return sum(Array.from(C,([S,v])=>v*oracle(S)));}
function oracle(M,prefix,clip){return S=>{let flags=bits(S,M.bad.length).map(i=>M.bad[i]);return P.marginal(M,prefix,clip,flags.flatMap(f=>f.ids),X=>flags.reduce((v,f)=>v*f.f(X),1n))[1];};}
function brute(M){let H=new Map(),X=[];function go(i){if(i===M.c.length){if((X.reduce((s,x,j)=>s+x*M.c[j],0)%M.q+M.q)%M.q!==M.target)return;let S=M.bad.reduce((s,f,j)=>s|(f.f(X)<<BigInt(j)),0n);H.set(S,(H.get(S)||0n)+1n);return;}for(let x=M.I[i][0];x<=M.I[i][1];x++){X.push(x);go(i+1);X.pop();}}go(0);return H;}
function witness(M,C){let X=[];if(!count(C,oracle(M,[],M.I[0])))return null;for(let i=0;i<M.c.length;i++){let[a,b]=M.I[i];while(a<b){let k=Math.floor((a+b)/2);if(count(C,oracle(M,X,[a,k]))>0n)b=k;else a=k+1;}X.push(a);}return X;}
let seed=1392027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,oracleCalls=0,patternChecks=0,borderChecks=0,conditions=0,lifts=0,wideQueries=0,wide=0;
function compare(m,R,H){assert(sum([...R.H.values()])===sum([...H.values()]),'mass');for(let [S,v] of H){assert(v===R.H.get(S),'exact atom');patternChecks++;}for(let [S,v] of R.H){assert(v===(H.get(S)||0n),'all atoms matched');patternChecks++;}for(let S of R.Z){assert([...H].every(([T,v])=>!(v&&(T&S)===S)),'true zero border');assert(!S||bits(S,m).every(i=>R.F.has(S^(1n<<BigInt(i)))),'minimal zero');borderChecks++;}assert(R.queries<=1+m*R.F.size,'output-sensitive count');oracleCalls+=R.queries;}
for(let t=0;t<55;t++){let q=2+rand(4),c=[1,1,1],I=c.map(()=>[0,q-1]),bad=[];if(t%2===0){for(let i=0;i<3;i++)for(let j=0;j<q;j++)bad.push({ids:[i],f:X=>X[i]===j?1n:0n});}else{for(let j=0;j<6;j++){let i=rand(3),k=rand(3),T=rand(2*q);bad.push({ids:[i,k],f:X=>X[i]+X[k]>T?1n:0n});}}let M={q,c,I,bad,target:rand(q)},H=brute(M),R=recover(bad.length,oracle(M,[],I[0]));compare(bad.length,R,H);
 let a=rand(bad.length),b=rand(bad.length),accept=S=>Boolean(S&(1n<<BigInt(a)))!==Boolean(S&(1n<<BigInt(b))),C=coefficients(bad.length,R.F,accept);assert(count(C,oracle(M,[],I[0]))===sum([...H].filter(([S])=>accept(S)).map(([,v])=>v)),'arbitrary boolean');
 let X=witness(M,C);if(X){assert(accept(bad.reduce((s,f,j)=>s|(f.f(X)<<BigInt(j)),0n))&&X.reduce((s,x)=>s+x,0)%q===M.target,'physical lift');lifts++;}
 for(let x=0;x<q;x++){let hc=count(C,oracle(M,[],[0,x]));let h0=0n;for(let i=0;i<=x;i++)for(let j=0;j<q;j++)for(let k=0;k<q;k++){let Y=[i,j,k];if((i+j+k)%q===M.target&&accept(bad.reduce((s,f,z)=>s|(f.f(Y)<<BigInt(z)),0n)))h0++;}assert(h0===hc,'conditioned dual coefficients');conditions++;}fixtures++;
}
for(let t=0;t<12;t++){let m=48+t*4,H=new Map([[0n,2n]]);for(let j=0;j<m;j++){let S=(1n<<BigInt(j))|(1n<<BigInt((j+1)%m));H.set(S,BigInt(2+j));}let R=recover(m,S=>sum([...H].filter(([T])=>(T&S)===S).map(([,v])=>v)));compare(m,R,H);assert(R.K===2&&R.F.size===1+2*m,'cycle sparse closure');wideQueries+=R.queries;wide++;}
let empty=recover(80,()=>0n);assert(empty.queries===1&&!empty.F.size&&empty.Z.has(0n),'empty fiber');let out={fixtures,wide,oracleCalls,wideQueries,patternChecks,borderChecks,conditions,lifts};if(typeof module!=='undefined')module.exports={recover,invert,coefficients,count,controls:out};console.log(JSON.stringify(out));