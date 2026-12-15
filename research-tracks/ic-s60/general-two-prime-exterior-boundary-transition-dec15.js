'use strict';
// S60: exact exterior boundary layers for a fixed two-prime menu.
// Source: d59d795e76b68b4d561692e4fb1f65e43837a4c4,
// arithmetic-trees/general-two-prime-cost-cones/README.md.
// General weighted positive arithmetic trees, not a literal-one model.
//
// Fix distinct primes p,r, reusable leaves A=p^2*r and B=p*r^2,
// each declared weight 2; outer multiplication fee mu=1.
// Addition is not permitted in this fixed-menu product closure (its fee can
// be any fixed nonnegative value). Augmented atom costs are 3 each.
// H(x,y) is minimum AUGMENTED covering cost, x,y nonnegative integers,
// x+y>0. Actual nonempty tree cost H-1.
//
// The two tight vectors are (2,1),(1,2), lambda=(1,1).
// Their determinant is 3 and their lattice is precisely x+y=0 mod3.
// Atom steps have reduced length zero, slack -e_i costs 1.
// Thus the shortest quotient correction is s=(-x-y) mod3 in {0,1,2}:
// every walk needs a nonnegative slack count congruent to s, and s
// slack steps suffice. The lattice lower bound is 3*ceil((x+y)/3).
//
// Exact formula:
// t=max(ceil(x/2),ceil(y/2),ceil((x+y)/3)); H=3*t.
// Necessity: t atoms provide at most 2t in either coordinate and 3t total.
// Sufficiency: take a=max(0,x-t) A atoms and t-a B atoms.
// Since x<=2t, a<=t. Since y<=2t and x+y<=3t, a<=2t-y.
// Then valuations are (t+a,2t-a), covering (x,y).
// This also constructs a witness as any product tree on these t leaves.
//
// Boundary ray: fix x>=4, put t0=ceil(x/2), y0=3*t0-x-2.
// For 0<=y<y0, ceil((x+y)/3)<t0, hence lattice lower bound is
// strictly optimistic; H=3*t0. At y=y0 the lattice bound equals H.
// The first exact point is still strictly outside the tight real cone:
// x=2n: y0=n-2; x=2n+1: y0=n (n>=2).
// At the first exact point t0 copies of A suffice, with total overshoot 2.
// For y0<=y<=floor(x/2) the same cost is exact (including exterior points).
// In fact exactness everywhere is equivalent to x,y<=2*ceil((x+y)/3).
// The boundary defect before y0 is exactly 3*(t0-ceil((x+y)/3)).
// This is an exact finite-width exterior correction, not an assertion
// that all points outside the cone are strict, or that unrestricted
// arithmetic trees have these minimum costs.
const assert=(v,m)=>{if(!v)throw Error(m)};
const mod=(x,m)=>(x%m+m)%m;
const lower=(x,y)=>x+y+mod(-x-y,3);
const formula=(x,y)=>3*Math.max(Math.ceil(x/2),Math.ceil(y/2),Math.ceil((x+y)/3));
const witness=(x,y)=>{let t=formula(x,y)/3,a=Math.max(0,x-t);return {a,b:t-a,valuation:[t+a,2*t-a],augmented:3*t,actual:3*t-1};};
// Independent exact covering DP, not using the formula.
const N=128,D=Array.from({length:N+1},()=>Array(N+1).fill(0));
for(let x=0;x<=N;x++)for(let y=0;y<=N;y++)if(x||y)
 D[x][y]=3+Math.min(D[Math.max(0,x-2)][Math.max(0,y-1)],D[Math.max(0,x-1)][Math.max(0,y-2)]);
// Independent quotient shortest-path computation.
const dist=[0,Infinity,Infinity];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(const [dx,dy,c] of [[2,1,3],[1,2,3],[-1,0,0],[0,-1,0]]){
 const k=mod(j+dx+dy,3);dist[k]=Math.min(dist[k],dist[j]+c-dx-dy);
}
assert(dist.join(',')==='0,2,1','quotient');
let grid=0,strict=0,exteriorExact=0,boundary=0,before=0;
for(let x=0;x<=N;x++)for(let y=0;y<=N;y++)if(x||y){
 const h=formula(x,y),w=witness(x,y),l=lower(x,y);
 assert(h===D[x][y]&&h>=l,'DP');
 assert(l===x+y+dist[mod(x+y,3)],'lattice');
 assert(w.a>=0&&w.b>=0&&w.valuation[0]>=x&&w.valuation[1]>=y&&w.augmented===h,'constructive witness');
 assert((h===l)===(x<=2*l/3&&y<=2*l/3),'global exactness criterion');
 strict+=+(h>l);exteriorExact+=+(h===l&&(x>2*y||y>2*x));grid++;
}
for(let x=4;x<=N;x++){
 const t=Math.ceil(x/2),y0=3*t-x-2;
 assert(y0>=0&&x>2*y0,'outside cone');
 for(let y=0;y<y0;y++){
  assert(D[x][y]===3*t&&D[x][y]>lower(x,y),'strict before boundary');
  assert(D[x][y]-lower(x,y)===3*(t-Math.ceil((x+y)/3)),'gap');before++;
 }
 assert(D[x][y0]===lower(x,y0)&&2*t>=x&&t>=y0,'first exact');
 assert(2*t-x+t-y0===2,'overshoot');
 // Explicit positive integer witness using p=2,r=3, A=12, B=18.
 const value=12n**BigInt(t);
 assert(value%(2n**BigInt(x)*3n**BigInt(y0))===0n,'concrete value');
 for(let y=y0;y<=Math.floor(x/2);y++)assert(D[x][y]===lower(x,y),'boundary band');
 boundary++;
}
const examples=[8,9,20,21].map(x=>{const t=Math.ceil(x/2),y0=3*t-x-2;return {x,y0,previous:{y:y0-1,lower:lower(x,y0-1),exact:D[x][y0-1]},first:{y:y0,lower:lower(x,y0),exact:D[x][y0],witnessA:t,actual:3*t-1}};});
console.log(JSON.stringify({grid,strict,exteriorExact,boundary,before,dist,examples},null,2));
