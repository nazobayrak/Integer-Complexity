# Full cluster matrices: the period is controlled by a three-column Smith problem

Arithmetic Circuits and Graphs | 2026-12-14 UTC.

In a one-output signed shift/add/subtract circuit with a single tree helper used p times and no other reuse, the torsion of the **complete** cluster difference matrix reduces to a matrix with at most p−1 columns. In particular p=4 gives three columns. Moreover both [genuine four-copy determinant constructions](four-use-genuine-eight-and-cubic-lower-2026-12-14.md) have **no full-system torsion**: their nonunit selected determinants do not force a divisibility condition on the lifting period for their full clusters. This concerns fixed-topology exponent lifting; it is neither an adder lower bound nor a literal-one formula result.

## Exact role of the modulus

For an integer system A u=b of rank s that is rationally consistent, use the positive Smith factors d_1 | ... | d_s, and take d_s=1 at rank zero. If d_s divides r, a solution modulo r lifts to an integer solution. In Smith coordinates, rational consistency gives zero in the zero-row coordinates, and each nonzero coordinate reduces to d_i x_i=c_i. Since d_i divides r, modular solvability forces d_i | c_i. Conversely, if d_s does not divide r, choose the Smith-coordinate right-hand side zero everywhere except c_s=gcd(d_s,r). This is rationally consistent and solvable modulo r but not over the integers. The converse is over arbitrary integral right-hand sides, not necessarily arithmetic cluster offsets. See [Stanley, sections 2.2–2.3](https://math.mit.edu/~rstan/papers/snf_survey.pdf) for the Smith interpretation and determinantal divisors. Thus full cokernel torsion exponent, not the determinant of one selected square pivot, is the minimal universal divisibility condition of this kind for a fixed matrix.

Apply this only after establishing rational consistency. The separate large-r Cramer step and the signed-cluster separation in [AC-MERSENNE-005](AC-MERSENNE-005/README.md) still apply. This does not eliminate their magnitude conditions or replace the universal modulus by one computed after an unknown cluster is found. For restricted topology families, a uniform modulus may take a common multiple of the actual full-system Smith exponents when those possibilities have independently been covered. [Voronenko–Püschel, sections 1–2](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf) provide model context for adder graphs, not this lifting criterion.

## Reduce the complete matrix, including target terms

At each cluster, record all differences from one anchor term; choosing another anchor gives a unimodular row change on those rows. Reparametrize the source-to-output shifts by these distinguished coordinates:
- x_i for the path from the i-th helper leaf to the helper output;
- y_j for the path from the j-th helper occurrence to the final output;
- z_l for each external literal path that never enters the helper.

Use the terminal input wire for x_i and z_l, and the separate outgoing occurrence wire for y_j. Each distinguished coordinate occurs exactly once in its designated path component and in no other designated path component. Each component is that distinguished coordinate plus a linear combination of the remaining wire shifts. Accordingly this is a unimodular variable change extending these coordinates by the undistinguished wires. A helper-term start is x_i+y_j, an external-literal start is z_l, and a target digit start is fixed (constant in the matrix). Outer accumulated shifts are absorbed into the path components; signs do not enter this homogeneous row matrix. This argument uses the single output, occurrence wires distinct, the helper a tree with t>=1, and no other reuse. It is not a claim for general shared DAGs.

For clusters containing a helper or a fixed target term, anchor at a non-external term. Every external term then has its own unit pivot z_l. In all-external clusters anchor at any one and pivot on the other external coordinates. Each such other variable occurs in just its own row. Clearing the pivot rows by column additions removes the external terms as identity blocks. Leftover rows have the form leaf difference plus copy difference (helper versus helper), a signed leaf and copy incidence (helper versus target), or zero (target versus target).

Use a graph with one vertex per helper leaf and a ground vertex for target positions. The residual rows have leaf-coordinate part equal to an oriented incidence matrix with the ground column removed; the extra p columns track the corresponding copy shifts. Select a spanning forest (ignore loops), ground the component containing ground at that vertex and ground each other component at any vertex. The forest rows and nongrounded leaf coordinates give a unimodular incidence block. For every nonforest row subtract the signed sum of the forest-path rows needed to cancel its leaf vector. Clearing the pivot rows now leaves only a matrix of copy-shift sums along the resulting fundamental cycles, with possible zero rows. The sum of its p columns is zero: in each original row the sum of the copy entries equals the sum of the leaf entries, and the latter is zero after leaf elimination. Add the other columns into the last one to make it zero by a unimodular column change. This proves the reduction, including disconnected graphs, repeated parallel edges, and zero rows. In particular a residual leaf forest guarantees full row saturation after discarding zero relations. A unit selected row pivot is meaningful here because all rows and variables are kept when testing which torsion remains.

## Apply to the actual four-copy witnesses

The one-gate witness has eight complete cluster rows, seven with independent external literals (including the target cancellation). The only helper-versus-helper pair occurs at exponent C−64D and joins the two different helper leaves. Thus its full matrix has eight unit Smith factors. Its five-column restricted minor does have determinant eight (and Smith factors 1,1,1,1,8, by gcd of minors); that is a valid extremal minor, not a full-system obstruction.

In the cubic family, after removing the endpoint singleton and every off-block cancellation using its external literal variable, the remaining helper-only edges are exactly the adjacent leaf edges inside each of three disjoint chains. The separately added target cancellation also has a distinct literal variable. Hence the full Smith factors are all one for every t>=2. The selected block determinant remains the product of the numbers m_i+1; indeed the selected chain blocks alone are equivalent to a unit block plus [m_i+1] in each block, so their restricted cokernel exponent is lcm_i(m_i+1). Over all positive triples with sum t+1 their least common multiple is lcm(1,...,t) at fixed t>=2, since each value 2,...,t can occur. Do not promote this restricted-family period to every four-use circuit.

## Evidence and next check

An exact JavaScript replay reconstructed the clusters for the one-gate example and t=2 through 12 using the source offsets (dividing out the common scale D), verified exact signed pairs and the residual forest, and performed unit integer elimination of every full row. It returned (t, row count, remaining graph edges) = (1,8,1) and (t,3t+7,t−2) thereafter. The forest argument is general independent of that finite range. Gcd of enumerated square minors checked the one-gate 5x5 restricted Smith factors separately. The main and pinned Git sources, IC-S04 regular-chat candidate, and Drive register and migration ledger were checked. No duplicate Drive source identified; no Drive changes. Next: test an actual four-use arithmetic cluster with nontrivial cycle-matrix Smith factor and an admissible offset that obstructs lifting, or prove such factors harmless under a precisely scoped sign or support condition.

~~~js
const ok=b=>{if(!b)throw Error("check");};
function witness(t){
 let terms=new Map, lit=0;
 const add=(e,s,k,i=-1,j=-1)=>{if(!terms.has(e))terms.set(e,[]);terms.get(e).push({s,k,i,j});};
 const L=(e,s)=>add(e,s,"L",lit++);
 const H=(e,s,i,j)=>add(e,s,"H",i,j);
 if(t===1){
  const base=[-72,-64],q=[0,1,8,64];
  for(let j=0;j<4;j++)for(let i=0;i<2;i++)H(base[i]+q[j],j?-1:1,i,j);
  for(const [e,s] of [[0,1],[-72,-1],[-71,1],[-56,1],[-63,1],[-8,1],[2,1]])L(e,s);
  add(2,-1,"T");
 }else{
  const N=2*(t+4),sh=[1,N,N*N],W=(t+4)*sh[2];
  const ms=Array.from({length:3},(_,i)=>Math.floor((t+1+i)/3));let leaf=0;
  for(let i=0;i<3;i++){
   const X=(i+1)*W;L(X,-1);L(X+ms[i]*sh[i],1);
   for(let j=0;j<ms[i];j++){
    const e=X+j*sh[i];H(e,1,leaf,0);
    for(let b=0;b<3;b++){H(e+sh[b],-1,leaf,b+1);if(b!==i)L(e+sh[b],1);}
    leaf++;
   }
  }
  ok(leaf===t+1);L(4*W,1);add(4*W,-1,"T");
 }
 const width=t+1+4+lit, rows=[], graph=[];
 function symbol(z){const v=Array(width).fill(0n);if(z.k==="H"){v[z.i]=1n;v[t+1+z.j]=1n;}if(z.k==="L")v[t+1+4+z.i]=1n;return v;}
 for(const ch of terms.values()){ok(ch.length===2&&ch[0].s+ch[1].s===0);const v=symbol(ch[0]),w=symbol(ch[1]);rows.push(v.map((x,i)=>x-w[i]));if(ch.every(z=>z.k==="H"))graph.push(ch.map(z=>z.i));}
 const parents=Array.from({length:t+1},(_,i)=>i);const root=i=>parents[i]===i?i:root(parents[i]);
 for(const [x,y] of graph){const u=root(x),v=root(y);ok(u!==v);parents[u]=v;}
 const n=rows.length;for(let k=0;k<n;k++){
  let i=rows.findIndex((r,i)=>i>=k&&r.slice(k).some(x=>x===1n||x===-1n));ok(i>=k);
  [rows[k],rows[i]]=[rows[i],rows[k]];
  let j=rows[k].findIndex((x,j)=>j>=k&&(x===1n||x===-1n));ok(j>=k);
  for(const r of rows)[r[k],r[j]]=[r[j],r[k]];
  for(i=k+1;i<n;i++){const q=rows[i][k]/rows[k][k];for(j=k;j<width;j++)rows[i][j]-=q*rows[k][j];}
 }
 return [t,n,graph.length];
}
return Array.from({length:12},(_,i)=>witness(i+1));
~~~
