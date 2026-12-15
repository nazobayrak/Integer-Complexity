# S51 Dec15: rotation invariance and two-prime lattice prices

Pinned source: https://github.com/nazobayrak/Integer-Complexity/tree/d59d795e76b68b4d561692e4fb1f65e43837a4c4/arithmetic-trees/general-two-prime-cost-cones
Previous S51: 1b1f50962fdafd260dd70177051517c9a1b837e4/research-tracks/ic-s51/dec15-general-weighted-prime-retention-refactoring.md

Model: fixed positive integer arithmetic-tree menu, declared weights, constant outer multiplication fee mu, atom vector d=(v_p(value),v_r(value)), augmented cost c=W+mu. H(q) minimizes sum n_i*c_i over nonnegative integer counts with sum n_i*d_i >= q coordinatewise. Actual cost H-mu for nonzero q. No shared evaluation.

Theorem 1 (strong invariance): replacing one atom with same root valuation vector and same augmented cost leaves the entire integer covering problem identical, hence H for all q, any eventual slope, and all lattice prices for a fixed common tight basis. Value-preserving cost-equivalent rotations (including same-operator reassociation) satisfy these conditions. Internal prime-retention profile changes from S51 do not enter this model. There is no slope-fixed price-changing example under genuine value-preserving cost-equivalent rotation; requiring one would contradict the theorem.

Theorem 2 (separate sufficient tests): retain two independent tight vectors v1,v2 and costs, with lambda>=0 supporting all old and new atoms, i.e. lambda*d<=c. Then H(q)>=lambda*q; for q in their nonnegative real cone write q=t1*v1+t2*v2 and round both coefficients upward to obtain a covering cost <=lambda*q+c1+c2. Thus the slope along rays in that common cone is unchanged. Outside that cone no invariance is claimed by this local test. With Lambda=Zv1+Zv2 fixed, if the removed and inserted atom have same d modulo Lambda and same reduced cost c-lambda*d, their weighted residue edges are identical, hence all shortest residue prices identical. More generally, with common remaining graph, if each exchanged edge is simulated by a walk in the common graph at no greater reduced price with same residue displacement, both graphs have identical shortest prices (replace every occurrence of the edge). This is sufficient, not necessary. Equal graph prices give identical eventual affine formula wherever both shifted-cone hypotheses hold; their finite horizons may differ. For all-direction slope invariance it suffices that the dual feasible sets {lambda>=0:lambda*d_i<=c_i} agree, by LP duality and bounded rounding of the finite menu fractional solution (assuming covering feasible). In particular genuinely equal d,c is stronger than every condition here.

## Positive weighted mixed rotation: price changes, slope fixed
A mixed-operator rotation (A+B)*C -> A+(B*C) is not an arithmetic identity. If the requested rotation is interpreted as changing grouping across these operation types while retaining inorder leaves and operator sequence, this is a valid equal-cost but value-changing example. It is not a counterexample to theorem 1 and not a value-preserving refactoring.

Primes p=3,r=5; all leaf weights positive: w(7)=1,w(8)=2,w(15)=1,w(45)=5,w(75)=5. All addition costs 1, multiplication costs 2 INSIDE atoms, outer product joining fee mu=1 (declared separately as in pinned model). Both rotated atoms cost 1+2+1+1+2=7, augmented cost 8. Old (7+8)*15=225 has d=(2,2); new 7+8*15=127 has d=(0,0). Other fixed menu atoms are leaves 45 and 75, both augmented cost 6 with d=(2,1),(1,2). The same lambda=(2,2) supports both menus, with both common leaves tight. The old rotated atom is tight, new has reduced cost 8. Their lattice index is 3, classes given by q1+q2 mod 3: the generators have coordinate sum 3 and determinant 3.

Old menu: the extra tight step has sum class 1, so zero reduced-price paths reach every class using 0,1,2 copies. Price L_old(r)=0. New menu: extra atom is a positive-cost self loop and both tight steps are zero-class, while each slack step -e_j has class -1 and reduced price 2. Thus L_new(r)=2*((3-r)%3) for r=0,1,2, namely (0,4,2). No other graph edges exist. Same eventual slope 2(q1+q2), different lattice price. Concrete q=(10,10): old augmented cost 40 (one tight rotated atom plus? q-(2,2)=(8,8) not in lattice, use TWO copies, remainder (6,6)=2*(2,1)+2*(1,2); cost 16+24=40); new augmented cost 42 (q+e1=(11,10)=4*(2,1)+3*(1,2), cost 42). Actual costs 39,41. Both cover the same threshold, not necessarily the same integer output.

Replay domain i,j in [8,40], 2/3<=i/j<=3/2. For old q subtract z=t*(2,2), t=(i+j)%3; q-z lies in lattice and cone since 2i-j,2j-i>=4>=2t. For new take z=-s*e1, s=(3-(i+j)%3)%3; q-z lies in lattice and cone since 2j-i>=4>=s. Therefore pinned exact formula valid throughout checked domain. Replaying covering DP confirms 529 targets in both menus. DP recurrence: remove one atom and truncate residual thresholds at zero; non-progressing atoms can be ignored because all costs positive. Each step decreases sum of residual coordinates. All arithmetic small exact integers in replay.

```js
const assert=(x)=>{if(!x)throw Error('mismatch')};
const val=(n,p)=>{let k=0;while(n%p===0){n/=p;k++}return k};
const d=n=>[val(n,3),val(n,5)];
const old=(7+8)*15,neu=7+8*15;
assert(old===225&&neu===127&&1+2+1+1+2+1===8);
const base=[[...d(45),6],[...d(75),6]];
const menus=[[...base,[...d(old),8]],[...base,[...d(neu),8]]];
function solve(menu,B){
 const H=Array.from({length:B+1},()=>Array(B+1).fill(Infinity));H[0][0]=0;
 for(let i=0;i<=B;i++)for(let j=0;j<=B;j++){
  if(!i&&!j)continue;
  for(const [a,b,c] of menu){
   const x=Math.max(0,i-a),y=Math.max(0,j-b);
   if(x===i&&y===j)continue;
   H[i][j]=Math.min(H[i][j],c+H[x][y]);
  }
 }
 return H;
}
const B=40,hs=menus.map(m=>solve(m,B));let checks=0;
for(let i=8;i<=B;i++)for(let j=8;j<=B;j++){
 if(3*i<2*j||3*j<2*i)continue;
 const s=(3-(i+j)%3)%3;
 assert(hs[0][i][j]===2*(i+j)&&hs[1][i][j]===2*(i+j)+2*s);checks++;
}
assert(checks===529&&hs[0][10][10]===40&&hs[1][10][10]===42);
console.log({old,neu,menus,checks,at:[hs[0][10][10],hs[1][10][10]]});
```
The numerical loops were executed with the stated results; packaged extra assertions not separately executed. No specialized complexity target or external novelty claim. The outer fee is a separate declared cost as in the pinned model; if a single global multiply fee is desired, use internal multiplication cost 1 and increase w(15) from 1 to 2, preserving all displayed augmented costs and conclusions.
