
# Sharp four-copy full-system torsion constant

Arithmetic Circuits and Graphs | 2026-12-14 UTC

**Theorem.** In the one-output shift/add/subtract model with free nonnegative shifts, exactly four occurrences of one t-gate tree helper and no other reuse, the maximum exponent E₄(t) of the torsion in the complete separated lifting system with ordinary positive binary digits satisfies

    E₄(t) = (2/27)t³ + O(t²).

This resolves the constant left open by the [basis-count upper bound](https://github.com/nazobayrak/Integer-Complexity/blob/97d4539ba1d492e2812f26b6ebdfb72c311de064/shared-circuits/general-copy-full-smith-basis-count-bound-2026-12-14.md). It does not give a minimum adder count, a lower bound for other circuits computing the same target, or a read-once integer complexity result.

## Exact input and lifted coordinates

Use the [IC-S08 bounded ground patch](https://github.com/nazobayrak/Integer-Complexity/blob/b5f391d6994cd053826f6de9e22aff31af5f8bae/research-tracks/ic-s08/bounded-ground-patch-finite-witnesses.md), which showed the abstract matrix and finite modular profiles for 2≤n≤12. Core primal vertices are 0,1,2,3. Orient each of the six paths from u<v, use complementary ports a,b in the order giving (u,v,a,b) even, and take lengths n+1 on primal 01,02 and n on all others. Ground is internal vertex 1 on path 23. Its incoming and outgoing target exponents are 0,L. Write

    D = 16n³+8n²−4n−1,    L = 1000D+1,    r = 10000DL+1,
    H = (−4n²−5n−1, 4n²+2n, −n, 0).

Multiply rational exponents by D/L, so that all the numerators are integers. On each directed path set its step d=H_a−H_b. At the core vertices set P₂=−H₀, P₀=P₂−(n+1)d₀₂, P₁=P₀+(n+1)d₀₁, P₃=P₀+nd₀₃. On an ordinary internal vertex j of a path uv the numerator is P_u+jd; on the special path after ground it is P₂+(j−1)d+D. Add H_i at every occurrence port i. Each ordinary edge satisfies both endpoint equalities by polynomial substitution, while P₂+H₀=0 and the outgoing missing port is represented by D. The equality on all six paths is also checked at four points, which proves the degree≤3 polynomial identities. The actual modular exponents are represented by L D⁻¹ times these integers modulo r.

The port choices are distinct at each trivalent or internal vertex. Outer sign bits are (1,1,1,0) with 1 negative. For an ordinary edge, leaf sign bits sum mod 2 to 1+s_a+s_b. At ground use virtual sign 1 and omit its missing port. The cycle parities hold for both residue classes of n: the full path parities depend only on lengths mod 2, including the split special path, and the exact witness check below propagates and verifies both n=2 and n=3. Thus the two target partners are positive and each designated pair cancels.

## Uniform certificate of no unintended equality

Select a single representative numerator for each prescribed cluster (also retaining singleton helper starts before giving them external partners). At a core vertex retain every port except incoming path head ports. At an internal vertex retain every port except the head port b; omit the ground vertex. Add D for the outgoing target cluster; the incoming target cluster was already retained at core port (2,0). This produces exactly 29 tracks: 11 single points and three progressions per path. Each track has a base P(n) of degree at most 3, a step S(n) of degree at most 2, and a bounded integer index (either zero, or 1≤j≤n, 1≤j≤n−1, or 2≤j≤n−1). Within a nonsingleton track the step is nonzero for n≥2.

For two distinct tracks the equality is
`e₀+e₁n+e₂n²+e₃n³+Σᵢ nⁱ(aᵢj+bᵢk)=0`.
If both steps coincide, replace j,k by their difference and use **both** moving bounds on that difference. For n≥2 all free indices in absolute value are at most n. Reducing successively modulo n yields the following **exact** equivalent linear equations in j,k,n for some integer carries c₀,c₁:

    a₀j+b₀k = nc₀−e₀
    a₁j+b₁k = nc₁−e₁−c₀
    a₂j+b₂k = −ne₃−e₂−c₁.

The certificate enumerates |c₀|≤|a₀|+|b₀|+|e₀|+1, then |c₁|≤|a₁|+|b₁|+|e₁|+max|c₀|+1, sufficient by the index bounds. For unequal nonzero steps the two three-row columns are linearly independent (checked by the listed step construction). In a one-column case fix the unused index to zero; in a two-column case solve two independent rows by exact integer cross multiplication. The remaining equalities are affine in n; a nonidentity root has magnitude no greater than |constant/slope|, so collecting thresholds rules out each such root for n≥25. Finally test index bounds on affine numerators over positive denominators; any affine violation with positive slope is permanent beyond the same threshold convention. Of 50,053 carry choices, 336 are identically consistent and **all 336 violate a range bound** for n≥25; no appeal to stochastic tests or to a progression of n is needed. Point pairs use elementary polynomial domination. The small remaining n=2..24 are included in the separate full witness replay through 100.

The coefficients in the 29 tracks show |p|≤100n³ for every retained numerator p. For different p,q the modular distance cannot be an integer |s|<L: the modular equation would give D s≡L(p−q) mod r. But |Ds−L(p−q)|<(D+200n³)L<r, so this is an equality over the integers. Since gcd(D,L)=1, it implies s is a multiple of L, hence s=0 and p=q. Therefore all distinct cluster positions have circular distance at least L (in fact exactly L between the two target positions). The construction has far fewer than L terms, including the independent cancellation literals, so this is a separated ordinary binary target 1+2^L modulo 2^r−1, not just a rational solution.

## Full Smith system and padding

The independent external literal pivots and the leaf spanning tree leave exactly the three facial rows of the [ground patch](https://github.com/nazobayrak/Integer-Complexity/blob/b5f391d6994cd053826f6de9e22aff31af5f8bae/research-tracks/ic-s08/bounded-ground-patch-finite-witnesses.md), not three arbitrarily selected minor rows. Explicitly the homogeneous reduced matrix is

    [ 3n−1   1−n    −n  ]
    [ 1−n    3n     −n  ]
    [ −n     −n     3n+1].

The determinant is D and the second minors include, up to sign, n(4n−1), n(4n−2), 8n²−1, whose gcd is one. The forced third rational copy difference −Ln/D is nonintegral because gcd(D,n)=gcd(D,L)=1. The largest Smith factor is D. The helper has 6n−1 leaves, hence t=6n−2 gates.

For arbitrary sufficiently large t choose n and add 0≤ell≤5 helper leaves so t=6n−2+ell. The four copy shifts have pairwise circular distances at least L, as seen already in the four distinct core-0 starts. Give each padded leaf its own shift and cancel each of its four occurrences by a fresh external literal. Choose each shift so its four starts avoid the already occupied locations by more than a prescribed gap g=100n, larger than the total term count for n≥25 and smaller than L. At most 4(18n+20)(2g+1)<r shifts are excluded at each choice, so one always remains. The new external rows have independent unit pivots and leave no additional residual relation. Thus the leading lower coefficient is 16/6³=2/27 at every large helper size. The existing upper bound E₄(t)≤⌊2(t+4)³/27⌋ matches it.

## Replay and Drive check

JavaScript code below, runnable as a standalone Node file, uses exact small-integer operations for the symbolic certificate (every intermediate integer is within the safe integer range; determinant denominators in consistent cases are 1,2,3,4) and BigInt for modular lifting. Independently built all 99 finite profiles for n=2..100, including the 23 cases the infinite-tail certificate does not cover. It verifies ports by designated pair incidence, sign parity, positions, cluster counts and circular gaps. The symbolic argument establishes the infinite claim; the replay is not empirical extrapolation.

~~~js
const build=(function build(n){
const H=[-4*n*n-5*n-1,4*n*n+2*n,-n,0],D=16*n**3+8*n*n-4*n-1;const E=[];
for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){let [a,b]=[0,1,2,3].filter(x=>x!==u&&x!==v);let p=[u,v,a,b],i=0;for(let j=0;j<4;j++)for(let k=j+1;k<4;k++)i+=p[j]>p[k];if(i%2)[a,b]=[b,a];const m=n+(Math.min(a,b)===1&&Math.max(a,b)===3||Math.min(a,b)===2&&Math.max(a,b)===3?1:0);E.push({u,v,a,b,m,d:H[a]-H[b]});}
const e=(u,v)=>E.find(x=>x.u===u&&x.v===v);const P=[0,0,-H[e(2,3).a],0];P[0]=P[2]-e(0,2).m*e(0,2).d;P[1]=P[0]+e(0,1).m*e(0,1).d;P[3]=P[0]+e(0,3).m*e(0,3).d;
return {H,D,E,P, checks:E.map(o=>P[o.v]-P[o.u]-o.m*o.d-(o.u===2&&o.v===3?D-o.d:0))};});
function lines(n){const {H,D,E,P,checks}=build(n);if(checks.some(x=>x))throw Error('potentials');const ret=[];for(let u=0;u<4;u++)for(let i=0;i<4;i++)if(!E.some(e=>e.v===u&&e.b===i))ret.push([P[u]+H[i],0,0,0,'c'+u+i]);
ret.push([D,0,0,0,'target_L']);
for(const e of E){const special=e.u===2&&e.v===3;for(let i=0;i<4;i++)if(i!==e.b)ret.push([P[e.u]+H[i]+(special?D-e.d:0),e.d,special?2:1,e.m-1,`${e.u}${e.v}:${i}`]);}return ret;}


const assert=(b)=>{if(!b)throw Error('certificate');};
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
assert(threshold===25 && cases===50053 && consistent===336 && bounds===336 && nonintegral===0 && issues.length===0);
console.log({tracks:tr.length,threshold,cases,consistent,bounds});

{

const abs=x=>x<0n?-x:x;const ok=(b)=>{if(!b)throw Error('finite check');};
function witness(n){
const {H,D,E,P,checks}=build(n);ok(checks.every(x=>x===0));let d=BigInt(D), L=1000n*d+1n, r=10000n*d*L+1n;let inv=(1n-r)/d;
const md=x=>((x%r)+r)%r;const residue=p=>md(L*BigInt(p)*inv);const sign=[1,1,1,0];
const ground='g';const V=new Map([[ground,[0,1]]]);for(let i=0;i<4;i++)V.set('c'+i,[P[i],null]);
let edges=[];for(const e of E){let names=['c'+e.u];const special=e.u===2&&e.v===3;for(let j=1;j<e.m;j++){const name=special&&j===1?ground:e.u+':'+e.v+':'+j;names.push(name);if(name!==ground)V.set(name,[P[e.u]+j*e.d+(special?D-e.d:0),null]);}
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
const runs=Array.from({length:99},(_,i)=>witness(i+2));console.log(runs.length,runs[0],runs.at(-1));
}
~~~

Compared the private main IC-S08 source to its cited commit (identical blob) and checked the current canonical Drive proof register and migration ledger. The relevant Drive entry concerns shared-adder costs, not this full Smith result. No Drive edits or removals. The next open distinction is the exact finite-t extremal formula versus the asymptotic constant; bounded adjustments to these six lengths could improve the quadratic term, but no optimal finite formula follows here.
