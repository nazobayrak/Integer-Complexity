'use strict';
// S60 saturation theorem for one added equally priced tight atom.
// Prior S60 midpoint synthesis: 6b5c24e0eacb92cf527d551bda34d365e4b35ff2
// research-tracks/ic-s60/general-symmetric-midpoint-rotation-frontier-dec15.js.
//
// Fix distinct primes p,r, a>b>0 integral, d=a-b, and 0<j<d.
// Menu vectors (b,a),(b+j,a-j),(a,b), each with augmented charge c>0.
// They are realized by positive leaves p^x*r^y with declared weight c-mu
// for a common joining fee mu in [0,c]; product closure only, no sharing.
// After t atoms first coordinates are bt+g*n, where g=gcd(d,j),
// D=d/g, J=j/g, and n in S_t={D*i+J*k:i,k>=0 integers,i+k<=t}.
// The signed lattice slice at total valuation (a+b)*t is exactly
// x=bt mod g: Bezout in d,j gives all signed first-coordinate differences.
// This does NOT imply finite nonnegative attainability.
//
// EXACT FIBER THEOREM: For each normalized integer n in [0,Dt],
// let r in {0,...,D-1} be uniquely defined by r*J=n mod D.
// Then n belongs to S_t iff r<=t and
//          r*J <= n <= Dt-r*(D-J).
// Equivalently, k=r and i=(n-r*J)/D give a canonical witness.
// Proof: any witness has k=r+D*q with q>=0. Replace D copies of
// the J step by J copies of the D step, leaving the value unchanged
// and reducing total atom usage by D-J. Repeat until k=r.
// The resulting i is nonnegative and i+r<=t. Conversely the displayed
// interval and residue guarantee these conditions, and zero steps pad
// the count to exactly t. All claims hold for arbitrary integer t>=0.
//
// SATURATION CLASSIFICATION: S_t=[0,Dt] intersect Z for every
// sufficiently large t iff J=1 and D-J=1, i.e. D=2,J=1, j=d/2.
// Necessity: 1 must be obtainable as a sum of nonnegative steps,
// requiring J=1 (D>=2). By complementing each step z->D-z,
// Dt-1 must also be obtainable, requiring D-J=1. These obstructions
// persist for every t>=1. Sufficiency: D=2,J=1, choose k=n mod2,
// i=floor(n/2); i+k<=t, so all integers attained for every t.
// If j=0 or d the menu is duplicate and the original congruence
// interval is full for all t, with g=d,D=1. For full *unrestricted*
// integer interval in actual coordinates one additionally needs g=1,
// hence d=2,j=1 in the distinct interior case.
//
// BOUNDARY HOLES: For t>=D-1 every residue appears, and all holes
// are precisely the lower nonnegative integers n<rJ in residue rJ mod D,
// or the upper integers n>Dt-r(D-J) in that residue.
// Equivalently S_t is [0,Dt] minus the gaps of the numerical semigroup
// <D,J> at the lower end and their reflected counterparts from <D,D-J>
// at the upper end. The sets do not overlap since r<=t.
// Counts: lower holes sum_r floor(rJ/D)=(D-1)(J-1)/2,
// since residues rJ mod D permute 0,...,D-1. Reflection gives
// upper holes (D-1)(D-J-1)/2; total (D-1)(D-2)/2.
// Largest lower hole, if J>1, is (D-1)*J-D=DJ-D-J:
// in residue rJ the last missing integer is rJ-D; maximize over r.
// The same formula with D-J gives the largest reflected upper hole.
// Thus the middle interval [ (D-1)(J-1), Dt-(D-1)(D-J-1) ]
// is full for t>=D-1, but boundary holes need not vanish.
//
// If an exterior added atom is allowed (j<0 or j>d), while both
// valuations stay nonnegative, sort the three distinct first coordinates
// l<m<h. Replace b by l, d by h-l, j by m-l in all proofs.
// Eventual saturation iff m-l=h-m, i.e. j in {-d,d/2,2d}
// when distinct; subject to the allowed valuation range -b<=j<=a.
// No assertion of unrestricted arithmetic-tree optimality.
//
// Exact positive-tree counterexample: a=4,b=1,j=1, p=5,r=2.
// A=5^4*2, B=5*2^4, C=5^2*2^3, each declared weight 7, joining fee 1.
// D=3,J=1,g=1. Signed lattice is all first coordinates at sum 5t,
// but x=4t-1 is absent for every t>=1: relative to max 4t,
// available losses are 0,2,3, and 1 cannot be formed.
// For t>=2 this is the only hole. At t=1 the same is true.
// Compare prior midpoint a=3,b=1,j=1: all x in [t,3t] attained.
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(x,m)=>(x%m+m)%m;
function exact(t,D,J,n){
 let r=0;while(mod(r*J-n,D)!==0)r++;
 const i=(n-r*J)/D;
 return {yes:i>=0&&i+r<=t,i,k:r,zero:t-i-r};
}
let menus=0,fibers=0,coordinates=0,witnesses=0,stableFibers=0,holesChecked=0,saturatedMenus=0;
for(let d=2;d<=24;d++)for(let j=1;j<d;j++){
 const g=gcd(d,j),D=d/g,J=j/g;
 // independent sumset recurrence: actual unnormalized steps, exactly t atoms.
 let S=new Set([0]);menus++;saturatedMenus+=+(2*j===d);
 for(let t=0;t<=D+5;t++){
  if(t){const next=new Set();for(const n of S)for(const z of [0,j,d])next.add(n+z);S=next;}
  let holes=0,lower=0,upper=0;
  for(let n=0;n<=D*t;n++){
   const e=exact(t,D,J,n);assert(e.yes===S.has(g*n),'fiber');
   if(e.yes){assert(e.i>=0&&e.k>=0&&e.zero>=0&&e.i+e.k+e.zero===t&&D*e.i+J*e.k===n,'witness');witnesses++;}
   else{holes++;if(t>=D-1){let r=e.k;assert(n<r*J||n>D*t-r*(D-J),'boundary');lower+=+(n<r*J);upper+=+(n>D*t-r*(D-J));}}
   coordinates++;
  }
  assert(S.size===D*t+1-holes,'size');
  if(t>0)assert((holes===0)===(D===2&&J===1),'classification');
  if(t>=D-1){
   assert(lower===(D-1)*(J-1)/2&&upper===(D-1)*(D-J-1)/2,'hole counts');
   assert(holes===(D-1)*(D-2)/2,'total holes');
   for(let n=(D-1)*(J-1);n<=D*t-(D-1)*(D-J-1);n++)assert(S.has(g*n),'middle interval');
   stableFibers++;holesChecked+=holes;
  }
  fibers++;
 }
}
// Independently verify actual prime-factor witnesses in the counterexample.
function val(n,p){let k=0;while(n%p===0n){n/=p;k++;}return k;}
const examples=[];
for(const [a,b,j] of [[3,1,1],[4,1,1],[7,1,3],[6,1,2]]){
 const g=gcd(a-b,j),D=(a-b)/g,J=j/g,t=D+2;
 const vals=[b,b+j,a].map(x=>5n**BigInt(x)*2n**BigInt(a+b-x));
 let holes=[];
 for(let n=0;n<=D*t;n++){const e=exact(t,D,J,n),x=b*t+g*n;
  if(!e.yes){holes.push(x);continue;}
  const v=vals[0]**BigInt(e.zero)*vals[1]**BigInt(e.k)*vals[2]**BigInt(e.i);
  assert(val(v,5n)===x&&val(v,2n)===(a+b)*t-x,'prime witness');
 }
 examples.push({a,b,j,g,D,J,t,holes});
}
console.log(JSON.stringify({menus,fibers,coordinates,witnesses,stableFibers,holesChecked,saturatedMenus,examples},null,2));
