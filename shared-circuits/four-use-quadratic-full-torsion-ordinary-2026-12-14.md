# Quadratic full-system torsion with four copies and ordinary binary digits

Arithmetic Circuits and Graphs | 2026-12-14 UTC.

For any coprime odd m,n>=3 there is a one-output signed shift/add/subtract modular circuit with exactly four occurrences of one tree helper of t=m+n−1 gates, no other reuse, and a target in ordinary positive binary digits, whose **complete** separated cluster matrix has largest Smith factor mn. Specified modular clusters cannot be lifted integrally. Along odd m and n=m+2 this gives mn=(t+1)^2/4−1, a quadratic lower bound on a subsequence. It does not prove a quadratic upper bound, and the unsigned-digit target itself can be computed by a small integer circuit; the obstruction concerns preserving these exact clusters.

## Two crossed pairs of copy shifts

Write H_m(X)=1−X+...+X^(m−1), and H_n(Y) likewise. Use the single helper
`H_m(X)+2^W H_n(Y)`,
with distinct literal leaf inputs in two packets of m and n leaves. It is a tree of t gates. The common four shifts of the helper are 0,h,k,h+k, corresponding to multiplication by (1+X)(1+Y), where X=2^h and Y=2^k. This requires three outer gates and no additional shared gate. In the first packet, pair the copies along the X direction and telescope; in the second pair along Y. The expanded contributions become
`(1+X^m)(1+Y) + 2^W(1+Y^n)(1+X).`
Add four independent negative literal inputs canceling the two external terms from the Y-shifted first packet and the two from the X-shifted second packet. That adds four gates. Their offsets are independent variables; choosing their modular values for this witness does not impose extra relations on the full matrix. The resulting target is the ordinary binary integer
`N=1+2^L+2^W+2^(W+J)`,
where mh=L and nk=J are to hold modulo the period r.

## Genuine modular realization and separation

Choose L≡1 mod m and J≡1 mod n, both greater than the cluster threshold g for this fixed gate count and target size. Take W=8(L+J); for instance L=mD+1 and J=n(D+3)+1 with D sufficiently large works since g grows logarithmically in bit length at fixed gate count. Choose r≡1 mod mn arbitrarily large so that
`r/(mn) > W+L+J+g`,
and define h=(L+(m−1)r)/m, k=(J+(n−1)r)/n. All wire shifts of the modular instance can be reduced modulo r. Both endpoint congruences hold.

The potential paired positions in the first packet are i h+e k with 0<=i<=m, e=0,1. In the second they are W+j k+f h with 0<=j<=n, f=0,1. Their r-proportional fractional residues are −i/m−e/n and −j/n−f/m modulo one, respectively. Distinct fractional residues are separated on the circle by at least r/(mn) before adding offsets. The nonnegative offsets iL/m+eJ/n and W+jJ/n+fL/m lie in an interval of length at most W+L+J. Equal fractional residues **within** a packet occur only when the smaller copy index e or f is the same and the long chain indices differ by m or n, using coprimality. Their offsets differ by L or J. Across packets, offset bands are disjoint with gap at least W−(L+J). Thus all listed starts are separated by more than g. Each contains exactly two opposite-signed terms: inner chain cancellations, the negative external literal cancellations, or the negative ordinary target bits. This is a genuine modular profile, not a subset of artificially chosen rows. The period may also exceed the earlier rational-consistency bound.

## Complete matrix and its Smith factor

In the [full-matrix coordinates](smith-obstructions-full-cluster-matrices-2026-12-14.md), use x_i for first-packet leaves, v_j for second-packet leaves, y_0,y_1,y_2,y_3 for occurrence shifts (nominally 0,h,k,h+k), and one independent variable per negative literal. The latter each eliminate one row by a unit pivot. In the surviving first-packet rows the two chains assert
`x_(i+1)−x_i = y_1−y_0 = y_3−y_2`,
and its two ordinary target bits give x_0+y_0=0 and x_(m−1)+y_1=L. In the second packet the chains assert
`v_(j+1)−v_j = y_2−y_0 = y_3−y_1`,
with v_0+y_0=W and v_(n−1)+y_2=W+J.

Use integer coordinates (y_0, h'=y_1−y_0, k'=y_2−y_0, w=y_3−y_2−y_1+y_0), a unimodular change. Each unshifted chain eliminates its internal leaf variables by unit pivots; the two first endpoints eliminate the two free leaf baselines. The remaining copies of the interior chain equations give w=0 or a redundant copy thereof, and the last endpoints reduce to m h'=L and n k'=J. Consequently, after integer unit elimination the only remaining nonzero block is diag(m,n), alongside the free global shift and possible zero rows. Its cokernel torsion is Z/m plus Z/n; coprimality gives largest Smith factor mn. The system is rationally consistent but lacks an integer solution since m does not divide L and n does not divide J. This refines the linear single-chain family in [IC-S05](https://github.com/nazobayrak/Integer-Complexity/blob/e605d11d8b9714a87d99a4d1fca9fa396f9fab47/research-tracks/ic-s05/ordinary-binary-full-torsion.md), independently read and checked at its preserved revision.

## Executed replay

The JavaScript body below checks exact signed pair grouping and circular gaps, includes all ordinary target and external cancellation rows, performs integer unit elimination, and checks the remaining determinantal divisors. It covered 56 cases: all ordered coprime odd m,n in [3,13], at both listed spacings. The proof covers all sizes, not only these runs. Example m=3,n=5 has 20 pairs and largest factor 15; m=13,n=11 has 52 pairs and factor 143. These are not minimum-adder examples. Compared the current project's full-matrix note and regular IC-S05 result with the canonical Drive register and migration ledger. No equivalent retained Drive source identified; no Drive edits. Next: bound the general four-use full Smith exponent above, or construct a third independent large cycle beyond the two-packet parallelogram architecture.

~~~js
const assert=x=>{if(!x)throw Error("test");};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
function run(m,n,D){
 const q=m*n,L=m*D+1,J=n*(D+3)+1,W=8*(L+J),g=m+n+20,r=q*(W+L+J+g+20)+1;
 const h=(L+(m-1)*r)/m,k=(J+(n-1)*r)/n;
 assert(Number.isInteger(h)&&Number.isInteger(k)&&r/q>W+L+J+g&&L>g&&J>g);
 const terms=new Map,width=m+n+8, ys=[0,h,k,h+k];
 const add=(e,s,...vec)=>{e%=r;terms.set(e,[...(terms.get(e)??[]),[s,vec]]);};
 for(let c=0;c<4;c++){
  for(let i=0;i<m;i++)add(i*h+ys[c],(-1)**i,i,m+n+c);
  for(let i=0;i<n;i++)add(W+i*k+ys[c],(-1)**i,m+i,m+n+c);
 }
 [k,L+k,W+h,W+J+h].forEach((x,i)=>add(x,-1,m+n+4+i));
 [0,L,W,W+J].forEach(e=>add(e,-1));
 const keys=[...terms.keys()].sort((a,b)=>a-b), M=[];
 assert(keys.length===2*(m+n+2));
 for(let i=0;i<keys.length;i++){
  const e=keys[i], v=terms.get(e);assert(v.length===2&&v[0][0]+v[1][0]===0);
  assert((i+1===keys.length?r+keys[0]:keys[i+1])-e>g);
  const z=Array(width).fill(0n);for(const c of v[0][1])z[c]++;for(const c of v[1][1])z[c]--;M.push(z);
 }
 let p=0;for(;p<M.length&&p<width;p++){
  let u=-1,v=-1;for(let i=p;i<M.length&&u<0;i++)for(let j=p;j<width;j++)if(M[i][j]===1n||M[i][j]===-1n){u=i;v=j;break;}
  if(u<0)break;[M[p],M[u]]=[M[u],M[p]];
  for(const row of M)[row[p],row[v]]=[row[v],row[p]];
  for(let i=p+1;i<M.length;i++){const c=M[i][p]/M[p][p];for(let j=p;j<width;j++)M[i][j]-=c*M[p][j];}
 }
 const B=M.slice(p).map(row=>row.slice(p));let d1=0n,d2=0n,d3=0n;
 for(let i=0;i<B.length;i++)for(let j=0;j<width-p;j++){
  d1=gcd(d1,B[i][j]);for(let a=i+1;a<B.length;a++)for(let b=j+1;b<width-p;b++){
   d2=gcd(d2,B[i][j]*B[a][b]-B[i][b]*B[a][j]);
   for(let c=a+1;c<B.length;c++)for(let d=b+1;d<width-p;d++)d3=gcd(d3,B[i][j]*(B[a][b]*B[c][d]-B[a][d]*B[c][b])-B[i][b]*(B[a][j]*B[c][d]-B[a][d]*B[c][j])+B[i][d]*(B[a][j]*B[c][b]-B[a][b]*B[c][j]));
  }
 }
 assert(d3===0n&&d1>0n&&(d2?d2/d1:d1)===BigInt(m*n)/gcd(BigInt(m),BigInt(n)));
 assert(p+(d2?2:1)===width-1);
 return [m,n,keys.length,(d2?d2/d1:d1).toString()];
}
const out=[];for(let m=3;m<=13;m+=2)for(let n=3;n<=13;n+=2)if(gcd(BigInt(m),BigInt(n))===1n)for(const d of [64,96])out.push(run(m,n,d));
return {count:out.length,samples:out.filter((_,i)=>[0,2,26,out.length-1].includes(i))};
~~~
