# Controlled persistence reconstructs tree topology; repeated labels realize torsion

2026-12-15. Continuation of 8f7a746af123af857e6915ae0a32a0658d850273 (weighted integral persistence and Morse matching), da9ef13f4a3945df8f793e378c2eab76a9d1835c (unweighted Betti recurrence), and 3f43bab74a15a29fab02c70ac2e1eab922000e5a (interaction cograph and dual monomials). General arithmetic trees, not cost optimization or specialized target families. No claim of literature-wide novelty.

## 1. Controlled persistence is a faithful invariant

For the independent-leaf tree T, let B(T,w) be the multiset of positive reduced persistence intervals [a,b) with shifted lower degree k, computed by the previous weighted theorem. Let S be a nonempty subset of named leaves. Define T|S by deleting the other leaves/subtrees and suppressing unary vertices; retain each operation at a vertex with two surviving children. Let A(T) count binary addition nodes. Assign weight 1 to S and a common integer H>|S| to its complement.

Theorem (restriction through weighted persistence): the intervals of B(T,w) born strictly before H are exactly the unit-weight intervals of T|S, with every shifted lower degree increased by A(T)-A(T|S). Endpoints and multiplicities are unchanged. In particular they are all unit-length. This is a statement about the actual reduced persistence module, not equality of the original filtered simplicial complexes or an identification of their face sets.

Proof. In any entirely heavy subtree U, uniform scaling gives its unit-weight barcode multiplied in both endpoints by H. The only interval born below H is [0,H), with shifted degree A(U) and multiplicity one, by the constant z coefficient of the unweighted Betti recurrence. Induct on T for subtrees meeting S. Any positive interval born at or above H in a child cannot contribute a parent interval born below H: at product the starts are a+c and max(b+c,a+d), both at least each child start; at addition the positive interval is the intersection and its start is the maximum. All endpoints of unit-weight bars in T|S are at most |S|, because the whole simplex is present by grade |S|. If both children meet S, apply the weighted interval recursion to the retained unit bars. It is exactly the unit recursion, with degree shifts adding; the root contributes the same addition count in T and T|S. If exactly one child meets S, its retained interval [a,a+1) combines with the heavy [0,H). At product the first interval is [a,a+1), degree shifted by A(U); the second begins at max(a+1,H+a)>=H. At addition the intersection equals [a,a+1), degree shifted by A(U)+1. These are precisely the extra addition counts discarded by suppressing the unary root and removing U. This proves the formula, including cases where one selected leaf survives. For a leaf with weight one the claim is immediate.

Corollary (nonnegative-weight pair reconstruction). For every distinct pair i,j set their weights to 1 and all other weights to 3. Then the total reduced integral Betti rank at grade 1 (threshold q=2) is exactly 1 if their lowest common ancestor is multiplication, and 0 if it is addition. Indeed the restricted two-leaf tree is either product, with intervals [0,1), [1,2), or addition, with only [0,1). The degree shifts do not change total ranks. Thus binomial(n,2) experiments using only weights 1 and 3 recover the interaction graph and hence the original named reduced AC tree by connected-component/complement decomposition. No negative scales, prime-specific numerical assignments, or valuation-distribution sampling needed. Assumes exact access to the Betti rank at one grade under each chosen leaf weight vector; no sample-complexity bound. This distinguishes trees that collide under unweighted Betti polynomials or unconditioned prime-valuation laws.

## 2. General realization when leaf labels can repeat

The independence of leaf occurrences in the previous theorems is essential. Now a finite set of named variables may repeat as leaves, and selecting a variable imposes the same divisibility constraint at every occurrence. This is a different model from selecting independent occurrence leaves, even when their original numeric labels happen to agree.

Let K be any proper finite abstract simplicial complex on a specified ambient set [n], containing the empty face; ghost vertices allowed. Let F_1,...,F_m be its inclusion-maximal faces. Form the positive arithmetic polynomial
 P_K(x)=sum_{j=1}^m product_{i notin F_j} x_i.
Every complement is nonempty because K is proper; complements form an antichain, every coefficient is one. This polynomial has a positive binary +/* formula with repeated variables permitted. Ambient variables not appearing in any term can be ignored by the polynomial; if the model requires each variable to appear, restrict to K without cone vertices (equivalently each variable omitted by at least one facet). The torsion example below satisfies this.

Theorem: for every prime p the nonforcing complex on named variables of P_K is exactly K. If a selected set S meets every complement support, every term is divisible by p, forcing the output. Otherwise S is disjoint from some support A=[n] minus F_j. Assign x_i=1 on A and p elsewhere. This respects all selected divisibility requirements and yields exactly one unit term: every other support has a variable outside A by the antichain condition. Thus P_K=1 mod p. Equivalently nonforcing means S is contained in a facet, exactly membership in K. This explicit witness works at all primes simultaneously as a local construction (labels depend on p). The formula may be large; no efficiency claim.

Therefore all finite proper simplicial complexes arise in this repeated-variable model. In particular every finite-complex torsion phenomenon is possible already at the first prime-divisibility threshold. The earlier torsion-free and wedge theorems cannot extend without additional hypotheses on variable sharing. This is a universality statement, not simply a counterexample to a particular numerical bound.

## 3. Explicit six-variable 2-torsion with at most four occurrences per variable

Use the complex with facets
123,124,135,146,156,236,245,256,345,346.
Its complement-support polynomial can be written as
 x3*x4*(x1+x2)
 + x5*(x2*(x1+x3)+x1*x4)
 + x6*(x1*(x2+x3)+x2*x4+x5*(x3+x4)).
Expansion gives exactly the ten complement triples
456,356,246,235,234,145,136,134,126,125.
The displayed formula uses variable occurrence counts (4,4,4,4,2,1), total 19 leaves. The formula can be parenthesized into binary +/* without changing these counts. No claim that four repetitions or nineteen leaves are globally minimal. A small Pareto search over sum partitions and common-factor extraction found this particular compression, but the explicit polynomial equality is the certificate.

Its nonforcing complex has six vertices, all fifteen edges and ten triangles. To compute integral homology, choose the five edges from vertex 1 as a spanning tree. The cycle lattice of the complete graph is freely generated by the ten fundamental cycles corresponding to edges ij with 2<=i<j<=6. Coordinates of a triangle boundary in that basis are its signed coefficients on those ten non-tree edges. Hence H_1 is the cokernel of the 10-by-10 triangle-boundary coordinate matrix. With the facets in the order above and non-tree edges lexicographically ordered, the determinant is -2 (exact Bareiss replay below). It follows that H_1 is a finite abelian group of order two, hence Z/2; the triangle boundary map is injective, so H_2=0. The graph is connected. This is an exact integral torsion computation, not an inference from differing field Betti numbers. The result holds for every prime p used to define forcing, not just p=2. The complex is the familiar six-vertex triangulation of RP^2, but identification with that surface is not needed for the proof.

## 4. Exact verification

The following Node replay compares the weighted restriction formula against the independently evaluated weighted interval recurrence for all ordered binary shapes and operation labels through six leaves, all nonempty selected subsets. It also checks pair reconstruction against actual LCA operations, expands the compressed repeated-variable formula symbolically by its support list, tests nonforcing by positive integer assignments at p=2,3,5, and computes the determinant over BigInt. Executed core results: 1619 tree configurations, 92279 restriction probes, 22666 pair probes, 189229 compared intervals, 32 faces (including empty) in the torsion complex, 12288 arithmetic evaluations, determinant -2; zero mismatches. The restriction comparison is an interval-calculus regression, not a new independent boundary-matrix computation; the underlying interval theorem was previously independently checked over F2/F3. General statements rest on proofs.

```js
function trees(n){if(n===1)return [{n,op:"x"}];let out=[];for(let k=1;k<n;k++)for(let a of trees(k))for(let b of trees(n-k))for(let op of ["+","*"])out.push({n,op,a,b});return out}
function plus(t){return t.op==="x"?0:plus(t.a)+plus(t.b)+(t.op==="+")}
function restrict(t,s,off=0){if(t.op==="x")return s>>off&1?t:null;let a=restrict(t.a,s,off),b=restrict(t.b,s,off+t.a.n);return !a?b:!b?a:{n:a.n+b.n,op:t.op,a,b}}
function bars(t,w,off=0){if(t.op==="x")return w[off]?[ [0,w[off],0] ]:[];let out=[];for(let [a,b,k] of bars(t.a,w,off))for(let [c,d,l] of bars(t.b,w,off+t.a.n)){if(t.op==="+"){let u=Math.max(a,c),v=Math.min(b,d);if(u<v)out.push([u,v,k+l+1])}else{let m=Math.min(b-a,d-c);out.push([a+c,a+c+m,k+l],[Math.max(b+c,a+d),b+d,k+l+1])}}return out}
function canon(B){return B.map(x=>x.join(",")).sort().join(";")}
function adj(t,i,j,off=0){if(t.op==="x")throw Error("same leaf");let cut=off+t.a.n;if(j<cut)return adj(t.a,i,j,off);if(i>=cut)return adj(t.b,i,j,cut);return t.op==="*"}
let configurations=0,probes=0,pairProbes=0,barsCompared=0;for(let n=1;n<=6;n++)for(let t of trees(n)){configurations++;for(let s=1;s<1<<n;s++){let r=restrict(t,s),H=r.n+1,w=Array.from({length:n},(_,i)=>s>>i&1?1:H);let A=bars(t,w).filter(x=>x[0]<H);let B=bars(r,Array(r.n).fill(1)).map(([a,b,k])=>[a,b,k+plus(t)-plus(r)]);if(canon(A)!==canon(B))throw Error("restriction");barsCompared+=A.length;probes++;if(r.n===2){let i=Math.log2(s&-s),j=Math.log2(s^(s&-s));if(A.some(([a,b])=>a<=1&&1<b)!==adj(t,i,j))throw Error("pair");pairProbes++}}}
const F=["123","124","135","146","156","236","245","256","345","346"].map(s=>[...s].map(Number));
const masks=F.map(v=>v.reduce((s,i)=>s|(1<<(i-1)),0));const mon=masks.map(s=>63^s);
const compressed=["134","234","125","235","145","126","136","246","356","456"].map(s=>[...s].reduce((a,i)=>a|1<<(Number(i)-1),0));
if(mon.slice().sort((a,b)=>a-b).join()!==compressed.sort((a,b)=>a-b).join())throw Error("expansion");
let faces=0,evals=0;for(let s=0;s<64;s++){let target=masks.some(f=>(s&f)===s);for(let p of [2,3,5]){let hasUnit=false;for(let u=0;u<64;u++){let x=Array.from({length:6},(_,j)=>s>>j&1?p:((u>>j&1)?1:p));let v=mon.reduce((a,m)=>a+x.reduce((z,y,j)=>z*((m>>j&1)?y:1),1),0);let [a,b,c,d,e,f]=x;let factored=c*d*(a+b)+e*(b*(a+c)+a*d)+f*(a*(b+c)+b*d+e*(c+d));if(v!==factored)throw Error("formula");if(v%p!==0)hasUnit=true;evals++}if(hasUnit!==target)throw Error("RP2");}faces+=+target}
let E=[];for(let i=2;i<=6;i++)for(let j=i+1;j<=6;j++)E.push([i,j]);let M=E.map(([a,b])=>F.map(([i,j,k])=>Number(a===j&&b===k)-Number(a===i&&b===k)+Number(a===i&&b===j)));
function det(A){A=A.map(r=>r.map(BigInt));let n=A.length,sgn=1n,last=1n;for(let k=0;k<n-1;k++){if(!A[k][k]){let r=A.findIndex((row,i)=>i>k&&row[k]);if(r<0)return 0n;[A[k],A[r]]=[A[r],A[k]];sgn=-sgn}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(p*A[i][j]-A[i][k]*A[k][j])/last;for(let i=k+1;i<n;i++)A[i][k]=0n;last=p}return sgn*A[n-1][n-1]}
if(det(M)!==-2n)throw Error("torsion");console.log({configurations,probes,pairProbes,barsCompared,faces,evals,det:String(det(M))});
```

The extra factored-form arithmetic assertion in the compiled replay was added after the core execution, and independently checked below in the commit turn. Next unresolved: characterize read-twice/read-thrice formulas, find a structural condition weaker than read-once that guarantees torsion-free complexes, and prove or disprove weighted wedge homotopy classification. Full unconditioned zeta rigidity remains open. No previous files or shared indexes modified.
