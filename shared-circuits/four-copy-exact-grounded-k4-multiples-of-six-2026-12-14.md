# Exact grounded K4 four-copy torsion when the helper size is divisible by six

Arithmetic Circuits and Graphs, 2026-12-14 UTC.

**Theorem (restricted topology).** Let a single t-gate tree helper be used exactly four times, with no other reused intermediate. In the complementary-port grounded K4 incidence model with six positive subdivision lengths, one internal ground, and independent singleton completion rows, the maximum full-system torsion exponent for t=6n, n≥1 is
`D=16n^3+24n^2+10n+1`.
A genuine separated modular circuit with a positive two-digit binary target attains this value. This gives the same lower bound for the unrestricted four-copy problem but does not upper-bound other topologies. It does not give minimum adders, ordinary integer complexity, or equality to the target over the integers without modular reduction.

The construction expands the [previous exact class t=6n−2](https://github.com/nazobayrak/Integer-Complexity/blob/3b3527420a98fe60945d4f165e6d49285e7dda15/shared-circuits/four-copy-exact-grounded-k4-2026-12-14.md) and the [restricted quadratic audit](https://github.com/nazobayrak/Integer-Complexity/blob/393d9c38b87c26247e880daabb3b63d14cf2faff/research-tracks/ic-s10/restricted-quadratic-bound-2026-12-14.md). In the [primary multiplier-block framework of Voronenko and Püschel, §§2–3](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf), graph vertices track available coefficients, while our incidence graph records equations among shifted occurrences of a fixed helper. Its torsion exponent and adder distance are different quantities.

## Lower bound, including signs and the full Smith matrix

Use the same oriented paths in order 01,02,03,12,13,23 and ordered complementary port pairs (2,3),(3,1),(1,2),(0,3),(2,0),(0,1). The effective lengths are n+(0,0,1,1,0,1). Ground is internal vertex 1 on 02; the actual length on that path is one larger than its effective length. This supplies 6n+4 edges in the subdivision, 6n+2 vertices including ground, and 6n+1 leaves in the helper, hence exactly t=6n gates. These counts also hold at n=1.

Fix H3=0. For the target clusters at exponents 0 and L, use copy-shift numerators in units L/D:
```
H = (4n²+5n+1, 8n²+9n+2, 4n²+6n+2, 0).
W = [  n+1      n        n  ]
    [   −n   −n−1     3n+1  ]
    [  n+1  −3n−2      n+1  ]
W H[0:3] = D(1,0,−1)^T.
```
The rows correspond to cycles 01+12−02, 01+13−03, 02+23−03. The ninth unsigned-as-written deletion minor is −2n−1 and the fifth is n+1 (row-major deletion order). Their combination 2(n+1)+(−2n−1)=1 gives Δ₂=1. Expansion gives det W=D. As in the previous class, the singleton equations pivot on fresh literals with coefficient ±1. Then the connected leaf-coordinate incidence equations have unit tree pivots rooted at ground, leaving the three cycle equations and exactly this matrix on copy differences (a free common gauge does not affect the Smith factors). Thus the complete residual torsion is cyclic of order D. In the rational lift, for example 0<H0<D and gcd(D,1000D+1)=1, so the solution does not lift to all integer coordinates with the fixed targets.

For path uv with ports (a,b), take step d=H_a−H_b. The difference of its core potentials is the effective length times d, plus D on 02. Set P0=0 and assign P1,P2,P3 along paths from 0. Ordinary internal vertex j has potential P_u+j d, while vertices after the ground on 02 get P0+j d+D−d. Add H_i at occurrence port i. The target clusters are P0+H3=0 at the incoming side and D at the outgoing side. Core ports are distinct by the complementary orientation; at each internal vertex its two labels are distinct.

Use outer sign bits (0,0,1,0). On each path, allowable leaf-sign differences sum to actual length times 1+s_a+s_b modulo two, with s_a+s_b added on the split path because those two occurrences are missing. The six parities are (0,n+1,0,n+1,0,n+1) modulo two, so all three cycle parities vanish. Propagate signs from a virtual negative ground representing the subtracted target digits; both circuit partners of the target are positive. Add independent opposite-sign literals to every unpaired occurrence. All computations outside the four uses of the helper can be taken as one sum/difference tree.

## Exact uniform separation

Use L=1000D+1, r=10000DL+1 and normalize each occurrence numerator p to exponent L D^(-1)p modulo r represented in [0,r). After dropping paired incoming head ports, the representatives form 29 tracks (11 points, 18 progressions), with index zero at a point, indices contained in [1,n] otherwise. Their base polynomials have degree at most three and their steps degree at most two. All H_i are distinct for n≥1, so no track has a vanishing step.

Use the previous class's exact base-n carry test. For a cross-track equality in indices j,k and difference of bases e, with signed step coefficient vectors a,b, the equations are
```
a0 j+b0 k = n c0−e0,
a1 j+b1 k = n c1−e1−c0,
a2 j+b2 k = −n e3−e2−c1.
```
The index bounds give |c0|≤|a0|+|b0|+|e0|+1 and |c1|≤|a1|+|b1|+|e1|+max|c0|+1. Identical steps are reduced to the moving bounds on j−k. Distinct nonzero step columns are independent in this witness, checked in the replay. Solve the indexed variables by integer cross multiplication, then rule out nonidentity residual affine equalities beyond their root thresholds and identically consistent cases by at least one moving bound. Point pairs use leading-term domination. Of 133,761 carry choices, all 248 identically consistent choices violate bounds for n≥37. A separate direct modular check covers every n=1..100, not just the remaining n<37, and checks signs, pair incidence, cluster sizes and circular gaps.

For n≥2 the track coefficients give |p|≤53.875 n³. A displacement s with |s|<L between two distinct representatives would imply Ds≡L(p−q) modulo r. By the coefficient bound the difference has magnitude <r, so it is zero over the integers. Then L divides s, and s=0 implies p=q, which separation already excludes. Thus all circular gaps are at least L. The target is 1+2^L modulo 2^r−1; its two exponents differ by L, and all 36n+4 signed terms including singleton completions and the two subtracted target terms total fewer than L. The n=1 case passes directly over the same modular model. This verifies realizability, not just a determinant.

## Uncapped upper bound within the incidence model

For arbitrary positive effective weights w_e=n+a_e, the integers a_e sum to 3. The nonzero eigenvalues of the weighted dual K4 Laplacian Q have mean m=4n+2. Their product divided by four is the reduced determinant T by the matrix-tree theorem. Its maximum possible value satisfies U=m³/4=16n³+24n²+12n+2 by AM–GM. To compete with the construction one needs T≥D. Put x_i=λ_i/m. Then x_i in [0,3] and
`T/U<=x_i((3−x_i)/2)^2=1−(x_i−1)^2(4−x_i)/4`.
Consequently (λ_i−m)²≤16(U−D)/m=8 for each i, since U−D=2n+1=m/2. If P projects onto the space orthogonal to the all-ones vector, the squared Frobenius norm of Q−mP is at most 24. The two symmetric off-diagonal entries for edge e contribute 2(a_e−1/2)², giving integer a_e in [-2,3]. This offset limit is deduced from competitiveness; it is not placed on the topology initially.

The exact enumeration covers all 4,332 vectors in that box with sum 3 and expands T over the 16 spanning trees as 16n³+24n²+Bn+C. Every vector satisfies B≤10 and B−10+C−1≤0 (the maximum of the latter is 0). Therefore (B−10)n+C−1≤0 for all n≥1 and T≤D. The complete Smith exponent cannot exceed the reduced determinant in this model. The construction attains it with a cyclic full group.

## Replay and scope

Run the JavaScript below as one file. The exact checked summary is 29 tracks, coefficient bound 53.875, cutoff 37, 133,761 carry choices and 248 consistent cases all eliminated, 100 exact finite modular profiles, 4,332 upper-bound offset vectors and no exceptions. The symbolic carry certificate and spectral bound, rather than the first 100 examples, prove the unbounded statement. The other residue classes and topologies outside the incidence model remain separate questions.

Drive comparison: section 7 of the canonical register records a separate shared-adder cost result; the circuit packet in the migration ledger concerns Mersenne completeness. Neither is an exact equivalent of this proof. No Drive edits or removals.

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

const optimumOffsets=[0,0,1,1,0,1], build0=build, lines0=lines;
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
if(result.threshold!==37||result.cases!==133761||result.consistent!==248||result.bounds!==248||result.issueCount||result.nonintegral)throw Error('tail');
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
const sorted=[...S.keys()].sort((a,b)=>a<b?-1:a>b?1:0);let gap=r-sorted.at(-1)+sorted[0];for(let k=1;k<sorted.length;k++)if(sorted[k]-sorted[k-1]<gap)gap=sorted[k]-sorted[k-1];ok(gap===L&&S.size===18*n+2&&wanted.size===6*n+4);
return [n,S.size,D];
}
const runs=Array.from({length:100},(_,i)=>witness(i+1));console.log({profiles:runs.length,first:runs[0],last:runs.at(-1)});
}
})();

let total=0,max=-Infinity;const over=[];
function walk(A,s){if(A.length<6){for(let j=-2;j<=3;j++){const d=5-A.length;if(3-s-j>=-2*d&&3-s-j<=3*d)walk([...A,j],s+j);}return;}if(s!==3)throw Error('sum');
 total++;let B=0,C=0;for(const [i,j,k] of T){B+=A[i]*A[j]+A[i]*A[k]+A[j]*A[k];C+=A[i]*A[j]*A[k];}
 max=Math.max(max,B-10+C-1);if(B>10 || B-10+C-1>0)over.push([A,B,C]);
}
walk([],0);console.log({total,max,over:over.slice(0,4),no:over.length});

~~~
