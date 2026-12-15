# Unbounded simultaneous prime-order first-hit gap with exact equal output

General positive read-once ordered binary addition trees, arbitrary declared occurrence weights, fixed addition fee A (multiplication fee irrelevant). Extend S65 general-exact-output-additive-first-hit-dec15.md. Mark the occurrence 8; depth counts upward from that leaf, leaf depth zero. Fixed targets ord_25=5 and ord_49=21. No literal-one complexity or specialized targets.

Let M=1225=25*49. For n>=0 ordered leaves are (3,8,M repeated n times,5), with the second occurrence marked. A_0=3+8, B_0=8, A_{j+1}=A_j+M, B_{j+1}=B_j+M, using distinct new occurrences. T_n=A_n+5, S_n=3+(B_n+5). These are two parenthesizations of identical ordered leaves. Both output 16+nM, use n+2 additions, have marked-path length n+2 edges, and cost sum of declared occurrence weights+(n+2)A. They are connected by ordinary associative rotations; no permutation, reuse, or value-dependent cost.

## Proof
T path: 8 at d=0; 11+(d-1)M for 1<=d<=n+1; 16+nM at d=n+2.
S path: 8+dM for 0<=d<=n; 13+nM at d=n+1; 16+nM at d=n+2.
The exact orders mod (25,49) at values 8,11,13,16 are respectively (20,7),(5,21),(20,14),(5,21), by modular enumeration. Since every path value has one of these four residue signatures, every path value is a unit at both primes. Thus tau(T)=1 and tau(S)=n+2, gap n+1. This is maximal for a shared marked-path length D=n+2 if the common marked leaf does not hit and the common root hits: both first-hit depths lie in [1,D]. If leaf hits, both depths zero. Therefore no depth-independent bound, even with a fixed finite leaf alphabet and fixed targets. Both marked-path ordinary valuation peaks are (0,0); whole-tree peaks also match: (2,2) for n>=1 because M=5^2*7^2, and (1,0) for n=0. Internal nodes away from marked path are only leaves in this construction. The proof concerns fixed moduli, not simultaneous all levels with the same padding. For any fixed larger levels one may choose padding divisible by their common modulus, but that is a different family.

## Replay (Node.js)
```js
const assert=require('node:assert/strict');
const leaf=(value,id)=>({value:BigInt(value),id});
const add=(l,r)=>({l,r});
const value=t=>t.id!==undefined?t.value:value(t.l)+value(t.r);
const leaves=t=>t.id!==undefined?[t.id]:[...leaves(t.l),...leaves(t.r)];
const count=t=>t.id!==undefined?0:1+count(t.l)+count(t.r);
function path(t,id){if(t.id!==undefined)return t.id===id?[t.value]:null;const p=path(t.l,id)||path(t.r,id);return p?[...p,value(t)]:null;}
function order(x,m){let y=1n;for(let i=1;i<=Number(m);i++){y=y*x%m;if(y===1n)return i;}return null;}
const sig=x=>[order(x,25n),order(x,49n)];
const hit=p=>p.findIndex(x=>{const [a,b]=sig(x);return a===5&&b===21;});
let checked=0;
for(let n=0;n<=100;n++){
 const a=leaf(3,0),b=leaf(8,1),c=leaf(5,n+2);
 let A=add(a,b),B=b;
 for(let j=0;j<n;j++){const x=leaf(1225,j+2);A=add(A,x);B=add(B,x);}
 const T=add(A,c),S=add(a,add(B,c));
 const p=path(T,1),q=path(S,1);
 assert.deepEqual(leaves(T),leaves(S));
 assert.deepEqual(leaves(T),Array.from({length:n+3},(_,i)=>i));
 assert.equal(count(T),n+2);assert.equal(count(S),n+2);
 assert.equal(value(T),16n+1225n*BigInt(n));assert.equal(value(S),value(T));
 assert.equal(p.length,n+3);assert.equal(q.length,n+3);
 assert.equal(hit(p),1);assert.equal(hit(q),n+2);
 for(const x of [...p,...q])assert.ok(x%5n!==0n&&x%7n!==0n);
 checked++;
}
console.log({checked,maxVerifiedGap:101,targets:[5,21]});
```
Executed before commit, 101 pairs checked. No literature priority claim or shared index changes.
