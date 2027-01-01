// General repeated-atom block capacities; exact combinatorial replay.
'use strict';
const assert=require('node:assert/strict');
const shapes={
 anti3:{n:3,root:[0,1,2],edge:[]},anti4:{n:4,root:[0,1,2,3],edge:[]},
 chainIso:{n:3,root:[0,2],edge:[[0,1]]},chain2Iso:{n:4,root:[0,2,3],edge:[[0,1]]}
};
function ideals(S){return Array.from({length:1<<S.n},(_,i)=>i).filter(i=>S.edge.every(([p,c])=>!(i>>c&1)||(i>>p&1)))}
function blocks(S,T){let keep=ideals(S), map=new Map(), mask=T.reduce((m,i)=>m|1<<i,0);for(let x of keep){let k=x&~mask;if(!map.has(k))map.set(k,[]);map.get(k).push(x);}return [...map.values()].map(a=>{let count=x=>T.reduce((c,i)=>c+(x>>i&1),0);a.sort((x,y)=>count(x)-count(y));let n=count(a.at(-1))-count(a[0])+1;assert.equal(new Set(a.map(count)).size,n);return {n,lo:a[0],hi:a.at(-1)}})}
function maxUpper(S,b,firstStrict=null){let a=ideals(S), full=(1<<S.n)-1, low=new Set([0,...b.filter(x=>x.n>1).map(x=>x.lo)]);if(firstStrict!==null)low.add(1<<firstStrict);let max=0,accepted=0;for(let m=0;m<(1<<a.length);m++){let u=a.filter((_,j)=>m>>j&1),set=new Set(u);if(!set.has(full)||u.some(x=>low.has(x)))continue;if(u.some(x=>u.some(y=>!set.has(x&y)||!set.has(x|y))))continue;accepted++;max=Math.max(max,b.filter(x=>set.has(x.hi)).length)}return {max,accepted}}
const modes={
 a3r:['anti3',[0,1]],a3s:['anti3',[0],0],a4r:['anti4',[0,1]],a4s:['anti4',[0],0],
 ciR:['chainIso',[0,2]],ciIC:['chainIso',[1,2]],ciRC:['chainIso',[0,1]],ciI:['chainIso',[2]],ciC:['chainIso',[1]],
 c2iR:['chain2Iso',[0,2]],c2iRC:['chain2Iso',[0,1]],c2iIC:['chain2Iso',[1,2]],c2iRR:['chain2Iso',[2,3]],c2iI:['chain2Iso',[2]],c2iC:['chain2Iso',[1]]
};
let results={};for(let [key,[name,t,fs]] of Object.entries(modes)){let S=shapes[name],b=blocks(S,t);assert(b.some(x=>x.hi===(1<<S.n)-1&&x.n>1));results[key]={b,...maxUpper(S,b,fs??null)}}
let tests=[['a3r','c2iI'],['a3r','c2iC'],['a3s','c2iR'],['a3s','c2iRR'],['a4r','ciI'],['a4r','ciC'],['a4s','ciR'],['ciR','c2iI'],['ciR','c2iC'],['ciI','c2iR'],['ciI','c2iRR'],['ciC','c2iR'],['ciC','c2iRR'],['a3s','c2iIC'],['a4s','ciIC'],['ciIC','c2iI'],['ciIC','c2iC'],['ciI','c2iIC'],['ciC','c2iIC'],['ciRC','c2iI'],['ciRC','c2iC'],['ciI','c2iRC'],['ciIC','c2iRC']];
let out=tests.map(([a,b])=>{let A=results[a],B=results[b],V=0,E=0;for(let x of A.b)for(let y of B.b){let n=x.n+y.n-1;V+=n;E+=n===1?1:2}let U=A.max*B.max, K=E-1-U,N=V-Math.ceil(K/2);assert(N<=44);return {a,b,V,E,U,N}});let unpaired=[{mode:'ciR versus chain2Iso root-only',V:48,K:2*4-1},{mode:'ci root-only versus c2iR',V:48,K:2*4-1},{mode:'ci root-only versus c2iRR',V:42,K:0}].map(x=>({...x,N:x.V-Math.ceil(x.K/2)}));assert(unpaired.every(x=>x.N<=44));console.log(JSON.stringify({unpaired,masks:Object.fromEntries(Object.entries(results).map(([k,v])=>[k,[v.max,v.accepted]])),out}));
