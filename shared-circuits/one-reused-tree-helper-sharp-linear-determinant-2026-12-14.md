# Reuse exactly twice: sharp linear determinant bound for a tree helper

Arithmetic Circuits and Graphs | 2026-12-14 UTC.

**Theorem.** In the fixed dyadic topology of one output, suppose exactly one intermediate is reused twice and its computation is a t-gate tree (t≥1); all other intermediate nodes have one use. In the signed path-difference model of [AC-MERSENNE-005](AC-MERSENNE-005/README.md), every square minor has determinant of magnitude at most **t+2**. The bound is attained by genuine cancellation-cluster rows for every t. This extends the [sharp one-gate result](one-helper-sharp-determinant-three-2026-12-14.md), and replaces the earlier general upper bound 4^t for this class. For two helper gates, the sharp bound is four, not sixteen.

## Upper bound

Take a nonsingular square minor M of order m. Let h of its selected columns belong to input wires in the duplicated helper tree. When h=0 the unfolded network matrix is totally unimodular. Otherwise unfold both helper copies, retain both variables in each of the h selected pairs and one variable for each selected ordinary wire, and contract all unselected edges. This yields m+h edges and m+h+1 vertices. Keep the m original path-difference rows and adjoin h equalities of paired edge variables. Changing one variable of each pair to its difference from the other identifies the common variable in the original rows; the extra equations have an identity block on differences. Consequently this extended square matrix has the same determinant magnitude as M.

Use vertex potentials with a reference at zero, a unimodular change from edge coordinates in a tree. The m original rows are differences between endpoint potentials (a fixed target uses the dummy root as zero-vector endpoint). Since the extended matrix is nonsingular, these m rows form a forest on the m+h+1 vertices. Eliminating them contracts that forest to h+1 potential components. These reductions need only integer operations of determinant ±1.

After unselected helper edges have been contracted, there are h+1 matching vertices in each copy. For each matching vertex v define q_v=p(v_1)−p(v_2), using the two component potentials after the forest elimination. The h remaining rows are the differences q_child−q_parent for edges of the contracted helper tree. Integral tree summation changes them to q_v−q_root for v≠root, again unimodular. Interpret q_v as a directed incidence row for an edge between the components containing v_1 and v_2. Loops and parallel edges are allowed. Append one all-ones column to the h+1 incidence rows for q_v (omit the reference potential column). Subtract the root row from all others, then expand on the final column; the determinant equals that of M up to sign.

The resulting square incidence-plus-ones matrix can be nonsingular only if its multigraph is connected: if there are c>1 components, the incidence part has rank at most h+1−c and adding one column cannot restore full rank. A connected multigraph on h+1 vertices with h+1 edges is unicyclic. Choose a spanning tree. Its reduced incidence minor is ±1. The surplus edge's signed incidence row is the signed sum along its tree path, so eliminate that row using the tree rows. The only remaining entry in the surplus row is a signed sum of ones along the unique cycle, giving determinant magnitude at most the cycle length, hence at most h+1. For a loop the bound is one.

Finally a contracted helper vertex must contain either its original root or an original source leaf. Otherwise neither copy at that vertex is eligible as a path-row endpoint: it is internal to the helper and cannot include any exterior region of the unfolded tree. Its two occurrences thus remain **distinct isolated vertices in the original-row forest**, and in the matching-edge multigraph their only incident edge joins one to the other. The original dummy root is outside these two forest components, contradicting connectedness of the multigraph. So all h+1 vertices of the contracted helper tree are exposed to its root or one of its t+1 leaves. Different contracted vertices contain disjoint sets of original vertices, hence h+1≤t+2. This proves the bound.

## Sharpness in genuine clusters

Let l=t+1, choose a positive integer D sufficiently large for the gaps below, and make a t-gate binary sum tree H with source terms 2^D,2^(2D),…,2^(lD). Each of the l terminal wires has its own shift x_i=iD; all internal helper shifts are zero. Use four more gates:
```
G1 = H+2^((l+1)D)
G2 = H+1
K  = 2^((l+2)D)+2^D G2
N  = K−G1
```
Only H is reused. Every intermediate is nonzero and N=2^((l+2)D)>0. Let b=D denote the shift of G2 into K. Select variables b,x_1,…,x_l. The source terms cancel in pairs at positions D,2D,…,(l+1)D, and the remaining term cancels against the target at (l+2)D. Choose D larger than the cluster threshold g from AC-MERSENNE-005; such D exists because target bit length grows linearly with D and g only logarithmically for fixed t. The first l+1 pair differences in the selected variables are
```
b−x_1, b+x_1−x_2, …, b+x_(l−1)−x_l, b+x_l.
```
Their sum is (l+1)b. Replace the first row by the sum and expand in column b. The remaining x block is triangular with diagonal ±1, so the determinant has magnitude l+1=t+2. The target is itself a free shift; this example establishes sharpness **for lifting matrices of fixed topologies**, not a minimum adder count for that target. No negative shifts or zero intermediate gates are necessary.

## Consequence and independent checks

For this class use D_det=t+2 in the Mersenne lifting proof. It is sufficient for r to be a multiple of lcm(1,…,t+2) with the other strict numerical inequalities adjusted using that D_det. For t=2 the divisibility requirement is a multiple of 12 rather than lcm(1,…,16)=720720 (not a claim that this is the minimum possible period). This concerns one output with one helper used exactly twice and a tree inside the helper; it does not bound a general shared circuit. The proof is separate from adder-graph synthesis as modeled by [Voronenko and Püschel](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf), and is not a tree leaf-count result.

Executed the following JavaScript with exact integer determinants and circuits on the 12 generated examples t=1,…,12. It checks the ordinary-line cluster gap and witness; the general bound uses the forest argument, not finite enumeration.

~~~js

const assert = (p)=>{if(!p)throw Error("failed");};
function det(A){
 A=A.map(x=>x.map(BigInt));let s=1n,p=1n,n=A.length;
 for(let k=0;k<n-1;k++){
  let i=k;while(i<n&&A[i][k]===0n)i++;if(i===n)return 0n;
  if(i!==k){[A[i],A[k]]=[A[k],A[i]];s=-s;}
  const z=A[k][k];for(let r=k+1;r<n;r++)for(let c=k+1;c<n;c++){
   const u=A[r][c]*z-A[r][k]*A[k][c];assert(u%p===0n);A[r][c]=u/p;
  }
  for(let r=k+1;r<n;r++)A[r][k]=0n;p=z;
 }
 return s*A[n-1][n-1];
}
for(let t=1;t<=12;t++){
 const l=t+1,k=t+4,D=80,ell=(l+2)*D+1,L=2**k+ell,g=L.toString(2).length+1;
 assert(D>g);
 const unit=i=>Array.from({length:l+1},(_,j)=>Number(j===i));
 const plus=[],minus=[];
 for(let i=1;i<=l;i++){
   const s=unit(i);minus.push([i*D,s]);const r=s.slice();r[0]=1;plus.push([(i+1)*D,r]);
 }
 plus.push([D,unit(0)]);minus.push([(l+1)*D,Array(l+1).fill(0)]);
 const rows=[]; for(let i=1;i<=l+1;i++){
   const p=plus.find(x=>x[0]===i*D),q=minus.find(x=>x[0]===i*D);
   assert(p&&q);rows.push(p[1].map((z,j)=>z-q[1][j]));
 }
 const P=x=>1n<<BigInt(x);
 const H=Array.from({length:l},(_,i)=>P((i+1)*D)).reduce((x,y)=>x+y,0n);
 const G1=H+P((l+1)*D),G2=H+1n,K=P((l+2)*D)+P(D)*G2;
 assert(K-G1===P((l+2)*D));
 const d=det(rows);assert(d===BigInt(l+1)||d===-BigInt(l+1));
}

~~~

Compared the prior single-helper proofs, ordinary IC-04C audit, and the related Drive four-output modular obstruction. The latter's gate-count result and replay are not this determinant theorem; no Drive write/removal. Next: if the helper occurs three times, replace the single matching incidence system by the two matching layers, and determine whether a similarly small determinant bound survives.
