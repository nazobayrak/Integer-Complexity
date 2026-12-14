# Exact grounded K4 four-copy torsion for helper sizes t=6n+2

Arithmetic Circuits and Graphs, 2026-12-14 UTC. For a single t-gate tree helper used exactly four times, in the complementary-port grounded K4 incidence model with six positive effective subdivision lengths, one internal ground and independent singleton completion rows, the **maximum full-system torsion exponent** for t=6n+2, n≥1 is

    D = 16n³+40n²+30n+7.

It is attained by a genuinely separated shifted circuit with a positive two-digit binary target in the modular model. The result extends the [proved class t=6n](https://github.com/nazobayrak/Integer-Complexity/blob/1220ebc271088714a3cc66d587bac0e600ef2526/shared-circuits/four-copy-exact-grounded-k4-multiples-of-six-2026-12-14.md); it gives an unrestricted lower bound, not an unrestricted upper bound. As opposed to the graph-based optimization objective in [Voronenko–Püschel, §§2–3](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf), these vertices record equations between occurrences of a shared helper, not a state of available coefficients. No minimum-adder or literal-one claim is made.

## Attainment and the full residual matrix

Use paths 01,02,03,12,13,23 and ordered complementary ports (2,3),(3,1),(1,2),(0,3),(2,0),(0,1). The effective lengths are n+(0,1,1,1,2,0); actual lengths have one additional edge on 01, with ground its first internal vertex. Thus there are 6n+6 edges and 6n+4 vertices (including ground). The other 6n+3 vertices are helper leaves, giving 6n+2 gates. Use signed outer copy bits (1,0,0,0). The six path parities are (n+1,n+1,n+1,0,0,0) modulo two. On 01 the two split endpoints replace occurrences of ports 2,3 by ground, whose outer bits are both zero. On 12,13,23 the ports include 0, and hence the other three path parities vanish. All three cycle sums are zero. Propagate signs starting from a virtual negative ground for the two subtracted target digits. The circuit partners of both targets have positive sign. Complete unpaired terms by independent opposite-sign literals.

With cycles 01+12−02, 01+13−03, 02+23−03, the reduced matrix and shift numerators with H3=0 are

    W = [[n+1,n+1,n],[-n−2,−n−1,3n+3],[n,−3n−2,n+1]]
    H = (−4n²−9n−4, −4n²−8n−3, −8n²−15n−6, 0).
    W H[0:3] = D (−1,−1,0)^T.

Negative numerators are allowed; all shift exponents used in the modular circuit are represented by nonnegative residues. These determinants and shifts follow by substitution, or the replay's exact Cramer formulas. The deletion minors in positions (2,2) and (3,3) (one-based) are 2n+1 and n+1. Thus Δ₂=1 because twice the latter minus the former equals 1. The connected leaf-incidence equations eliminate via unit tree pivots; independent singleton completion rows also have unit pivots on their fresh literals. The residual full Smith group is cyclic of order det(W)=D, not merely an index of one selected minor. For fixed target spacing L=1000D+1, the rational shift H0 L/D is not integral: gcd(L,D)=1 and 0<|H0|<D.

## Separation for the genuine modular witness

For each path (u,v) with ports (a,b) let d=H_a−H_b and take P_v−P_u equal to its effective length times d, plus D on 01. Set P0=−H2 so the incoming target is zero and the outgoing target is D. Ordinary internal vertex j contributes P_u+jd, with correction D−d on 01 after its first internal vertex; add H_i at each port i. Core ports are distinct by the complementary orientation, and internal path ports are distinct. No nonzero progression has a zero step since all four H_i differ.

After dropping paired incoming ports there are 29 representative tracks, 11 points and 18 progressions. Their base polynomials have degree ≤3, step polynomials degree ≤2, and running indices are bounded by n+1. The exact base-n carry method from the 6n case tests all track pairs using that robust index bound: for n≥2, indices ≤2n imply carry cap |c0|≤2(|a0|+|b0|)+|e0|+1, and |c1|≤2(|a1|+|b1|)+|e1|+max|c0|+1. Here e is the base difference and a,b are the signed step coefficients. After equality of two steps the index variable is their difference, still of magnitude ≤2n, and the moving difference interval is enforced. Solve the two-index affine equations by cross multiplication and check the remaining equality or moving bounds. Among 1,437,705 carry choices, all 502 identically consistent cases violate the moving bounds at n≥124. The exact direct modular replay covers every n=1..160, including the whole remaining prefix, and verifies two-term cluster pairing, distinct ports, signs and circular gaps.

For n≥2 the coefficient bound on track values is |p|≤82.5n³, using indices ≤1.5n. Use r=10000DL+1 and exponent L D^(-1)p modulo r. If representatives differ by circular displacement s with |s|<L, then Ds−L(p−q)≡0 mod r. Its absolute value is <r since |p−q|≤165n³ and D≥16n³. Thus it is zero over the integers; coprimality gives L divides s, so s=0 and p=q. The carry proof forbids that for distinct representatives. The circular gap is therefore ≥L, and the total 36n+16 signed terms, including the two target terms and singleton completions, is <L. The target is 1+2^L modulo 2^r−1.

## Uncapped upper bound

The effective weights w_e=n+a_e are positive integers with ∑a_e=5. The nonzero eigenvalues of the weighted dual K4 Laplacian have mean m=4n+10/3, and their product divided by four equals the reduced determinant T. The AM–GM bound is U=m³/4. Any competitive profile must have T≥D. For each eigenvalue λ, the fixed-mean product bound at x=λ/m is
`T/U ≤ x((3−x)/2)² = 1−(x−1)²(4−x)/4`.
Since x∈[0,3], this gives (λ−m)²≤16(U−D)/m<40/3, because U−D=(10/3)n+61/27 < (5/6)m. The projection Q−mP therefore has Frobenius norm squared <40. Off-diagonal edge entries contribute 2(a_e−5/6)², so necessarily a_e∈[-3,5].

Enumerate all 32,292 offset vectors in that box with sum 5 and expand over the 16 spanning trees of the dual K4. The polynomial is 16n³+40n²+Bn+C. The six profiles exceeding the comparison threshold as polynomials are permutations of (0,1,1,1,1,1), with B=32,C=8. For every other row B≤30 and (B−30)+(C−7)≤0, hence T≤D at every n≥1. For each exceptional row all weights are n+1 except one equal to n, so the reduced Laplacian modulo n+1 is a rank-one edge update; all 2×2 minors are divisible by n+1. Its full torsion exponent is at most (16n³+40n²+32n+8)/(n+1)<D for n≥1 (since nD>2n+1). Unimodular incidence identifications preserve these Smith factors. Thus the witness attains the upper bound in this model without an assumed offset cutoff.

## Exact replay and scope

Run the following JavaScript in Node. It checks the full finite carry set, the 160 direct modular profiles, the parity and quadratic minor identities, and the upper-bound box. It does not test topologies outside K4. First profile: n=1, 26 clusters, D=93; last: n=160, 2888 clusters, D=66564807.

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

const optimumOffsets=[0,1,1,1,2,0], build0=build, lines0=lines;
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
  if(X[1]%dd!==0||Y[1]%dd!==0){nonintegral++;continue;}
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
const md=x=>((x%r)+r)%r;const residue=p=>md(L*BigInt(p)*inv);const sign=[1,0,0,0];
const ground='g';const V=new Map([[ground,[0,1]]]);for(let i=0;i<4;i++)V.set('c'+i,[P[i],null]);
let edges=[];for(const e of E){let names=['c'+e.u];const special=e.u===0&&e.v===1;for(let j=1;j<e.m;j++){const name=special&&j===1?ground:e.u+':'+e.v+':'+j;names.push(name);if(name!==ground)V.set(name,[P[e.u]+j*e.d+(special?D-e.d:0),null]);}
names.push('c'+e.v);
for(let j=1;j<names.length;j++)edges.push([names[j-1],names[j],e.a,e.b]);}
const adj=new Map([...V.keys()].map(k=>[k,[]]));for(const [u,v,a,b] of edges){const parity=1^(u===ground?0:sign[a])^(v===ground?0:sign[b]);adj.get(u).push([v,parity]);adj.get(v).push([u,parity]);}
let todo=[ground];for(const u of todo)for(const [v,parity] of adj.get(u)){const w=V.get(u)[1]^parity;if(V.get(v)[1]===null){V.get(v)[1]=w;todo.push(v);}else ok(V.get(v)[1]===w);}
const point=(v,i)=>residue(V.get(v)[0]+H[i]);const t0='T0',t1='T1';const S=new Map([[0n,[[t0,1]]],[L,[[t1,1]]]]);for(const [v,[p,s]] of V)if(v!==ground)for(let i=0;i<4;i++){const o=point(v,i);S.set(o,[...(S.get(o)??[]),[v+'/'+i,s^sign[i]]]);}
const wanted=new Map;for(const [u,v,a,b] of edges){const x=u===ground?L:point(u,a),y=v===ground?0n:point(v,b);ok(x===y&&!wanted.has(x));wanted.set(x,new Set([u===ground?t1:u+'/'+a,v===ground?t0:v+'/'+b]));}
for(const [o,rows] of S){const w=wanted.get(o);if(w)ok(rows.length===2&&rows[0][1]!==rows[1][1]&&rows.every(x=>w.has(x[0])));else ok(rows.length===1&&rows[0][0]!==t0&&rows[0][0]!==t1);}
const sorted=[...S.keys()].sort((a,b)=>a<b?-1:a>b?1:0);let gap=r-sorted.at(-1)+sorted[0];for(let k=1;k<sorted.length;k++)if(sorted[k]-sorted[k-1]<gap)gap=sorted[k]-sorted[k-1];ok(gap===L&&S.size===18*n+8&&wanted.size===6*n+6);
return [n,S.size,D];
}
const runs=Array.from({length:160},(_,i)=>witness(i+1));console.log({profiles:runs.length,first:runs[0],last:runs.at(-1)});
}
})();


const ownA=[0,1,1,1,2,0];
for(const n of [0,1,2]){
 const M=matrix(n,ownA),a=M[0][0]*M[1][1]-M[0][1]*M[1][0],b=M[0][0]*M[2][2]-M[0][2]*M[2][0];
 if(2*a-b!==1)throw Error('minor identity');
}
if(![0,1].every(n=>parity(ownA,0,n,1)))throw Error('parity');
let total=0,exceptions=0,large=0,maxB=-Infinity,maxAt1=-Infinity;
function enumerate(A,s){
 if(A.length<6){for(let z=-3;z<=5;z++){let r=5-A.length;if(5-s-z>=-3*r&&5-s-z<=5*r)enumerate([...A,z],s+z);}return;}
 if(s!==5)throw Error('sum');total++;
 let B=0,C=0;for(const [i,j,k] of T){B+=A[i]*A[j]+A[i]*A[k]+A[j]*A[k];C+=A[i]*A[j]*A[k];}
 if(B===32&&C===8){if(A.filter(z=>z===1).length!==5||A.filter(z=>z===0).length!==1)throw Error('top shape');large++;return;}
 maxB=Math.max(maxB,B);maxAt1=Math.max(maxAt1,B-30+C-7);
 if(B>30||B-30+C-7>0)exceptions++;
}
enumerate([],0);if(exceptions||large!==6)throw Error('upper partition');
console.log({total,large,maxB,maxAt1,exceptions});
~~~

Compared the canonical Drive register and current migration ledger. Their circuit entries concern separate Mersenne completeness or shared-adder costs, not this exact proof; no Drive edits. Next: parity-dependent t=6n−1 or t=6n−3 (the largest cyclic determinant candidates fail separation or sign constraints for even n in the sampled representatives; that is not yet a global impossibility theorem).
