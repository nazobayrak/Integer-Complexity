# IC S66 — Smith torsion and modular tensor wire cost

Sources: OpenAI math preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex blob 0a77d073455e0aad605714aed0fc009598b633a6 (abstract, exact wire/cut rank model); shared-circuits/four-copy-grounded-k4-minus-one-odd-2026-12-14.md blob 21da04bc84442423e730739b5786bf957cd30c1a (cycle matrix and Smith reduction). No transfer of robust approximation theorem asserted.

For integral A with d columns, define the finite indicator T(x,y)=[Ax=y mod q], with one index per input and output coordinate. The grouped input/output flattening has standard basis columns, so over any field its rank is |im(A mod q)|. For nonzero Smith factors s_i, a_i=v_p(s_i), L(k)=log_p rank at q=p^k equals sum_i max(k-a_i,0), by invertibility of unimodular transformations modulo q. L(0)=0. Its first difference counts a_i<k. Thus v_p(s_r)=min{k>=1: difference=r}-1, where r is rational rank (also eventual slope). All prime profiles recover all nonzero factors by sorting valuations and multiplying. A finite set of primes needs independent coverage of the determinant or maximal determinantal divisor.

At n=1 the source cycle rows and complementary ports give W=[[1,1,1],[-2,-1,4],[2,-4,1]], det=35; entries include 1 and the upper-left 2x2 minor is 1, so SNF=(1,1,35). Controls B=diag(1,1,5), C=diag(1,1,25). Exhaustive modular image counts, in order q=5,25,7,49: W=(25,3125,49,16807), B=(25,3125,343,117649), C=(25,625,343,117649). Kernel counts respectively (5,5,7,7), (5,5,1,1), (5,25,1,1).

Homogeneous indicator S_A(x)=[Ax=0] loses torsion under cut ranks: for B,C it is e0 tensor e0 tensor sum_{sz=0} e_z, s=5 or 25. Nonzero pure tensors, all cuts rank one, locally linearly equivalent at every modulus, exact wire cost zero. Support counts still recover torsion: log_p |ker A|=(d-r)k+sum min(k,a_i). Affine RHS may have empty fiber; retain all RHS or homogeneous kernel instead. A fixed coprime modulus cannot see determinant torsion.

Place all inputs at P and outputs at Q distance ell, permitting arbitrary grouped linear maps. Exact single wire-product restriction cost equals ell log2 |im A|: crossing rank bounds capacity below, and one wire labeled by z in im A realizes sum_z (sum_{Ax=z} e_x) tensor e_z. This is a grouped two-site statement, not a separated-port theorem, not a sum-of-unrestricted-products cost bound, and not a robust approximation result. For the source family with SNF=(1,1,D), D=16n^3+16n^2+3n, this cost is ell log2(p)(3k-min(k,v_p(D))). Unit pivots in full matrix add known linear rank terms; no need to equate reduced and full separated-port tensor costs. Torsion is a capacity deficit, not a wire price or leaf count.

## Exact replay (Node)
```js
const assert=require('node:assert/strict');
const cyc=[[1,-1,0,1,0,0],[1,0,-1,0,1,0],[0,1,-1,0,0,1]];
const ports=[[2,3],[3,1],[1,2],[0,3],[2,0],[0,1]];
const W=cyc.map(c=>[0,1,2].map(j=>c.reduce((s,v,i)=>s+v*[1,1,1,1,2,2][i]*((ports[i][0]===j)-(ports[i][1]===j)),0)));
assert.deepEqual(W,[[1,1,1],[-2,-1,4],[2,-4,1]]);
const matrices=[W,[[1,0,0],[0,1,0],[0,0,5]],[[1,0,0],[0,1,0],[0,0,25]]];
const expected=[[[25,5],[3125,5],[49,7],[16807,7]],[[25,5],[3125,5],[343,1],[117649,1]],[[25,5],[625,25],[343,1],[117649,1]]];
for(const [i,A] of matrices.entries())for(const [j,q] of [5,25,7,49].entries()){
 let S=new Set(),K=0;
 for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++){
 let v=A.map(r=>((r[0]*x+r[1]*y+r[2]*z)%q+q)%q);
 S.add(v.join());if(v.every(t=>!t))K++;
 }
 assert.deepEqual([S.size,K],expected[i][j]);assert.equal(S.size*K,q**3);
}
```
The enumeration was executed in JS during S66; the assertions package it for replay. The full source family witness was not independently replayed; the n=1 matrix was reconstructed and checked. No ordinary integer complexity conclusion.
