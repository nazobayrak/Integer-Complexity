# Two-prime order first-hit depth under cost-preserving mixed rotations

General positive read-once binary arithmetic trees, arbitrary declared leaf occurrence weights, fixed separate addition and multiplication charges A,M. A mixed rotation means a permitted change of parenthesization/operation placement preserving labelled occurrences and the counts of each operation; not an algebraic identity or a value-preserving rewrite. Follow the unique ancestral path from a distinguished occurrence, indexing its leaf at depth 0 and each ancestor one higher (bottom-up local depth, not depth measured from root). At any node evaluate its full subtree. Define the first joint hit for fixed prime-power orders as the least path depth where both exact multiplicative orders are the required orders, infinity if none. Nonunits have no order. This is a path invariant, not a statement about all nodes at a level.

## Witness
Take a=2,b=14,c=16, marked occurrence a. Compare X=(a+b)c and Y=ac+b, two allowed operation placements of the same three-leaf mixed tree inventory. Both have one addition (both operands >1), one multiplication, identical declared occurrence weights. Example weights (3,4,6), A=2,M=5 give cost 20 each, or arbitrary weights give sum(w)+A+M. All path values are units at primes 5 and 7. The first nonunit addition occurs at depth 1 in X and depth 2 in Y.

| depth | X value | orders mod 5,25,7,49 | Y value | orders mod 5,25,7,49 |
|---|---:|---|---:|---|
|0|2|4,20,3,21|2|4,20,3,21|
|1|16|1,5,3,21|32|4,4,3,21|
|2|256|1,5,3,21|46|1,5,3,21|

Target orders (ord25,ord49)=(5,21). First hit depths are 1 and 2. In fact at depth 1 the joint conditions also differ if interpreted as divisibility by the required orders (5 divides the first order 5 but not 4; 21 divides both second orders). Final valuation pairs (v5,v7)=(0,0) on both outputs, necessarily so for final ordinary multiplicative orders to exist. More strongly both have (v5(x-1),v7(x-1))=(1,0), and identical order-lifting signatures: ord5=1, ord7=3, v5(x-1)=1, v7(x^3-1)=1. Thus at every k>=1 both roots have orders 5^(k-1) and 3*7^(k-1) respectively by odd-prime lifting; endpoint signatures cannot determine first-hit depth. At depth 1, 16 has the same lifting signature as both roots, whereas 32 has ord5=4 and v5(32^4-1)>=2, so cannot meet the same exact 5-power order at any level. No requirement of matching root values is asserted.

Proof of orders: direct modular multiplication replay below gives least positive exponent. The lifting statement follows by binomial expansion: if v_p(z-1)=s>=1 for odd p then v_p(z^p-1)=s+1, while raising to a positive exponent coprime to p leaves s unchanged. Apply to the prime-level order power. All assertions at finite levels checked below before commit. The three-leaf size is minimal for relocation involving both binary operations; no lexicographic minimality claim for this stronger witness.

## Exact replay (Node.js)

```js
const assert=require('node:assert/strict');
function order(x,m){let y=1n;for(let d=1;d<=Number(m);d++){y=y*x%m;if(y===1n)return d;}return null;}
function v(x,p){let k=0;while(x%p===0n){x/=p;k++;}return k;}
const a=2n,b=14n,c=16n;
const paths=[[a,a+b,(a+b)*c],[a,a*c,a*c+b]];
const rows=paths.map(path=>path.map(x=>[5n,25n,7n,49n].map(m=>order(x,m))));
assert.deepEqual(rows,[[[4,20,3,21],[1,5,3,21],[1,5,3,21]],[[4,20,3,21],[4,4,3,21],[1,5,3,21]]]);
const first=rows.map(r=>r.findIndex(x=>x[1]===5&&x[3]===21));
assert.deepEqual(first,[1,2]);
for(const path of paths){const x=path[2];assert.deepEqual([v(x,5n),v(x,7n)],[0,0]);assert.deepEqual([v(x-1n,5n),v(x-1n,7n)],[1,0]);assert.deepEqual([v(x-1n,5n),v(x**3n-1n,7n)],[1,1]);}
console.log({rows,first});
```

No literal-one complexity, specialized targets, or shared index modifications. No literature priority claim.
