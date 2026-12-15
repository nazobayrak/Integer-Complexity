'use strict';
// S55 two distinct odd primes. Replay: node dec15-general-two-odd-prime-rotation.js
// Baseline: d59d795e76b68b4d561692e4fb1f65e43837a4c4/arithmetic-trees/general-two-prime-cost-cones
// Prior: 83a9cf8f03a5948e0860ea1f5ebffb56b8a4c730
// PROOF: p,r distinct primes. Choose s>2 with s=1+p mod p^2 and s=r mod r^2 (CRT).
// More generally v_p(s-1)=1, v_r(s)=1 suffice. q=(s-1)/p is a unit at both.
// m,u positive units at both, p^2*m>u. Ordered leaves 2,s-2,c,d,
// d=p^(h-1)*r^k*u, c=p^(h-1)*r^k*(p^2*m-u).
// B=s(c+d)=s*p^(h+1)*r^k*m; U=sc+d=p^h*r^k*(p*s*m-q*u).
// The parenthesis is a unit at both primes, since q,u are units and r|s.
// Thus d_U=(h,k), d_B=(h+1,k+1), B-U=p^h*r^k*q*u, exact p-adic agreement depth h.
// More general template with s=1+p*q, p-unit q, m,u units at both:
// desired second-prime balanced valuation k+1 iff v_r(s)=1; then U has r-valuation k.
// No CRT obstruction for distinct primes; s may be chosen arbitrarily large.
// Fees alpha=mu=1, leaf weights h+k+1, augmented cost C=4(h+k+2).
// Fixed atoms p^2*r,p*r^2 each declared weight11, augmented cost12,
// tight vectors (2,1),(1,2), lambda=(4,4). Lattice class x+y mod3.
// Old atom reduced cost8 cannot improve slack distances (0,8,4).
// New atom reduced cost0, class rho=h+k+2 mod3. If rho=0, no change;
// otherwise generates quotient, all distances zero. On common shifted cones
// prices equal 4(x+y)+L[class]. Outside these cones no global equality claim.
// Explicit witness: Q=d_B+n*(3,3), n=h+k+2. New uses B and n each fixed atom.
// Old adds t=(3-rho)%3 to first coordinate, obtains lattice vector Q+(t,0).
// Counts (2*(Qx+t)-Qy)/3 and (2*Qy-Qx-t)/3 are nonnegative integers.
// Its cost is 4*(Qx+Qy+t), matches old lower bound; actual prices subtract 1.
// Can choose k=0 unless h+2=0 mod3, then k=1; separation every depth.
// Concrete p=5,r=3,s=6,h=4,k=1,m=u=1: leaves (2,4,9000,375),
// U=54375, B=56250, vectors (4,1),(5,2), cost28, Q=(11,8).
// Old 6*(2,1)+(1,2)=(13,8), cost84; new B+2*(2,1)+2*(1,2)=(11,8), cost76.
// Actual prices 83 and 75. k=0 gives zero quotient-price change, despite valuation gain.
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=x=>(x%3+3)%3;
const v=(x,p)=>{assert(x>0n,'positive');let n=0;while(x%p===0n){x/=p;n++;}return n;};
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function crtS(p,r){let s=1n+p;while(s<=2n||s%(r*r)!==r)s+=p*p;return s;}
const leaf=(x,w)=>({x,w});
const op=(o,l,r)=>({o,l,r});
function ev(t){if(!t.o)return {x:t.x,w:t.w,labels:[t.x],weights:[t.w],ops:[],depth:0};const a=ev(t.l),b=ev(t.r);return {x:t.o==='+'?a.x+b.x:a.x*b.x,w:a.w+b.w+1,labels:[...a.labels,...b.labels],weights:[...a.weights,...b.weights],ops:[...a.ops,t.o,...b.ops],depth:1+Math.max(a.depth,b.depth)};}
function graph(menu){const edges=[...menu,{d:[-1,0],cost:0},{d:[0,-1],cost:0}],dist=[0,Infinity,Infinity],z=[[0,0],null,null],used=new Set;for(let i=0;i<3;i++){const j=[0,1,2].filter(x=>!used.has(x)).sort((a,b)=>dist[a]-dist[b])[0];used.add(j);for(const a of edges){const k=mod(j+a.d[0]+a.d[1]),w=a.cost-4*(a.d[0]+a.d[1]);assert(w>=0,'dual');if(dist[j]+w<dist[k]){dist[k]=dist[j]+w;z[k]=[z[j][0]+a.d[0],z[j][1]+a.d[1]];}}}return {dist,z};}
function exact(menu,M){const H=Array.from({length:M+1},()=>Array(M+1).fill(Infinity));H[0][0]=0;for(let x=0;x<=M;x++)for(let y=0;y<=M;y++){if(!x&&!y)continue;for(const a of menu){const i=Math.max(0,x-a.d[0]),j=Math.max(0,y-a.d[1]);if(i!==x||j!==y)H[x][y]=Math.min(H[x][y],a.cost+H[i][j]);}}return H;}
let families=0,changed=0,unchanged=0,checks=0,coneChecks=0,common=0,outsideStrict=0;const examples=[];
function run(p,r,h,k,s,m,u,concrete=false){
 const q=(s-1n)/p;assert(v(s-1n,p)===1&&v(s,r)===1&&s>2n&&m%p&&m%r&&u%p&&u%r&&p*p*m>u,'hypotheses');
 const factor=p**BigInt(h-1)*r**BigInt(k),d=factor*u,c=factor*(p*p*m-u),w=h+k+1;
 const [a,b,C,D]=[2n,s-2n,c,d].map(x=>leaf(x,w)),X=op('+',a,b);
 const U=ev(op('+',op('*',X,C),D)),B=ev(op('*',X,op('+',C,D)));
 assert(same(U.labels,B.labels)&&same(U.weights,B.weights)&&same(U.ops,B.ops)&&U.w===B.w&&U.depth===3&&B.depth===2,'shape charge');
 assert(B.x-U.x===p**BigInt(h)*r**BigInt(k)*q*u&&v(B.x-U.x,p)===h&&v(B.x-U.x,r)===k,'discrepancy');
 const atom=t=>({d:[v(t.x,p),v(t.x,r)],cost:t.w+1});
 const old=atom(U),next=atom(B),fixed=[atom(ev(leaf(p*p*r,11))),atom(ev(leaf(p*r*r,11)))];
 assert(same(old.d,[h,k])&&same(next.d,[h+1,k+1])&&old.cost===4*(h+k+2)&&next.cost===old.cost,'atom');
 const menus=[[...fixed,old],[...fixed,next]],G=menus.map(graph),rho=mod(h+k+2),M=63,H=menus.map(a=>exact(a,M));
 assert(same(G[0].dist,[0,8,4])&&same(G[1].dist,rho?[0,0,0]:[0,8,4]),'quotient');
 for(let x=0;x<=M;x++)for(let y=0;y<=M;y++){if(!x&&!y)continue;let both=true;const j=mod(x+y);for(let i=0;i<2;i++){const g=G[i],z=g.z[j],dx=x-z[0],dy=y-z[1],a=2*dx-dy,b=2*dy-dx,lb=4*(x+y)+g.dist[j],value=H[i][x][y];assert(a%3===0&&b%3===0&&value>=lb,'lower bound');if(a>=0&&b>=0){assert(value===lb,'shifted cone');coneChecks++;}else{both=false;if(value>lb)outsideStrict++;}checks++;}if(both){assert(H[0][x][y]-H[1][x][y]===G[0].dist[j]-G[1].dist[j],'gap');common++;}assert(H[1][x][y]<=H[0][x][y],'dominance');}
 const n=concrete?2:h+k+2,x=h+1+3*n,y=k+1+3*n,t=mod(-rho),aa=(2*(x+t)-y)/3,bb=(2*y-x-t)/3;
 assert(Number.isInteger(aa)&&Number.isInteger(bb)&&aa>=0&&bb>=0,'witness counts');
 assert(2*aa+bb===x+t&&aa+2*bb===y,'cover');
 const costs=[12*(aa+bb),24*n+next.cost];assert(costs[0]===4*(x+y)+G[0].dist[rho]&&costs[1]===4*(x+y)&&H[0][x][y]===costs[0]&&H[1][x][y]===costs[1],'witness cost');
 families++;if(rho)changed++;else unchanged++;
 if(concrete)examples.push({p,r,h,k,s,labels:U.labels,weights:U.weights,outputs:[U.x,B.x],vectors:[old.d,next.d],augmented:old.cost,graph:G.map(g=>g.dist),target:[x,y],oldCounts:[aa,bb,0],newCounts:[n,n,1],actual:costs.map(x=>x-1)});
}
for(const p of [3n,5n,7n,11n,13n])for(const r of [3n,5n,7n,11n,13n])if(p!==r)for(let h=1;h<=10;h++)for(let k=0;k<=1;k++){
 const s=crtS(p,r);run(p,r,h,k,s,1n,1n);
}
run(5n,3n,4,0,6n,1n,1n,true);run(5n,3n,4,1,6n,1n,1n,true);
console.log(JSON.stringify({families,changed,unchanged,checks,coneChecks,common,outsideStrict,examples},(_,x)=>typeof x==='bigint'?String(x):x,2));
