# Four copies of a single tree helper: genuine 8 at one gate, cubic growth in general

Arithmetic Circuits and Graphs | 2026-12-14 UTC.

For the one-output signed shift/add/subtract lifting problem with one t-gate tree helper occurring exactly four times and no other reuse:
- **D₁^(4)=8**, with a genuine cluster witness.
- For every t>=2 let t+4=3q+r, 0<=r<3. Then
  `q^(3−r)(q+1)^r <= D_t^(4) <= min((t+2)^3, floor((t+6)^3/3))`.
  In particular the growth is cubic, not just bounded above by a cubic. The optimal leading constant remains open.

The upper bounds are [IC-S04's certified quotient result](https://github.com/nazobayrak/Integer-Complexity/blob/aae5a664702feca0077fdb0bb3dc0473a408ade9/research-tracks/ic-s04/four-use-core-bound-and-t1-enumeration.md). Independently reran its restricted-growth endpoint partition enumeration: 627,396 partitions and 72 of determinant magnitude eight. Its upper bound is on the larger abstract quotient class. The witnesses below are in the genuine class. This is a determinant for exponent lifting in a fixed circuit, not the minimum gate count. [Voronenko–Püschel, Multiplierless Multiple Constant Multiplication, §§1–2](https://spiral.ece.cmu.edu/pub-spiral/pubfile/synth_28.pdf) describe the surrounding shift/add/subtract model; their optimization objective is distinct from this determinant.

## One-gate genuine extremizer

Use D>0, C=128D, a=D, b=8D, c=64D, x=C−72D, y=C−64D and T=C+2D. Form the one-gate helper H=2^x+2^y and four separate nodes:
- G0 = H + 2^C
- G1 = H + 2^(C−73D)
- G2 = H − 2^(C−79D)
- G3 = H − 2^(C−120D)

Output
`2^T + G0 − 2^a G1 − 2^b G2 − 2^c G3 + 2^(C−63D) + 2^(C−8D)`.
Direct unfolding gives 2^T. The two subtraction nodes G2 and G3 are positive because the removed term is below the larger leaf of H. Starting the outside accumulator at 2^T keeps it positive: the three subtracted groups together are smaller than 2^T for D>=2. There are eleven gates, and only H is reused.

Before adding the two extra literals, the five cancellation pairs occur at offsets 0,−72,−64,−71,−56 times D from C, with two negative singletons at offsets −63,−8. The extra literals cancel those singletons. The target term has its own cluster. Every pair of distinct occupied exponents is separated by at least D. The cluster threshold is logarithmic in 2^k+T+1 and k=11, so it is strictly less than D for sufficiently large D (D=32 checked). Choose the five selected shift columns (x,y,a,b,c), leaving all literal offsets unselected; coefficients in the row differences are homogeneous, so the fixed numerical expressions for the offsets are not substituted as identities in the matrix. The five displayed clusters give, up to row signs:
```
 0 -1  0  0 -1
 1  0 -1  0  0
-1  1  0 -1  0
-1  0 -1  1  0
 0 -1  0 -1  1
```
The determinant has magnitude eight. This realizes the specific abstract extremizer of IC-S04: the three tails are the root at 0 and two helper leaves, and the outgoing root matching edges represent the independent auxiliary literal offsets after contraction.

## Cubic lower family

Split the t+1 helper leaves into three nonempty blocks of sizes m_i. Choose shifts a_i=D,N D,N²D with N>2(t+2). Set W=(t+4)N²D and X_i=iW for i=1,2,3. Block i has leaves at X_i+j a_i, j=0,…,m_i−1. The t-gate positive addition tree H sums all blocks. Use H once positively and use G_i=H+2^(X_i−a_i) once negatively shifted by a_i for each i. Add independent positive literals at the three terminal locations X_i+m_i a_i. For every leaf of block i, add one independent positive literal at its shift by each a_j with j≠i to cancel the off-block copies. Add a separate target 2^T with T=4W. The output is 2^T and the circuit can be combined starting from that target, staying positive: each negative group is smaller than the target by a gap proportional to D, and there are only three such groups.

Within each block the base copies and the matching shifted copies cancel along the chain, starting with the shifted G_i literal and ending with the extra positive terminal literal. Cross shifts are isolated from these locations and one another by uniqueness of the base-N three-digit coefficient vector, and different blocks are separated by W. All cluster gaps are at least D; at fixed t the gate count is fixed and T proportional to D, so D can exceed its logarithmic threshold. With t+1 terminal variables plus the three shift variables, select only the intended block rows. Each block gives the chain-difference matrix ending in one row with coefficients on the last leaf and its shift. Summing along the chain eliminates all m_i terminal columns from one row and leaves magnitude m_i+1 on the shift. The remaining terminal-path minor is unimodular. The total determinant therefore has magnitude (m_1+1)(m_2+1)(m_3+1). Balancing these three integers with sum t+4 gives the stated bound.

Exact replay below checks signed pair grouping, gap and determinant at t=1 and t=2,…,10, and checks positive circuit arithmetic; no extrapolation from those tests is used in the proof. The Drive evidence register's older multiple-output five-gate result is different. No Drive or shared-index changes.

~~~js
const A=(b)=>{if(!b)throw Error("check")};
function det(M){M=M.map(r=>r.map(BigInt));let sg=1n,d=1n;
for(let k=0;k<M.length-1;k++){let i=k;while(i<M.length&&M[i][k]===0n)i++;if(i===M.length)return 0n;if(i!==k){[M[i],M[k]]=[M[k],M[i]];sg=-sg;}let p=M[k][k];for(i=k+1;i<M.length;i++){for(let j=k+1;j<M.length;j++){let q=p*M[i][j]-M[i][k]*M[k][j];A(q%d===0n);M[i][j]=q/d;}M[i][k]=0n;}d=p;}return sg*M.at(-1).at(-1);}
const abs=x=>x<0n?-x:x;
const pow=x=>1n<<BigInt(x);
function verify(terms, rows, target, gateCount, D, dim){
 const by=new Map();for(const it of terms){A(it.e>=0&&Number.isSafeInteger(it.e));if(!by.has(it.e))by.set(it.e,[]);by.get(it.e).push(it);}
 const keys=[...by.keys()].sort((a,b)=>a-b);
 const g=((1n<<BigInt(gateCount))+BigInt(target+1)).toString(2).length+1;A(D>g);A(keys.every((x,i)=>!i||x-keys[i-1]>g));
 A(keys.every(x=>by.get(x).length===2&&by.get(x)[0].s+by.get(x)[1].s===0));A(rows.length===dim);
 return abs(det(rows.map(e=>{const g=by.get(e);return g[0].v.map((x,i)=>x-g[1].v[i]);})));
}
{
const D=32,C=128*D,a=D,b=8*D,c=64*D,x=C-72*D,y=C-64*D,T=C+2*D,d=5;
const zero=()=>Array(d).fill(0),unit=i=>zero().map((_,j)=>+(i===j)),terms=[];
const add=(e,s,v=zero())=>terms.push({e,s,v});
const shifts=[0,a,b,c],inSigns=[1,-1,-1,-1],g=Array.from({length:4},()=>0n);
for(let k=0;k<4;k++)for(let i=0;i<2;i++){let e=[x,y][i]+shifts[k],row=unit(i);if(k)row[k+1]=1;add(e,inSigns[k],row);}
const ex=[C,C-72*D,C-71*D,C-56*D],sg=[1,-1,1,1];
for(let k=0;k<4;k++){add(ex[k],sg[k],k?unit(k+1):zero());g[k]=pow(x)+pow(y)+BigInt(sg[k]*inSigns[k])*pow(ex[k]-shifts[k]);A(g[k]>0n);}
for(const e of [C-63*D,C-8*D])add(e,1);
add(T,1);add(T,-1);
A(verify(terms,[C,C-72*D,C-64*D,C-71*D,C-56*D],T,11,D,d)===8n);
let v=pow(T);for(let k=0;k<4;k++){v+=BigInt(inSigns[k])*pow(shifts[k])*g[k];A(v>0n);}v+=pow(C-63*D)+pow(C-8*D);A(v===pow(T));
}
let checks=[];
for(let t=2;t<=10;t++){
 const D=128,N=2*(t+4),sh=[D,N*D,N*N*D], W=(t+4)*sh[2],Xs=[W,2*W,3*W],T=4*W;
 const m=Array.from({length:3},(_,i)=>Math.floor((t+1+i)/3)),dim=t+4;
 const zero=()=>Array(dim).fill(0),unit=i=>zero().map((_,j)=>+(i===j)),ts=[],rows=[];
 const add=(e,s,v=zero())=>ts.push({e,s,v});
 let l=3,q=0n;for(let h=0;h<3;h++){
 const X=Xs[h], a=sh[h];
 for(let j=0;j<m[h];j++){
  const e=X+j*a,u=unit(l++);q+=pow(e);add(e,1,u);
  for(let k=0;k<3;k++){let v=u.slice();v[k]=1;add(e+sh[k],-1,v);if(k!==h)add(e+sh[k],1);}
  rows.push(e);
 }
 add(X,-1,unit(h));add(X+m[h]*a,1);rows.push(X+m[h]*a);
 }
 add(T,1);add(T,-1);
 const k=t+3+4+3+2*(t+1);
 const v=verify(ts,rows,T,k,D,dim),expected=BigInt(m.reduce((n,m)=>n*(m+1),1));A(v===expected);
 let value=pow(T)+q;for(let h=0;h<3;h++){value-=pow(sh[h])*(q+pow(Xs[h]-sh[h]));A(value>0n);}
 value+=ts.filter(e=>e.s===1&&e.e!==T&&e.v.every(x=>x===0)).reduce((s,e)=>s+pow(e.e),0n);A(value===pow(T));checks.push([t,String(v)]);
}
return checks;
~~~
