"use strict";
function replay(){
const assert=(x,m)=>{if(!x)throw Error(m)};
function candidates(A,B,t,m){let out=[];for(let [a,b] of [[A,Math.min(B,t-m)],[Math.max(A,t-m+1),Math.min(B,t)],[Math.max(A,t+1),B]])if(a<=b){out.push(b);let end=t+m*Math.floor((b-t)/m);if(end>=a&&end<b)out.push(end)}return [...new Set(out)]}
function demands(e,t,m){let k=Math.ceil((e-t)/m),r=t+m*k-e;return [k<0?r:null,k<=0?t-e:null,t+m*Math.max(1,k)-e]}
function flow(N,L,C,d){
let groups=[];for(let i=0;i<2;i++)for(let s=0;s<3;s++)if(N[i][s]){if(d[s]===null)return false;groups.push([i,N[i][s],d[s]])}
let p=C.length,G=groups.length,S=G+p,T=S+1,V=T+1,M=Array.from({length:V},()=>Array(V).fill(0)),total=0;
groups.forEach(([i,c,b],g)=>{M[S][g]=c*b;total+=c*b;for(let j=0;j<p;j++)M[g][G+j]=c*L[i][j]});C.forEach((c,j)=>M[G+j][T]=c);
let f=0;while(true){let q=[S],par=Array(V).fill(-1);par[S]=S;for(let i=0;i<q.length&&par[T]<0;i++)for(let j=0;j<V;j++)if(par[j]<0&&M[q[i]][j]>0){par[j]=q[i];q.push(j)}if(par[T]<0)break;let a=Infinity;for(let j=T;j!==S;j=par[j])a=Math.min(a,M[par[j]][j]);for(let j=T;j!==S;j=par[j]){M[par[j]][j]-=a;M[j][par[j]]+=a}f+=a}return f===total
}
function counts(n){let a=[];for(let l=0;l<=n;l++)for(let u=0;u<=n-l;u++)a.push([l,n-l-u,u]);return a}
function brute(n,L,C,e,t,m){let types=Array(n[0]).fill(0).concat(Array(n[1]).fill(1)),N=[[0,0,0],[0,0,0]],rem=C.slice(),out=new Set();function rec(a){if(a===types.length){out.add(N.flat().join(","));return}let i=types[a];for(let x=0;x<=Math.min(rem[0],L[i][0]);x++)for(let y=0;y<=Math.min(rem[1],L[i][1]);y++){let k=(e+x+y-t)/m;if(!Number.isInteger(k))continue;let s=k<0?0:k===0?1:2;N[i][s]++;rem[0]-=x;rem[1]-=y;rec(a+1);N[i][s]--;rem[0]+=x;rem[1]+=y}}rec(0);return out}
let seed=87123;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
let cases=0,blocks=0,flowChecks=0,fixedChecks=0,distributionChecks=0,maxCandidates=0;
for(let test=0;test<240;test++){
let n=[1+rnd(2),1+rnd(2)],L=Array.from({length:2},()=>[rnd(4),rnd(4)]),C=[0,1].map(j=>rnd(n[0]*L[0][j]+n[1]*L[1][j]+1)),t=rnd(10)-2,m=2+rnd(4),A=rnd(8)-2,B=A+rnd(14);
let E=candidates(A,B,t,m);maxCandidates=Math.max(maxCandidates,E.length);assert(E.length<=4,"four");
let all=new Set();let fixed=[];for(let a of counts(n[0]))for(let b of counts(n[1]))fixed.push([a,b]);
for(let e=A;e<=B;e++){let actual=brute(n,L,C,e,t,m);blocks++;for(let k of actual)all.add(k);for(let N of fixed){assert(flow(N,L,C,demands(e,t,m))===actual.has(N.flat().join(",")),"compressed flow");flowChecks++}}
for(let N of fixed){assert(E.some(e=>flow(N,L,C,demands(e,t,m)))===all.has(N.flat().join(",")),"four fixed");fixedChecks++}
for(let q of counts(n[0]+n[1])){let target=N=>q.every((v,s)=>v===N[0][s]+N[1][s]);let actual=[...all].some(k=>{let a=k.split(",").map(Number);return q.every((v,s)=>v===a[s]+a[s+3])});assert(E.some(e=>fixed.some(N=>target(N)&&flow(N,L,C,demands(e,t,m))))===actual,"distribution");distributionChecks++}cases++
}
let n=[1,1],L=[[2,0],[0,2]],C=[1,1],d=demands(0,0,2);
assert(!flow([[0,0,1],[0,1,0]],L,C,d)&&!flow([[0,1,0],[0,0,1]],L,C,d),"integer obstruction");
assert(![...brute(n,L,C,0,0,2)].some(k=>{let a=k.split(",").map(Number);return a[2]+a[5]===1}),"brute obstruction");
assert(flow([[0,.5,.5],[0,.5,.5]],L,C,d),"fractional relaxation");
let L2=[[0,0],[0,1]], C2=[0,1], N2=[[1,0,0],[1,0,0]];
assert(candidates(0,1,6,3).join()==="1,0","endpoint list");
assert(flow(N2,L2,C2,demands(0,6,3))&&!flow(N2,L2,C2,demands(1,6,3)),"endpoint reset");
assert(candidates(0,10,6,3).length===4,"four example");
return {cases,blocks,flowChecks,fixedChecks,distributionChecks,maxCandidates,fractionalGap:true,endpointReset:true};
}
console.log(JSON.stringify(replay(),null,2));
