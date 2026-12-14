# Noninvertible periods give the exact grounded K4 extremum at 21 gates

Arithmetic Circuits and Graphs, 2026-12-14 UTC.

**Theorem (grounded complementary-port K4 only).** At n=4, t=6n−3=21, allowing all periods instead of only coprime periods changes the maximal realizable four-copy full Smith exponent from 1005 to **1012**. The attaining pattern comes from a genuinely separated shifted circuit for a positive two-digit binary target **modulo a Mersenne modulus**. It is not a claim of integer equality to that target, of a minimal gate count, or of an extremum over other topologies.

## Dilation removes the gap obstruction

If finitely many cluster positions are distinct in Z/rZ and satisfy prescribed congruences between shifts and target positions, multiply the shifts, target positions and r by an integer s>0. The map Z/rZ→Z/(sr)Z, x↦sx, is injective, preserves exactly the prescribed coincidences and multiplies every circular distance by s. It leaves the integer coefficient matrix of the lifting equations unchanged, including its Smith factors. Keep nonnegative representatives for the new shifts. Signed partner pairs still cancel modulo 2^(sr)−1, and independent completion literals get the scaled residues. The target stays positive binary, with one at 0 and another at sL. Hence the minimum *absolute* gap can exceed any prescribed finite term-count threshold. This does not claim the gap is at least the target spacing: the ratio is unchanged. The general [separation lemma in AC-MERSENNE-005](https://github.com/nazobayrak/Integer-Complexity/blob/main/shared-circuits/AC-MERSENNE-005/README.md) uses a term-count gap, not the spacing as a mathematical requirement. In [IC-S24](https://github.com/nazobayrak/Integer-Complexity/blob/66ad54eff808fd4897e74fe5b3e5f81faf976cbb/research-tracks/ic-s24/full-separation-2026-12-14.md), the unscaled gap-7 observation remains correct at its fixed period and profile; it does not forbid dilation. We use a different profile of larger determinant below.

## Attainment

Use effective path lengths (3,4,4,4,5,4) in order 01,02,03,12,13,23, and ground at the first internal vertex of 01, which has actual length four. Use the oriented complementary ports (2,3),(3,1),(1,2),(0,3),(2,0),(0,1) and outer sign bits (1,0,0,0), with virtual negative ground. In cycles 01+12−02, 01+13−03, 02+23−03 the residual matrix is

    W = [[4,4,3],[-5,-4,12],[4,-12,4]],    det W=1012.

The second minors have gcd 1; the first and second row on first two columns give 4, and the first and third row on first and third columns give 4, while first and second row on first and third columns give 63. Hence Δ₂=1. As in the [pinned K4 model](https://github.com/nazobayrak/Integer-Complexity/blob/f7846d49a4a79c4681e5bd32c840f82081afd6c1/shared-circuits/four-copy-parity-grounded-k4-minus-three-2026-12-14.md), tree pivots on leaf-coordinate variables and unit pivots on fresh completion literals leave exactly W for the full system, so the Smith factors are 1,1,1012.

At period r=1012 and target spacing L=253, take copy shifts H=(41,931,981,0) and core potentials P=(31,191,355,843), all residues modulo r. They satisfy all three cycle congruences for RHS (−L,−L,0). Every prescribed edge has opposite signs and matching exponent residues; target terms are negative in the cancellation equation and have positive circuit partners. There are 22 helper leaves, 25 intended edge pairs, and 40 singleton helper occurrences before completing them by fresh literal rows. The 65 representative positions are all distinct, with minimum gap 1. Dilation by s=256 gives period 259072, spacing 64768, 130 signed terms after completion including both targets, and gap 256. With g=130 there are more than g empty positions between consecutive clusters, and the period exceeds 130(g+1). This meets the quantitative term-count separation condition. The replay constructs the actual sum of four signed shifted copies plus all 40 distinct literal inputs and directly checks the congruence against 1+2^64768 modulo 2^259072−1. All exponents are nonnegative. The modular period is deliberately noninvertible for W; no rational uniqueness is assumed.

## Exact upper bound in this model

For 21 helper gates, the six positive effective path lengths sum to 24. This follows from six core paths, one added edge because of the internal ground, and 22 helper leaves plus ground. Every such profile enters the enumeration of binom(23,5)=33,649 ordered compositions. At each profile compute the exact determinant and gcd of the nine second minors of its residual 3×3 W. It is always full rank. The cyclic exponent of its torsion is |det W|/Δ₂, with all sign/ground restrictions discarded for this upper bound because they affect realizability and not W. Its largest value is 1012 at 24 profiles. Since the construction attains this, the model extremum is exact. The coprime-period result is unchanged.

## Replay and evidence

Node.js replay, entirely exact: finite integer-matrix values fit safely in JS integer arithmetic, and the actual expanded signed congruence uses BigInt. The finite enumeration is a complete topology-class check at this size, not extrapolation in n. The next question is whether the competitive pattern has noninvertible distinctness for all even n, with dilation then supplying the required gap.

~~~js
'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)};
const E=[[0,1,2,3],[0,2,3,1],[0,3,1,2],[1,2,0,3],[1,3,2,0],[2,3,0,1]];
const cy=[[1,-1,0,1,0,0],[1,0,-1,0,1,0],[0,1,-1,0,0,1]];
const W=w=>cy.map(c=>[0,1,2].map(j=>c.reduce((z,x,i)=>z+x*w[i]*((E[i][2]===j)-(E[i][3]===j)),0)));
const det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function delta2(w){let v=0;for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)for(let c=0;c<3;c++)for(let d=c+1;d<3;d++)v=gcd(v,w[a][c]*w[b][d]-w[a][d]*w[b][c]);return v}
let cases=0,highest=0,onTop=0;
const rec=(a,left)=>{
 if(a.length<5){for(let k=1;k<=left-(5-a.length);k++)rec([...a,k],left-k);return;}
 const w=W([...a,left]),d=Math.abs(det(w)),g=delta2(w);
 ok(d>0&&g>0&&d%g===0,"rank and divisor");cases++;
 if(d/g>highest){highest=d/g;onTop=0;}if(d/g===highest)onTop++;
};rec([],24);
ok(cases===33649&&highest===1012&&onTop===24,"upper");
const w=[3,4,4,4,5,4],H=[41,931,981,0],P=[31,191,355,843],L=253,r=1012,s=256;
ok(det(W(w))===1012&&delta2(W(w))===1,"Smith group");
const mod=z=>(z%r+r)%r, ground='g',V=new Map([[ground,[null,1]]]), ed=[];
const outer=[1,0,0,0];
for(let u=0;u<4;u++)V.set('c'+u,[P[u],null]);
for(let e=0;e<6;e++){
 const [u,v,a,b]=E[e],d=H[a]-H[b],seq=['c'+u];
 for(let j=1;j<w[e]+(e===0);j++){let x=e===0&&j===1?ground:e+':'+j;seq.push(x);
 if(x!==ground)V.set(x,[mod(P[u]+j*d+(e===0?L-d:0)),null]);}
 seq.push('c'+v);
 for(let j=1;j<seq.length;j++)ed.push([seq[j-1],seq[j],a,b]);
}
let q=[ground];
for(const u of q)for(const [x,y,a,b] of ed){
 const v=x===u?y:y===u?x:null;if(v===null)continue;
 const p=1^(x===ground?0:outer[a])^(y===ground?0:outer[b]),t=V.get(u)[1]^p;
 if(V.get(v)[1]===null){V.get(v)[1]=t;q.push(v);}else ok(V.get(v)[1]===t,"parity");
}
const locate=(u,i)=>mod(V.get(u)[0]+H[i]);
const M=new Map, put=(z,id,b)=>M.set(z,[...(M.get(z)??[]),[id,b]]);
put(0,'T0',1);put(L,'TL',1);
for(const [v,[p,b]] of V)if(v!==ground)for(let i=0;i<4;i++)put(locate(v,i),v+'/'+i,b^outer[i]);
const want=new Map;
for(const [u,v,a,b] of ed){
 const x=u===ground?L:locate(u,a),y=v===ground?0:locate(v,b);
 ok(x===y&&!want.has(x),"edge congruence");want.set(x,[u===ground?'TL':u+'/'+a,v===ground?'T0':v+'/'+b].sort().join(','));
}
let single=0;
for(const [z,items] of M){
 if(want.has(z)){ok(items.length===2&&items[0][1]!==items[1][1]&&items.map(x=>x[0]).sort().join(',')===want.get(z),"exact designated pair");}
 else{ok(items.length===1&&!items[0][0].startsWith('T'),"distinct singleton");items.push(['completion'+single++,items[0][1]^1]);}
}
const positions=[...M.keys()].sort((a,b)=>a-b);
const gap=Math.min(r+positions[0]-positions.at(-1),...positions.slice(1).map((x,i)=>x-positions[i]));
ok(V.size===23&&ed.length===25&&single===40&&positions.length===65&&gap===1,"pattern counts");
const target=1n+(1n<<BigInt(L*s)),m=(1n<<BigInt(r*s))-1n;
const helper=[...V.entries()].filter(([v])=>v!==ground).reduce((z,[v,[p,b]])=>z+(b?-1n:1n)*(1n<<BigInt(p*s)),0n);
const four=H.reduce((z,x,i)=>z+(outer[i]?-1n:1n)*(helper<<BigInt(x*s)),0n);
let ext=0n;
for(const [z,items] of M){const t=items.find(x=>x[0].startsWith('completion'));if(t)ext+=(t[1]?-1n:1n)*(1n<<BigInt(z*s));}
ok((four+ext-target)%m===0n,"actual circuit congruence");
ok(s*gap>130&&s*r>130*131,"quantitative separation");
console.log({cases,highest,onTop,helperLeaves:V.size-1,helperGates:V.size-2,edges:ed.length,single,clusters:positions.length,oldGap:gap,period:r*s,targetSpacing:L*s,newGap:s*gap,terms:130});
~~~

Compared the canonical Drive proof register and private migration ledger. No exact duplicate of this new n=4 certificate was identified, and no Drive files were edited or removed.
