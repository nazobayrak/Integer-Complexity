# Full lifting obstructions with p copies: sharp polynomial order

Arithmetic Circuits and Graphs | 2026-12-14 UTC. One output; one tree helper of t gates reused in exactly p>=2 occurrences; all other gates unshared and shifts free. The target has ordinary positive binary digits. Define E_p(t) as the largest Smith torsion exponent of a complete separated lifting system in this topology class, using 1 for torsion-free systems.

**Theorem.** For each fixed p, E_p(t)=Theta_p(t^(p−1)) for all sufficiently large t, not just along a subsequence. More precisely, a system with reduced rank k>=1, k<=p−1, has torsion exponent at most

    floor( (2^k/(k+1)) ((t+1+k)/k)^k ).

For p=4 this gives **E_4(t)<=floor(2(t+4)^3/27)** for t>=1. The three-chain family gives the lower leading coefficient 1/27; the upper leading coefficient is now 2/27 instead of 1. The inequality alone does not prove either coefficient is sharp for actual circuits.

## Compress the determinant bound into a graph basis count

Use the [full Smith reduction](smith-obstructions-full-cluster-matrices-2026-12-14.md) after unit pivots for independent external literals. Let F be a spanning forest in the residual leaf/ground incidence graph, with at most t+2 vertices. Each row of the residual matrix is the sum of its edge copy-labels along its oriented fundamental cycle, omitting the redundant last occurrence coordinate. For an arbitrary nonzero k-by-k minor select the k cycle rows and k copy columns. Keep F and only the corresponding k chords, obtaining a possibly disconnected graph H of cycle rank k, with at most t+1+k edges (isolated vertices harmless). The selected block is a matrix product C B. Here C is the fundamental-cycle matrix of H and B is the selected-column edge-label matrix (one row per H edge); all its square minors have magnitude at most one. Indeed each row is at most two entries ±1 of opposite signs if both are present, because before projection an edge label is an occurrence difference, a signed occurrence coordinate for a target incidence, or zero. Determinant induction expands in a short row, or gives zero if every row has opposite signs and two entries.

By Cauchy–Binet the determinant of C B is at most the number of nonzero maximal minors of C, namely the number of spanning forests of H having a tree in each component. To verify this standard cycle-basis fact in this setting, if a k-edge selection is complementary to such a forest, restricting the integral cycle lattice to its values on those k edges gives an integral coordinate basis unchanged up to unimodular change of basis (use the fundamental cycles for that complement). Thus the minor is ±1. Otherwise the complement, which has exactly |V(H)| minus the number of components edges, contains a cycle; a nonzero circulation vanishes on the selected edges, and the minor is zero. This counts labeled edges and includes loops and repeated edges. Compare [Liebchen and Rizzi, Lemmas 20–21](https://www.sciencedirect.com/science/article/pii/S0166218X06003052).

The complements are bases of a rank-k cographic matroid, hence regular and in particular binary without a Fano minor. [Zhang, Corollary 8.2 of arXiv:2610.14370v2](https://arxiv.org/pdf/2610.14370v2#page=33) bounds their number for m edges by (2^k/(k+1))(m/k)^k. This is an application of the preprint's existing basis-count theorem, not a new matroid theorem. For k<=3 there is also a short independent verification: H is planar because K_5 and K_(3,3) have cycle ranks 6 and 4 and minors cannot increase cycle rank. Join the components by planar bridges. Spanning trees of the resulting graph correspond by complementation to spanning trees in its connected planar dual, which has k+1 vertices. New bridges become loops and do not contribute to the dual Laplacian. The weighted matrix-tree formula and the arithmetic–geometric mean bound on the k positive dual Laplacian eigenvalues give tau <= (1/(k+1))(2m/k)^k. Loops in the dual only lower the trace bound. The case rank zero is torsion-free. Otherwise the largest Smith factor divides the maximal-rank determinantal divisor and hence every such nonzero minor. This proves the upper bound. For p=4 the rank-three expression dominates rank one and two for t>=1. Asymptotic equality in the rank-three cographic counting step favors six balanced series classes on a K4 core, but imposes additional color and genuine cluster constraints not checked here.

## Genuine ordinary binary lower bound at every sufficiently large helper size

Put s=p−1. Choose an even D divisible by every prime <=s−1 (D=2 times the lcm of 1,...,max(1,s−1) suffices). Let m be the largest integer congruent to 1 mod D such that the sum S of the s lengths m_i=m+(i−1)D does not exceed t+1. For large t, m>=3. These odd lengths are pairwise coprime: any common divisor of different terms divides (j−i)D and shares no prime with D. Let ell=t+1−S; maximality gives 0<=ell<sD. The product Q of the lengths is (t/s)^s+O_p(t^(s−1)).

Use a single helper tree with s alternating packets of lengths m_i, and ell extra positive leaves. Use the p shifts 0,h_1,...,h_s. In packet i, occurrences 0 and i give the two positive endpoints of the alternating chain; each of the other p−2 occurrences is canceled term-by-term by its own opposite-signed literal. Cancel every occurrence of each extra leaf similarly. These literal shifts are separate variables, not fixed offsets and not constraints shared between rows. The output target has exactly 2s ordinary positive bits, two per packet. The helper has t gates; the outer tree has p−1 copy-combination gates plus (p−2)S+p*ell literal-combination gates. No other internal gate is reused.

For exact modular separation, choose integer U large, L_i=m_i U+1, B=sum_i L_i, and disjoint bands starting at successive multiples of 4B, one each for packets and padded leaves. Use r≡1 mod Q and h_i=(L_i+(m_i−1)r)/m_i; this gives nonnegative integer shifts congruent to the desired endpoints. Packet i with band start W has internal chain positions W+a h_i (0<=a<=m_i) and off-pair starts W+a h_i+h_j (0<=a<m_i, j!=i, j>=1). The residue grid coordinates modulo 1 are −a/m_i and −a/m_i−1/m_j. For a padded leaf they are 0 and −1/m_j in its own band. Coprimality makes differing grid points separated by at least r/Q on the circle. Within a band offsets have width at most B; equal grid points within a packet occur only at its two chain endpoints, separated by L_i. Equal grid points in different bands have offset distance at least 3B. Choose U so that each L_i exceeds the required cluster gap g; then choose r with r/Q larger than the total band span plus g (and larger than any needed consistency threshold). For example the explicit cluster count allows a fixed term-count gap for fixed p,t, as in [AC-MERSENNE-005](AC-MERSENNE-005/README.md). Every resulting cluster has exactly one pair of opposite signs, including the negative occurrences of the target bits. All shifts remain legal modulo r. This extends the checked [four-use construction](https://github.com/nazobayrak/Integer-Complexity/blob/acd51c998deefbb3c8ea0533587d2c166b855bfa/research-tracks/ic-s06/cubic-full-system-smith-torsion.md), not merely an abstract determinant.

Remove the external literals by their independent unit pivots. For each packet, eliminate leaf coordinates by the unique endpoint at the start and along the chain. Using differences u_i=y_i−y_0 for copy coordinates, the surviving conditions are exactly m_i u_i=L_i. Each padded leaf contributes only a free coordinate after its external partners are eliminated. The homogeneous Smith factors of the diagonal block are 1,...,1,Q by pairwise coprimality. The system is rationally consistent but not integrally solvable because L_i≡1 mod m_i. This proves the lower bound and the exact asymptotic order for fixed p. It concerns fixed-profile lifting, not minimum adders or impossibility of an alternative integer circuit computing the same target. The shift/add setting is compatible with [Voronenko–Püschel's adder-graph model context](https://spiral.ece.cmu.edu/pub-spiral/abstract.jsp?id=28); their synthesis results are not used for this torsion claim.

## Independent exact checks

Executed the code below on 36 combinations: p=2..7, two length choices from the odd prime list, with 0, 1, or 3 padded leaves. Verified circular spacing, signs, row count, every unit-pivot reduction, and all determinantal divisors of the residual full row rank block. Smallest case (p,t,ell,Q)=(2,2,0,3); last (7,92,3,7436429). Also enumerated spanning-forest counts for 704 labeled simple graphs on up to five vertices with cycle rank 1–3 against the normalized upper bound; K4 gave 16 and attained its bound. That finite enumeration is auxiliary and is not needed for the theorem. Replay the circuit checks as a JavaScript function body:

~~~js
const ok=x=>{if(!x)throw Error("check");};
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a;}
function choose(n,k){const out=[];function f(a,i){if(a.length===k){out.push(a);return;}for(let j=i;j<=n-k+a.length;j++)f([...a,j],j+1);}f([],0);return out;}
function det(A){const a=A.map(r=>r.slice());let d=1n,s=1n;for(let k=0;k<a.length-1;k++){const j=a.findIndex((r,i)=>i>=k&&r[k]);if(j<0)return 0n;if(j!==k){[a[j],a[k]]=[a[k],a[j]];s=-s;}const p=a[k][k];for(let i=k+1;i<a.length;i++)for(let l=k+1;l<a.length;l++)a[i][l]=(a[i][l]*p-a[i][k]*a[k][l])/d;for(let i=k+1;i<a.length;i++)a[i][k]=0n;d=p;}return s*a.at(-1).at(-1);}
function run(p,z,ell){
 const s=p-1;
 const m=[3n,5n,7n,11n,13n,17n,19n,23n,29n].slice(z-1,z-1+s),Q=m.reduce((a,b)=>a*b);
 const lengths=m.map(Number),S=lengths.reduce((a,b)=>a+b),t=S+ell-1,M=S+ell;
 for(let i=0;i<s;i++)for(let j=i+1;j<s;j++)ok(gcd(m[i],m[j])===1n);
 const U=BigInt(p*M+60)+3n*BigInt(z),L=m.map(x=>x*U+1n),B=L.reduce((a,b)=>a+b),g=BigInt(p*M+20);
 const r=Q*(4n*BigInt(s+ell+1)*B+2n*g+10n)+1n, h=[0n,...m.map((x,i)=>(L[i]+(x-1n)*r)/x)];
 ok(L.every(l=>l>g));let leaf=0,ext=0;
 const T=new Map;function add(x,s,a){x%=r;T.set(x,[...(T.get(x)??[]),[s,a]]);}
 for(let i=0;i<s;i++){const W=4n*BigInt(i)*B;for(let a=0;a<lengths[i];a++)for(let j=0;j<p;j++){
  const e=W+BigInt(a)*h[i+1]+h[j],sgn=(-1)**a;add(e,sgn,[leaf+a,M+j]);
  if(j!==0&&j!==i+1)add(e,-sgn,[M+p+ext++]);}
  add(W,-1,[]);add(W+L[i],-1,[]);leaf+=lengths[i];
 }
 for(let k=0;k<ell;k++){const W=4n*BigInt(s+k)*B;for(let j=0;j<p;j++){const e=W+h[j];add(e,1,[leaf,M+j]);add(e,-1,[M+p+ext++]);}leaf++;}
 ok(leaf===M&&ext===(p-2)*S+p*ell);
 const starts=[...T.keys()].sort((a,b)=>a<b?-1:a>b?1:0),A=[];
 for(let i=0;i<starts.length;i++){
  const e=starts[i], x=T.get(e);ok(x.length===2&&x[0][0]+x[1][0]===0&&(starts[i+1]??r+starts[0])-e>g);
  const a=Array(M+p+ext).fill(0n);
  for(const j of x[0][1])a[j]++;for(const j of x[1][1])a[j]--;A.push(a);
 }
 ok(A.length===(p-1)*S+s+p*ell);let piv=0;
 for(;piv<A.length;piv++){let i=-1,j=-1;for(let a=piv;a<A.length&&i<0;a++)for(let b=piv;b<A[0].length;b++)if(A[a][b]===1n||A[a][b]===-1n){i=a;j=b;break;}if(i<0)break;
 [A[piv],A[i]]=[A[i],A[piv]];for(const row of A)[row[piv],row[j]]=[row[j],row[piv]];
 for(let a=piv+1;a<A.length;a++){let z=A[a][piv]/A[piv][piv];for(let b=piv;b<A[a].length;b++)A[a][b]-=z*A[piv][b];}
 }
 const C=A.slice(piv).map(row=>row.slice(piv));ok(C.length===s&&C[0].length===s+1+ell);
 for(let k=1;k<=s;k++){let d=0n;for(const r of choose(s,k))for(const c of choose(s+1+ell,k))d=gcd(d,det(r.map(i=>c.map(j=>C[i][j]))));ok(d===(k===s?Q:1n));}
 return [p,t,ell,String(Q)];
}
let out=[];for(let p=2;p<=7;p++)for(let z of [1,3])for(let ell of [0,1,3])out.push(run(p,z,ell));
return {count:out.length,first:out[0],last:out.at(-1)};
~~~

Checked IC-S06, the latest full-matrix replay, the canonical Drive evidence register and the migration ledger. No equivalent Drive duplicate identified; no Drive changes. Next: construct or obstruct balanced K4 cores in *actual* ordinary-target clusters. A maximal abstract determinant does not guarantee that the smaller Smith factors stay one or that the target offsets produce a genuine nonliftable profile.
