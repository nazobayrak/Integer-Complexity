"use strict";
function replay(){
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,m)=>((a%m)+m)%m;
function crt(m,t){let M=m[0]*m[1]/gcd(...m);for(let T=0;T<M;T++)if(m.every((x,i)=>mod(T-t[i],x)===0))return {T,M};return null}
function cells(T,M,t){let cuts=[...new Set(t.flatMap(v=>[Math.ceil((v-T)/M),Math.floor((v-T)/M)+1]))].sort((a,b)=>a-b),out=[];for(let i=0;i<=cuts.length;i++){let lo=i?cuts[i-1]:-Infinity,hi=i<cuts.length?cuts[i]-1:Infinity;let k=Number.isFinite(lo)?lo:hi;out.push({lo,hi,p:t.map(v=>Math.sign(T+M*k-v)+1).join("")})}return out}
function counts(n){let a=[];for(let l=0;l<=n;l++)for(let u=0;u<=n-l;u++)a.push([l,n-l-u,u]);return a}
function pair(a,b){let x=a.flatMap((v,i)=>Array(v).fill(i)),y=b.flatMap((v,i)=>Array(v).fill(i)),h={};for(let i=0;i<x.length;i++){let p=""+x[i]+y[i];h[p]=(h[p]||0)+1}return h}
function candidates(A,B,T,M,groups){for(let g of groups)B=Math.min(B,T+M*g.hi);if(A>B)return [];let e=T+M*Math.floor((B-T)/M);return e>=A&&e<B?[B,e]:[B]}
function fit(e,T,M,groups,L,C){let k=Math.ceil((e-T)/M),G=groups.map(g=>({...g,d:T+M*Math.max(k,g.lo)-e}));if(groups.some(g=>Math.max(k,g.lo)>g.hi))return false;for(let mask=0;mask<1<<C.length;mask++){let cap=C.reduce((s,v,j)=>s+((mask>>j&1)?v:0),0);let demand=G.reduce((s,g)=>s+g.n*Math.max(0,g.d-L[g.i].reduce((z,v,j)=>z+((mask>>j&1)?0:v),0)),0);if(demand>cap)return false}return true}
function groups(h,i,cs){let a=[];for(let [p,n] of Object.entries(h)){let c=cs.find(c=>c.p===p);if(!c)return null;a.push({...c,n,i})}return a}
function exactFixed(q,ctx){let {T,M,cs,L,C,A,B}=ctx;let gs=[];for(let i=0;i<2;i++){let g=groups(pair(q[i][0],q[i][1]),i,cs);if(!g)return false;gs.push(...g)}return candidates(A,B,T,M,gs).some(e=>fit(e,T,M,gs,L,C))}
function exactGlobal(q,ctx){let {T,M,cs,L,C,A,B,n}=ctx,h=pair(...q),base=groups(h,0,cs);if(!base)return false;function split(i,left,g){if(i===base.length)return left===0&&candidates(A,B,T,M,g).some(e=>fit(e,T,M,g,L,C));let c=base[i];for(let a=0;a<=Math.min(c.n,left);a++)if(split(i+1,left-a,[...g,...(a?[{...c,n:a,i:0}]:[]),...(c.n-a?[{...c,n:c.n-a,i:1}]:[])]))return true;return false}return split(0,n[0],[])}
function brute(ctx){let {m,t,n,L,C,A,B}=ctx,types=Array(n[0]).fill(0).concat(Array(n[1]).fill(1)),rem=C.slice(),N=Array.from({length:2},()=>Array.from({length:2},()=>[0,0,0])),fixed=new Set(),global=new Set();for(let e=A;e<=B;e++){function rec(i){if(i===types.length){fixed.add(N.flat(2).join(","));global.add(N[0].map((a,p)=>a.map((v,s)=>v+N[1][p][s])).flat().join(","));return}let h=types[i];for(let x=0;x<=Math.min(L[h][0],rem[0]);x++)for(let y=0;y<=Math.min(L[h][1],rem[1]);y++){let S=e+x+y;if(!m.every((v,j)=>mod(S-t[j],v)===0))continue;let a=t.map(v=>Math.sign(S-v)+1);N[h][0][a[0]]++;N[h][1][a[1]]++;rem[0]-=x;rem[1]-=y;rec(i+1);rem[0]+=x;rem[1]+=y;N[h][0][a[0]]--;N[h][1][a[1]]--}}rec(0)}return {fixed,global}}
let seed=75219;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
let instances=0,inconsistent=0,fixedChecks=0,globalChecks=0,maxCells=0;
for(let z=0;z<320;z++){let m=[2+rnd(5),2+rnd(5)],t=[rnd(15)-5,rnd(15)-5],n=[1,1+rnd(2)],L=[[rnd(4),rnd(4)],[rnd(4),rnd(4)]],C=[0,1].map(j=>rnd(n[0]*L[0][j]+n[1]*L[1][j]+1)),A=rnd(5),B=A+rnd(13),c=crt(m,t),ctx={m,t,n,L,C,A,B,...c};let actual=brute(ctx);instances++;if(!c){assert(!actual.fixed.size&&!actual.global.size,"CRT inconsistency");inconsistent++;continue}ctx.cs=cells(c.T,c.M,t);maxCells=Math.max(maxCells,ctx.cs.length);assert(ctx.cs.length<=5,"cells");
for(let a of counts(n[0]))for(let b of counts(n[0]))for(let d of counts(n[1]))for(let f of counts(n[1])){let q=[[a,b],[d,f]];assert(exactFixed(q,ctx)===actual.fixed.has(q.flat(2).join(",")),"fixed");fixedChecks++}
for(let a of counts(n[0]+n[1]))for(let b of counts(n[0]+n[1])){let q=[a,b];assert(exactGlobal(q,ctx)===actual.global.has(q.flat().join(",")),"global");globalChecks++}}
let individual=[2,3].map(m=>[0,1,2,3].filter(S=>S%m===0&&S>0));assert(individual[0].join()==="2"&&individual[1].join()==="3"&&![0,1,2,3].some(S=>S>0&&S%6===0),"independent failure");
assert([0,6].some(S=>S<2)&&[0,6].some(S=>S>3)&&![0,6].some(S=>S<2&&S>3),"joint marginal failure");
let cs=cells(0,6,[-6,-6]),g=groups({"22":1},0,cs);assert(candidates(0,1,0,6,g).join()==="1,0"&&fit(0,0,6,g,[[0,0]],[0,0])&&!fit(1,0,6,g,[[0,0]],[0,0]),"two endpoint necessity");
assert(cells(0,6,[0,12]).length===5,"five cells");
return {instances,inconsistent,fixedChecks,globalChecks,maxCells,independentFailure:true,jointMarginalFailure:true,twoEndpointNecessity:true,fiveCellControl:true};
}
console.log(JSON.stringify(replay(),null,2));
