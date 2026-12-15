'use strict';
// General weighted arithmetic trees only. Baseline:
// d59d795e76b68b4d561692e4fb1f65e43837a4c4/arithmetic-trees/general-two-prime-cost-cones
// Run: node dec15-general-joint-price-rotation.js
// Proof: A=(2,1),B=(1,2), both augmented cost 12, lambda=(4,4).
// Lambda lattice = {(x,y): x+y=0 mod 3}; slack edges class 2 length 4.
// Old third atom (2,0), cost16, class2 length8, dominated by slack.
// New third atom (3,1), cost16, class1 length0, hence all quotient distances zero.
// q=(4,3): old augmented cost >=28+8=36, achieved A+2B=(4,5);
// new >=28, achieved S_B+B=(4,3). Actual fees subtract mu=1.
// These are covering prices for reusable fixed menu products, not unrestricted trees.
const assert=(z,m)=>{if(!z)throw Error(m)};
const leaf=(v,w)=>({v:BigInt(v),w});
const op=(o,l,r)=>({o,l,r});
const alpha=1,mu=1;
function evalTree(t){if(!t.o)return {v:t.v,w:t.w,depth:0,labels:[t.v],weights:[t.w],ops:[]};
 const a=evalTree(t.l),b=evalTree(t.r);
 return {v:t.o==='+'?a.v+b.v:a.v*b.v,w:a.w+b.w+(t.o==='+'?alpha:mu),depth:1+Math.max(a.depth,b.depth),labels:[...a.labels,...b.labels],weights:[...a.weights,...b.weights],ops:[...a.ops,t.o,...b.ops]};}
function val(n,p){let k=0;while(n%p===0n){n/=p;k++;}return k;}
const [a,b,c,d]=[2,4,120,5].map(v=>leaf(v,3));
const X=op('+',a,b),U=op('+',op('*',X,c),d),B=op('*',X,op('+',c,d));
const atom=t=>{const x=evalTree(t);return {...x,d:[val(x.v,5n),val(x.v,2n)],cost:x.w+mu};};
const fixed=[atom(leaf(50,11)),atom(leaf(20,11))],u=atom(U),b0=atom(B);
const same=(x,y)=>x.length===y.length&&x.every((v,i)=>v===y[i]);
assert(same(u.labels,b0.labels)&&same(u.weights,b0.weights)&&same(u.ops,b0.ops)&&u.cost===b0.cost,'matched rotation');
assert(u.v%25n===b0.v%25n&&u.v%125n!==b0.v%125n,'prime level');
assert(same(u.d,[2,0])&&same(b0.d,[3,1]),'valuations');
const mod=x=>(x%3+3)%3;
const dot=d=>4*(d[0]+d[1]);
function graph(menu){
 const steps=[...menu.map(a=>({d:a.d,c:a.cost})),{d:[-1,0],c:0},{d:[0,-1],c:0}];
 const dist=[0,Infinity,Infinity],paths=[[],null,null],used=new Set;
 for(let i=0;i<3;i++){let r=[0,1,2].filter(r=>!used.has(r)).sort((a,b)=>dist[a]-dist[b])[0];used.add(r);
  for(const s of steps){const k=mod(r+s.d[0]+s.d[1]),w=s.c-dot(s.d);assert(w>=0,'dual feasible');if(dist[r]+w<dist[k]){dist[k]=dist[r]+w;paths[k]=[...paths[r],s];}}
 }
 return {dist,paths,z:paths.map(path=>path.reduce((z,s)=>[z[0]+s.d[0],z[1]+s.d[1]],[0,0]))};
}
function exact(menu,M){const H=Array.from({length:M+1},()=>Array(M+1).fill(Infinity));H[0][0]=0;
 for(let x=0;x<=M;x++)for(let y=0;y<=M;y++){if(!x&&!y)continue;
  for(const a of menu){const i=Math.max(0,x-a.d[0]),j=Math.max(0,y-a.d[1]);if(i!==x||j!==y)H[x][y]=Math.min(H[x][y],a.cost+H[i][j]);}
 }return H;}
const menus=[[...fixed,u],[...fixed,b0]],G=menus.map(graph),M=63,H=menus.map(m=>exact(m,M));
assert(same(G[0].dist,[0,8,4])&&same(G[1].dist,[0,0,0]),'quotient distances');
let comparisons=0;const stats=G.map(()=>({certified:0,strictOutside:0,equalOutside:0}));let improved=0,unchanged=0;
for(let x=0;x<=M;x++)for(let y=0;y<=M;y++){if(!x&&!y)continue;
 for(let i=0;i<2;i++){const g=G[i],r=mod(x+y),lb=4*(x+y)+g.dist[r],z=g.z[r],dx=x-z[0],dy=y-z[1];
 const n=2*dx-dy,m=2*dy-dx;assert(n%3===0&&m%3===0,'quotient lift');
 const inCone=n>=0&&m>=0,h=H[i][x][y];assert(h>=lb,'lower bound');
 if(inCone){assert(h===lb,'shifted cone equality');stats[i].certified++;}else if(h>lb)stats[i].strictOutside++;else stats[i].equalOutside++;
 comparisons++;
 }
 assert(H[1][x][y]<=H[0][x][y],'dominating replacement');
 if(H[1][x][y]<H[0][x][y])improved++;else unchanged++;
}
assert(H[0][4][3]===36&&H[1][4][3]===28,'target price');
const out={u,b:b0,graphs:G,comparisons,stats,improved,unchanged,target:{q:[4,3],augmented:[36,28],actual:[35,27],witnessOld:[1,2,0],witnessNew:[0,1,1]}};
console.log(JSON.stringify(out,(_,v)=>typeof v==='bigint'?String(v):v,2));
