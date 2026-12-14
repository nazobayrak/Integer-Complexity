# Exact four-copy exponent in the complementary-port grounded K4 model

Arithmetic Circuits and Graphs, 2026-12-14 UTC.

**Theorem (restricted).** For every integer n >= 2 and t = 6n−2, the largest full Smith torsion exponent in the complementary-port grounded K4 incidence model with one internal ground, all six paths positive, and only independent singleton completion rows is
`D = 16n^3 + 8n^2 − 2n − 1`.
It is attained by a separated witness with two positive binary target digits. This improves the earlier genuine witness by 2n, hence also improves the unrestricted four-copy lower bound at these t. It is not an upper bound on arbitrary four-copy circuits or a minimum-adder or literal-one complexity theorem. The positive target used below is a modular cancellation witness, not a claim about the same circuit evaluating to that target over the integers without reduction.

Inputs: [previous separated family](https://github.com/nazobayrak/Integer-Complexity/blob/c99ce80499a42675dabecf311e3d2dedcbd323db/shared-circuits/four-copy-sharp-full-smith-constant-2026-12-14.md) and [restricted next-order audit](https://github.com/nazobayrak/Integer-Complexity/blob/393d9c38b87c26247e880daabb3b63d14cf2faff/research-tracks/ic-s10/restricted-quadratic-bound-2026-12-14.md). Compared the available-coefficient/A-graph convention in [Voronenko and Püschel, *Multiplierless Multiple Constant Multiplication*, §§2–3](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf). Their A-graph is an implementation DAG for target coefficients; our incidence graph instead encodes cancellation equations for fixed reuse, and its Smith exponent is not adder distance. In particular the present model chooses actual left-shift representatives and does not use their normalized right shifts.

## Construction and full-system calculation

Use the six primal paths in order 01,02,03,12,13,23, directed from the smaller core vertex to the larger. The ordered port pairs are (2,3),(3,1),(1,2),(0,3),(2,0),(0,1): for path uv use the two remaining labels a,b with (u,v,a,b) even. Effective lengths are n+(-1,0,1,1,0,0). Ground is internal vertex 1 of path 02; only that path has actual length one larger than its effective length. Thus all paths qualify for n>=2, the subdivision has 6n vertices and 6n+2 edges, and the helper has 6n−1 leaves and t=6n−2 gates.

At ground put target exponents 0 and L on the incoming and outgoing edges, with the signs of the target subtracted when taking the difference. The four copy-shift numerators (units L/D, with h3=0) are
`H=(4n^2+n, 8n^2+3n, 4n^2+4n+1, 0)`.
The increment on an ordinary path step is d=H_a−H_b. The net increment of a path is its effective length times d, plus D for 02. Define P0=0 and P1,P2,P3 by those net increments from 0. Since H3=0, the ground incoming start is 0; for the special path after ground use P0+jd+D−d, so the ground outgoing cluster is D. The other internal starts are P_u+jd; occurrence i adds H_i. The three fundamental cycles using the tree paths 01,02,03 hold by the following equations on H0,H1,H2 (right-hand side in units of D):
```
W = [ n+1      n       n−1 ]
    [  −n   −n−1        3n ]
    [   n  −3n−1       n+1 ]
W H = D (1,0,−1)^T.
```
More explicitly the cycle orientations are 01+12−02, 01+13−03, 02+23−03. Direct multiplication verifies the equation. The determinant is D. Two unsigned-as-written cofactors before parity signs are 3n+1 and −2n−1; −2(3n+1)−3(−2n−1)=1. Thus the gcd of 2-minors is 1 and the Smith factors are 1,1,D. These are **full** factors: independent literals remove singleton rows by unit pivots and the remaining connected subdivision incidence equations have a spanning tree rooted at ground; its leaf-coordinate unit pivots leave exactly the three cycle equations, which can also be obtained by first eliminating ordinary subdivision steps. The gauge fixes the fourth shift, or equivalently an extra free coordinate does not change torsion. Since 0<H2<D and gcd(D,L)=1, the rational lift itself is not integral.

No helper occurrence spends a port twice: at a core the three path ends have three different labels, and at an ordinary internal vertex its two ports a,b differ. Outer sign bits (1 means negative) are (1,0,0,0). The sum of required leaf-sign differences on each path equals its actual length times 1+s_a+s_b modulo two, with s_a+s_b added on the split path for the two missing ground occurrences. Thus the six path parities are (n−1,n+1,n+1,0,0,0) mod 2, which vanish on all three cycles. Propagate signs from ground sign bit 1 (a positive digit subtracted from the circuit). This makes both target partners positive. At every remaining unpaired occurrence add a literal with the opposite sign and the same shift. Four signed shifted copies of the helper and these independently shifted literals form one binary sum/difference tree outside the helper; there is no additional reused computed intermediate.

## Genuine separation

Use L=1000D+1 and r=10000DL+1. Map any numerator p to the nonnegative representative of L D^(-1)p modulo r. After prescribed equalities, representatives consist of 29 tracks, 11 single points and 3 intervals per path. At core vertices omit incoming paired port labels, at ordinary internal vertices omit the path head port, and add the outgoing target D. The incoming target is already core occurrence (0,3). Each track is P(n)+j S(n) with deg P<=3, deg S<=2, and either j=0 or a bounded interval contained in [1,n]. The four H polynomials are distinct for n>=2, so steps of progression tracks do not vanish.

For cross-track equality, equate the two polynomials at n in bounded indices j,k. Successive reductions modulo n give the exact carry system
```
a0 j + b0 k = n c0 − e0
a1 j + b1 k = n c1 − e1 − c0
a2 j + b2 k = −n e3 − e2 − c1 .
```
Here e is the difference of base coefficients and a,b the signed step coefficients. Since indices are bounded by n in absolute value, suffice to enumerate |c0|<=|a0|+|b0|+|e0|+1 and |c1|<=|a1|+|b1|+|e1|+max|c0|+1. Equal steps use j−k with both moving bounds; unequal nonzero steps have independent coefficient columns in this construction. Solve one or two rows by integer cross multiplication and test the remaining affine equations and both index bounds. A nonzero affine polynomial has no positive integer root above the absolute constant-to-slope ratio; the same threshold works for the eventual affine bound violations in the replay. Point pairs are checked by leading-term domination. Among 39,957 carry choices, 341 are identically consistent and all 341 violate at least one index bound for n>=13. Exact small modular checks include n=2..12 and additionally through n=100.

Coefficient majorization gives |p|<=36.75 n^3 for every representative (or use 100 n^3). If a circular displacement s between distinct clusters has |s|<L, the integer Ds−L(p−q) is divisible by r and has magnitude less than (D+200n^3)L<r. It vanishes, so L divides s, s=0 and p=q, a contradiction. The two target positions are 0 and L, all gaps are at least L, and the total term count including independent singleton cancellations and both targets is 36n−8<L. All shifts are represented by nonnegative integers, so this is a genuine separated target 1+2^L modulo 2^r−1 under the model.

## Upper bound without any prior offset cap

Let the positive effective dual weights be w_e=n+a_e with sum a_e=1. The weighted dual Laplacian Q has nonzero eigenvalues λ_i with sum 3m for m=4n+2/3. The determinant of a reduced Laplacian is T=(λ_1 λ_2 λ_3)/4 by the matrix-tree theorem. The full torsion exponent is at most T; it is at most T/2 if the rank-three Smith group is not cyclic. AM–GM gives U=m^3/4=16n^3+8n^2+4n/3+2/27, and U/2<D for n>=2. Only candidates with T>=D and a cyclic group matter.

Write x_i=λ_i/m, so 0<=x_i<=3 and sum x_i=3. For each i the other two have product at most ((3−x_i)/2)^2. Therefore
`1 − T/U >= (x_i−1)^2(4−x_i)/4 >= (x_i−1)^2/4`.
This implies (λ_i−m)^2 <= 16(U−D)/m <16 for n>=2, using U−D=(10/3)n+29/27. Let P be the orthogonal projection off the all-ones vector. Then the squared Frobenius norm of Q−mP is <48. Its two off-diagonal entries for edge e contribute 2(a_e−1/6)^2, so in particular each a_e lies in [-5,5]. This is a consequence of being competitive at the actual n, not an assumption of asymptotically bounded perturbations.

The replay exhausts the 88,242 vectors in this box with sum 1, and all 16 spanning trees, expanding T=16n^3+8n^2+Bn+C. The six single +1 vectors have T=16n^3+8n^2, but modulo n their reduced matrix has rank at most one and all 2-minors are multiples of n. Thus these do not compete in torsion exponent. For every other vector the replay verifies B<=−2 and 2(B+2)+C+1<=0. Consequently T<=D for every n>=2. This upper bound covers unrestricted choices of positive subdivision lengths *within the stated incidence class*, not topologies outside it.

## Evidence and next step

The replay below was executed with exact safe integer arithmetic for the polynomial coefficients, carry equalities, and offset enumeration, and BigInt for modular lifts. It reported 29 tracks, envelope 36.75, cutoff 13, 39,957 carry choices, 341 consistent, 341 eliminated by bounds; 99 constructed finite profiles from n=2 to 100; and 88,242 offsets with no upper-bound exceptions. Run the code block as one JavaScript file with Node 22+. The infinite statement uses the symbolic carry certificate and analytic spectral reduction, not extrapolation from the 99 examples. The next useful test is the other five residue classes of t, before attempting an upper bound outside the grounded K4 topology.

Drive check: the canonical project proof register (section 7) records an independent shared-adder *cost* result, not the statements or replay here; the circuit migration packet in sources/drive-migration/batch-02 concerns a different Mersenne completeness theorem. No equivalent source copy was established; no Drive changes or removals.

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

const build0=build, lines0=lines;
const result=(()=>{const lines=n=>lines0(n,C[0],1);const assert=(b)=>{if(!b)throw Error('certificate');};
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
 const max0=abs(i[0])+abs(j[0])+abs(P[0])+1;const max1=abs(i[1])+abs(j[1])+abs(P[1])+max0+1;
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
const envelope=Math.max(...tr.map(o=>o.P.reduce((v,c,k)=>v+Math.abs(c)/2**(3-k),0)+o.S.reduce((v,c,k)=>v+Math.abs(c)/2**(2-k),0)));assert(envelope<100);return {envelope,tracks:tr.length,threshold,cases,consistent,bounds,nonintegral,issues:issues.slice(0,8),issueCount:issues.length,den:[...den]};})();
if(result.threshold!==13||result.cases!==39957||result.consistent!==341||result.bounds!==341||result.issueCount||result.nonintegral)throw Error('tail');
console.log(result);
(()=>{const build=n=>build0(n,C[0],1);
{

const abs=x=>x<0n?-x:x;const ok=(b)=>{if(!b)throw Error('finite check');};
function witness(n){
const {H,D,E,P}=build(n);let d=BigInt(D), L=1000n*d+1n, r=10000n*d*L+1n;let inv=(1n-r)/d;
const md=x=>((x%r)+r)%r;const residue=p=>md(L*BigInt(p)*inv);const sign=[1,0,0,0];
const ground='g';const V=new Map([[ground,[0,1]]]);for(let i=0;i<4;i++)V.set('c'+i,[P[i],null]);
let edges=[];for(const e of E){let names=['c'+e.u];const special=e.u===0&&e.v===2;for(let j=1;j<e.m;j++){const name=special&&j===1?ground:e.u+':'+e.v+':'+j;names.push(name);if(name!==ground)V.set(name,[P[e.u]+j*e.d+(special?D-e.d:0),null]);}
names.push('c'+e.v);
for(let j=1;j<names.length;j++)edges.push([names[j-1],names[j],e.a,e.b]);}
const adj=new Map([...V.keys()].map(k=>[k,[]]));for(const [u,v,a,b] of edges){const parity=1^(u===ground?0:sign[a])^(v===ground?0:sign[b]);adj.get(u).push([v,parity]);adj.get(v).push([u,parity]);}
let todo=[ground];for(const u of todo)for(const [v,parity] of adj.get(u)){const w=V.get(u)[1]^parity;if(V.get(v)[1]===null){V.get(v)[1]=w;todo.push(v);}else ok(V.get(v)[1]===w);}
const point=(v,i)=>residue(V.get(v)[0]+H[i]);const t0='T0',t1='T1';const S=new Map([[0n,[[t0,1]]],[L,[[t1,1]]]]);for(const [v,[p,s]] of V)if(v!==ground)for(let i=0;i<4;i++){const o=point(v,i);S.set(o,[...(S.get(o)??[]),[v+'/'+i,s^sign[i]]]);}
const wanted=new Map;for(const [u,v,a,b] of edges){const x=u===ground?L:point(u,a),y=v===ground?0n:point(v,b);ok(x===y&&!wanted.has(x));wanted.set(x,new Set([u===ground?t1:u+'/'+a,v===ground?t0:v+'/'+b]));}
for(const [o,rows] of S){const w=wanted.get(o);if(w)ok(rows.length===2&&rows[0][1]!==rows[1][1]&&rows.every(x=>w.has(x[0])));else ok(rows.length===1&&rows[0][0]!==t0&&rows[0][0]!==t1);}
const sorted=[...S.keys()].sort((a,b)=>a<b?-1:a>b?1:0);let gap=r-sorted.at(-1)+sorted[0];for(let k=1;k<sorted.length;k++)if(sorted[k]-sorted[k-1]<gap)gap=sorted[k]-sorted[k-1];ok(gap===L&&S.size===18*n-4&&wanted.size===6*n+2);
return [n,S.size,D];
}
const runs=Array.from({length:99},(_,i)=>witness(i+2));console.log({profiles:runs.length,first:runs[0],last:runs.at(-1)});
}
})();

let total=0,max=-Infinity;const over=[];
function walk(A,s){if(A.length<6){for(let j=-5;j<=5;j++)if(Math.abs(1-s-j)<=5*(5-A.length))walk([...A,j],s+j);return;}if(s!==1)throw Error('sum');
 total++;let B=0,C=0;for(const [i,j,k] of T){B+=A[i]*A[j]+A[i]*A[k]+A[j]*A[k];C+=A[i]*A[j]*A[k];}
 if(B===0&&C===0&&A.filter(x=>x===1).length===1&&A.filter(Boolean).length===1)return;
 max=Math.max(max,2*(B+2)+C+1);if(B>-2 || 2*(B+2)+C+1>0)over.push([A,B,C]);
}
walk([],0);if(total!==88242||max!==0||over.length)throw Error('upper');console.log({total,max,over:over.slice(0,4),no:over.length});

~~~
