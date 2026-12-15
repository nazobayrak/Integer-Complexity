# S51 late pass: peak internal prime valuations under reassociation

Parent: S51 dec15-two-prime-rotation-lattice-price.md at a8936b1796cd2ecdf67cd4c858b3d172870d41ae. That fixed-menu model sees only root valuation and cost, so value-preserving equal-cost rotations are invisible. Here the objective instead sees internal nodes.

For positive integer trees and prime p let P_p(T)=max valuation v_p(value(v)) over internal nodes including root (empty maximum defined as 0). Proper internal peak excludes the root; all-node peak includes leaves. Maximize both coordinates for distinct primes p,r in Pareto order. Fixed leaf labels/weights, operation counts, numerical output and total declared cost. Costs local in operand values; copies separately charged.

Local theorem: reassociating ((A o B) o C) to (A o (B o C)) for o=+ or * preserves values of root and ancestors. Let K_p be maximum valuation over all unchanged eligible nodes (0 if none). Then old and new peaks are max(K_p,v_p(a o b)) and max(K_p,v_p(b o c)). Same independently for r. This holds for internal, proper internal and all-node conventions with their respective unchanged sets; the rotated intermediate must be eligible. Strict tradeoff (old better at p, new better at r) iff v_p(a o b)>max(K_p,v_p(b o c)) and v_r(b o c)>max(K_r,v_r(a o b)). Proof: only the intermediate node is removed/inserted; a maximum strictly increases iff the inserted value exceeds all retained values and the removed value. Equal cost iff c_o(a,b)+c_o(a o b,c)=c_o(b,c)+c_o(a,b o c) under unchanged local costs. For arbitrary reassigned site charges include their deltas.

Obstruction: in a multiplication-only positive integer grammar with root included, each node divides root, so peak for every prime equals root valuation (except leaf-only internal convention where peak=0). More generally any reassociation inside a multiplication region cannot change a root-inclusive internal peak, because the unchanged region root is an internal node and its valuation dominates both intermediate products. This need not hold if the region root is excluded (proper peak at global root) or an additive rotation changes intermediates. For example pure product ((3*7)*5) vs 3*(7*5) has proper internal peaks (1,0) vs (0,1) at primes 3,5, though root-inclusive peaks both (1,1). No global invariance for proper peaks is asserted.

## Smallest by number of leaves, concrete Pareto frontier
p=3,r=5; leaf multiset [4,5,5], w(4)=2,w(5)=3. Declare c_+(a,b)=1+min(a,b), c_*(a,b)=2 (unused). Two additions, zero multiplications. (4+5)+5 and 4+(5+5) both value 14, leaf cost 8, addition costs respectively 5+6 and 6+5, total 19. Intermediate values 9 and 10 give internal peaks (2,0) and (0,1); root 14 coprime to both. Proper peaks same. Both are Pareto-optimal even allowing all leaf permutations because the only possible pair sum is 9 or 10. A binary reassociation requires three nonempty constituent subtrees, hence at least three leaves and two operations; no smaller binary tree can exhibit it. This is size minimal, not a claim of minimal labels or weights.

All-node convention masks the 5-gain here because leaves include 5. A second equally size-minimal example works for all three conventions: leaves [1,4,2], declared weights w(1)=2,w(4)=2,w(2)=3, same operation costs. (1+4)+2 vs 1+(4+2) both value 7, cost 12 (leaf cost 7, addition charges 2+3 or 3+2). Intermediate 5 vs 6 gives peaks (0,1) vs (1,0); all leaves and root units at 3,5. Other pair sum 3 yields (1,0); hence both Pareto-optimal even across permutations, regardless of whether other permutations meet cost. Leaf 1 here is merely a declared weighted label, not a literal-one complexity model.

Replay below checks all permutations of first multiset and the second ordered rotation, and 6912 multiplication root-invariance triples/prime checks. Executed numerical computations returned stated results; packaged assertions added for reproducibility.
```js
const v=(n,p)=>{let k=0;while(n%p===0){n/=p;k++}return k};
const rates=(a,b)=>1+Math.min(a,b);
const w=x=>({4:2,5:3,1:2,2:3}[x]??x);
function tree(a,b,c,right){
 let x=right?b+c:a+b,z=a+b+c;
 return {z,cost:w(a)+w(b)+w(c)+(right?rates(b,c)+rates(a,x):rates(a,b)+rates(x,c)),
 proper:[v(x,3),v(x,5)],internal:[3,5].map(p=>Math.max(v(x,p),v(z,p))),
 all:[3,5].map(p=>Math.max(...[a,b,c,x,z].map(n=>v(n,p))))};
}
const assert=x=>{if(!x)throw Error('mismatch')};
let out=[];
for(const a of [4,5])for(const b of [4,5])for(const c of [4,5])
 if(a+b+c===14)out.push({a,b,c,L:tree(a,b,c,false),R:tree(a,b,c,true)});
assert(out.length===3);
for(const t of out)for(const x of [t.L,t.R]){
 assert(x.z===14&&x.cost===19&&['2,0','0,1'].includes(x.internal.join(',')));
}
assert(out[0].L.internal.join(',')==='2,0'&&out[0].R.internal.join(',')==='0,1');
const unit=[tree(1,4,2,false),tree(1,4,2,true)];
assert(unit.every(x=>x.z===7&&x.cost===12));
assert(unit[0].all.join(',')==='0,1'&&unit[1].all.join(',')==='1,0');
let checks=0;
for(const p of [2,3,5,7])for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let c=1;c<=12;c++){
 let root=v(a*b*c,p);
 assert(Math.max(root,v(a*b,p))===root&&Math.max(root,v(b*c,p))===root);checks++;
}
assert(checks===6912);
console.log({out,unit,checks});
```
Scope: valuation depth, not multiplicative order of units; no literature priority claim, no specialized complexity targets. Pareto maximization chosen explicitly; the two vectors are also incomparable under minimization, but frontier claims here use maximization.
