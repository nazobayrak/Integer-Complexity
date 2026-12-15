# Close factor 7,169,421 by reusing a verified child

Set R=((2^141−1)/7−1)/72, d=7,169,421 and Z=(R−2)/d=771462408096568871907277146307579. The [inherited exact census](https://github.com/nazobayrak/Integer-Complexity/blob/6f7de7f9ea5a5a54b94f1492fc9f90bf30b922d2/dyadic-certificates/IC-141-factor5199-add-three/results.json) still included the product root (d,Z) at parent budget 259. The [factor-2389807 proof](https://github.com/nazobayrak/Integer-Complexity/tree/bc27a696d70f00826dd52b9237797c43bb7f8e68/dyadic-certificates/IC-141-factor2389807-closed) contains the replayed row [771462408096568871907277146307579,213], thus C(Z)≥214. Reuse this exact bound, not a probable factorization or a stabilization assumption.

Independently build the exact maxima at budgets ≤45 by residue modulo 256. The residue of d is 141 and its largest attainable value there is 6,495,885, below d. Each row initializes from the preceding budget and considers every root split and every pair of attainable residues. Positivity makes a maximum in each child sufficient for both operations; the output residue is fixed by the child residues. The construction therefore proves C(d)≥46. Consequently the total child costs are at least 46+214=260, excluding this product. This is a newly excluded root, but not a fresh proof of the child's lower bound.

The inherited count drops from 23 to **22**. The result does not certify k=141; the highest fully certified exponent remains 140.

## Replay

First replay the linked factor-2389807 packet to verify the cited row. Then save the block as replay.js and run node replay.js. Its modulus-256 recurrence independently proves the other child bound and checks the exact product.

```js
const m=256,d=7169421n,res=Number(d%BigInt(m)),H=50;
const D=[[],Array(m).fill(0n)];D[1][1]=1n;
for(let b=2;b<=H;b++){
 const row=D[b-1].slice();
 for(let i=1;i<=b-i;i++){
  const a=D[i],c=D[b-i];
  for(let u=0;u<m;u++)if(a[u])for(let v=0;v<m;v++)if(c[v]){
   const j=(u+v)%m,t=a[u]+c[v];if(t>row[j])row[j]=t;
   const k=u*v%m,p=a[u]*c[v];if(p>row[k])row[k]=p;
  }
 }
 D.push(row);
}
const z=D.slice(44).map(row=>String(row[res]));
if(D[45][res]>=d)throw Error('failed bound');
const R=5530938789318110898198342825557629341761n;
if((R-2n)%d!==0n||(R-2n)/d!==771462408096568871907277146307579n)throw Error('factor mismatch');
console.log(JSON.stringify({res,max45:String(D[45][res]),budgets44to50:z,child:String((R-2n)/d)}));
```
