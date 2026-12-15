'use strict';
// S60 general symmetric two-atom covering, exact rounding and exterior layer.
// Prior replay d457240620003f2d52fc309a824048fae8005789,
// research-tracks/ic-s60/general-two-prime-exterior-boundary-transition-dec15.js.
// Baseline cone d59d795e76b68b4d561692e4fb1f65e43837a4c4.
// Fix distinct primes p,r, integers a>b>0, leaves p^a*r^b and p^b*r^a,
// both declared weight w, fixed multiplication fee mu, augmented charge c=w+mu>0.
// Nonempty fixed-menu product closure only; actual cost c*t-mu. No sharing.
// Threshold (x,y) nonnegative integral, not both zero. Write s=a+b,d=a-b.
// For t atoms and j copies of the first atom, valuation = (bt+dj,at-dj).
// Exact feasibility iff max(0,ceil((x-bt)/d)) <= min(t,floor((at-y)/d)).
// Equivalently x,y<=at and st-x-y >= rho_t=(bt-x mod d) in [0,d-1].
// Proof: smallest signed j meeting x is ceil((x-bt)/d); its first coordinate
// is x+rho_t. Signed feasibility is precisely the slack inequality. If x,y<=at,
// the signed interval intersects [0,t] in an integer: lower endpoint <=t,
// upper endpoint >=0. Hence the stated equivalence.
// Let tS=ceil((x+y)/s), t0=max(tS,ceil(x/a),ceil(y/a)).
// At t0+1 slack >=s>d-1 and coordinate caps hold; exact t is t0 if
// its slack test passes, otherwise t0+1. Witness j=max(0,ceil((x-bt)/d)).
// Smallest parameter pair with d>1 is (3,1); (2,2) needs 2 atoms, not 1.
// For (3,1) all nonzero thresholds of sum <4 have no rounding gap.
// Lattice quotient: lambda=(c/s,c/s); atom steps zero reduced cost,
// slack -e_i costs c/s. A signed lattice vector has coordinates
// (bt+dj,at-dj) for integral t,j, so the minimum lattice lower bound is
// c*tL where tL=tS or tS+1 according to the same slack test at tS.
// Indeed quotient reachability by k slack steps is equivalent to a signed
// lattice vector covering q with total overshoot k=st-x-y. Conversely
// every such overshoot is a slack-only quotient path. This proves the
// bound without assuming a particular shortest-path displacement.
// The signed feasible t are an upper ray: Y_t=st-x-rho_t increases
// by at least s-(d-1)>0 at every increment. Thus exact t=max(tL,ceil(x/a),ceil(y/a)).
// Exact lattice region iff max(x,y)<=a*tL.
// Exterior transition: fix x>=1, T=ceil(x/a). For y<=b*T, all-A
// witness covers and t=T is optimal by first-coordinate cap.
// The first y with lattice tL=T is y*=max(0,Y_(T-1)+1), where
// Y_(T-1)=s*(T-1)-x-rho_(T-1). Proof: monotonic Y_t implies tL<T
// iff y<=Y_(T-1); at y* signed and actual feasibility at T follows
// from y*<=b*T. Write x=a*(T-1)+h, 1<=h<=a. Then
// y*=max(0,b*(T-1)-h-rho_(T-1)+1)<=b*(T-1)<b*x/a.
// So first equality lies strictly outside the real tight cone.
// For all exterior y with y*<=y<b*x/a, lattice equality holds;
// for y<y*, exact gap is c*(T-tL). This includes the symmetric other side.
// For d=1 the congruence disappears, y*=max(0,3*(T-1)-x+1)
// when (a,b)=(2,1), the previous result (with its x>=4 restriction).
// No extrapolation from finite tests; the proofs above cover all integers.
const assert=(v,m)=>{if(!v)throw Error(m)};
const mod=(x,m)=>(x%m+m)%m;
const rho=(a,b,x,t)=>mod(b*t-x,a-b);
const pass=(a,b,x,y,t)=>(a+b)*t-x-y>=rho(a,b,x,t);
function solve(a,b,x,y){
 const ts=Math.ceil((x+y)/(a+b)),t0=Math.max(ts,Math.ceil(x/a),Math.ceil(y/a));
 const tl=ts+(!pass(a,b,x,y,ts)?1:0),t=t0+(!pass(a,b,x,y,t0)?1:0);
 const j=Math.max(0,Math.ceil((x-b*t)/(a-b)));
 return {t,t0,tl,j,valuation:[b*t+(a-b)*j,a*t-(a-b)*j]};
}
function boundary(a,b,x){const T=Math.ceil(x/a);return {T,y:Math.max(0,(a+b)*(T-1)-x-rho(a,b,x,T-1)+1)};}
// Independent finite quotient BFS: canonical key uses signed sum quotient,
// then first coordinate modulo d after removing floor(sum/s) copies of B.
function quotient(a,b){
 const s=a+b,d=a-b,key=(x,y)=>mod(x+y,s)*d+mod(x-b*Math.floor((x+y)/s),d);
 const dist=Array(s*d).fill(-1),queue=[[0,0]];dist[0]=0;
 for(let i=0;i<queue.length;i++){const [x,y]=queue[i],v=dist[key(x,y)];
  for(const [X,Y] of [[x-1,y],[x,y-1]]){const k=key(X,Y);if(dist[k]<0){dist[k]=v+1;queue.push([X,Y]);}}
 }
 assert(queue.length===s*d,'quotient size');return {dist,key};
}
let checks=0,roundingGaps=0,latticeGaps=0,exteriorExact=0,transitions=0,priorChecks=0,priorStrict=0,priorExteriorExact=0,priorTransitions=0,priorBefore=0;
for(let a=2;a<=8;a++)for(let b=1;b<a;b++){
 const N=a===2&&b===1?128:48,D=Array.from({length:N+1},()=>Array(N+1).fill(0)),Q=quotient(a,b);
 for(let x=0;x<=N;x++)for(let y=0;y<=N;y++)if(x||y){
  D[x][y]=1+Math.min(D[Math.max(0,x-a)][Math.max(0,y-b)],D[Math.max(0,x-b)][Math.max(0,y-a)]);
  const z=solve(a,b,x,y);
  assert(z.t===D[x][y]&&z.t===Math.max(z.tl,Math.ceil(x/a),Math.ceil(y/a)),'covering recurrence');
  assert((a+b)*z.tl===x+y+Q.dist[Q.key(x,y)],'independent quotient BFS');
  assert(z.j>=0&&z.j<=z.t&&z.valuation[0]>=x&&z.valuation[1]>=y,'witness');
  assert((z.t===z.tl)===(Math.max(x,y)<=a*z.tl),'exact region');
  checks++;roundingGaps+=+(z.t>z.t0);latticeGaps+=+(z.t>z.tl);exteriorExact+=+(z.t===z.tl&&(b*x>a*y||b*y>a*x));
  if(a===2&&b===1){assert(z.t===Math.max(Math.ceil(x/2),Math.ceil(y/2),Math.ceil((x+y)/3)),'prior formula');priorChecks++;priorStrict+=+(z.t>z.tl);priorExteriorExact+=+(z.t===z.tl&&(x>2*y||y>2*x));}
 }
 for(let x=1;x<=N;x++){
  const {T,y}=boundary(a,b,x);assert(a*y<b*x&&y<=b*T,'exterior');
  for(let j=0;j<y;j++){const z=solve(a,b,x,j);assert(z.t===T&&z.tl<T,'before');if(a===2&&b===1&&x>=4)priorBefore++;}
  assert(D[x][y]===T&&solve(a,b,x,y).tl===T,'first equality');
  const value=(2n**BigInt(a)*3n**BigInt(b))**BigInt(T);assert(value%(2n**BigInt(x)*3n**BigInt(y))===0n,'integer witness');
  for(let j=y;a*j<b*x;j++)assert(solve(a,b,x,j).t===solve(a,b,x,j).tl,'exterior band');
  transitions++;if(a===2&&b===1&&x>=4){assert(y===3*T-x-2,'prior boundary');priorTransitions++;}
 }
}
assert(priorChecks===16640&&priorStrict===7938&&priorExteriorExact===382&&priorTransitions===125&&priorBefore===3968,'prior replay totals');
assert(solve(3,1,2,2).t===2&&solve(3,1,2,2).t0===1,'smallest separation');
for(let x=0;x<4;x++)for(let y=0;y<4-x;y++)if(x||y)assert(solve(3,1,x,y).t===solve(3,1,x,y).t0,'minimal target sum');
const examples=[[3,1,2,2],[3,1,7,0],[3,1,7,1],[4,1,9,1]].map(([a,b,x,y])=>({a,b,x,y,...solve(a,b,x,y),boundary:x?boundary(a,b,x):null}));
console.log(JSON.stringify({menus:28,checks,roundingGaps,latticeGaps,exteriorExact,transitions,prior:{checks:priorChecks,strict:priorStrict,exteriorExact:priorExteriorExact,transitions:priorTransitions,before:priorBefore},examples},null,2));
