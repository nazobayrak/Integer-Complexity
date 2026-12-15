'use strict';
// S55: arbitrary-depth matched rotation, general declared-weight product menus.
// Replay: node dec15-general-arbitrary-depth-joint-rotation.js
// Baseline d59d795e76b68b4d561692e4fb1f65e43837a4c4/arithmetic-trees/general-two-prime-cost-cones
// Prior example eda717462615763b5a13114c5c43cf3b1ff8e0ab
// For odd prime p, h>=1, choose odd q with pq=1 mod4, p not dividing q.
// s=1+pq, a=2,b=s-2, d=2^k*p^(h-1)*u, c=2^k*p^(h+1)-d,
// with odd p-unit u<p^2 (u=1 for h>=2; avoid a unit leaf at h=1).
// Then B=s(c+d), U=sc+d; B-U=2^k*p^h*q*u.
// v_p(B)=h+1, v_p(U)=h; v_2(B)=k+1, v_2(U)=k.
// Both trees have ordered leaves a,b,c,d, two plus fees and one multiply fee,
// each fee 1, each leaf declared weight h+k+1. Augmented cost 4(h+k+2).
// Baseline fixed atoms 2*p^2,4*p, declared weights 11, augmented costs 12.
// lambda=(4,4), Lambda={x+y=0 mod3}. Old third atom reduced cost 8,
// so cannot beat slack prices (0,8,4). New atom reduced cost 0.
// Its class h+k+2 mod3 is nonzero iff it generates Z/3; then prices vanish.
// If class zero, prices unchanged (a valuation change need not change quotient).
// The shifted cone lemma applies: H(q)>=lambda*q+L_[q], equality when
// q minus a shortest path displacement lies in the nonnegative tight span.
// For Q=d_B+n(3,3), n=h+k+2, both old and new bounds attained;
// old correction 8 for class1, 4 for class2, 0 for class0.
// On each common shifted cone the same statement holds for all targets.
// Actual cost is augmented minus 1 (nonempty products).
const assert=(x,m)=>{if(!x)throw Error(m)};
const mod=x=>(x%3+3)%3;
const val=(x,p)=>{assert(x>0n,'positive');let j=0;while(x%p===0n){j++;x/=p;}return j;};
const leaf=(x,w)=>({x,w});
const op=(o,l,r)=>({o,l,r});
function evaluate(t){if(!t.o)return {x:t.x,w:t.w,depth:0,leaves:[t.x],weights:[t.w],ops:[]};const a=evaluate(t.l),b=evaluate(t.r);return {x:t.o==='+'?a.x+b.x:a.x*b.x,w:a.w+b.w+1,depth:1+Math.max(a.depth,b.depth),leaves:[...a.leaves,...b.leaves],weights:[...a.weights,...b.weights],ops:[...a.ops,t.o,...b.ops]};}
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function graph(menu){const steps=[...menu,{d:[-1,0],cost:0},{d:[0,-1],cost:0}];const dist=[0,Infinity,Infinity],z=[[0,0],null,null],used=new Set;
 for(let j=0;j<3;j++){const r=[0,1,2].filter(x=>!used.has(x)).sort((a,b)=>dist[a]-dist[b])[0];used.add(r);for(const s of steps){const k=mod(r+s.d[0]+s.d[1]),w=s.cost-4*(s.d[0]+s.d[1]);assert(w>=0,'dual');if(dist[r]+w<dist[k]){dist[k]=dist[r]+w;z[k]=[z[r][0]+s.d[0],z[r][1]+s.d[1]];}}}return {dist,z};}
function exact(menu,M){const H=Array.from({length:M+1},()=>Array(M+1).fill(Infinity));H[0][0]=0;for(let x=0;x<=M;x++)for(let y=0;y<=M;y++){if(!x&&!y)continue;for(const a of menu){const i=Math.max(0,x-a.d[0]),j=Math.max(0,y-a.d[1]);if(i!==x||j!==y)H[x][y]=Math.min(H[x][y],a.cost+H[i][j]);}}return H;}
let cases=0,changed=0,unchanged=0,comparisons=0,certified=0,common=0,strictOutside=0;const examples=[];
for(const p of [3n,5n,7n,11n,13n,17n])for(let h=1;h<=12;h++)for(let k=0;k<=1;k++){
 let q=1n;while(p*q%4n!==1n||q%p===0n)q+=2n;
 const u=h===1?(p===3n?5n:3n):1n,s=1n+p*q,scale=2n**BigInt(k),d=scale*p**BigInt(h-1)*u,c=scale*p**BigInt(h+1)-d;
 const [a,b,C,D]=[2n,s-2n,c,d].map(x=>{assert(x>1n,'positive nonunit leaves');return leaf(x,h+k+1);});
 const X=op('+',a,b),U=evaluate(op('+',op('*',X,C),D)),B=evaluate(op('*',X,op('+',C,D)));
 assert(same(U.leaves,B.leaves)&&same(U.weights,B.weights)&&same(U.ops,B.ops)&&U.w===B.w&&U.depth===3&&B.depth===2,'matched rotation');
 assert(B.x-U.x===scale*p**BigInt(h)*q*u,'difference');
 assert(U.x%p**BigInt(h)===B.x%p**BigInt(h)&&U.x%p**BigInt(h+1)!==B.x%p**BigInt(h+1),'digits');
 const atom=t=>({d:[val(t.x,p),val(t.x,2n)],cost:t.w+1});
 const fixed=[atom(evaluate(leaf(2n*p*p,11))),atom(evaluate(leaf(4n*p,11)))],old=atom(U),next=atom(B);
 assert(same(old.d,[h,k])&&same(next.d,[h+1,k+1])&&old.cost===4*(h+k+2)&&next.cost===old.cost,'atom data');
 const r=mod(h+k+2),menus=[[...fixed,old],[...fixed,next]],G=menus.map(graph),H=menus.map(m=>exact(m,63));
 assert(same(G[0].dist,[0,8,4])&&same(G[1].dist,r?[0,0,0]:[0,8,4]),'quotient graph');
 if(r)changed++;else unchanged++;
 for(let x=0;x<=63;x++)for(let y=0;y<=63;y++){if(!x&&!y)continue;const j=mod(x+y);let both=true;
 for(let i=0;i<2;i++){const g=G[i],z=g.z[j],dx=x-z[0],dy=y-z[1],n=2*dx-dy,m=2*dy-dx,lb=4*(x+y)+g.dist[j],v=H[i][x][y];assert(n%3===0&&m%3===0&&v>=lb,'lattice/lower bound');if(n>=0&&m>=0){assert(v===lb,'cone equality');certified++;}else{both=false;if(v>lb)strictOutside++;}comparisons++;}
 if(both){assert(H[0][x][y]-H[1][x][y]===G[0].dist[j]-G[1].dist[j],'joint price gap');common++;}
 assert(H[1][x][y]<=H[0][x][y],'dominance');
 }
 const n=h+k+2,x=h+1+3*n,y=k+1+3*n,base=4*(x+y);
 assert(H[0][x][y]===base+G[0].dist[r]&&H[1][x][y]===base,'explicit target');
 if(p===5n&&h<=4)examples.push({p,h,k,leaves:U.leaves,values:[U.x,B.x],vectors:[old.d,next.d],cost:old.cost,quotient:[G[0].dist,G[1].dist],target:[x,y],actual:[H[0][x][y]-1,H[1][x][y]-1]});
 if(p===5n&&h===2&&k===0)assert(U.x===725n&&B.x===750n,'original');
 cases++;
}
console.log(JSON.stringify({cases,changed,unchanged,comparisons,certified,common,strictOutside,examples},(_,v)=>typeof v==='bigint'?String(v):v,2));
