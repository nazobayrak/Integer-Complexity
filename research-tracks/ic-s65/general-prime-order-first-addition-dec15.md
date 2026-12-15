# General arithmetic trees: relocating the unique nonunit addition

Scope: positive integer leaf labels >=2, declared arbitrary occurrence weights, binary read-once trees, constant separate addition and multiplication charges A,M (not depth-, operand-, or value-dependent). Cost is sum of leaf weights plus A times addition count plus M times multiplication count. Prime order means multiplicative order of the evaluated tree value in (Z/p^k Z)^×, undefined for nonunits. No literal-one or specialized target claims.

With exactly three leaf occurrences a,b,c, one addition and one multiplication, all arrangements modulo commutativity are a(b+c), b(a+c), c(a+b), ab+c, ac+b, bc+a. All additions have operands >1. Relocating the addition from below multiplication to the root gives X=a(b+c), Y=ab+c, difference X-Y=c(a-1). Consequently equality of residues modulo p^k holds iff v_p(c)+v_p(a-1)>=k (v_p(0)=infinity). If both are units this gives a sufficient order-invariance condition, not necessary. If c is a unit, residue invariance iff a=1 mod p^k. For an exact order test, for units X,Y let d=ord_{p^k}(X); their orders agree iff Y^d=1 mod p^k and Y^(d/q)!=1 mod p^k for every prime q|d. This follows since ord(Y) divides d iff Y^d=1, and every proper divisor of d divides d/q for some prime q|d. This criterion is valid even for noncyclic unit groups. No claim that different residues must have different orders.

## Minimal separation and all prime-power levels

Use three separate occurrences all labelled 2, with any declared weights w1,w2,w3. X=2*(2+2)=8, Y=2*2+2=6, both cost w1+w2+w3+A+M. These are the only two distinct values attainable with these labels and operation counts. Mod 5 orders are 4 and 1 respectively. For every k>=1 their orders mod 5^k are exactly 4*5^(k-1) and 5^(k-1). Indeed ord_5(8)=4 and 8^4-1=4095 has v5=1; ord_5(6)=1 and 6-1=5. For odd prime p, if v_p(z-1)=s>=1, binomial expansion gives v_p(z^p-1)=s+1: first term has valuation s+1 and all later terms strictly higher. For t coprime to p, v_p(z^t-1)=s by the same expansion. Iterating proves the stated order formula. Thus the attainable order set for the two root-position classes is respectively {4*5^(k-1)} and {5^(k-1)} at every level, disjoint with ratio 4.

Minimality convention: minimize number of leaves first, then lexicographically sorted leaf labels >=2, then prime p with both outputs units. Fewer than three leaves cannot have both operations in a binary tree, so no relocation between addition and multiplication is possible. (2,2,2) is the smallest allowed multiset. At p=2 both outputs are nonunits, at p=3 Y is a nonunit, and p=5 separates. This does not assert minimal prime across other multisets or if labels 1,0,negative values are allowed. Equal cost does not force equal order, even with identical labels and no choice of permutation.

## Replay (Node.js)

```js
const assert=require('node:assert/strict');
function order(x,m){
 x%=m;let y=1n;
 for(let d=1n;d<=m;d++){y=y*x%m;if(y===1n)return d;}
 return null;
}
for(let k=1;k<=6;k++){
 const m=5n**BigInt(k),s=5n**BigInt(k-1);
 assert.equal(order(8n,m),4n*s);
 assert.equal(order(6n,m),s);
}
assert.equal(order(8n,2n),null);
assert.equal(order(6n,2n),null);
assert.equal(order(6n,3n),null);
let checks=0;
for(let a=2n;a<=12n;a++)for(let b=2n;b<=12n;b++)for(let c=2n;c<=12n;c++)
 for(const p of [2n,3n,5n,7n])for(let k=1;k<=3;k++){
 const m=p**BigInt(k),x=a*(b+c),y=a*b+c;
 assert.equal((x-y)%m===0n,c*(a-1n)%m===0n);
 checks++;
 }
assert.equal(checks,15972);
console.log({checks,levels:6});
```

Replay executed independently in JS isolate before commit. Scope is general weighted arithmetic trees only. No literature priority claim; order-lifting and congruence ingredients are elementary classical number theory. No shared index edits.
