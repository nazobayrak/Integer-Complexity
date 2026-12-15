# S63 Dec15: factor-3 +4 residual digit-defect no-gain

X=1843646263106036966066114275185876447249, trial 252. Inputs: pinned S63 mod729 census 0e2d30e6faa6acd96e1fa844a3c4f27b0a44ee54 research-tracks/ic-s63/factor3-minus4-mod729-audit.md; new test 94fc2b05f65511bc3cdd0217eff1b2b13c9bceee integer-complexity/residue-digit-defect-additive-sieve/{README.md,replay.js}; digit lemma 653324708c196722b19bc33940e75ee0a349f180 integer-complexity/ternary-digit-sum-defect/README.md.

Matched prior mod729 additive IDs 1 at complement budget 251 and 2 at 250; 3 and 4 already fail at 249 and 248. Rechecked exact residue and comparison of each of the four archived maxima with its target. Matched product IDs 3,11,13,33,39 from archived lower pairs (3,247),(8,244),(8,243),(11,241),(11,240); excluded 143,429 with pairs (16,237),(19,234). Checked product of archived factors equals X. No new table generation or primality replay; this comparison is conditional on the pinned mod729 census. Product allocations untouched.

For each live addend a, its exact small cost is a (a=1,2), and its full remaining budget is 252-a. At mod729, the small operand is fixed to a (the small magnitude cap is 4). Therefore both interval bounds are singletons: x=a,y=X-a. This is stronger than the general mod27 interval cap and avoids reintroducing allocations that were already excluded. For digit sum t use g=floor(log2(t^4)), exact test L^12*9^g <= 3^(4b)*8^g. This follows from the pinned digit-defect inequality by raising to the fourth power and rounding downward. The lemma applies to at-most budgets, because actual cost <= budget. For each singleton use its actual digit sum as interval cap; binary search unnecessary as the maximal candidate passes. Carry subadditivity requires sum of caps >= s3(X)=83.

| a | residue pair mod729 | child cap | small digit cap | large digit cap | g large | cap sum | result |
|---|---|---|---|---|---|---|---|
|1|1,725|251|1|84|25|85|pass|
|2|2,724|250|2|83|25|85|pass|

Both small operands pass the exact inequality too. Both large operands pass at their full digit sums, so neither interval cap is reduced. There are exactly two baseline additive full-budget allocations (small cost cannot increase because each large child already has mod729 lower bound equal to its cap). Zero removed. Even the necessary separate child digit-defect test gives no gain. The product IDs and nine full-budget product allocations remain unchanged; no closure claimed.

## Replay (Node)
```js
const X=1843646263106036966066114275185876447249n,B=252;
const U=[2645960526553106034670625367892046686175n,1920501004406974740260548926028618109440n,1319330662550272871080594579990310175606n,884014398143413203920607402606078435020n];
const assert=x=>{if(!x)throw Error('check')};
const dig=n=>{let s=0;while(n){s+=Number(n%3n);n/=3n}return s};
function pass(n,b,t){let g=BigInt((BigInt(t)**4n).toString(2).length-1);return n**12n*9n**g<=3n**BigInt(4*b)*8n**g}
const A=[];for(let a=1;a<=4;a++){let y=X-BigInt(a);assert(U[a-1]%729n===y%729n);if(U[a-1]>=y)A.push(a)}
assert(String(A)==='1,2');assert(dig(X)===83);
const rows=[[3,3,247],[11,8,244],[13,8,243],[33,11,241],[39,11,240],[143,16,237],[429,19,234]];
assert(3n*11n*13n*4297543736843909011809124184582462581n===X);
assert(rows.every(([a])=>X%BigInt(a)===0n));
const P=rows.filter(([a,l,r])=>l+r<=B);
assert(String(P.map(r=>r[0]))==='3,11,13,33,39');
assert(P.reduce((s,[a,l,r])=>s+B-l-r+1,0)===9);
for(const a of A){let x=BigInt(a),y=X-x,t=dig(x),u=dig(y);
assert(pass(x,a,t)&&pass(y,B-a,u)&&t+u>=dig(X));
console.log({a,b:B-a,t,u,sum:t+u});}
```
Constituent BigInt comparisons executed in this turn. No new chats, Codex, Drive, shared indexes or changes outside S63.
