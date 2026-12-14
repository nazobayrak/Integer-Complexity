# Stable ternary-product optimality from distinct Newton slopes

General Arithmetic Theory | 2026-12-14 UTC.

**Theorem.** Fix d>=3. Let w_i>=1 and h_i be integers, put W=max_i |h_i| and k_i=a w_i+h_i. There is a constant L>=1 obtainable from the finite defect-(d−1) leader cover such that, with H=2^(d−1)L, the following hypotheses imply

    C(3^r product_i (1+3^k_i)) = 3(r+sum_i k_i)+d   for every integer r>=0.

The hypotheses are:

1. a is a positive integer and a>(2d−1)dW+2dH.
2. The rational ratios h_i/w_i are pairwise distinct.
3. Either d<=4, or the distinct subset sums of the w_i number more than 2^(d−2).

In particular the d=4 conclusion holds for unequal coarse weights with growing offsets. For example all sufficiently large a work with k=(a,a+b,2a+3b,2a+4b) and b=floor(sqrt(a)); this sequence is not confined to a single fixed ray or the earlier near-diagonal region. Without quantitative cover computation this does not supply a numerical cutoff, and it does not assert the result for coincident slopes.

## Band transfer

The direct expression costs at most the claimed amount. A saving would force real defect strictly below d−1, since the target is strictly larger than 3^(r+sum k_i). By [Altman, Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=28), and dividing out any exterior threes at exact cost three until a leader is reached, the same integer equals 3^j g(3^u_1,...,3^u_e) for a fixed finite cover polynomial of degree e<=d−1 and u_i>=0. Put M=2^(d−1). Choose L so that 3^(L+1) exceeds 2^d and every g(1,...,1) in the cover. This is the assumption on L in the statement.

The uncollected target starts are r+a s+sum_(i in I) h_i, with s=sum_(i in I) w_i, in bands r+a s+[-dW,dW]. Candidate starts are j+sum_(i in J) u_i, one per support of g, at most M. Split the combined ordered starts at every gap greater than L. On either side of a cut before exponent b, each representation's prefix has value strictly below 3^b by the coefficient-sum bound; the suffix is divisible by 3^b. Integer equality forces the two prefixes equal, hence cluster values equal. Every cluster contains a target start and a candidate start. Distinct adjacent bands are separated by at least a−2dW>(M+1)L: hence even with all M candidate starts in the gap no cluster bridges two bands. Every candidate start differs from some target start in its cluster by at most H: use the nearest target on the connected list in its cluster and count at most M intervening steps. The least candidate start j belongs to band zero. Since every k_i>0 that band has only the empty-subset start r and |j−r|<=H.

For each variable i of g take the pair of supports which are its strict ancestor set and that set with i adjoined. Both exist by the disjoint product and g*x+c rules; selecting a variable requires all its ancestors. Subtract the two candidate starts to obtain u_i=a q_i+b_i, with integer q_i and |b_i|<=2dW+2H. Since u_i>=0 and a>2dW+2H, q_i>=0. For a monomial assigned to band s, the bound

    a |sum_(i in J) q_i−s| <= H + (d−1)(2dW+2H) + dW+H < a

makes its band label exactly the sum of its q_i. Summing exact cluster equalities per band and dividing by 3^(r+a s) gives an identity in the rational polynomial ring:

    F(z)=product_i (1+3^h_i z^w_i) = 3^(j−r) g(3^b_i z^q_i : 1<=i<=e).

Offsets b_i and h_i can be negative; all coefficients are positive rationals. No bound on the *collected* coefficient sizes is used for the band transfer. Compare the earlier [near-diagonal](general-arithmetic-theory-four-factor-near-diagonal-2026-12-14.md) and [fixed-ray](general-arithmetic-theory-dense-ternary-rays-2026-12-14.md) arguments.

## A sharp slope-count lemma

For a nonzero rational polynomial take the lower convex hull of the finite (exponent, v_3(coefficient)) points, and count maximal nonvertical edges. A low-defect tree on e variables specialized by positive z-powers, x_i=A_i z^q_i with A_i positive rational and q_i>0, has at most e such edges.

For a product P Q the slope set is the union of the two slope sets. To see exactness directly, for each rational λ minimize v_3(c_i)−λ i. For each factor take the smallest and largest minimizing indices. Each of the two resulting extreme sum indices in P Q has exactly one contribution of minimal valuation at that index, so its valuation does not increase. Thus the minimum supporting value adds and the horizontal span of each supporting face adds. Multiplying by a nonzero scalar just translates the polygon vertically. A rule P -> A z^q P+c with q>=1 first translates the points, and then adds a new point strictly to their left. The old right-hand lower hull changes only by deleting a prefix and joining the new point to the surviving hull; no old point strictly above the old lower hull can become a new lower vertex because the old hull is still a convex combination of available points. This adds at most one edge. Start with constants having zero edges and induct along the low-defect construction. The bound e is sharp: e independent specialized affine binomials with distinct valuations per unit degree attain e.

Here the left-hand factors have slope h_i/w_i, all distinct, so F has exactly d lower edges, in particular at least d+1 nonzero coefficients. To apply the lemma on the right we must rule out q_i=0; in the nesting rule, adding at an existing exponent zero is not the strictly-left operation and the lemma is not invoked there. If a q_i=0, the specialization has at most 2^(e−1)<=2^(d−2) possible monomial exponents, as only memberships of variables with nonzero q influence exponents. On the left positivity gives nonzero coefficients at *every* subset-sum exponent, and hence the required strict support inequality by hypothesis 3 for d>=5. For d=3,4, d+1 itself exceeds 2^(d−2). If e=0, equality to the nonconstant left side is already impossible. Therefore all q_i>0. The right side has at most e<=d−1 edges while the left has d. This contradiction proves the theorem.

## Finite check, not a premise of the proof

Executed the JavaScript below. For all 50,625 ordered four-tuples of pairs (w,h) with 1<=w<=3 and 0<=h<=4, the exact lower polygon slopes agree with the distinct input ratios; 21,168 cases have four edges. Also tested the variable bound on 4,000 fixed-seed positive-power specialized expressions of degrees 1 through 8. For (w,h)=((1,0),(1,1),(2,3),(2,4)), the lower vertices are (0,0),(1,0),(2,1),(4,4),(6,8). These are coefficient-valuation checks, not brute-force integer-complexity tests. Signed offsets in the theorem follow by the rational proof rather than the nonnegative-offset replay. The simple test generator does not enumerate all shape types.

To replay, place the body inside an immediately invoked function in Node.js and print its return value.

~~~js
const assert=b=>{if(!b)throw Error("check");};
const mul=(p,q)=>{let r=new Map;for(let [i,a] of p)for(let [j,b] of q)r.set(i+j,(r.get(i+j)||0n)+a*b);return r;};
const nest=(p,q,h,c)=>new Map([[0,BigInt(c)],...[...p].map(([i,a])=>[i+q,a*3n**BigInt(h)])]);
const v3=a=>{let s=0;while(a%3n===0n){s++;a/=3n;}return s;};
const hull=p=>{const H=[];for(let [x,a] of [...p].sort((a,b)=>a[0]-b[0])){const y=v3(a);while(H.length>1){const [u,v]=H[H.length-2],[s,t]=H[H.length-1];if((t-v)*(x-s)<(y-t)*(s-u))break;H.pop();}H.push([x,y]);}return H;};
const slopes=H=>H.slice(1).map(([x,y],i)=>[x-H[i][0],y-H[i][1]]);
const eq=([w,h],[x,y])=>w*y===h*x;
const choices=Array.from({length:15},(_,i)=>[1+Math.floor(i/5),i%5]);
let n=0,distinct=0;
for(let a of choices)for(let b of choices)for(let c of choices)for(let d of choices){
 let A=[a,b,c,d],P=new Map([[0,1n]]);for(let [w,h] of A)P=mul(P,new Map([[0,1n],[w,3n**BigInt(h)]]));
 A.sort(([w,h],[x,y])=>h*x-y*w);
 const R=A.filter((v,i)=>i===0||!eq(v,A[i-1])),S=slopes(hull(P));
 assert(S.length===R.length&&S.every((v,i)=>eq(v,R[i])));
 n++;if(R.length===4)distinct++;
}
let state=417,rand=n=>(state=(Math.imul(state,1664525)+1013904223)>>>0)%n,treeCount=0;
function make(e){if(!e)return new Map([[0,BigInt(1+rand(30))]]);if(e>=2&&rand(2)){let i=1+rand(e-1);return mul(make(i),make(e-i));}let p=make(e-1);return nest(p,1+rand(7),rand(8),1+rand(30));}
for(let d=1;d<=8;d++)for(let i=0;i<500;i++){assert(hull(make(d)).length-1<=d);treeCount++;}
let P=new Map([[0,1n]]);for(let [w,h] of [[1,0],[1,1],[2,3],[2,4]])P=mul(P,new Map([[0,1n],[w,3n**BigInt(h)]]));
return {n,distinct,treeCount,example:hull(P)};
~~~

Checked the current inverse-formula chat (IC-09C residue-envelope result), the existing Git results and migration ledger, and the canonical Drive evidence register. This result is a different obstruction, not the near-diagonal real-root proof or a duplicate Drive packet. No Drive changes. Next: resolve slope collisions using the residual polynomial along a supporting edge, or show a concrete positive low-defect expression where that refinement fails.
