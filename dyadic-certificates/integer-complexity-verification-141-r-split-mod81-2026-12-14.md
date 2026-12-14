# Exact outer additive screen for R at budget 261 (mod 81)

Verification lane, 2026-12-14 UTC. Put Q=(2^141−1)/7 and R=(Q−1)/72=5530938789318110898198342825557629341761. This note addresses only additive roots of R at total cost ≤261. It does not close R, an exterior demand, or exponent 141.

**Result.** Ordinary growth and exact small costs reduce the candidates to 30 smaller summands ≤81. The previous fourteen-modulus screen gave the same survivors on this row. A single exact residue table modulo 81 already rules out 13 of those: **17, 19, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 36**. Modulo 27 by itself rules out 22, 25, 26, 28, 30, 36. This pass proves the listed additive split exclusions, not unrestricted descendant bounds for the rejected small summands beyond the budgets stated below.

| Smaller summand | Exact cost | Budget left for R−a | Residue mod 81 |
|---:|---:|---:|---:|
| 17 | 9 | 252 | 69 |
| 19 | 9 | 252 | 67 |
| 20 | 9 | 252 | 66 |
| 21 | 9 | 252 | 65 |
| 22 | 10 | 251 | 64 |
| 24 | 9 | 252 | 62 |
| 25 | 10 | 251 | 61 |
| 26 | 10 | 251 | 60 |
| 27 | 9 | 252 | 59 |
| 28 | 10 | 251 | 58 |
| 30 | 10 | 251 | 56 |
| 32 | 10 | 251 | 54 |
| 36 | 10 | 251 | 50 |

Mod 81 leaves 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18. In particular, it does not by itself rule out 12, 13, 14, or 18. Combining the existing [split 12 and 13](IC-141-R13-R12/README.md), [split 14](IC-141-R14-plus/README.md) and [split 18](integer-complexity-verification-certified-descendant-r-minus-18.md) descendant certificates leaves 1–11, 15 and 16 unresolved **by this combination**. This is not a claim that every other repository method leaves those exact candidates.

## Completeness and executable check

Let E(t) be the maximum positive value at budget t. For a root R=a+b with a≤b and a using i leaves, b≥R/2 and b≤E(261−i), so a≤max{E(i): 2E(261−i)≥R}. The code checks the exact root recurrence for E and computes this cap (81); it prices each a up to the cap by the complete smaller-integer recurrence (all sums and proper products). The ordinary filter retains exactly the smaller a for which E(261−C(a))≥R−a. For the stronger filter, every residue maximum is attainable, and increasing either child to the maximum in its residue preserves parent residue and weakly increases value, so the residue recurrence is exact. Comparing against a maximum rules out the root split; passing the screen is not a construction.

I executed the full positive-residue recurrences for moduli 27 and 81, plus a separate instance at 81 with the [IC-08A witness-type product pruning](../research-tracks/ic-08a/README.md). Their mod-81 candidate rows agree exactly. No factorization, low-defect catalogue, cache or new benchmark is used in these 13 exclusions; no claim of comparison with every higher modulus. This standalone Node replay implements the unpruned route and checks both observed lists:

~~~js
const assert = require('node:assert/strict');
const scan = (M,T)=>{
const R=(((1n<<141n)-1n)/7n-1n)/72n;
const E=[0n,1n];for(let t=2;t<=261;t++){let x=0n;for(let i=1;i*2<=t;i++)for(const q of [E[i]+E[t-i],E[i]*E[t-i]])if(q>x)x=q;E.push(x);}
let cap=0n;for(let i=1;i<=260;i++)if(2n*E[261-i]>=R&&E[i]>cap)cap=E[i];
const C=[0,1];for(let n=2;n<=Number(cap);n++){let c=n;for(let a=1;a*2<=n;a++)c=Math.min(c,C[a]+C[n-a]);for(let a=2;a*a<=n;a++)if(n%a===0)c=Math.min(c,C[a]+C[n/a]);C.push(c);}
const D=Array.from({length:T+1},()=>Array(M).fill(0n));D[1][1]=1n;
for(let t=2;t<=T;t++){D[t]=D[t-1].slice();let Q=D[t];for(let i=1;i*2<=t;i++){const A=D[i],B=D[t-i]; for(let a=0;a<M;a++)if(A[a])for(let b=0;b<M;b++)if(B[b]){let j=(a+b)%M,x=A[a]+B[b];if(x>Q[j]){Q[j]=x;}{j=a*b%M;x=A[a]*B[b];if(x>Q[j]){Q[j]=x;}}}} }
const a=[];for(let x=1;x<=Number(cap);x++){const n=R-BigInt(x),budget=261-C[x];if(n<=E[budget]){const r=Number(n%BigInt(M));a.push([x,C[x],budget,r,budget<=T?n>D[budget][r]:null]);}}
return {M,cap:String(cap),a};
};
const ordinary = scan(27, 260);
const stronger = scan(81, 260);
assert.equal(stronger.cap, '81');
assert.equal(stronger.a.length, 30);
assert.deepEqual(ordinary.a.filter(row=>row[4]).map(row=>row[0]), [22,25,26,28,30,36]);
assert.deepEqual(stronger.a.filter(row=>row[4]).map(row=>row[0]), [17,19,20,21,22,24,25,26,27,28,30,32,36]);
~~~

Verified against Git main's [earlier odd-core screen](integer-complexity-verification-exponent-141-odd-core-demands.md), the R14+ and R13/R12 packets and the recent IC-08A replay work. The earlier screen used fourteen moduli on eleven rows. The equality of survivor lists established here applies only to its d=1 row; it yields a smaller standalone replay, not new frontier exclusions. The Drive evidence register's prior R−18 statement and the older R−14 bound are separate historical entries; the register was left intact. The migration ledger records the older packets, not this new screen. No Drive moves or writes.

Next: the prior R−18 report already ruled out the additive roots of descendants R−11, R−15 and R−16 at budget 253. Try proving a complete product-root exclusion for one of those descendants, retaining unknown factorization or an unchecked factor pair as an open obligation.

## Modulus 243 follow-up

The same exact recurrence at modulus 243 excluded 14 candidates: 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 30, 32, 36. It adds just a=18 relative to 81. This independently excludes split 18 directly at the outer boundary: C(18)=8 and the residue-230 envelope at budget 253 lies below R−18. No descendant factorization is required for this conclusion. This is a second, simpler proof of a previously certified outer split, not a new exclusion. Splits 12, 13 and 14 still need their separate certificates; the combined unresolved set is unchanged.

The 243 check used IC-08A's witness-bit product pruning. To replay via the full recurrence above, run `scan(243,260)` and assert the list printed here (expect slower execution). For the executed route, use the equivalent JS below; products are skipped only for an unattainable entry, a carried witness, or a product witness that reassociates to an earlier root split, as proved in IC-08A.

~~~js
const scanPruned = (M,T)=>{
const R=(((1n<<141n)-1n)/7n-1n)/72n;
const E=[0n,1n];for(let t=2;t<=261;t++){let x=0n;for(let i=1;i*2<=t;i++)for(const q of [E[i]+E[t-i],E[i]*E[t-i]])if(q>x)x=q;E.push(x);}
let cap=0n;for(let i=1;i<=260;i++)if(2n*E[261-i]>=R&&E[i]>cap)cap=E[i];
const C=[0,1];for(let n=2;n<=Number(cap);n++){let c=n;for(let a=1;a*2<=n;a++)c=Math.min(c,C[a]+C[n-a]);for(let a=2;a*a<=n;a++)if(n%a===0)c=Math.min(c,C[a]+C[n/a]);C.push(c);}
const D=Array.from({length:T+1},()=>Array(M).fill(0n)), W=Array.from({length:T+1},()=>new Uint8Array(M));D[1][1]=1n;W[1][1]=1;
for(let t=2;t<=T;t++){D[t]=D[t-1].slice();let Q=D[t], z=W[t];for(let i=1;i*2<=t;i++){const A=D[i],B=D[t-i], w=W[i]; for(let a=0;a<M;a++)if(A[a])for(let b=0;b<M;b++)if(B[b]){let j=(a+b)%M,x=A[a]+B[b];if(x>Q[j]){Q[j]=x;z[j]=1;}if(w[a]){j=a*b%M;x=A[a]*B[b];if(x>Q[j]){Q[j]=x;z[j]=0;}}}} }
const a=[];for(let x=1;x<=Number(cap);x++){const n=R-BigInt(x),budget=261-C[x];if(n<=E[budget]){const r=Number(n%BigInt(M));a.push([x,C[x],budget,r,budget<=T?n>D[budget][r]:null]);}}
return {M,cap:String(cap),a};
};
assert.deepEqual(scanPruned(243,260).a.filter(row=>row[4]).map(row=>row[0]), [17,18,19,20,21,22,24,25,26,27,28,30,32,36]);
~~~
