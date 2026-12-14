# Alternating theta vertices lift to genuine clusters
Pinned input: shared-circuits/three-copy-determinant-hexagon-2026-12-14.md at addd8f2e86d9b95ad7157b12ea0c8678671dc99d. Also uses its quadratic-order predecessor and AC-MERSENNE-005 cluster definition.

## Theorem
For positive integers p,q,r with p+q+r=t+3, t>=1, a genuine one-output fixed topology with exactly one t-gate tree helper used three times has a cancellation-cluster minor of determinant magnitude pq+pr+qr. Thus floor((t+3)^2/3)<=D_t<=floor((2t+7)^2/12), and D_t/t^2 tends to 1/3. No minimum-adder or formula-leaf claim.

## Abstract graph
Orient three A-to-B paths: P1 has 2p edges alternating forward red and backward blue; P2 has q forward blue edges; P3 has r backward red edges. Attach outgoing red bridges at internal P2 vertices and outgoing blue bridges at internal P3 vertices, each to a distinct new leaf. Every tail has one edge of each color or none, including A and B. There are n=p+q+r-1 edges of each color, 2n-1 vertices, and cycle rank two. Signed color vectors are (p,-p),(0,q),(-r,0). The two path differences form an integral cycle basis, determinant pq+pr+qr. Hexagon coordinates are (0,2p),(q,-q),(-r,-r), exactly alternating normalized vertices. The root pair is the two outgoing edges at A, one on each of P1,P2. Deleting these leaves a tree. This permits independent external literal offsets at the root occurrences, whereas imposing a single translation on every matching edge would force both copy shifts zero by nonsingularity.

## Genuine lift
Choose b=D, a=(2(p+q+r)+3)D, C=(p+q+2)a. Coordinates below are exponent offsets relative to C. A=ra, B=0; define T_j=j(b-a) (0<=j<p), Q_j=-jb (1<=j<q), R_j=ja (1<=j<r). These are the p+q+r-2 helper leaves, with signs (-1)^j on T_j and + on Q,R. T0=B. H is their signed sum of powers of two (add C to every exponent), using t gates. Copy signs +,-,- and outgoing shifts 0,a,b.

Let U_j=jb-(j-1)a, 1<=j<=p; V=-(q-1)b. Use three distinct gates G1=H+2^(C+ra), G2=H-(-1)^(p-1)2^(C+U_p-a), G3=H+2^(C+V-b). Combine G1-2^a G2-2^b G3, plus external cancellation terms for singleton positions and a high target 2^T. Each singleton gets exactly one opposite-sign external literal. Compute the output starting from 2^T and adding the signed groups and extras in sequence, taking T sufficiently high to keep accumulator positive. Only H reused. All exponents nonnegative with chosen C. H can be built by starting from its largest leaf (positive) and successively adding remaining signed leaves; all partial sums positive as exponents distinct. G2 positive: its external exponent is below C by at least D, while H>=2^C minus the sum of smaller negative terms, which is >2^(C-D) for D>=2. G1,G3 positive.

Pair list before singleton extras (all positions relative to C):
- U_j, j<p: red copy of T_j and blue copy of T_(j-1), opposite signs by alternating leaf signs.
- U_p: blue copy of T_(p-1) and G2 literal output sign (-1)^(p-1).
- Q_j, 0<=j<q-1, with Q0=B: base leaf Q_j and blue copy of Q_(j+1); Q_(q-1)=V pairs with G3 literal (also works q=1).
- R_j, 1<=j<r: base R_j and red copy of R_(j-1), with R0=B; A=ra pairs red copy of R_(r-1) with G1 literal.
Singletons: T_j for 1<=j<p, a-jb for 1<=j<q (red copies Q_j), ja+b for 1<=j<r (blue copies R_j). Their opposite literals are added outside the helper gates. There are p+q+r pair positions before extras and p+q+r-3 singleton positions. Distinctness follows from distinct coefficient pairs in (a,b): T=(-j,j), Q=(0,-j), R=(j,0), U=(1-j,j), A=(r,0), singleton bridge positions (1,-j),(j,1). B is shared only as stipulated; the chosen a/b exceeds the full range of second coefficients so distinct coefficient pairs give distinct exponents, separated by at least D. For fixed p,q,r gate count fixed and T linear in D, so D>g=bit_length(2^k+T+1)+1 is possible. Target forms its own pair. Thus these are genuine ordinary-line cancellation clusters, not just valid path rows.

Select all leaf shift columns and outgoing a,b columns. Contract unselected wires. G1,G2,G3 literal endpoints become helper-root occurrences because their literal input shifts are unselected. Pair rows identify exactly the vertex pairs listed above; singleton rows and target row are not selected. Unfolded matching edges are precisely red/blue translations from each base leaf and the paired root edges from A to U_p,V. The contracted quotient is exactly the graph above. The determinant reduction from the pinned source now gives pq+pr+qr. This proves valid path realization and genuine realization simultaneously. Balance p,q,r to within one: pq+pr+qr=floor((t+3)^2/3).

## Executed finite check
All 124 triples 1<=p,q,r<=5 excluding (1,1,1); exact pair grouping, determinant (Bareiss BigInt), integer circuit arithmetic, positivity of H/G2 and threshold. Equal cases t=3,6,9,12 give determinants 12,27,48,75; maximum observed g=32 with D=128. The analytic family is not inferred from finite checks.

```js
function det(A){A=A.map(r=>r.map(BigInt));let s=1n,d=1n;for(let i=0;i<A.length-1;i++){let j=i;while(j<A.length&&!A[j][i])j++;if(j===A.length)return 0n;if(j!==i){[A[i],A[j]]=[A[j],A[i]];s=-s}let z=A[i][i];for(let j=i+1;j<A.length;j++){for(let k=i+1;k<A.length;k++){let u=A[j][k]*z-A[j][i]*A[i][k];if(u%d)throw Error("division");A[j][k]=u/d}A[j][i]=0n}d=z}return s*A.at(-1).at(-1)}
let results=[];
for(let p=1;p<=5;p++)for(let q=1;q<=5;q++)for(let r=1;r<=5;r++){if(p+q+r<4)continue;let D=128,a=(2*(p+q+r)+3)*D,b=D,C=(p+q+2)*a;let leaves=[[C,1]];for(let j=1;j<p;j++)leaves.push([C+j*(b-a),(-1)**j]);for(let j=1;j<q;j++)leaves.push([C-j*b,1]);for(let j=1;j<r;j++)leaves.push([C+j*a,1]);let l=leaves.length,m=l+2,terms=[],unit=i=>Array.from({length:m},(_,j)=>+(i===j)),put=(e,s,row)=>terms.push({e,s,row}),zero=()=>unit(-1);
for(let i=0;i<l;i++){let [e,s]=leaves[i];for(let c=0;c<3;c++){let row=unit(i+2);if(c)row[c-1]=1;put(e+[0,a,b][c],s*(c?-1:1),row)}}
let A=C+r*a,U=C+p*b-(p-1)*a,V=C-(q-1)*b;put(A,1,zero());put(U,(-1)**(p-1),unit(0));put(V,-1,unit(1));let groups=new Map;for(let x of terms){if(!groups.has(x.e))groups.set(x.e,[]);groups.get(x.e).push(x)}
let rows=[],extras=[];for(let [e,g] of groups){if(g.length===1)extras.push([e,-g[0].s]);else if(g.length===2&&g[0].s+g[1].s===0)rows.push(g[0].row.map((v,i)=>v-g[1].row[i]));else throw Error("pair")}
let z=det(rows),expect=BigInt(p*q+p*r+q*r);if(rows.length!==m||z*z!==expect*expect)throw Error("det");let P=e=>1n<<BigInt(e),H=leaves.reduce((s,[e,c])=>s+BigInt(c)*P(e),0n),G1=H+P(A),G2=H-BigInt((-1)**(p-1))*P(U-a),G3=H+P(V-b);let T=Math.max(...groups.keys())+4*D, N=P(T)+G1-P(a)*G2-P(b)*G3+extras.reduce((s,[e,c])=>s+BigInt(c)*P(e),0n);if(H<=0n||G2<=0n||N!==P(T)||Math.min(...leaves.map(x=>x[0]),U-a,V-b)<0)throw Error("circuit");let k=l-1+3+3+extras.length;let g=((1n<<BigInt(k))+BigInt(T+1)).toString(2).length+1;if(g>=D)throw Error("gap");results.push({p,q,r,t:l-1,det:String(z),k,g})}
console.log({count:results.length,equal:results.filter(x=>x.p===x.q&&x.q===x.r),maxg:Math.max(...results.map(x=>x.g))})
```

Next: sharpen the finite upper bound by analyzing endpoint charge slack and the parity of hexagon vertex weights. No Drive or shared index changes.
