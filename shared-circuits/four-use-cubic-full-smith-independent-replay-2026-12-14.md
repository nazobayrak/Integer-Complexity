# Independent replay of cubic four-use full-system Smith torsion

Research swarm cross-check | 2026-12-14 UTC.

[IC-S06](https://github.com/nazobayrak/Integer-Complexity/blob/acd51c998deefbb3c8ea0533587d2c166b855bfa/research-tracks/ic-s06/cubic-full-system-smith-torsion.md) builds three coprime odd alternating chains sharing one tree helper in four copies; the off-chain terms have independent signed literal partners. All six endpoints are actual positive binary digits. The complete difference matrix, not just a chosen minor of it, reduces to diag(m_1,m_2,m_3) after unit elimination, with largest Smith factor m_1 m_2 m_3. Along lengths m,m+2,m+4 for odd m>=3 this is cubic in helper size. The rational solution uses slopes L_i/m_i, and L_i≡1 mod m_i rules out any exact integer solution for this profile. The exact CRT-grid argument separates residue clusters in general; the following finite check is independent confirmation of the pairing and full-matrix computation, not a substitute for the general proof.

## Sharper universal cubic upper bound

In the existing fundamental-cycle reduction the edge vectors away from ground are incidence roots e_j−e_k on four colors. Consider an oriented simple fundamental cycle. If it avoids ground its length is at most t+1, so its cycle row is a sum of at most t+1 such roots, allowing zero. If it visits ground, the two ground edges have combined copy vector e_j−e_k (because one enters and one leaves ground). The cycle length is at most t+2 but combining those neighbors reduces the root count to at most t+1. A loop at ground contributes zero. Orientations may change signs, which are still incidence roots. Translate this to the three retained coordinates under the column reduction; it means taking the first three coordinates of each root and dropping the zero-sum redundant column.

For residual rank k<=3, expand a nonzero k×k minor multilinearly in these sums; each term is a square subdeterminant of a reduced directed incidence matrix, of magnitude <=1. For completeness, in an incidence submatrix every row has at most two nonzero entries; if each row has two, they have opposite signs and the column sum is zero. Otherwise a row with at most one nonzero entry permits determinant induction. Thus the minor is at most (t+1)^k in magnitude. The top Smith factor divides every maximal-rank minor, giving **E_4(t)<=(t+1)^3**, versus the earlier general bound 2 sqrt(2)(t+2)^3. This holds also in lower rank and rank zero with the torsion-free exponent convention 1. The leading constant is not asserted sharp. Neither result implies any minimum-adder or literal-one statement.

## Exact replay

Checked 120 cases: all 60 unordered pairwise coprime odd length triples from [3,19], with D=64 and 91. Checked all circular gaps, exact opposite signs, complete row count and unit elimination, then computed all first, second and third determinantal divisors of the final 3-by-4 block. The first case (t,Q)=(14,105), the last (50,4845). To replay, run below as the body of a function in Node.js and print the return value.

~~~js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};const ok=b=>{if(!b)throw Error("check");};
function run(ms,D){const S=ms.reduce((a,b)=>a+b),Q=ms.reduce((a,b)=>a*b),L=ms.map(m=>m*D+1),B=L.reduce((a,b)=>a+b),g=S+20,r=Q*(10*B+2*g)+1,h=ms.map((m,i)=>(L[i]+(m-1)*r)/m);ok(h.every(Number.isSafeInteger)&&L.every(l=>l>g));let z=0,o=0;const T=new Map;function add(u,s,v){const e=u%r;T.set(e,[...(T.get(e)??[]),[s,v]]);}
for(let i=0;i<3;i++){let W=4*i*B;for(let a=0;a<ms[i];a++)for(let j=0;j<4;j++){let e=W+a*h[i]+(j?h[j-1]:0),s=(-1)**a;
add(e,s,[o+a,S+j]);if(j&&j!==i+1)add(e,-s,[S+4+z++]);}add(W,-1,[]);add(W+L[i],-1,[]);o+=ms[i];}
const es=[...T.keys()].sort((a,b)=>a-b),A=[];ok(z===2*S&&es.length===3*S+3);for(let i=0;i<es.length;i++){const e=es[i],pair=T.get(e);ok(pair.length===2&&pair[0][0]+pair[1][0]===0&&(es[i+1]??r+es[0])-e>g);
let a=Array(3*S+4).fill(0n);for(let j of pair[0][1])a[j]++;for(let j of pair[1][1])a[j]--;A.push(a);}
let p=0;for(;p<A.length;p++){let i=-1,j=-1;for(let x=p;x<A.length&&i<0;x++)for(let y=p;y<A[0].length;y++)if(A[x][y]===1n||A[x][y]===-1n){i=x;j=y;break;}if(i<0)break;
[A[p],A[i]]=[A[i],A[p]];for(const row of A)[row[p],row[j]]=[row[j],row[p]];
for(let x=p+1;x<A.length;x++){const c=A[x][p]/A[p][p];for(let y=p;y<A[0].length;y++)A[x][y]-=c*A[p][y];}}
const a=A.slice(p).map(row=>row.slice(p));ok(a.length===3&&a[0].length===4);let D1=0n,D2=0n,D3=0n;for(let i=0;i<3;i++)for(let j=0;j<4;j++){
D1=gcd(D1,a[i][j]);for(let k=i+1;k<3;k++)for(let l=j+1;l<4;l++){D2=gcd(D2,a[i][j]*a[k][l]-a[i][l]*a[k][j]);for(let m=k+1;m<3;m++)for(let n=l+1;n<4;n++)D3=gcd(D3,a[i][j]*(a[k][l]*a[m][n]-a[k][n]*a[m][l])-a[i][l]*(a[k][j]*a[m][n]-a[k][n]*a[m][j])+a[i][n]*(a[k][j]*a[m][l]-a[k][l]*a[m][j]));}}
ok(D1===1n&&D2===1n&&D3===BigInt(Q));return [S-1,Q];}
let out=[];for(let i=3;i<=19;i+=2)for(let j=i+2;j<=19;j+=2)for(let k=j+2;k<=19;k+=2)if(gcd(BigInt(i),BigInt(j))===1n&&gcd(BigInt(i),BigInt(k))===1n&&gcd(BigInt(j),BigInt(k))===1n)for(let d of [64,91])out.push(run([i,j,k],d));
return {count:out.length,first:out[0],last:out.at(-1)};
~~~

No Drive or visibility changes. Next: exploit joint constraints across the three fundamental cycles to narrow the cubic leading-constant gap; the independent absolute-value minor bound is intentionally conservative.
