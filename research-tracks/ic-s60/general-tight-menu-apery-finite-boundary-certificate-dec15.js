'use strict';
// S60 finite-boundary audit: arbitrary finite equally priced tight atoms.
// Prior three-atom theorem: 247fce61db385140588ed60c4d03ffca96d2b6bc.
// Fixed positive arithmetic-tree product menu, no sharing; valuation vectors
// (x_i,s-x_i), integral 0<=x_i<=s, all augmented charges c>0.
// Actual cost of a nonempty t-atom product is ct-mu (common joining fee mu).
// Let l=min x_i,h=max x_i,g=gcd_i(x_i-l). If h=l, every fiber is a singleton.
// Otherwise D=(h-l)/g and A={(x_i-l)/g}. A contains 0,D, gcd(A)=1.
// Exactly t atoms have first coordinate lt+g*n, n in tA (t-fold sumset).
// Signed lattice at fixed total st predicts every n in [0,Dt], by Bezout.
//
// THEOREM 1. Full congruence saturation eventually iff 1 and D-1 belong to A
// (for D=1 the condition is automatic). Necessity: n=1 needs step 1;
// n=Dt-1 needs step 1 in reflected menu A'=D-A. Failure persists at every t.
// Sufficiency: use just 0,1,D-1,D. Fix k of t steps from {D-1,D},
// remaining t-k from {0,1}. Obtain every integer in
// [k(D-1),k(D-1)+t]. For k=0,...,t these intervals meet or touch
// whenever t>=D-2, giving [0,Dt]. For D<=2 use the trivial bound t>=0
// (t=0 is a singleton); for D>=3 the bound is sharp over menus satisfying
// the condition: for exactly these four steps and 1<=t<D-2, t+1 is missing.
// Thus no scan through unbounded cardinalities is necessary.
//
// THEOREM 2. Exact finite certificate for all eventual boundary holes.
// Let A'=D-A. On Z/D, run shortest paths from 0 with each positive
// step a in A of residue a and length a; ties minimize number of edges.
// Let m_r be shortest length and L_r the edge count of its chosen path.
// Compute u_r,K_r analogously for A'. These are Apéry representatives:
// n>=0 is in <A> iff n>=m_(n mod D), by minimality and padding with D.
// Same for A'. All residues reachable by gcd=1; positive edge lengths
// imply shortest paths simple, hence L_r,K_r<=D-1. D loops may be omitted.
// Let r'=(-r mod D). The lower path supplies all n=m_r+kD with
// 0<=k<=t-L_r, via D steps and zero padding.
// Reflecting the upper path supplies all n=Dt-u_r'-kD with
// 0<=k<=t-K_r', via zero/D padding after reflection.
// Their inner endpoints overlap or are consecutive in residue r when
// m_r+D(t-L_r)+D >= D*K_r'-u_r'.
// A sufficient explicit cutoff is max over r of
// max(L_r,K_r', L_r+K_r'-1-(m_r+u_r')/D, 0).
// The last term is an integer because m_r+u_r' is divisible by D.
// At this cutoff the two progressions are nonempty and have no gap.
// Necessity for any t: n in tA implies n in <A> and Dt-n in <A'>.
// Sufficiency for every t>=cutoff follows from the joined progressions.
// Therefore tA=[0,Dt] minus G_low and (Dt-G_high), where G_low/high
// are the nonnegative gaps of the respective semigroups, intersected
// with [0,Dt]. At the certified cutoff the two gap regions are disjoint:
// m_r<=Dt-u_r' since both paths give genuine t-atom witnesses.
// Each residue's first and last attainable points are m_r, Dt-u_r'.
// For each side F=max_r(m_r-D) (or u_r-D), with F=-1 if no gaps.
// All gaps can be listed via r,r+D,...,m_r-D (omit empty ranges).
// If G_low nonempty its first hole is 1 and last F_low; similarly high.
// Actual eventual first/last missing normalized coordinates:
// both sides nonempty: 1, Dt-1;
// lower only: 1,F_low; upper only: Dt-F_high,Dt-1; neither: none.
// Boundary distances are exact, not estimates. Map n -> lt+g*n.
// Cutoff <=2D-2 (indeed <=max(D-1,2D-3) from the formula).
// This is a sufficient onset, NOT asserted to be the minimal onset.
// The construction gives an actual witness for every retained point,
// using the relevant shortest path and padding; reflection converts each
// step z back to D-z. Quotient compatibility alone never certifies it.
// No claim about arbitrary unequal charges or unrestricted tree grammars.
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(x,m)=>(x%m+m)%m;
function apery(A,D){
 const m=Array(D).fill(Infinity),L=Array(D).fill(Infinity),paths=Array(D).fill(null),used=new Set();m[0]=L[0]=0;paths[0]=[];
 for(let k=0;k<D;k++){
  let r=-1;for(let i=0;i<D;i++)if(!used.has(i)&&(r<0||m[i]<m[r]||m[i]===m[r]&&L[i]<L[r]))r=i;
  assert(r>=0&&Number.isFinite(m[r]),'reachable');used.add(r);
  for(const a of A)if(a>0&&a<D){const q=(r+a)%D,v=m[r]+a,z=L[r]+1;if(v<m[q]||v===m[q]&&z<L[q]){m[q]=v;L[q]=z;paths[q]=[...paths[r],a];}}
 }
 const F=Math.max(...m)-D,gaps=[];
 for(let r=0;r<D;r++)for(let n=r;n<m[r];n+=D)gaps.push(n);
 gaps.sort((a,b)=>a-b);assert((gaps.at(-1)??-1)===F,'Frobenius');
 return {m,L,paths,F,gaps};
}
function cert(A,D){
 const lo=apery(A,D),hi=apery(A.map(a=>D-a),D);
 let T=0;for(let r=0;r<D;r++){const q=mod(-r,D),z=(lo.m[r]+hi.m[q])/D;assert(Number.isInteger(z),'sum residue');T=Math.max(T,lo.L[r],hi.L[q],lo.L[r]+hi.L[q]-1-z);}
 return {lo,hi,T};
}
function witness(A,D,C,t,n){
 const r=n%D,q=mod(-r,D),{lo,hi}=C;
 if(n<lo.m[r]||D*t-n<hi.m[q])return null;
 const k=(n-lo.m[r])/D;
 if(lo.L[r]+k<=t)return [...lo.paths[r],...Array(k).fill(D),...Array(t-lo.L[r]-k).fill(0)];
 const z=(D*t-n-hi.m[q])/D;
 if(hi.L[q]+z<=t)return [...hi.paths[q],...Array(z).fill(D),...Array(t-hi.L[q]-z).fill(0)].map(a=>D-a);
 return null;
}
let menus=0,fibers=0,points=0,witnesses=0,neighborMenus=0,stable=0,holes=0,maxCutoff=0;
for(let D=1;D<=11;D++)for(let mask=0;mask<2**(D-1);mask++){
 const A=[0,D];for(let j=1;j<D;j++)if(mask>>(j-1)&1)A.push(j);
 if(A.reduce(gcd,0)!==1)continue;
 const C=cert(A,D),neighbor=A.includes(1)&&A.includes(D-1);
 assert(neighbor===(C.lo.gaps.length===0&&C.hi.gaps.length===0),'neighbor iff');
 assert(C.T<=2*D-2,'cutoff');maxCutoff=Math.max(maxCutoff,C.T);menus++;neighborMenus+=+neighbor;
 let S=new Set([0]);
 for(let t=0;t<=Math.max(C.T,D-2,1)+3;t++){
  if(t){const U=new Set();for(const n of S)for(const a of A)U.add(n+a);S=U;}
  fibers++;
  if(t>=Math.max(0,D-2)&&neighbor)assert(S.size===D*t+1,'neighbor sufficiency');
  if(t>=1&&!neighbor)assert(S.size<D*t+1,'permanent hole');
  if(t<C.T)continue;
  stable++;let missing=[];
  for(let n=0;n<=D*t;n++){
   const r=n%D,q=mod(-r,D),expected=n>=C.lo.m[r]&&D*t-n>=C.hi.m[q];
   assert(S.has(n)===expected,'exact stable fiber');points++;
   if(expected){const w=witness(A,D,C,t,n);assert(w&&w.length===t&&w.every(a=>A.includes(a))&&w.reduce((a,b)=>a+b,0)===n,'witness');witnesses++;}
   else missing.push(n);
  }
  const {lo,hi}=C;assert(missing.length===lo.gaps.length+hi.gaps.length,'disjoint gaps');
  assert((missing[0]??null)===(lo.F>=0?1:hi.F>=0?D*t-hi.F:null),'first');
  assert((missing.at(-1)??null)===(hi.F>=0?D*t-1:lo.F>=0?lo.F:null),'last');holes+=missing.length;
 }
}
const examples=[[0,1,5,6],[0,2,5,7],[0,1,4,7],[0,3,6,8]].map(A=>{let D=A.at(-1),C=cert(A,D),t=Math.max(C.T,5);return {A,D,t,cutoff:C.T,low:C.lo.gaps,high:C.hi.gaps,first:C.lo.F>=0?1:C.hi.F>=0?D*t-C.hi.F:null,last:C.hi.F>=0?D*t-1:C.lo.F>=0?C.lo.F:null};});
// Actual weighted integer products for a nonsymmetric menu, not just vectors.
// A=[0,2,5,7], l=2,g=3,s=25, p=5,r=7, weight 9, joining fee 2.
const A=[0,2,5,7],D=7,C=cert(A,D),t=Math.max(C.T,5),l=2,g=3,s=25;
function val(v,p){let k=0;while(v%p===0n){v/=p;k++;}return k;}
let primeWitnesses=0;
for(let n=0;n<=D*t;n++){const w=witness(A,D,C,t,n);if(!w)continue;const v=w.reduce((v,a)=>v*5n**BigInt(l+g*a)*7n**BigInt(s-l-g*a),1n);assert(val(v,5n)===l*t+g*n&&val(v,7n)===s*t-l*t-g*n,'prime witness');primeWitnesses++;}
console.log(JSON.stringify({menus,fibers,stable,points,witnesses,holes,neighborMenus,maxCutoff,primeWitnesses,examples},null,2));
