# What prime-valuation laws remember: distributional reduction and inverse pole theorems

2026-12-15. Continues 74d76a6f5186f67b474226dc3db99b70a3c84b06 (Haar mixture, rational local zeta and leading pole order) and d48670fced9e2c71c975201398714794da41465d (coordinate-sensitive divisibility reconstruction). General independent-leaf +/* trees, no costs or targets. No priority claim in wider literature.

## 1. Universal invisibility and normal reduction

Write u=1/p, G geometric with P(G=j)=(1-u)u^j. By the prior theorem V=K+G, independently, where K is zero at a leaf, a minimum at addition, and K_L+K_R+G at multiplication. Hence equality of K laws and V laws are equivalent. Since K>=0, addition of a fresh Haar leaf absorbs the other summand: x+T has exactly the leaf law at every prime, even as a full output distribution. This equivalence is preserved by all independent-leaf outer contexts.

Reduce bottom-up by flattening like operations, ignoring child order, and replacing every addition with a leaf child by one leaf; flatten again as needed. The result is a deterministic reduced unordered tree up to isomorphism (defined bottom-up, not an assertion of uniqueness of every possible rewriting sequence). All remaining addition vertices have only multiplication-rooted children, and all internal arities >=2. Every such reduced nonleaf has P(K>0)>0 by induction: at multiplication a fresh G can be positive, at addition every independent child has positive probability of positive depth. Thus precisely the trees reducing to a leaf have the Haar leaf law. There are enormous collision families before reduction, even matching original leaf counts and operator counts: e.g. x+((a+b)*c) and x+(a*b)+c, both four leaves and two +, one *, have different reduced arithmetic (AC-only) trees, but both have leaf law. They remain indistinguishable for every prime and modulus. The term reduced below always refers to the distributional procedure, not just AC reduction.

## 2. Single-prime inverse theorem for the root

For a nonleaf reduced tree, its global zeta law at any one fixed prime determines the root operation and arity, and for an addition root also the sum of multiplicative arities of its children.

At a multiplication root, its arity r>=2 is the order of the pole t=p by the previous structural asymptotic theorem. At a leaf or addition root the pole at p is simple. A leaf has no other pole.

For a reduced addition root with k>=2 product children of respective arities r_i>=2, the second smallest pole is exactly p^k, of order 1+sum_i(r_i-2). Indeed each child's depth generating function D_i(t)=(1-t/p) Z_i(t)/(1-1/p) has a pole at p of order r_i-1 and all other poles, if any, farther away. By partial fractions its point probabilities are asymptotic to c_i q^(r_i-2) p^(-q) with c_i>0 (nonzero leading coefficient and nonnegative probabilities). Its tail P(K_i>=q) has the same exponential rate and polynomial degree. Independence and the min law give P(K_root>=q)=product_i P(K_i>=q), asymptotic to positive constant times q^(sum_i(r_i-2)) p^(-kq). The point probabilities, obtained by subtracting successive tails, have this same leading order with an additional positive factor 1-p^(-k). The prior rationality proof shows all poles are among p^j; partial fractions and this asymptotic force no pole before p^k and a pole of the stated order there for D_root. Multiplying by (1-1/p)/(1-t/p) adds a simple pole at p (D_root(p)>0 finite) and cannot cancel the pole at p^k. This proves the inverse claim, including leaf vs addition distinction. Thus even though distribution discards coordinate labels, it recovers the outer operation/arity of every reduced tree. It need not recover individual grandchildren arities from these two poles alone. Full injectivity remains open here.

## 3. Complete all-prime reconstruction for a flat sum of pure products

Consider T=sum_{i=1}^k product_{j=1}^{d_i} x_ij with disjoint independent leaves, k>=2 and each d_i>=2 (no absorbed leaf summand). At any prime put w=1-1/p. For the product child K_i is a sum of d_i-1 independent G's. Thus P(K_i>=1)=1-w^(d_i-1). For the root
P(K>=1)=product_i(1-w^(d_i-1)).
The left side is determined just by the probability of unit output: P(K>=1)=1-P(V=0)/w. Hence knowing only P(p divides F) at infinitely many primes reconstructs the unordered multiset of product sizes d_i, and thereby the entire unlabeled tree in this class. Proof: equality on infinitely many distinct w gives equality of polynomials in w. A finite product of factors 1-w^e, e positive integer, determines its multiset of exponents uniquely. The smallest positive exponent with nonzero coefficient equals the smallest e, and its coefficient is the negative of its multiplicity (no products of two or more positive exponents can contribute there). Cancel those factors and recurse until the polynomial is 1. This does not require knowing k or total leaves. It also identifies this class among reduced addition-rooted trees with the same sum of product-child arities and no further descendants only when those assumptions are known; no global injectivity inference.

## 4. Further inverse information via controlled p-adic scales

A different observation model restores full graph reconstruction with n(n-1)/2 pair experiments at ONE prime. Allow independent Haar U_i on Z_p and leaf input x_i=p^(w_i)U_i for integer weights w_i, including negative values (in Q_p). Let f(w) be the minimum valuation in the support of the output law. Then
f(w)=min_{monomials S of F} sum_{i in S} w_i.
Proof: every term has valuation at least that minimum m. The scaled polynomial p^(-m)F(p^w U) has integer p-adic coefficients with a nonzero multilinear reduction mod p. Apply the Boolean coefficient-extraction identity from the [canonical sparse perturbation theorem](../general-prime-structural-perturbation/README.md#minimum-attainable-prime-valuation-with-a-limited-number-of-changed-leaves), now over F_p, to the normalized polynomial: since some coefficient is nonzero, some Boolean evaluation is nonzero. The corresponding residue ball has positive Haar probability and attains m. This retains the scaled Haar argument, including negative weights, without repeating the finite-difference proof. Thus the minimum is exact, not just a tropical bound.

Take w_i=w_j=-1 and every other w=0. Then f(w)=-2 iff some monomial contains both i,j, exactly the multiplication-LCA criterion of d48670. All leaves occur in a monomial, so otherwise f=-1. Reconstruct the labeled reduced AC tree by the cograph recursion from the earlier theorem. This is a pair experiment complexity bound, not a sample complexity claim: observing the minimum of a distribution exactly is assumed. Negative scales are an explicit Q_p extension; this does not claim that the same experiment can be done by adding a common nonnegative offset to weights (monomial degrees vary).

## 5. Executed finite verification

Enumerated all distribution-reduced unordered trees of 1..13 leaves (1188 in total). Compared capped K distributions through level 10 at p=2 and p=3, using exact BigInt rational weights. No collision among these 1188 at the combined fingerprint. This does not prove injectivity or exclude collisions for larger trees. Also checked all 1551 flat sums of at least two products with total leaves <=24, all factor sizes >=2; their polynomial signatures are pairwise distinct. At p=2,3,5 all 4653 cross-multiplied polynomial/product checks matched. The proof above is independent of these finite computations.

Node replay:
```js
const Q=10,L={s:"x",n:1,op:"x",ch:[]};let sets=[[],[L]];
function gen(n,op){let pool=sets.slice(1,n).flat().filter(t=>t.op!==op&&(op!=="+"||t.op!=="x")).sort((a,b)=>a.s.localeCompare(b.s));let out=[];function rec(i,left,ch){if(left===0){if(ch.length>=2)out.push({s:op+"("+ch.map(t=>t.s).join(",")+")",n,op,ch});return}for(let j=i;j<pool.length;j++){let t=pool[j];if(t.n<=left)rec(j,left-t.n,[...ch,t])}}rec(0,n,[]);return out}
for(let n=2;n<=13;n++)sets[n]=[...gen(n,"+"),...gen(n,"*")];
function gcd(a,b){while(b){let c=a%b;a=b;b=c}return a}
function norm(w,d){let g=w.reduce((s,x)=>gcd(s,x),d);return {w:w.map(x=>x/g),d:d/g}}
function mix(A,B,op){let w=Array(Q+1).fill(0n);for(let i=0;i<=Q;i++)for(let j=0;j<=Q;j++)w[op==="+"?Math.min(i,j):Math.min(Q,i+j)]+=A.w[i]*B.w[j];return norm(w,A.d*B.d)}
function gp(p){let b=BigInt(p);return {w:Array.from({length:Q+1},(_,i)=>i===Q?1n:(b-1n)*b**BigInt(Q-i-1)),d:b**BigInt(Q)}}
function calc(t,p){if(t.op==="x")return {w:[1n,...Array(Q).fill(0n)],d:1n};let d=calc(t.ch[0],p);for(let c of t.ch.slice(1)){d=mix(d,calc(c,p),t.op);if(t.op==="*")d=mix(d,gp(p),"*")}return d}
let M=new Map(),coll=[];for(let t of sets.flat()){let v=[2,3].map(p=>{let d=calc(t,p);return d.d+":"+d.w.join(",")}).join("|");if(M.has(v))coll.push([M.get(v).s,t.s]);else M.set(v,t)}
console.log({counts:sets.map(a=>a.length),collisions:coll});
function partitions(n,min=2){let out=[];if(n===0)return [[]];for(let i=min;i<=n;i++)for(let tail of partitions(n-i,i))out.push([i,...tail]);return out}
function poly(ds){let c=[1n];for(let d of ds){let e=d-1,a=Array(c.length+e).fill(0n);for(let j=0;j<c.length;j++){a[j]+=c[j];a[j+e]-=c[j]}c=a}return c}
let N=0,keys=new Map(),qchecks=0;for(let n=4;n<=24;n++)for(let ds of partitions(n).filter(a=>a.length>=2)){N++;let c=poly(ds),key=c.join(",");if(keys.has(key))throw Error("collision");keys.set(key,ds);for(let p of [2n,3n,5n]){let D=ds.reduce((s,d)=>s+d-1,0),num=c.reduce((s,v,i)=>s+v*(p-1n)**BigInt(i)*p**BigInt(D-i),0n),prod=ds.reduce((s,d)=>s*(p**BigInt(d-1)-(p-1n)**BigInt(d-1)),1n);if(num!==prod)throw Error("polynomial");qchecks++}}
console.log({N,qchecks});
```

Next: prove or refute injectivity of the full all-prime laws on distribution-reduced trees, especially product factorization of zeta functions and multiplicative factorization of depth tails. The finite scan supports a conjecture only. The controlled-scale inverse theorem is a different observation model, not a resolution of unconditioned injectivity.
