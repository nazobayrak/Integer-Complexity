# Arithmetic tensor geometry: overlap audit and an exact positive-polynomial envelope

## Scope and sources

This is a comparison and a structural extension, not a claim that the paper proves a new integer-complexity bound. Read [OpenAI's Arithmetic tensor geometry, Theorem “Planar spectral functionals and the two-error bound” and “Lower bound per copy” corollary](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex), its [Euclidean companion](https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026), and the project's [six-two forest](https://github.com/nazobayrak/Integer-Complexity/blob/81903f0084becbf5044e8105f340c4f57fdcd419/arithmetic-trees/608-six-two-exact-spare-exponent-envelope/README.md), [S62](https://github.com/nazobayrak/Integer-Complexity/blob/c8d153a5e3ee45a3c368e56fa363f90f5e7179cf/research-tracks/ic-s62/README.md), and [S63](https://github.com/nazobayrak/Integer-Complexity/blob/59ac417b39afe56c6205de6456f690cf2e4d2a07/research-tracks/ic-s63/README.md).

- **Exact common algebra:** evaluating a multilinear coefficient tensor at the exponent variables is a contraction. Disjoint products are tensor products. The graded residue tensor counts the joint witnesses, and its first occupied budget reproduces the minimum-exponent recurrence. Independent residue projections can accept via different witnesses: the S62 example Q=8524 passes five independent tests, while 864 and 3456 exclude it. Replayed below. This proves no advantage over an equivalent joint-modulus/CRT test. For overlapping moduli the consistent tuples are equivalent to reduction modulo their LCM, not the unrestricted residue product.
- **Closest geometric analogue:** shared-copy K4 lifts really track correlations and the effect of network topology, but their Smith exponent is a lattice denominator invariant of a particular signed reuse model, not the paper's placed-tensor price. Likewise, our growth/residue envelopes and the paper's real-error/dyadic-error controls share a strategy, not a theorem: we bound exact scalar evaluations; the paper bounds reproducing placed shared indices by tensor restrictions with error. Its per-copy wire statement needs a vanishing relative norm error, negligible denominator bits versus congruence bits, and subexponentially many summands.
- **No leaf-cost transfer:** different representations of one scalar can carry different coefficient tensors. Even the canonical identity tensor I_n has geometric price proportional to log n; a literal one has positive leaf cost, while I_1 has zero wire price. A candidate price P(n)=3log_3(n)+lambda*v2(n) for n>=2 with P(1)=1 would have to obey P(a+b)<=P(a)+P(b). The two smallest sums force lambda=2-3log_3(2). At 1+1023=1024 it then demands 20 <= 1+3log_3(1023), contradicted by 1023^3 < 3^19. This rejects that scalar bridge, not state-dependent prices or the preprint.
- **Next test:** compare joint residues and an exact magnitude envelope on the same exponent assignments at one real unresolved placement, and benchmark against an LCM-based baseline. A different tensor encoding alone is not a stronger test. A geometric lower bound on scalar complexity would separately require a representation-independent necessity statement and gate-by-gate leaf-cost accounting.

## Structural extension: nonunit additions and arbitrary nonnegative polynomials

For any finite polynomial P(z)=sum_a c_a z^a with c_a>=0, let z_i=b^(l_i+w_i), b>=2, l_i nonnegative integers, and let the independent exponent increments be nonnegative integers with sum w_i<=E (E>=0 integral). Then

    max P(b^(l+w)) = max_i P(b^(l+E e_i)).

For E=0 the result is immediate; a constant polynomial needs no slots. In the continuous relaxation, P becomes a sum of nonnegative multiples of exp(log(b) a dot w), hence is convex. Every point of the simplex is a convex combination of 0 and the E e_i. Therefore the value is at most the largest vertex value. Monotonicity makes 0 no better, and all other vertices are attainable integer assignments. The maximum is exact in this relaxation. Additional constraints may make it only an upper bound, not a witness. In particular nonlinear linked slots and variable costs need their own feasible-region argument.

If P is multilinear, write L_i=b^l_i. The maximum is exactly

    P(L) + (b^E-1) max_i L_i partial_i P(L).

The last factor is the evaluation of the coefficient tensor slice consisting of terms containing slot i, including its L_i weight. It can be computed without expanding the polynomial, by value and derivative propagation through a +/* expression. This genuine tensor-slice identity is elementary; it is not an application of the OpenAI wire theorem. Example with a nonunit sum: P=x+2y+3xy, b=3, l=(0,0), E=2. Base value 6 and weighted derivatives 4 and 5 give maximum 46 at (x,y)=(1,9). The derivative formula does not apply to nonmultilinear P, but the vertex formula still does.

Applicability: any fixed positive arithmetic shape, including nonunit additions, where every extra exponent costs one common unit of budget and all constraints have been checked or relaxed in the safe direction. It transfers to a fixed ordinary integer-complexity family after exact shape and cost accounting. No new exclusion at trial 608 or at k=141 is claimed.

## Exact replay

This compares all 480 polynomial/base/budget cases to exhaustive exponent allocation, 240 also to the multilinear formula; and independently reproduces the S62 collision and S63 integer inequality. Copy the code into Node.js. The final return is inside a function so it runs unchanged in Node or a JS isolate.

```js
console.log((()=>{
const assert = (x) => { if (!x) throw Error("mismatch"); };
const max = (a) => a.reduce((x,y)=>x>y?x:y);
let cases=0, multid=0;
for(let s=0;s<24;s++) for(const b of [2n,3n]) for(let E=0;E<=9;E++){
  const L=[s%2,(s>>1)%2,(s>>2)%2];
  const terms=[[1+s%5,0,0,0],[1+s%3,1,0,0],[2,0,1,0],
    [1+(s>>2)%5,0,0,1],[3,1,1,0],[5,0,1,1],[2,s<12?1:2,0,1]];
  const p=(w)=>terms.reduce((a,[c,...d])=>a+BigInt(c)*b**BigInt(d.reduce((t,x,i)=>t+x*(L[i]+w[i]),0)),0n);
  const vals=[];
  for(let i=0;i<=E;i++)for(let j=0;j<=E-i;j++)for(let k=0;k<=E-i-j;k++) vals.push(p([i,j,k]));
  const v=max([p([E,0,0]),p([0,E,0]),p([0,0,E])]);
  assert(v===max(vals)); cases++;
  if(s<12){
    const z=p([0,0,0]);
    const scores=[[1,0,0],[0,1,0],[0,0,1]].map(e=>(p(e)-z)/(b-1n));
    assert(v===z+(b**BigInt(E)-1n)*max(scores)); multid++;
  }
}
const hits={}; const q=8524n; const mlist=[27n,64n,125n,128n,243n,864n,3456n];
for(const m of mlist){
  hits[m]=[];
  for(let i=4;i<=7;i++)for(let j=0;j<=7-i;j++)
    if(((1n+3n**BigInt(i))*(1n+47n*3n**BigInt(j))-q)%m===0n)hits[m].push([i,j]);
}
assert(mlist.every((m,i)=>Boolean(hits[m].length)===(i<5)));
assert(1023n**3n<3n**19n);
return {cases,multilinear:multid,hits};

})());
```
