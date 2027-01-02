'use strict';
const T=typeof require==='function'?require('./multipool-laminar-quota-trees-replay.cjs'):treeInput;
const E=typeof require==='function'?require('./terminal-edge-price-carry-flow-replay.cjs'):edgeInput;
const P=typeof require==='function'?require('./multipool-terminal-carry-flow-replay.cjs'):poolInput;
const C=typeof require==='function'?require('./convex-carry-binary-multiplicity-replay.cjs'):carryInput;
const {linear,value}=E,{bruteLower}=P,{takePrefix}=C,assert=(v,m)=>{if(!v)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,hi=s=>s.lo+sum(s.runs.map(r=>r.n));
const sub=(G,m)=>Array.from({length:G},(_,i)=>i).filter(i=>m>>i&1),within=(a,b)=>(a&b)===a;
function clip(s,L){let l=max(L,s.lo);if(l>hi(s))return null;let skip=l-s.lo,runs=[];for(let r of s.runs){if(skip>=r.n){skip-=r.n;continue;}runs.push({...r,n:r.n-skip});skip=0n;}return{lo:l,base:value(s,l),runs};}
function solve(pools,mandatory,optional,qa,qb){
 let G=pools.length,full=(1<<G)-1,W=pools[0].w.at(-1),Q=pools.map(x=>sum(x.B.map(y=>y/W))),A=new Map(qa.map(x=>[x.m,x.price])),masks=[...new Set([full,...Q.map((_,i)=>1<<i),...A.keys(),...mandatory.map(x=>x.m)])];for(let a of masks){assert(a>0&&within(a,full),'scope');for(let b of masks)assert(!(a&b)||within(a,b)||within(b,a),'alignment');}
 let M=sum(mandatory.map(x=>x.n)),base=sum(mandatory.map(x=>x.n*x.v)),top={lo:M,base,runs:optional.map(x=>({...x})).sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0)};
 let newA=[];for(let m of masks){let q=sum(sub(G,m).map(i=>Q[i])),l=sum(mandatory.filter(x=>within(x.m,m)).map(x=>x.n)),p=clip(A.get(m)??linear(0n,q,0n),l);if(!p)return{ok:false};newA.push({m,price:p});}
 let z=T.two(pools,top,newA,qb);if(!z.ok)return z;
 let left=z.k.slice(),assign=[];for(let x of mandatory.slice().sort((a,b)=>sub(G,a.m).length-sub(G,b.m).length)){let n=x.n,loads=Q.map(()=>0n);for(let i of sub(G,x.m)){let t=min(n,left[i]);n-=t;left[i]-=t;loads[i]=t;}assert(!n,'mandatory bottom-up recovery');assign.push({m:x.m,loads});}
 let rem=sum(left);assert(rem<=sum(optional.map(x=>x.n)),'optional count');let selected=[];for(let r of top.runs){let n=min(rem,r.n);selected.push(n);rem-=n;}assert(!rem,'optional recovery');return{...z,assign,optionalLoads:left,selected};
}
function brute(pools,mandatory,optional,qa,qb){let G=pools.length,W=pools[0].w.at(-1),Q=pools.map(x=>sum(x.B.map(y=>y/W))),k=Q.map(()=>0n),types=[...mandatory.map(x=>({...x,mandatory:true})),...optional.map(x=>({...x,m:(1<<G)-1,mandatory:false}))],best=null;
 function rec(i,c){if(i===types.length){for(let x of [...qa,...qb]){let v=value(x.price,sum(sub(G,x.m).map(j=>k[j])));if(v===null)return;c+=v;}for(let g=0;g<G;g++){let x=pools[g],n=k[g],R=x.B.map(y=>{let a=min(n,y/W);n-=a;return y-W*a;});let v=bruteLower(x.w,R,x.menus),q=x.quota?value(x.quota,k[g]):0n;if(v===null||q===null)return;c+=v+q;}if(best===null||c<best)best=c;return;}
 let x=types[i],ids=sub(G,x.m);function distribute(j,n,c){if(j===ids.length){if(!x.mandatory||n===0n)rec(i+1,c);return;}let g=ids[j];for(let a=0n;a<=min(n,Q[g]-k[g]);a++){k[g]+=a;distribute(j+1,n-a,c+a*x.v);k[g]-=a;}}distribute(0,x.n,c);}rec(0,0n);return best;
}
let seed=882027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
function curve(n,l=0){let runs=Array.from({length:n-l},()=>({n:1n,v:BigInt(rand(13)-6)})).sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0);return{lo:BigInt(l),base:BigInt(rand(7)-3),runs};}
let checked=0,feasible=0,forced=0,huge=0,dual=0;
for(let z=0;z<1500;z++){
 let G=4,pools=Array.from({length:G},(_,g)=>{let w=g%2?[1n,3n,6n]:[1n,2n,6n],B=[BigInt(rand(3)*6+rand(6))];return{w,B,menus:[{m:0n,base:0n,runs:[{n:BigInt(rand(5)),v:BigInt(rand(7)-2)}]},{m:0n,base:0n,runs:[{n:BigInt(rand(5)),v:BigInt(rand(9)-3)}]}]};}),A=[1,2,4,8,3,12,15],B=[1,2,4,8,5,10,15],Q=pools.map(x=>x.B[0]/6n),q=m=>Number(sum(sub(G,m).map(i=>Q[i]))),qa=A.filter(()=>rand(3)===0).map(m=>({m,price:curve(q(m),rand(q(m)+1))})),qb=B.filter(()=>rand(3)===0).map(m=>({m,price:curve(q(m),rand(q(m)+1))})),mandatory=Array.from({length:1+rand(3)},()=>({m:A[rand(A.length)],n:BigInt(rand(3)),v:BigInt(rand(9)-4)})),optional=Array.from({length:1+rand(2)},()=>({n:BigInt(rand(3)),v:BigInt(rand(9)-4)}));
 if(z>=1200){for(let g=0;g<G;g++){let x=pools[g];x.menus[0].runs[0].n=x.B[0];x.menus[1].runs[0].n=x.B[0]/x.w[1];}let k=Q.map(n=>BigInt(rand(Number(n)+1)));mandatory=k.map((n,g)=>({m:rand(2)?1<<g:(g<2?3:12),n,v:BigInt(rand(9)-4)}));qa=[3,12,15].map(m=>{let n=sum(sub(G,m).map(i=>k[i]));return{m,price:linear(n,n,0n)};});qb=[5,10,15].map(m=>{let n=sum(sub(G,m).map(i=>k[i]));return{m,price:linear(n,n,0n)};});}
 let a=solve(pools,mandatory,optional,qa,qb),b=brute(pools,mandatory,optional,qa,qb);assert((a.ok?a.cost:null)===b,'aligned restricted exact optimum');checked++;if(a.ok){feasible++;dual+=a.dual;if(z>=1200)forced++;}if(z>=1200)assert(a.ok,'constructed feasible');
}
for(let z=0;z<100;z++){let a=10n**BigInt(20+rand(60))+3n,pools=Array.from({length:4},()=>({w:[1n,2n],B:[4n*a],menus:[{m:0n,base:0n,runs:[{n:4n*a,v:3n}]}]})),mandatory=[{m:3,n:2n*a,v:2n},{m:4,n:a,v:4n}],optional=[{n:a,v:1n}],qa=[{m:3,price:linear(2n*a,2n*a,0n)},{m:12,price:linear(2n*a,2n*a,0n)}],qb=[{m:5,price:linear(2n*a,2n*a,0n)},{m:10,price:linear(2n*a,2n*a,0n)}],r=solve(pools,mandatory,optional,qa,qb);assert(r.ok&&r.cost===33n*a,'huge aligned optimum');huge++;dual+=r.dual;}
let out={checked,feasible,forced,huge,dual};if(typeof module!=='undefined'){module.exports={solve,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
