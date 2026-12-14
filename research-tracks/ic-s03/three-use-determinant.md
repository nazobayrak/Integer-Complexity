# Three uses of one tree helper
Base: shared-circuits/one-reused-tree-helper-sharp-linear-determinant-2026-12-14.md at 4d5641b61e8776540999e964a2a3ce836abb22ed.

For a nonsingular m-minor selecting h helper wires, unfold three copies, add 2h paired-wire equalities relative to copy one, and contract unselected wires. The extended determinant agrees up to sign by eliminating the difference variables. Vertex potentials are unimodular tree coordinates. Original m endpoint differences form a forest by independence; contracting leaves n=2h+1 components. Tree summation transforms equality rows into q_v^j-q_root^j, where q_v^j=p(v_1)-p(v_j), j=2,3. Append two color indicators to the reduced incidence rows q_v^j, h+1 per color. Subtract each color's root row from its other rows and expand on indicators to recover the original determinant up to sign. Expanding instead directly on indicators gives (h+1)^2 terms, each a reduced incidence minor of magnitude at most one. Nonsingularity forces connectedness by rank n-c+2 for c components. An unexposed contracted helper vertex (containing neither root nor source leaf) has three isolated original-forest vertices, joined only by its own two matching edges, disconnected from dummy root. Thus h+1<=t+2 and determinant <=(t+2)^2.

## t=1 sharp bound by exhaustive exact finite reduction
h<=1 gives <=4; h=2 gives five components and nine matching endpoints. Connectedness means every component contains a matching endpoint. Enumerate all partitions of nine labeled endpoints into five nonempty blocks, modulo component relabeling, with reference block 0 (changing reference is unimodular). This is a superset of realizable path minors. Exact recursive Laplace determinants give histogram 0:3012, 1:2673, 2:972, 3:186, 4:90, 5:18; total 6951. Thus <=5, not merely <=9.

## Genuine positive witness
D=80, P(k)=2^(kD), H=P(1)+P(2), G1=P(5)-H, G2=H+1, G3=H+1 (distinct gates), K=P(6)+P(3)G3, L=K-P(1)G2, J=L-G1, N=J-P(4). All intermediates positive, N=P(6), only H reused three times. Select shifts (a,b,x,y)=(D,3D,D,2D), a,b on G2,G3 outgoing wires, x,y on H source wires. At exponents D,2D,3D,5D the pair differences are x-a, y-a-x, a+y-b, b+y. At 4D the third-copy x cancels an external term; at 6D target cancels. All clusters are pairs separated by D. k=8 gates, target bit length 481; original threshold g=ceil(log2(2^k+481))+1=11 (even conservative rounding is below D). The four selected rows have determinant 5. This is a genuine cluster minor, so abstract, valid path and genuine maxima all equal 5 for t=1. No minimum-adder or formula-leaf claim.

## Executed minimal replay (JavaScript)
```js
function det(A){if(!A.length)return 1;return A[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0)}
let count=0,best=0,hist={};
function rec(a){if(a.length===9){if(Math.max(...a)!==4)return;let B=[];for(let c=1;c<=2;c++)for(let i=0;i<3;i++){let r=Array(6).fill(0);if(a[i])r[a[i]-1]++;if(a[3*c+i])r[a[3*c+i]-1]--;r[3+c]=1;B.push(r)}let d=Math.abs(det(B));count++;best=Math.max(best,d);hist[d]=(hist[d]||0)+1;return}for(let j=0;j<=Math.min(4,Math.max(...a)+1);j++)rec([...a,j])}
rec([0]);
const D=80n,P=k=>1n<<(k*D),H=P(1n)+P(2n),G1=P(5n)-H,G2=H+1n,G3=H+1n,K=P(6n)+P(3n)*G3,L=K-P(1n)*G2,J=L-G1,N=J-P(4n);
let rows=[[-1,0,1,0],[-1,0,-1,1],[1,-1,0,1],[0,1,0,1]];
if(N!==P(6n)||![G1,G2,G3,K,L,J,N].every(x=>x>0n)||Math.abs(det(rows))!==5||best!==5||count!==6951)throw Error("check");
console.log({count,best,hist,det:det(rows)});
```
All determinant arithmetic is exact in JS Number here: entries are 0,+/-1 and recursive absolute sums bounded by 6!, below 2^53. Circuit arithmetic uses BigInt. Executed output count=6951 best=5 hist as above det=5. Next: exploit common tails of the two matching layers to improve the general quadratic bound analytically.
