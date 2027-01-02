'use strict';
const {profile,at,takePrefix}=typeof require==='function'?require('./convex-carry-binary-multiplicity-replay.cjs'):carryInput;
const assert=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),min=(a,b)=>a<b?a:b;
const hi=s=>s.lo+sum(s.runs.map(r=>r.n)),value=(s,x)=>x<s.lo||x>hi(s)?null:s.base+takePrefix(s.runs,x-s.lo);
function linear(lo,hi,v){assert(lo<=hi,'interval');return{lo,base:lo*v,runs:[{n:hi-lo,v}]};}
class Network{
 constructor(n,b){this.n=n;this.G=Array.from({length:n+2},()=>[]);this.b=b.slice();this.arcs=[];this.base=0n;this.groups=[];}
 edge(u,v,c,z){let a={u,v,c,z,initial:c,r:this.G[v].length},b={u:v,v:u,c:0n,z:-z,initial:0n,r:this.G[u].length};this.G[u].push(a);this.G[v].push(b);return a;}
 curve(u,v,s){assert(s.lo>=0n&&s.runs.every((r,i)=>r.n>=0n&&(!i||s.runs[i-1].v<=r.v)),'convex domain');this.b[u]-=s.lo;this.b[v]+=s.lo;this.base+=s.base;let arcs=s.runs.filter(r=>r.n).map(r=>{let a=this.edge(u,v,r.n,r.v);this.arcs.push(a);return a;});let g={u,v,s,arcs};this.groups.push(g);return g;}
 flow(g){return g.s.lo+sum(g.arcs.map(a=>a.initial-a.c));}
 potential(){let d=Array(this.n).fill(0n);for(let k=0;k<this.n;k++){let change=false;for(let u=0;u<this.n;u++)for(let a of this.G[u])if(a.v<this.n&&a.c&&d[a.v]>d[u]+a.z){d[a.v]=d[u]+a.z;change=true;}if(!change)break;assert(k+1<this.n,'negative residual cycle');}let checks=0;for(let u=0;u<this.n;u++)for(let a of this.G[u])if(a.v<this.n&&a.c){assert(a.z+d[u]-d[a.v]>=0n,'dual potential');checks++;}return{d,checks};}
 run(orig){let s=this.n,t=s+1,need=0n,aux=[];for(let i=0;i<this.n;i++){let q=this.b[i];if(q>0n){aux.push(this.edge(s,i,q,0n));need+=q;}else if(q<0n)aux.push(this.edge(i,t,-q,0n));}assert(sum(this.b)===0n,'balance');let sent=0n,cost=this.base,steps=0;
 while(sent<need){let D=Array(this.n+2).fill(null),P=D.slice();D[s]=0n;for(let k=0;k<this.n+1;k++){let change=false;for(let u=0;u<D.length;u++)if(D[u]!==null)for(let a of this.G[u])if(a.c&&(D[a.v]===null||D[a.v]>D[u]+a.z)){D[a.v]=D[u]+a.z;P[a.v]=a;change=true;}if(!change)break;}
 if(D[t]===null){let S=new Set(D.map((x,i)=>x===null?-1:i).filter(i=>i>=0)),cap=sum([...this.arcs,...aux].filter(a=>S.has(a.u)&&!S.has(a.v)).map(a=>a.initial));assert(cap===sent&&cap<need,'infeasibility cut');return{ok:false,cut:true};}
 let q=need-sent,k=0;for(let v=t;v!==s;){let a=P[v];assert(a&&++k<=this.n+2,'shortest path');q=min(q,a.c);v=a.u;}for(let v=t;v!==s;){let a=P[v];a.c-=q;this.G[v][a.r].c+=q;cost+=q*a.z;v=a.u;}sent+=q;steps++;
 }
 let bal=Array(this.n).fill(0n),total=0n;
 for(let g of this.groups){let x=this.flow(g),v=value(g.s,x);assert(v!==null,'curve bounds');let raw=g.s.base+sum(g.arcs.map(a=>(a.initial-a.c)*a.z));assert(raw===v,'convex arc prices');total+=v;bal[g.u]+=x;bal[g.v]-=x;}
 assert(bal.every((x,i)=>x===orig[i])&&cost===total,'primal verification');let dual=this.potential();return{ok:true,cost,steps,dual:dual.checks};
 }
}
function solve(w,B,menus,types,dest){let L=w.length-1,r=w.slice(1).map((x,i)=>x/w[i]),b=w.slice(0,L).map((x,i)=>sum(B.map(y=>y/x%r[i]))),cap=B.map(x=>x/w[L]),Q=sum(cap),P=profile(b,r,menus);if(!P.ok)return{ok:false};
 let s=0,t=1+types.length+B.length,orig=Array(t+1).fill(0n);orig[s]=Q;orig[t]=-Q;let N=new Network(t+1,orig),bypass=N.curve(s,t,{lo:P.F.lo,base:P.F.val,runs:P.F.runs});
 let edges=types.map((x,i)=>{N.curve(s,1+i,x.price);return x.E.map(e=>({t:e.t,g:N.curve(1+i,1+types.length+e.t,e.price)}));});
 let loads=dest.map((v,i)=>{assert(hi(v)<=cap[i],'destination capacity');return N.curve(1+types.length+i,t,v);}),Z=N.run(orig);if(!Z.ok)return Z;
 let c=N.flow(bypass),A=at(P,b,r,c),used=loads.map(g=>N.flow(g)),R=B.map((x,i)=>x-used[i]*w[L]);assert(A.ok&&A.cost===value(bypass.s,c)&&sum(used)+c===Q,'carry interface');
 for(let j=L-1;j>=0;j--){let n=A.u[j];for(let i=0;i<R.length;i++){let q=min(n,R[i]/w[j]);R[i]-=q*w[j];n-=q;}assert(!n,'lower placement');}assert(R.every(x=>!x),'exact mass');
 return{...Z,c,used,assignment:edges.map(g=>g.map(e=>({t:e.t,n:N.flow(e.g)}))),u:A.u};
}
function brute(w,B,menus,types,dest){let L=w.length-1,cap=B.map(x=>x/w[L]),loads=B.map(()=>0n),best=null;
 function lower(R,j,c){if(j<0){if(R.every(x=>!x)&&(best===null||c<best))best=c;return;}let m=menus[j],V=[];for(let a of m.runs)for(let i=0;i<Number(a.n);i++)V.push(a.v);V.sort((a,b)=>a<b?-1:a>b?1:0);let v=m.base;for(let i=0;i<=V.length;i++){let n=m.m+BigInt(i),S=R.slice();for(let t=0;t<S.length;t++){let a=min(n,S[t]/w[j]);S[t]-=a*w[j];n-=a;}if(!n)lower(S,j-1,c+v);if(i<V.length)v+=V[i];}}
 function batch(i,c){if(i===types.length){let p=dest.map((s,t)=>value(s,loads[t]));if(p.some(x=>x===null))return;lower(B.map((x,t)=>x-loads[t]*w[L]),L-1,c+sum(p));return;}let x=types[i];function assign(j,k,c){if(j===x.E.length){let v=value(x.price,k);if(v!==null)batch(i+1,c+v);return;}let e=x.E[j];for(let a=e.price.lo;a<=hi(e.price)&&a+loads[e.t]<=cap[e.t]&&k+a<=hi(x.price);a++){loads[e.t]+=a;assign(j+1,k+a,c+value(e.price,a));loads[e.t]-=a;}}assign(0,0n,c);}batch(0,0n);return best;
}
let seed=842027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
function randomCurve(n,lo=0){let runs=Array.from({length:n-lo},()=>({n:1n,v:BigInt(rand(15)-7)})).sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0);return{lo:BigInt(lo),base:BigInt(rand(11)-5),runs};}
let cases=0,feasible=0,cut=0,potentials=0,steps=0,huge=0,forced=0;
for(let z=0;z<1600;z++){let L=rand(4),w=[1n],T=1+rand(3);for(let j=0;j<L;j++)w.push(w.at(-1)*BigInt(2+rand(4)));let B=Array.from({length:T},()=>BigInt(rand(3))*w[L]+BigInt(rand(Number(w[L])))),menus=Array.from({length:L},()=>({m:BigInt(rand(2)),base:BigInt(rand(11)-5),runs:[{n:BigInt(rand(4)),v:BigInt(rand(15)-7)},{n:BigInt(rand(4)),v:BigInt(rand(15)-7)}]})),types=Array.from({length:1+rand(3)},()=>{let n=rand(4);return{price:randomCurve(n,rand(n+1)),E:Array.from({length:T},(_,t)=>t).filter(()=>rand(3)).map(t=>{let n=rand(4);return{t,price:randomCurve(n,rand(4)===0?rand(n+1):0)};})};}),dest=B.map(x=>{let n=Number(x/w[L]);return randomCurve(n,rand(4)===0?rand(n+1):0);});
 if(z%4===0){B=B.map(()=>0n);for(let j=0;j<L;j++)B[rand(T)]+=menus[j].m*w[j];for(let x of types){x.price.lo=0n;x.price.runs.push({n:0n,v:x.price.runs.at(-1)?.v??0n});for(let e of x.E)e.price.lo=0n;}dest=B.map(x=>randomCurve(Number(x/w[L]),0));forced++;}
 let A=solve(w,B,menus,types,dest),D=brute(w,B,menus,types,dest);assert((A.ok?A.cost:null)===D,'physical optimum');cases++;if(A.ok){feasible++;potentials+=A.dual;steps+=A.steps;}else cut+=+!!A.cut;}
for(let z=0;z<100;z++){let a=10n**BigInt(20+rand(60))+5n,w=[1n,3n,21n],W=w.at(-1),B=[a*W+1n,a*W+2n],menus=[{m:0n,base:0n,runs:[{n:sum(B),v:3n}]},{m:0n,base:0n,runs:[{n:sum(B),v:9n}]}],types=[{price:linear(a,a,3n*W),E:[{t:0,price:linear(0n,a,0n)},{t:1,price:linear(0n,a,-2n)}]},{price:linear(0n,a,3n*W),E:[{t:0,price:linear(0n,a,-1n)},{t:1,price:linear(0n,a,3n)}]}],dest=[linear(0n,a,0n),linear(0n,a,0n)];let A=solve(w,B,menus,types,dest);assert(A.ok&&A.cost===3n*sum(B)-3n*a&&A.used.every(x=>x===a),'huge edge-specific optimum');huge++;potentials+=A.dual;steps+=A.steps;}

// Compare the §83 source directly in its specialization (linear batch price,
// no edge/destination charges) and create feasible positive top quotas.
const previous=typeof require==='function'?require('./terminal-eligibility-convex-pricing-replay.cjs'):terminalInput;
let specialization=0,quotaControls=0;
for(let z=0;z<600;z++){let L=1+rand(3),w=[1n],T=2+rand(3);for(let j=0;j<L;j++)w.push(w.at(-1)*BigInt(2+rand(3)));let B=Array.from({length:T},()=>BigInt(rand(5))*w[L]+BigInt(rand(Number(w[L])))),menus=w.slice(0,L).map((x,j)=>({m:0n,base:0n,runs:[{n:sum(B)/x+1n,v:BigInt(rand(15)-7)}]})),J=Array.from({length:1+rand(4)},()=>({T:Array.from({length:T},(_,i)=>i).filter(()=>rand(3)),n:BigInt(rand(6)),v:BigInt(rand(17)-8),m:rand(5)===0})),types=J.map(x=>({price:linear(x.m?x.n:0n,x.n,x.v),E:x.T.map(t=>({t,price:linear(0n,x.n,0n)}))})),dest=B.map(x=>linear(0n,x/w[L],0n));let A=solve(w,B,menus,types,dest),D=previous.solve(w,B,menus,J);assert((A.ok?A.cost:null)===(D.ok?D.cost:null),'§83 specialization');specialization++;}
for(let z=0;z<300;z++){let w=[1n,3n],B=[7n,8n,9n],menus=[{m:0n,base:0n,runs:[{n:30n,v:3n}]}],types=[{price:randomCurve(3,1),E:[{t:0,price:randomCurve(2,1)},{t:1,price:randomCurve(2)}]},{price:randomCurve(4,1),E:[{t:1,price:randomCurve(2,1)},{t:2,price:randomCurve(3)}]}],dest=[randomCurve(2,1),randomCurve(2,1),randomCurve(3,1)];let A=solve(w,B,menus,types,dest),D=brute(w,B,menus,types,dest);assert(A.ok&&A.cost===D&&A.used.every(x=>x>=1n),'known feasible mandatory quota');quotaControls++;potentials+=A.dual;steps+=A.steps;}

const out={cases,feasible,cut,potentials,steps,huge,forced,specialization,quotaControls};if(typeof module!=='undefined'){module.exports={solve,Network,linear,value,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
