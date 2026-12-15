# Exact-output two-prime first-hit separation by addition reassociation

General positive read-once binary arithmetic trees, arbitrary occurrence weights, fixed operation fees. Prior S65 general-two-prime-first-hit-rotation-dec15.md used unequal outputs. Compare (a+b)+c and a+(b+c), mark middle leaf b, depth bottom-up from b. Target joint exact orders at root, primes 5,7 at level 2. All labels >=2. Both additions have operands >1. No claim for value-dependent costs.

Take (a,b,c)=(3,8,5). Both roots 16, cost sum weights + 2A, paths (8,11,16) and (8,13,16). Orders mod (25,49) respectively [(20,7),(5,21),(5,21)] and [(20,7),(20,14),(5,21)]. Thus first hits 1 and 2, same path length. All marked-path values units; peak ordinary valuations at both primes zero on both paths. Even whole-tree peak valuations agree, (1,0), due to shared leaf 5. Order first-hit is distinct from valuation peak.

At 11 and 16 prime orders are (1,3) and lifting valuations (v5(x-1),v7(x^3-1))=(1,1). Odd-prime order lifting by binomial expansion gives (5^(k-1),3*7^(k-1)) at every k>=1. At 8 and 13 order mod 5 is 4, hence they cannot hit at any level. Separation holds even for independently chosen positive levels for the two primes.

## Minimality convention
Fix primes and level (25,49), middle marked leaf, exact root-order target allowed to vary, minimize leaf count then sum of labels >=2, then lexicographic ordered triple after identifying reversal (a<c; a=c cannot separate). Two leaves cannot reassociate. Exhaust all triples with total 6..16. Without demanding every path value be a unit, first witness (2,2,5), output 9, target (10,21), paths (2,4,9) and (2,7,9), second intermediate nonunit mod 49. With all marked-path values units, first witness (3,8,5), output 16, also preserving earlier S65 target (5,21). Not minimal over other primes, arbitrary marking, labels including 1, or all tree grammars. Replay verifies 125 triples and exact signatures, executed before commit.

## Replay (Node.js)
```js
const assert=require('node:assert/strict');
function ord(x,m){let y=1;for(let d=1;d<=m;d++){y=y*x%m;if(y===1)return d;}return null;}
const sig=x=>[ord(x,25),ord(x,49)],eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const paths=[[8,11,16],[8,13,16]];
assert.deepEqual(paths.map(p=>p.map(sig)),[[[20,7],[5,21],[5,21]],[[20,7],[20,14],[5,21]]]);
let minima={},checked=0;
for(let n=6;n<=16;n++)for(let a=2;a<=n-4;a++)for(let b=2;b<=n-a-2;b++){
 const c=n-a-b;if(a>=c)continue;checked++;
 const t=sig(n),l=sig(a+b),r=sig(b+c),z=sig(b);
 if(t.includes(null)||eq(z,t)||eq(l,t)===eq(r,t))continue;
 const row={a,b,c,n};
 if(!minima.general)minima.general=row;
 if([l,r,z].every(x=>!x.includes(null))&&!minima.pathUnits)minima.pathUnits=row;
}
assert.deepEqual(minima,{general:{a:2,b:2,c:5,n:9},pathUnits:{a:3,b:8,c:5,n:16}});
function v(x,p){let k=0;while(x%p===0){x/=p;k++;}return k;}
for(const x of [11,16])assert.deepEqual([ord(x,5),ord(x,7),v(x-1,5),v(x**3-1,7)],[1,3,1,1]);
for(const x of [8,13])assert.equal(ord(x,5),4);
for(const path of paths)assert.deepEqual(path.map(x=>[v(x,5),v(x,7)]),[[0,0],[0,0],[0,0]]);
console.log({checked,minima,paths});
```
No specialized targets or shared-index changes. No literature priority claim.
