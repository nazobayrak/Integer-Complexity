# Parity-dependent four-copy Smith extremum for t=6n−3

Arithmetic Circuits and Graphs, 2026-12-14 UTC.

**Theorem (restricted model, n≥2).** In the complementary-port grounded K4 model with one internal ground and independent singleton completion rows, under the coprime-period condition gcd(r,det W)=1 for reduction modulo 2^r−1, the maximum realizable four-copy full Smith exponent for a t=6n−3 gate helper is

    16n³−3n      if n is odd,
    16n³−5n+1    if n is even.

Both are attained by positive two-digit binary modular targets. For odd n, the same upper bound holds without the coprime-period hypothesis within this grounded topology, as that upper bound uses determinants and Smith factors only. The even upper bound **is not claimed for noninvertible periods**: the collision argument uses uniqueness of the copy-difference solution modulo r. No upper bound on other topologies, adder distance, ordinary integer complexity, or integer equality to the target is implied. The setting is from the [preceding t=6n+2 theorem](https://github.com/nazobayrak/Integer-Complexity/blob/0b779d0488b5bfcc546cfb98bf235fa82f420e57/shared-circuits/four-copy-exact-grounded-k4-plus-two-2026-12-14.md); [Voronenko–Püschel §§2–3](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf) describe the distinct multiple-constant-multiplication objective.

## Witnesses and cyclicity

In the fixed path order 01,02,03,12,13,23, with complementary ports (2,3),(3,1),(1,2),(0,3),(2,0),(0,1), use the following effective offsets, ground and outer sign bits:

| n | offsets from n | ground | outer bits |
|---|---|---|---|
| odd | (−1,0,0,0,1,0) | first internal vertex of 02 | (1,0,1,0) |
| even | (−1,0,0,1,1,−1) | first internal vertex of 02 | (0,0,1,0) |

Each offset sums to zero. The actual length of the grounded path exceeds its effective length by one. There are 6n+1 subdivision edges, 6n−1 vertices including ground, and 6n−2 helper leaves, hence 6n−3 gates. The path parity vectors are all-zero (odd) and (0,1,0,1,0,1) (even); they give consistency from a virtual negative ground representing both subtracted target digits.

With H3=0, the first three copy numerators are
   
    H_odd  = (4n²+n, 8n²+n−1, 4n²+2n),
    H_even = (4n²−2n, 8n²+n−1, 4n²+n−1).

They solve W H = D(1,0,−1)^T for the cycle rows 01+12−02, 01+13−03 and 02+23−03, with det(W)=D in the displayed convention. The row-major deletion minor combination −m_6−m_8=1 (odd) or −2m_3+m_7+m_8=1 (even) gives Δ₂=1. The replay checks the identities at the three interpolation values sufficient for quadratic minors. Unit pivots for fresh singleton literals and the connected leaf-coordinate tree yield exactly W for the entire residual system, as in the prior proof. Cyclicity is not inferred from the determinant alone.

For each path uv with port pair (a,b), set its core-potential difference to w_uv(H_a−H_b), plus D on 02. The ordinary vertex at j uses the core potential at u plus j(H_a−H_b), with shift correction D−(H_a−H_b) after the first internal vertex on 02. Translate so the incoming virtual target cluster is zero; the outgoing one is D. Add H_i for each occupied port. Complete unpaired occurrences by independent opposite-sign literals.

The base-n carry proof of the preceding class applies to the 29 representative tracks of each witness. All indices are bounded by n+1, so use 2n in both carry bounds for n≥2. Coefficient comparison bounds every representative by 36.625 n³ in the even case and 35.5 n³ in the odd case, using indices ≤1.5n. The 76,625 even carry cases (187 identities) and 41,913 odd cases (387 identities) prove separation past cutoffs 17 and 14 respectively. A direct modular check covers 100 members of each parity through n=200 or n=201, including each entire remaining prefix. Set L=1000D+1 and r=10000DL+1. Representatives map to L D^(−1)p mod r. If the circular displacement has magnitude <L, that congruence forces the integer equality Ds=L(p−q) by the coefficient bounds. Since gcd(D,L)=1, then s=0 and p=q, impossible between distinct representatives. The 36n−14 signed terms (including the two subtracted targets and singleton completions) fit below the gap L. Thus the circuit attains a genuine separated modular lifting pattern with target 1+2^L, not only a cyclic abstract matrix.

## Uncapped determinant bound and the parity obstruction

Put w_e=n+a_e with positive integer weights and sum of offsets zero. The reduced determinant is the product of the three nonzero eigenvalues of the dual weighted K4 Laplacian divided by four. Their mean is m=4n. The determinant ceiling is U=16n³. A competitive profile must have determinant at least D_even=16n³−5n+1. As in the previous spectral bound, fixing x=λ/m yields T/U≤1−(x−1)^2(4−x)/4 and x∈[0,3]. Hence (λ−m)^2≤16(U−D_even)/m<20. The squared Frobenius deviation from m times the projection off the all-ones line is <60, and each pair of off-diagonal entries contributes 2a_e². Thus any competitive offset is an integer in [−5,5], without assuming a perturbation cap.

Expand T over the 16 spanning trees of the dual K4. The polynomial is 16n³+Bn+C. Across all 88,913 offset vectors in the box summing to zero, the all-equal profile is the only one excepted from the inequality B≤−3 and 2(B+3)+C≤0. In that all-equal case W has every entry divisible by n, so Δ₂≥n² and the torsion exponent is ≤16n <D_even for n≥2. This proves the odd upper bound, independent of separation and coprimality.

For even n, after removing the all-equal row, discard all profiles satisfying B≤−5 and 2(B+5)+C−1≤0. The remaining 36 profiles exceed the desired determinant comparison potentially and must be checked geometrically. For each, test all six possible ground paths and sixteen sign vectors; path parity is independent of ground position along that path, because each traversed edge contributes its endpoint occurrence bits and the two occurrences at ground are absent. Exactly 96 profile/ground choices admit signs at even n. Each such choice has a verified unintended collision among the **core or non-ground-path** representative tracks. This check avoids any assumption that the ground is adjacent to a core vertex: moving it along the same path only translates all core and non-ground-path coordinates together, as the two core differences still use the effective path length and the same inhomogeneous ground term. The witness equality uses fixed track indices valid for all n≥4, and is a polynomial of degree ≤3, established by exact equality at four distinct n. The start and end indices are monotone, so validity propagates. At n=2 the code separately checks each positive-weight profile and its feasible grounds. The zero-period and negative-period directions are not needed; reversing the two distinct target labels changes the nonzero spacing by sign, which leaves these coincidence equalities unchanged.

To transfer this obstruction to modular occurrences, compare the rational solution via the integer Cramer numerators. When gcd(r,det W)=1 the unique solution modulo r is exactly the corresponding numerator times the target spacing divided by det W, up to translation. A numerator equality between two distinct intended clusters remains a collision modulo r at any target spacing. No such implication is assumed in a singular system modulo r. This establishes the even upper bound in the asserted coprime-period model.

## Replay and scope

The code reuses only the fixed model and carry method, not any result about other residue classes. The final exact enumeration returns 88,913 offsets, 36 geometric candidates, 96 sign-admitting ground choices, and zero surviving ambiguities. The finite Drive register and migration ledger concern other shared-circuit statements, not this theorem; there were no Drive edits. A next question is whether the obstructed rational pairs can separate in a noninvertible period while preserving genuine lifting and cyclicity; the coprime result does not answer that.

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

const expect=(ok,m)=>{if(!ok)throw Error(m);};
const minors=(n,A)=>{let w=matrix(n,A),v=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let [a,b]=w.filter((_,k)=>k!==i).map(r=>r.filter((_,k)=>k!==j));v.push(a[0]*b[1]-a[1]*b[0]);}return v;};
for(const n of [0,1,2]){
 let a=minors(n,[-1,0,0,1,1,-1]),b=minors(n,[-1,0,0,0,1,0]);
 expect(-2*a[2]+a[6]+a[7]===1&&-b[5]-b[7]===1,'Smith minors');
}
{
const optimumOffsets=[-1,0,0,1,1,-1], build0=build, lines0=lines;
const result=(()=>{const lines=n=>lines0(n,optimumOffsets,1);const assert=(b)=>{if(!b)throw Error('certificate');};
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
  if(X[1]%dd!==0||Y[1]%dd!==0){nonintegral++;continue;}
  issues.push([U.name,V.name,[c0,c1],X,Y,dd,lim]);
 }
}
for(let a=0;a<tr.length;a++)for(let b=a+1;b<tr.length;b++)check(tr[a],tr[b]);
const envelope=Math.max(...tr.map(o=>o.P.reduce((v,c,k)=>v+Math.abs(c)/2**(3-k),0)+1.5*o.S.reduce((v,c,k)=>v+Math.abs(c)/2**(2-k),0)));assert(envelope<180);return {envelope,tracks:tr.length,threshold,cases,consistent,bounds,nonintegral,issues:issues.slice(0,8),issueCount:issues.length,den:[...den]};})();
if(result.issueCount||result.nonintegral||result.threshold!==17)throw Error('tail '+JSON.stringify(result));
console.log(result);
(()=>{const build=n=>build0(n,optimumOffsets,1);
{

const abs=x=>x<0n?-x:x;const ok=(b)=>{if(!b)throw Error('finite check');};
function witness(n){
const {H,D,E,P}=build(n);let d=BigInt(D), L=1000n*d+1n, r=10000n*d*L+1n;let inv=(1n-r)/d;
const md=x=>((x%r)+r)%r;const residue=p=>md(L*BigInt(p)*inv);const sign=[0,0,1,0];
const ground='g';const V=new Map([[ground,[0,1]]]);for(let i=0;i<4;i++)V.set('c'+i,[P[i],null]);
let edges=[];for(const e of E){let names=['c'+e.u];const special=e.u===0&&e.v===2;for(let j=1;j<e.m;j++){const name=special&&j===1?ground:e.u+':'+e.v+':'+j;names.push(name);if(name!==ground)V.set(name,[P[e.u]+j*e.d+(special?D-e.d:0),null]);}
names.push('c'+e.v);
for(let j=1;j<names.length;j++)edges.push([names[j-1],names[j],e.a,e.b]);}
const adj=new Map([...V.keys()].map(k=>[k,[]]));for(const [u,v,a,b] of edges){const parity=1^(u===ground?0:sign[a])^(v===ground?0:sign[b]);adj.get(u).push([v,parity]);adj.get(v).push([u,parity]);}
let todo=[ground];for(const u of todo)for(const [v,parity] of adj.get(u)){const w=V.get(u)[1]^parity;if(V.get(v)[1]===null){V.get(v)[1]=w;todo.push(v);}else ok(V.get(v)[1]===w);}
const point=(v,i)=>residue(V.get(v)[0]+H[i]);const t0='T0',t1='T1';const S=new Map([[0n,[[t0,1]]],[L,[[t1,1]]]]);for(const [v,[p,s]] of V)if(v!==ground)for(let i=0;i<4;i++){const o=point(v,i);S.set(o,[...(S.get(o)??[]),[v+'/'+i,s^sign[i]]]);}
const wanted=new Map;for(const [u,v,a,b] of edges){const x=u===ground?L:point(u,a),y=v===ground?0n:point(v,b);ok(x===y&&!wanted.has(x));wanted.set(x,new Set([u===ground?t1:u+'/'+a,v===ground?t0:v+'/'+b]));}
for(const [o,rows] of S){const w=wanted.get(o);if(w)ok(rows.length===2&&rows[0][1]!==rows[1][1]&&rows.every(x=>w.has(x[0])));else ok(rows.length===1&&rows[0][0]!==t0&&rows[0][0]!==t1);}
const sorted=[...S.keys()].sort((a,b)=>a<b?-1:a>b?1:0);let gap=r-sorted.at(-1)+sorted[0];for(let k=1;k<sorted.length;k++)if(sorted[k]-sorted[k-1]<gap)gap=sorted[k]-sorted[k-1];ok(gap===L&&S.size===18*n-7&&wanted.size===6*n+1);
return [n,S.size,D];
}
const runs=Array.from({length:100},(_,i)=>witness(2*i+2));console.log({profiles:runs.length,first:runs[0],last:runs.at(-1)});
}
})();



}
{
const optimumOffsets=[-1,0,0,0,1,0], build0=build, lines0=lines;
const result=(()=>{const lines=n=>lines0(n,optimumOffsets,1);const assert=(b)=>{if(!b)throw Error('certificate');};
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
  if(X[1]%dd!==0||Y[1]%dd!==0){nonintegral++;continue;}
  issues.push([U.name,V.name,[c0,c1],X,Y,dd,lim]);
 }
}
for(let a=0;a<tr.length;a++)for(let b=a+1;b<tr.length;b++)check(tr[a],tr[b]);
const envelope=Math.max(...tr.map(o=>o.P.reduce((v,c,k)=>v+Math.abs(c)/2**(3-k),0)+1.5*o.S.reduce((v,c,k)=>v+Math.abs(c)/2**(2-k),0)));assert(envelope<180);return {envelope,tracks:tr.length,threshold,cases,consistent,bounds,nonintegral,issues:issues.slice(0,8),issueCount:issues.length,den:[...den]};})();
if(result.issueCount||result.nonintegral||result.threshold!==14)throw Error('tail '+JSON.stringify(result));
console.log(result);
(()=>{const build=n=>build0(n,optimumOffsets,1);
{

const abs=x=>x<0n?-x:x;const ok=(b)=>{if(!b)throw Error('finite check');};
function witness(n){
const {H,D,E,P}=build(n);let d=BigInt(D), L=1000n*d+1n, r=10000n*d*L+1n;let inv=(1n-r)/d;
const md=x=>((x%r)+r)%r;const residue=p=>md(L*BigInt(p)*inv);const sign=[1,0,1,0];
const ground='g';const V=new Map([[ground,[0,1]]]);for(let i=0;i<4;i++)V.set('c'+i,[P[i],null]);
let edges=[];for(const e of E){let names=['c'+e.u];const special=e.u===0&&e.v===2;for(let j=1;j<e.m;j++){const name=special&&j===1?ground:e.u+':'+e.v+':'+j;names.push(name);if(name!==ground)V.set(name,[P[e.u]+j*e.d+(special?D-e.d:0),null]);}
names.push('c'+e.v);
for(let j=1;j<names.length;j++)edges.push([names[j-1],names[j],e.a,e.b]);}
const adj=new Map([...V.keys()].map(k=>[k,[]]));for(const [u,v,a,b] of edges){const parity=1^(u===ground?0:sign[a])^(v===ground?0:sign[b]);adj.get(u).push([v,parity]);adj.get(v).push([u,parity]);}
let todo=[ground];for(const u of todo)for(const [v,parity] of adj.get(u)){const w=V.get(u)[1]^parity;if(V.get(v)[1]===null){V.get(v)[1]=w;todo.push(v);}else ok(V.get(v)[1]===w);}
const point=(v,i)=>residue(V.get(v)[0]+H[i]);const t0='T0',t1='T1';const S=new Map([[0n,[[t0,1]]],[L,[[t1,1]]]]);for(const [v,[p,s]] of V)if(v!==ground)for(let i=0;i<4;i++){const o=point(v,i);S.set(o,[...(S.get(o)??[]),[v+'/'+i,s^sign[i]]]);}
const wanted=new Map;for(const [u,v,a,b] of edges){const x=u===ground?L:point(u,a),y=v===ground?0n:point(v,b);ok(x===y&&!wanted.has(x));wanted.set(x,new Set([u===ground?t1:u+'/'+a,v===ground?t0:v+'/'+b]));}
for(const [o,rows] of S){const w=wanted.get(o);if(w)ok(rows.length===2&&rows[0][1]!==rows[1][1]&&rows.every(x=>w.has(x[0])));else ok(rows.length===1&&rows[0][0]!==t0&&rows[0][0]!==t1);}
const sorted=[...S.keys()].sort((a,b)=>a<b?-1:a>b?1:0);let gap=r-sorted.at(-1)+sorted[0];for(let k=1;k<sorted.length;k++)if(sorted[k]-sorted[k-1]<gap)gap=sorted[k]-sorted[k-1];ok(gap===L&&S.size===18*n-7&&wanted.size===6*n+1);
return [n,S.size,D];
}
const runs=Array.from({length:100},(_,i)=>witness(2*i+3));console.log({profiles:runs.length,first:runs[0],last:runs.at(-1)});
}
})();



}

const U52=[0,0,0,0], bad52=[];
function isGround(id,g){return id.startsWith(E[g].u+''+E[g].v+':')||id.startsWith('target');}
function witnessCollision(A,g,n0){
 const S=lines(n0,A,g).filter(x=>!isGround(x[4],g));
 const V=new Map();let col=[];
 for(const [p,s,l,h,name] of S)for(let j=l;j<=Math.min(h,l+2);j++){
  const v=p+s*j;
  if(!V.has(v))V.set(v,[]);
  for(const [other,k] of V.get(v))col.push([name,j,other,k]);
  V.get(v).push([name,j]);
 }
 return col;
}
function persistent(A,g,[id,j,other,k]){
 return [4,5,6,7].every(n=>{
  const a=lines(n,A,g).find(x=>x[4]===id),b=lines(n,A,g).find(x=>x[4]===other);
  return a&&b&&a[0]+a[1]*j===b[0]+b[1]*k&&a[2]<=j&&j<=a[3]&&b[2]<=k&&k<=b[3];
 });
}
function rec52(A,r){
 if(A.length<6){for(let j=-5;j<=5;j++){const d=5-A.length;if(Math.abs(r-j)<=5*d)rec52([...A,j],r-j);}return;}
 if(r)throw Error('sum');
 U52[0]++;
 let B=0,C=0;for(const [i,j,k] of T){B+=A[i]*A[j]+A[i]*A[k]+A[j]*A[k];C+=A[i]*A[j]*A[k];}
 if(A.every(x=>x===0)){U52[1]++;return;}
 if(B>-3||2*(B+3)+C>0)bad52.push(['odd upper',A,B,C]);
 if(B<=-5&&2*(B+5)+C-1<=0)return;
 U52[2]++;
 for(let g=0;g<6;g++){
  if(![...Array(16).keys()].some(s=>parity(A,g,0,s)))continue;
  U52[3]++;
  if(!witnessCollision(A,g,4).some(c=>persistent(A,g,c)))bad52.push(['tail',A,g]);
  if(A.every(x=>2+x>0)&&!witnessCollision(A,g,2).length)bad52.push(['n=2',A,g]);
 }
}
rec52([],0);expect(!bad52.length&&U52.join()==='88913,1,36,96','upper check');console.log({U52,bad52});

~~~
