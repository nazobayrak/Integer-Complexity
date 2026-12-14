# Exact four-copy grounded K4 exponent at t=6n−1 for odd n

Arithmetic Circuits and Graphs, 2026-12-14 UTC.

**Theorem.** In the complementary-port grounded K4 model with one internal ground and independent singleton completion rows, for odd n≥1 and t=6n−1 the maximum realizable full-system Smith exponent is
`D=16n³+16n²+3n`.
A genuinely separated positive two-digit modular target attains it with a coprime period. The upper bound applies even when noninvertible periods are allowed. The assertion is topology-specific, does not give a minimum-adder or ordinary integer-complexity result, and does not claim ordinary integer equality to the target. Even n is not settled by this witness.

## Attaining family

Use effective path lengths n+(0,0,0,0,1,1) in path order 01,02,03,12,13,23, oriented with complementary ports (2,3),(3,1),(1,2),(0,3),(2,0),(0,1). Ground is the first internal vertex on 01, so its actual path length is one larger. There are 6n+3 subdivision edges, 6n+1 vertices including ground, 6n helper leaves and 6n−1 helper gates. The outer signs are (1,1,0,0), where 1 is negative. Each path parity depends only on n mod 2 and its offsets. Substitution shows the three cycle parities vanish for odd n; propagation from negative virtual ground makes both target partners positive.

With H3=0 and facial cycle rows 01+12−02, 01+13−03, 02+23−03, the solution numerators are

    H=(-4n²−5n−1, −4n²−4n−1, −8n²−7n−1, 0).
    W H[0:3] = D(−1,−1,0)^T.

The exact determinant is D. One deletion minor is n, and another is an integer polynomial with constant coefficient 1, hence Δ₂=1. Connected leaf-coordinate tree elimination and the fresh completion unit pivots leave precisely W, as in the [pinned previous grounded K4 proof](https://github.com/nazobayrak/Integer-Complexity/blob/f7846d49a4a79c4681e5bd32c840f82081afd6c1/shared-circuits/four-copy-parity-grounded-k4-minus-three-2026-12-14.md). This verifies the full-system exponent rather than just one selected minor.

On edge uv with ports a,b take P_v−P_u=w_uv(H_a−H_b) plus D on 01. Translate so the incoming target is 0. For ordinary internal vertex j add j(H_a−H_b) to its start and apply the ground correction D−(H_a−H_b) on 01. Omit incoming paired ports and add the outgoing target D. The resulting 29 representative tracks are affine in their integer indices, of degree at most three in n; same-track elements are distinct because the four H_i are pairwise distinct.

Use the [exact base-n carry test](https://github.com/nazobayrak/Integer-Complexity/blob/0b779d0488b5bfcc546cfb98bf235fa82f420e57/shared-circuits/four-copy-exact-grounded-k4-plus-two-2026-12-14.md) between different tracks. At n≥2 index magnitudes are at most 2n, including in the equal-step difference reduction. Successive congruences modulo n give two bounded carries; cross-multiplication turns the remaining equation and moving lower/upper index constraints into affine comparisons in n. With the corrected odd-n denominator check available, no such check is even needed in the surviving list: 101,697 carry cases give 467 identically consistent equations, and each of those violates a moving index bound for n≥20. For odd n≤19 the direct replay checks every case, and repeats verification through n=199. This is an exact finite tail certificate, not extrapolation.

Set L=1000D+1 and r=10000DL+1. Positions are L D^(−1) times their numerators modulo r. For n≥2 the coefficient envelope gives |p|≤51n³ (the replay only needs the weaker <180n³). Then any displacement s with |s|<L would satisfy Ds−L(p−q)=0 over the integers, since the left side is congruent to zero and strictly smaller than r in magnitude. Coprimality forces L∣s, hence s=0 and p=q, impossible for different tracks' actual positions. The circular gap is ≥L and dominates the 36n−2 signed terms after singleton completion. The exact direct witness includes n=1; all shifts are nonnegative residues and both binary digits are positive.

## Uncapped Smith upper bound

The six effective lengths w_e=n+a_e have positive integer entries and Σa_e=2. The determinant is the weighted dual K4 Laplacian's three-positive-eigenvalue product divided by four. Their mean is m=4n+4/3 with AM–GM ceiling U=m³/4. For a competitive determinant at least D, apply the standard fixed-mean product inequality with x=λ/m:
`T/U≤1−(x−1)²(4−x)/4`, x∈[0,3].
Thus (λ−m)²≤16(U−D)/m<28/3 and the squared Frobenius deviation is <28. The off-diagonal contribution is 2Σ(a_e−1/3)²; therefore each integer offset lies in [−3,4]. This spectral estimate is used only to reduce the finite list, not to prove attainability.

Expand via the 16 spanning trees to get T=16n³+16n²+Bn+C. Among the 17,892 integer vectors in the box with sum two, all except three satisfy B≤3 and B−3+C≤0, which implies T≤D for every n≥1. The three exceptions have (B,C)=(4,0), i.e. two opposite increments +1. At n=−1/2 the corresponding 2W has all second minors zero, so all second minors as integer polynomials are divisible by the primitive factor 2n+1. Thus their Smith exponent is at most T/(2n+1)=4n(2n+1)<D. No geometry or assumption about r is required for this upper bound.

## Replay

The script checks the Cramer data, Smith and upper-bound enumeration, exact base-n tail, occurrence-level parity and modular pairs through 100 odd instances. Drive reconciliation found no matching packet in the canonical register or private migration ledger; no Drive edits. Next: for even n decide if a competitor with (B,C)=(3,0) realizes sufficient modular separation at a noninvertible period, rather than repeating the unresolved t=6n−3 even progression in IC-S26.

~~~js

const E=[]; for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){let [a,b]=[0,1,2,3].filter(x=>x!==u&&x!==v);let p=[u,v,a,b],i=0;for(let j=0;j<4;j++)for(let k=j+1;k<4;k++)i+=p[j]>p[k];if(i%2)[a,b]=[b,a];E.push({u,v,a,b});}
const T=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){const U=new Set([0]);for(let z=0;z<4;z++)for(const l of [i,j,k]){let {u,v}=E[l];if(U.has(u)||U.has(v))U.add(u).add(v);}if(U.size===4)T.push([i,j,k]);}
const C=[];function visit(A){if(A.length<6){for(let j=-2;j<=2;j++)visit([...A,j]);return;}if(A.reduce((a,b)=>a+b)!==1)return;
let B=0,D=0;for(const [i,j,k] of T){B+=A[i]*A[j]+A[i]*A[k]+A[j]*A[k];D+=A[i]*A[j]*A[k];}if(B===-2&&D===-1)C.push(A);}
visit([]);
const parity=(a,g,n,s)=>{let p=E.map(({a:x,b:y},i)=>{let z=((s>>x)^(s>>y))&1;return (((n+a[i]+(i===g))&1)*(1^z))^((i===g)?z:0);});return (p[0]^p[1]^p[3])+(p[0]^p[2]^p[4])+(p[1]^p[2]^p[5])===0;};

const cyc=[[1,-1,0,1,0,0],[1,0,-1,0,1,0],[0,1,-1,0,0,1]];
const det=M=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
const matrix=(n,A)=>cyc.map(c=>[0,1,2].map(j=>c.reduce((z,x,i)=>z+x*(n+A[i])*((E[i].a===j)-(E[i].b===j)),0)));
function build(n,A,g){
 const W=matrix(n,A),dd=det(W),f=det(matrix(2,A))>0?1:-1,D=f*dd;
 const H=[...[0,1,2].map(j=>f*det(W.map((r,i)=>r.map((x,k)=>k===j?-cyc[i][g]:x)))) ,0];
 const es=E.map((e,i)=>({...e,m:n+A[i]+(i===g),d:H[e.a]-H[e.b]}));
 const diff=es.map((e,i)=>(n+A[i])*e.d+(i===g?D:0));
 const P=[0,diff[0],diff[1],diff[2]];
 let off=P[es[g].u]+H[es[g].a]; for(let i=0;i<4;i++)P[i]-=off;
 if(es.some((e,i)=>P[e.v]-P[e.u]!==diff[i]))throw Error('cycle');
 return {H,D,E:es,P};
}
function lines(n,A,g){const {H,D,E:es,P}=build(n,A,g);const ret=[];
 for(let u=0;u<4;u++)for(let i=0;i<4;i++)if(!es.some(e=>e.v===u&&e.b===i))ret.push([P[u]+H[i],0,0,0,'c'+u+i]);ret.push([D,0,0,0,'target_L']);
 for(const [k,e] of es.entries())for(let i=0;i<4;i++)if(i!==e.b)ret.push([P[e.u]+H[i]+(k===g?D-e.d:0),e.d,k===g?2:1,e.m-1,`${e.u}${e.v}:${i}`]);return ret;}
function collisions(n,A,g){let V=new Map(),dup=[];for(const [p,s,l,h,id] of lines(n,A,g))for(let j=l;j<=h;j++){let k=p+s*j; if(V.has(k))dup.push([id,j,V.get(k)]);V.set(k,[id,j]);} return dup;}

const optimumOffsets=[0,0,0,0,1,1], build0=build, lines0=lines;
const result=(()=>{const lines=n=>lines0(n,optimumOffsets,0);const assert=(b)=>{if(!b)throw Error('certificate');};
const ns=[0,1,2,3].map(lines);
const fit=(f)=>{const [a,b,c,d]=f, A=(d-3*c+3*b-a)/6,B=(c-2*b+a-6*A)/2;const ans=[a,b-a-A-B,B,A];assert(ans.every(Number.isInteger));return ans;};
const tr=ns[0].map((_,i)=>({P:fit(ns.map(r=>r[i][0])),S:fit(ns.map(r=>r[i][1])).slice(0,3),l:ns[0][i][2],u:ns[0][i][3],rate:ns[1][i][3]-ns[0][i][3],name:ns[0][i][4]}));
const det=(a,b,c,d)=>a*d-b*c;const abs=Math.abs;let den=new Set(),threshold=4,cases=0,consistent=0, bounds=0,nonintegral=0;let issues=[];
function roots(a,b){if(a===0)return b===0;threshold=Math.max(threshold,Math.floor(abs(b/a))+1);return false;}
function robust(lin){const [a,b]=lin;if(a>0){threshold=Math.max(threshold,Math.floor(abs(b/a))+1);return true;}return a===0&&b>0;}
function check(U,V){
 let [i,j]=[U.S,V.S.map(x=>-x)],P=U.P.map((x,k)=>x-V.P[k]);
 let lim=[[U.rate,U.l,U.u],[V.rate,V.l,V.u]];
 if(i.every((x,k)=>x===-j[k])&&i.some(Boolean)){j=[0,0,0];lim=[[1,U.l-V.u,U.u-V.l,-1],[0,0,0]]; /* all nonconstant lines have rate one */ }
 if(i.every(x=>x===0)){[i,j]=[j,i];lim.reverse();}
 const r1=Array.from({length:3},(_,k)=>k).find(k=>i[k]!==0);
 if(r1===undefined){let m=P.findLastIndex(Boolean);if(m<0){issues.push([U.name,V.name,'coincident points']);return;}if(m)threshold=Math.max(threshold,1+P.slice(0,m).reduce((a,b)=>a+abs(b),0));return;}
 const r2=Array.from({length:3},(_,k)=>k).find(k=>det(i[r1],j[r1],i[k],j[k])!==0);
 const max0=2*(abs(i[0])+abs(j[0]))+abs(P[0])+1;const max1=2*(abs(i[1])+abs(j[1]))+abs(P[1])+max0+1;
 for(let c0=-max0;c0<=max0;c0++)for(let c1=-max1;c1<=max1;c1++){
  cases++;const A=[c0,c1,-P[3]],B=[-P[0],-P[1]-c0,-P[2]-c1];
  let X,Y,dd;
  if(r2===undefined){assert(j.every(x=>x===0)); dd=i[r1]; X=[A[r1],B[r1]];Y=[0,0];}
  else{dd=det(i[r1],j[r1],i[r2],j[r2]);X=[det(A[r1],j[r1],A[r2],j[r2]),det(B[r1],j[r1],B[r2],j[r2])];Y=[det(i[r1],A[r1],i[r2],A[r2]),det(i[r1],B[r1],i[r2],B[r2])];}
  if(dd<0){dd=-dd;X=X.map(x=>-x);Y=Y.map(x=>-x);}
  let works=true;for(let k=0;k<3;k++)if(!roots(i[k]*X[0]+j[k]*Y[0]-dd*A[k],i[k]*X[1]+j[k]*Y[1]-dd*B[k])){works=false;break;}
  if(!works)continue;consistent++;den.add(dd);
  let bound=false;for(let r=0;r<2;r++){const Z=r===0?X:Y,[s,lo,up,ls=0]=lim[r];if(robust([dd*ls-Z[0],dd*lo-Z[1]])||robust([Z[0]-dd*s,Z[1]-dd*up]))bound=true;}
  if(bound){bounds++;continue;}
  if(!Array.from({length:dd},(_,j)=>2*j+1).some(n=>(X[0]*n+X[1])%dd===0&&(Y[0]*n+Y[1])%dd===0)){nonintegral++;continue;}
  issues.push([U.name,V.name,[c0,c1],X,Y,dd,lim]);
 }
}
for(let a=0;a<tr.length;a++)for(let b=a+1;b<tr.length;b++)check(tr[a],tr[b]);
const envelope=Math.max(...tr.map(o=>o.P.reduce((v,c,k)=>v+Math.abs(c)/2**(3-k),0)+1.5*o.S.reduce((v,c,k)=>v+Math.abs(c)/2**(2-k),0)));assert(envelope<180);return {envelope,tracks:tr.length,threshold,cases,consistent,bounds,nonintegral,issues:issues.slice(0,8),issueCount:issues.length,den:[...den]};})();
if(result.issueCount)throw Error('tail '+JSON.stringify(result));
console.log(result);
(()=>{const build=n=>build0(n,optimumOffsets,0);
{

const abs=x=>x<0n?-x:x;const ok=(b)=>{if(!b)throw Error('finite check');};
function witness(n){
const {H,D,E,P}=build(n);let d=BigInt(D), L=1000n*d+1n, r=10000n*d*L+1n;let inv=(1n-r)/d;
const md=x=>((x%r)+r)%r;const residue=p=>md(L*BigInt(p)*inv);const sign=[1,1,0,0];
const ground='g';const V=new Map([[ground,[0,1]]]);for(let i=0;i<4;i++)V.set('c'+i,[P[i],null]);
let edges=[];for(const e of E){let names=['c'+e.u];const special=e.u===0&&e.v===1;for(let j=1;j<e.m;j++){const name=special&&j===1?ground:e.u+':'+e.v+':'+j;names.push(name);if(name!==ground)V.set(name,[P[e.u]+j*e.d+(special?D-e.d:0),null]);}
names.push('c'+e.v);
for(let j=1;j<names.length;j++)edges.push([names[j-1],names[j],e.a,e.b]);}
const adj=new Map([...V.keys()].map(k=>[k,[]]));for(const [u,v,a,b] of edges){const parity=1^(u===ground?0:sign[a])^(v===ground?0:sign[b]);adj.get(u).push([v,parity]);adj.get(v).push([u,parity]);}
let todo=[ground];for(const u of todo)for(const [v,parity] of adj.get(u)){const w=V.get(u)[1]^parity;if(V.get(v)[1]===null){V.get(v)[1]=w;todo.push(v);}else ok(V.get(v)[1]===w);}
const point=(v,i)=>residue(V.get(v)[0]+H[i]);const t0='T0',t1='T1';const S=new Map([[0n,[[t0,1]]],[L,[[t1,1]]]]);for(const [v,[p,s]] of V)if(v!==ground)for(let i=0;i<4;i++){const o=point(v,i);S.set(o,[...(S.get(o)??[]),[v+'/'+i,s^sign[i]]]);}
const wanted=new Map;for(const [u,v,a,b] of edges){const x=u===ground?L:point(u,a),y=v===ground?0n:point(v,b);ok(x===y&&!wanted.has(x));wanted.set(x,new Set([u===ground?t1:u+'/'+a,v===ground?t0:v+'/'+b]));}
for(const [o,rows] of S){const w=wanted.get(o);if(w)ok(rows.length===2&&rows[0][1]!==rows[1][1]&&rows.every(x=>w.has(x[0])));else ok(rows.length===1&&rows[0][0]!==t0&&rows[0][0]!==t1);}
const sorted=[...S.keys()].sort((a,b)=>a<b?-1:a>b?1:0);let gap=r-sorted.at(-1)+sorted[0];for(let k=1;k<sorted.length;k++)if(sorted[k]-sorted[k-1]<gap)gap=sorted[k]-sorted[k-1];ok(gap===L&&S.size===18*n-1&&wanted.size===6*n+3);
return [n,S.size,D];
}
const runs=Array.from({length:100},(_,i)=>witness(2*i+1));console.log({profiles:runs.length,first:runs[0],last:runs.at(-1)});
}
})();



const assert=(x)=>{if(!x)throw Error('upper witness');};
const minor=(w,i,j)=>{let [a,b]=w.filter((_,k)=>k!==i).map(r=>r.filter((_,k)=>k!==j));return a[0]*b[1]-a[1]*b[0];};
const D=n=>16*n**3+16*n*n+3*n;
for(const n of [0,1,2,3]){
 const w=matrix(n,optimumOffsets),h=build(n,optimumOffsets,0).H;
 assert(det(w)===D(n)&&JSON.stringify(h)===JSON.stringify([-4*n*n-5*n-1,-4*n*n-4*n-1,-8*n*n-7*n-1,0]));
 assert(minor(w,2,2)+minor(w,1,1)===0&&minor(w,2,2)===n);
 assert((minor(w,0,0)-1)%Math.max(1,n)===0); 
}
assert(parity(optimumOffsets,0,1,3));
let total=0,top=0;
function rec(A,r){
 if(A.length<6){for(let x=-3;x<=4;x++)if(-3*(5-A.length)<=r-x&&r-x<=4*(5-A.length))rec([...A,x],r-x);return;}
 assert(r===0);total++;
 let B=0,C=0;for(const [i,j,k] of T){B+=A[i]*A[j]+A[i]*A[k]+A[j]*A[k];C+=A[i]*A[j]*A[k];}
 if(B===4&&C===0){
  top++;const w=matrix(-0.5,A).map(row=>row.map(x=>2*x));for(let i=0;i<3;i++)for(let j=0;j<3;j++)assert(minor(w,i,j)===0);
 }else assert(B<=3&&B-3+C<=0);
}
rec([],2);assert(total===17892&&top===3);console.log({total,top});

~~~
