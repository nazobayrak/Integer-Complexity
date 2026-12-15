# General prime-level retention under weighted local tree refactoring (S51, Dec 15)

Scope: arbitrary positive integer leaf labels, arbitrary declared leaf weights and nonnegative local operation costs. No literal-one complexity or special targets. A tree is not a DAG: a duplicated subtree incurs its entire cost again.

For prime p and level k>=1 define I(x)=1 if p^k divides x, else 0. H(T)=sum of I(value(v)) over all nodes (including leaves). Define W(T) recursively as leaf declared weight or W(A)+W(B)+c_o(a,b), where o is + or *, a,b are child values, and c_+,c_* are separately declared functions of ordered child values. Site-dependent costs also obey the direct removed/inserted cost ledger if unchanged sites retain their charges; the simplified formulas below assume value-local functions and unchanged copies. This is a profile of divisibility occurrences, not a count of independently extractable factors.

Local replacement lemma: if subtree value is preserved, all ancestor values and all nodes outside replacement are unchanged, by induction to root. Thus the global profile change at each prime-power level is exactly H(new)-H(old), and the cost change is W(new)-W(old) under the local cost model. Output valuation is preserved at every level; internal divisibility need not be. If cost labels of outside nodes are reassigned this cost conclusion needs their additional deltas.

Reassociation ((A o B) o C) -> (A o (B o C)), o in {+,*}: values unchanged, internal profile delta I(b o c)-I(a o b), since only intermediate node changes. Exact cost delta c_o(b,c)+c_o(a,b o c)-c_o(a,b)-c_o(a o b,c). For constant per-operator rates delta zero, but not generally for nonuniform rates. At a level, an old intermediate divisible by p^k is retained iff new intermediate also divisible by p^k. For multiplication use v_p(b)+v_p(c)>=k; for addition use b=-c mod p^k. In particular if both old and new intermediate are divisible, the profile is unchanged; if neither is divisible it is also unchanged. A pure product region has root valuation equal to sum of child valuations independent of ordering, while internal partial sums of valuations can change.

Distribution A*(B+C) -> A*B+A*C: output unchanged, but A is duplicated and an additive intermediate is replaced by two products. Exact profile delta H(A)+I(ab)+I(ac)-I(b+c); exact cost delta W(A)+c_*(a,b)+c_*(a,c)+c_+(ab,ac)-c_+(b,c)-c_*(a,b+c). If p^k|b+c, that old internal occurrence has a new product occurrence at this level iff v_p(a)+max(v_p(b),v_p(c))>=k; otherwise no new product retains it (the output still does, and duplicated A may affect total profile). The necessary and sufficient condition for total profile nondecrease is H(A)+I(ab)+I(ac)>=I(b+c). Factoring reverses these deltas. For a specified budget and a specified set of levels, a local rewrite is feasible and profile-nondecreasing iff its new total cost fits the budget and each corresponding delta is nonnegative. This is an exact rule for these statistics, not a global optimality theorem.

If labels have form b^e with p not dividing b, an additive cancellation between unit terms x*b^e and y*b^f (p not dividing x*y) occurs at level k iff b^(e-f)=-y/x mod p^k (negative exponents interpreted via inverses). If a solution r exists it is exactly e-f=r mod ord_{p^k}(b), by the kernel of the exponent homomorphism. If no solution exists no such retention. No multiplicative order is used for nonunits; direct congruence is always valid.

## Weighted example
p=5; leaf weights w(2)=4,w(3)=1,w(22)=7; c_+(a,b)=1+v_5(a+b), c_*(a,b)=3+2*v_5(ab). All charges positive and nonuniform. A=2,B=3,C=22. Table (tree,value,cost,H_5,1,H_5,2,H_5,3):
- (2+3)+22,27,15,1,0,0
- 2+(3+22),27,16,1,1,0
- 2*(3+22),50,22,2,2,0
- 2*3+2*22,50,25,1,1,0
Proof: 5 and 25 have valuations 1 and 2; 27 has valuation 0. Products 6 and 44 have valuation 0, root 50 has valuation 2. Reassociation costs 12+2+1=15 vs 12+3+1=16. Distribution costs 12+3+7=22 vs 16+3+3+3=25, including duplicate leaf 2. Thus a cost increase can accompany either gain or loss of internal prime-power retention without changing output. These are declared costs, not arithmetic complexity bounds.

## Replay
Executed 20,736 rewrite checks (four primes, 12^3 triples, two rotations and one distribution), all levels 1..4, plus the concrete example. The finite checks supplement rather than replace proof.
```js
const v=(n,p)=>{let k=0;while(n%p===0){n/=p;k++}return k};
const leaf=n=>({n,w:({2:4,3:1,22:7})[n]??n,children:[]});
const op=(o,a,b,p)=>{let n=o==='+'?a.n+b.n:a.n*b.n;return {n,w:(o==='+'?1+v(n,p):3+2*v(n,p)),children:[a,b]}};
const cost=t=>t.w+t.children.reduce((s,x)=>s+cost(x),0);
const H=(t,p,k)=>Number(v(t.n,p)>=k)+t.children.reduce((s,x)=>s+H(x,p,k),0);
const assert=x=>{if(!x)throw Error('mismatch')};
let cases=0;
for(const p of [2,3,5,7])for(let a=1;a<=12;a++)for(let b=1;b<=12;b++)for(let c=1;c<=12;c++){
 const A=leaf(a),B=leaf(b),C=leaf(c);
 for(const o of ['+','*']){
 const L=op(o,op(o,A,B,p),C,p),R=op(o,A,op(o,B,C,p),p);
 assert(L.n===R.n);
 for(let k=1;k<=4;k++)assert(H(R,p,k)-H(L,p,k)===Number(v(R.children[1].n,p)>=k)-Number(v(L.children[0].n,p)>=k));
 assert(cost(R)-cost(L)===R.children[1].w-L.children[0].w);
 cases++;
 }
 const L=op('*',A,op('+',B,C,p),p),R=op('+',op('*',A,B,p),op('*',A,C,p),p);
 assert(L.n===R.n);
 for(let k=1;k<=4;k++)assert(H(R,p,k)-H(L,p,k)===H(A,p,k)+Number(v(a*b,p)>=k)+Number(v(a*c,p)>=k)-Number(v(b+c,p)>=k));
 assert(cost(R)-cost(L)===cost(A)+R.w+R.children[0].w+R.children[1].w-L.w-L.children[1].w);
 cases++;
}
const p=5,A=leaf(2),B=leaf(3),C=leaf(22);
const examples=[op('+',op('+',A,B,p),C,p),op('+',A,op('+',B,C,p),p),op('*',A,op('+',B,C,p),p),op('+',op('*',A,B,p),op('*',A,C,p),p)].map(t=>({value:t.n,cost:cost(t),H:[1,2,3].map(k=>H(t,p,k))}));
assert(cases===20736);
console.log({cases,examples});
```
Replay rates depend only on output, so the rotation root charges cancel in that replay; the general theorem retains all four terms for operand-dependent costs. No test of arbitrary cost functions or order congruences is claimed; those follow algebraically. No external literature novelty claim.
