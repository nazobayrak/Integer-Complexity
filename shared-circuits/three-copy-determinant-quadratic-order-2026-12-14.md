# Three-copy circuit lifting: improved upper bound and quadratic-order witnesses

Arithmetic Circuits and Graphs | 2026-12-14 UTC.

**Result.** For one output with exactly one tree-computed t-gate helper reused exactly three times and no other reuse, let D_t be the maximum magnitude of a square lifting minor. The following bounds apply, with the lower bound attained by genuine cancellation-cluster minors:
`floor((t+3)^2/4) ≤ D_t ≤ floor((t+3)^2/2)`, for every t≥1.
The upper bound improves [IC-S03's (t+2)^2](../research-tracks/ic-s03/three-use-determinant.md) in every such case. The [exact small cases](three-uses-two-gate-sharp-eight-2026-12-14.md), D₁=5 and D₂=8, remain sharper. This determines the quadratic order, not the leading constant or the general sharp formula. It concerns fixed-topology determinant lifting, not minimum adders or the count of literal ones.

## Upper bound by paired tails

Use IC-S03's quotient for a nonsingular minor. It is a connected directed multigraph on 2n−1 components with 2n edges, n of each of two colors, and n≤t+2. The original two matching layers have the same list of tails, including multiplicities, so **every vertex has equal outgoing counts of the two colors**. Contracting the original difference forest preserves this fact. For the augmented reduced-incidence matrix, any integral cycle basis yields a 2×2 matrix whose rows count signed edges by color on those cycles, by eliminating a spanning-tree incidence minor of magnitude 1. Its determinant has the desired magnitude.

Ignore bridges for the cycle basis but count them among edges outside the cyclic subgraph. The cyclic subgraph of a connected graph of total cycle rank two is either a theta (three internally disjoint paths joining two vertices), or two edge-disjoint simple cycles, with at most one common vertex. This includes loops and two-edge cycles. To see the dichotomy, remove bridges, suppress degree-two vertices in the cyclic subgraph, and use the degree sum: a connected rank-two bridgeless piece has either one degree-four vertex (the two cycles) or two degree-three vertices (the theta); otherwise there are two rank-one pieces. Let C be the number of cyclic edges and O=2n−C the number of outside edges.

For an oriented path or cycle, let (x,y) count signed edges in the two colors. Change coordinates to s=x+y and z=x−y. This scales area determinants by 2. At a vertex internal to such a path, if the two consecutive traversal signs agree, exactly one cyclic edge is outgoing there. Then there must be an outgoing edge of the opposite color **outside** the cyclic subgraph. Such edges are distinct for distinct internal vertices. This is the point at which the common-tail structure strengthens the generic two-color incidence bound.

**Theta.** Give all three paths the same start and end. Write s_i=e_i+d_i, where e_i is half the sum of the first and last traversal signs and d_i is the sum, over internal vertices, of half the sum of their two adjacent traversal signs. This is an identity even for a one-edge path. Thus e_i∈{−1,0,1} and Σ|d_i|≤O. The determinant uses only path differences, so subtract m=median(e_1,e_2,e_3) from every s_i; then S=Σ|s_i−m|≤O+2, because Σ|e_i−m| is their range. Also Z=Σ|z_i|≤C. The absolute determinant of the two difference rows is at most SZ in the (s,z) coordinates, by expanding the six cross terms; in the original coordinates this gives at most SZ/2. The path-difference cycles form an integral basis (e.g. keep the first path and remove one edge from each of the other paths to get a spanning tree of the cyclic subgraph).

**Two cycles.** Orient each cycle and use its own row. Its s is the sum of the half adjacent-sign sums over its cyclic list of vertices. Vertices at which adjacent signs agree give one outgoing edge locally on that cycle. If the cycles meet, omit the shared vertex in this charging argument; it can add at most one to |s| on each cycle. All other counted vertices require distinct outside edges. Again S=Σ|s_i|≤O+2, Z=Σ|z_i|≤C, and the determinant is bounded by SZ/2. The two simple cycle rows are an integral basis, even when the cycles meet.

In both cases the result is at most C(2n−C+2)/2≤(n+1)^2/2. Take the integer floor and use n≤t+2. The case h=0 is covered by the original network bound of one.

## Quadratic genuine witness family

Let l=t+1, split l=m+n into two positive sizes differing by at most one (the n in this construction is a chain length, not the previous graph parameter). Take a=D and b=(m+2)D, with X=(m+4)b. The helper H is a t-gate positive sum tree with terminal shift lists a,2a,…,ma and X,X+b,…,X+(n−1)b. Make G₂=H+1 and G₃=H+2^(X−b). Use H unshifted positively once and subtract 2^a G₂ and 2^b G₃. To the positive part add the two independent literal shifts at (m+1)a and X+nb, plus one literal term at each of b+ia (1≤i≤m) and X+a+jb (0≤j<n) to cancel the unused shifted copies. Also add a higher target term 2^T, T=X+(n+3)b, before the subtractions. The output is 2^T; all intermediate values are positive, and H alone is reused.

Each paired exponent gap is either zero within a pair or at least D between distinct positions. Choose D greater than the logarithmic cluster threshold; for fixed t this is possible since T grows linearly in D. Select the two shifts a,b and the l terminal shifts x_i as variables. The first m+1 intended cancellation rows on the first chain, up to row signs, are
`x_1−a, x_2−x_1−a, …, x_m−x_(m−1)−a, x_m+a`.
For the second chain use analogous rows with b and the n second-chain terminal shifts; the fixed offset X−b is carried by an unselected wire, so it does not appear in the homogeneous column. The m+n+2 rows split into two blocks up to permutations. Within each block a signed sum of rows leaves (length+1) times the single outgoing shift and the remaining terminal-path block is unimodular. The determinant magnitude is (m+1)(n+1)=floor((t+3)^2/4). All selected rows are genuine cancellation pairs. The simple target is itself a free shift; this is not an optimal-gate construction claim.

## Verification and boundary

Executed the following exact function body for t=1,…,20 to check the circuit values, isolated opposite-sign pairs, and integer determinants. The upper bound is analytical, not inferred from these examples. Related Drive AC-ADDER-004 is a separate multiple-output minimum-count result; the present proof concerns the lifting matrix, in the broader setting of [Voronenko and Püschel's adder-graph model](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf). No Drive writes, duplicate removal, or shared index edits.

~~~js

const assert=p=>{if(!p)throw Error("check failed")};
function det(A){
 A=A.map(r=>r.map(BigInt)); let s=1n,p=1n;const n=A.length;
 for(let k=0;k<n-1;k++){
  let r=k;while(r<n&&A[r][k]===0n)r++;if(r===n)return 0n;
  if(r!==k){[A[r],A[k]]=[A[k],A[r]];s=-s;}
  const d=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
   const x=d*A[i][j]-A[i][k]*A[k][j];assert(x%p===0n);A[i][j]=x/p;
  }
  for(let i=k+1;i<n;i++)A[i][k]=0n;p=d;
 }
 return s*A[n-1][n-1];
}
let total=0;
for(let t=1;t<=20;t++){
 const l=t+1,m=Math.floor(l/2),n=l-m,D=160,a=D,b=(m+2)*D,X=(m+4)*b;
 const values=[a,b,...Array.from({length:m},(_,i)=>(i+1)*a),...Array.from({length:n},(_,i)=>X+i*b)];
 const T=X+(n+3)*b;
 const zero=()=>values.map(()=>0);
 const unit=i=>{const z=zero();z[i]=1;return z;};
 const power=i=>1n<<BigInt(i);
 const terms=[];
 function put(sign,row,constant=0){const exp=row.reduce((s,z,i)=>s+z*values[i],constant);terms.push({sign,row,exp});}
 for(let i=0;i<l;i++){
  const x=unit(i+2);put(1,x);for(let col=0;col<2;col++){const z=x.slice();z[col]=1;put(-1,z);}
 }
 put(-1,unit(0));put(-1,unit(1),X-b);
 const extras=[(m+1)*a,X+n*b,...Array.from({length:m},(_,i)=>b+(i+1)*a),...Array.from({length:n},(_,i)=>a+X+i*b)];
 for(const e of extras)put(1,zero(),e);
 put(1,zero(),T);put(-1,zero(),T);
 const sorted=[...new Set(terms.map(q=>q.exp))].sort((a,b)=>a-b);
 for(const e of sorted){const pair=terms.filter(q=>q.exp===e);assert(pair.length===2&&pair[0].sign+pair[1].sign===0);}
 const k=2*t+8,g=(2**k+T+1).toString(2).length+1;assert(D>g);
 assert(sorted.every((e,i)=>!i||e-sorted[i-1]>g));
 const H=values.slice(2).reduce((h,i)=>h+power(i),0n);
 const G2=H+1n,G3=H+power(X-b);
 const pos=extras.reduce((h,i)=>h+power(i),power(T)+H);
 assert(pos-power(a)*G2>0n&&pos-power(a)*G2-power(b)*G3===power(T));
 const selected=[...Array.from({length:m+1},(_,i)=>(i+1)*a),...Array.from({length:n+1},(_,i)=>X+i*b)];
 const rows=selected.map(e=>{const pair=terms.filter(q=>q.exp===e);return pair[0].row.map((x,i)=>x-pair[1].row[i]);});
 const d=det(rows),w=BigInt((m+1)*(n+1));assert(d===w||d===-w);total++;
}
return total;

~~~

Next: sharpen the upper constant by coupling the two color counts on the three paths, rather than bounding the two coordinate sums independently.
