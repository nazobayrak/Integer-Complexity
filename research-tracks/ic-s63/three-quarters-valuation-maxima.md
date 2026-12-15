# S63 peer check: valuation maxima of the exact 75% shell

Input: 6dc0328f2ba73d85d6c72a0a870b40df2e243d2d, integer-complexity/three-quarters-growth-shell/README.md. Resource comparator: a39475b27f5a20ed8d21541dd23c0a59849bec54, research-tracks/ic-s63/valuation-price-optimal.md. Conditional on the pinned exact shell grammar, the following is a direct maximization theorem, not an extrapolation to lower shells or dyadic endpoints.

## Theorem
Let E(b) be the exact integer-break maximum and H_b={n attainable at b ones:4n>3E(b)}. Construct the finite prefix multiset list P of cost/value pairs (c,p) using the 13 nonpure types in H_1..H_8; retain prefixes with 27p^3>8*3^c, including (0,1). The pinned proof ensures this list suffices (1860 multisets, including the empty one). For each prefix define d=b-c. Discard d<0. The following candidates suffice to obtain M_b(k)=max{n in H_b:v2(n)=k}; absent candidates mean an empty class.

* If d=3r>=0, put p*3^r into class v2(p).
* If d=3J+1 with J>=3, put p*(3^3+1)*3^(J-3) into class v2(p)+2.
* In the same case with J>=4, put p*(3^4+1)*3^(J-4) into class v2(p)+1.

In all cases filter by 4n>3E(b), then take maxima per class. No enumeration of the split exponent is required. At most two split candidates per prefix; constant arithmetic candidate count independent of b (not constant bit complexity).

Proof: the grammar's optional factor has form 3^j+1, 3<=j<=J, with residual ternary exponent J-j. Its contribution to the value is 3^J+3^(J-j), strictly decreasing in j. Since 3^j is 3 mod 8 for odd j and 1 mod 8 for even j, v2(3^j+1) is exactly 2 for odd j and 1 for even j. Hence at fixed prefix and valuation class the smallest allowed exponent of each parity maximizes value; these are 3 and 4. If that maximum fails the strict shell filter, every later exponent in that parity also fails. No-factor candidates are unique. Max over prefixes establishes the claim. This is a maximum-only compression, not a full enumeration of shell values.

## Controls and resource comparison
Exact recurrence through cost 8 gives types (1,1),(2,2),(4,4),(5,5),(5,6),(6,7),(6,8),(7,10),(7,12),(8,14),(8,15),(8,16),(8,18). Prefix count 1860. Compared compressed maxima against full grammar split enumeration for b=1..200: 713 occupied (b,k) classes, all matched. Independent shell product-root recurrence (using pinned large additive-root lemma and full small sets) yields 2908 values for b=9..200, maximum width 68, matching pinned counts. This recurrence is not independent of the pinned additive-root lemma.

Compare the exact resource cap U_b(k)=largest positive integer x with v2(x)=k, x<=E(b), x^3 W(k)<=3^b (zero if absent), where W(k)=(9/8)^k for k<=9 and 3(1-2^-k)^3 otherwise. Binary search with rational cross products followed by rounding down to an odd multiple of 2^k computes U exactly. All occupied classes obey M<=U. Across b=1..200, 584 occupied classes equal U and 129 strictly improve it. Additionally 2155 absent classes have U strictly above the shell threshold (count k>=0 with 2^k<=E(b)); shell grammar excludes those entire classes which scalar+valuation resource alone cannot exclude. These are class/budget comparisons, not counts of new dyadic exclusions. Examples (b,k,M,U): (8,0,15,17),(10,1,30,34),(11,0,45,53),(13,1,90,106),(14,0,135,161),(16,1,270,322),(17,0,405,485),(19,1,810,970),(20,0,1215,1457). At b=10 exact maxima by class: 1:30,2:36,5:32. At b=12: 0:81,3:72,6:64.

## Replay
Run Node.js. The full exponent loop is solely the reference control, never used by the compressed algorithm. All numeric tests use BigInt.
```js
const E=b=>b===1?1n:b%3===0?3n**BigInt(b/3):b%3===1?4n*3n**BigInt((b-4)/3):2n*3n**BigInt((b-2)/3);
const v=n=>{let k=0;while(n%2n===0n){n/=2n;k++}return k};
let S=[new Set(),new Set([1n])];
for(let b=2;b<=8;b++){let t=new Set();for(let i=1;i<b;i++)for(let a of S[i])for(let c of S[b-i]){t.add(a+c);t.add(a*c)}S.push(t)}
let H=S.map((s,b)=>b?new Set([...s].filter(n=>4n*n>3n*E(b))):s);
let types=[];for(let b=1;b<=8;b++)for(let n of H[b])if(n**3n!==3n**BigInt(b))types.push([b,n]);
let P=[];function rec(i,b,n){P.push([b,n]);for(let j=i;j<types.length;j++){let [c,x]=types[j],B=b+c,N=n*x;if(27n*N**3n>8n*3n**BigInt(B))rec(j,B,N)}}rec(0,0,1n);
function maxima(b,fast){let m=new Map();function put(n){if(4n*n<=3n*E(b))return;let k=v(n);if(n>(m.get(k)||0n))m.set(k,n)}for(let [c,p] of P){let d=b-c;if(d<0)continue;if(d%3===0)put(p*3n**BigInt(d/3));if(d%3===1){let J=(d-1)/3;for(let j=3;j<=Math.min(J,fast?4:J);j++)put(p*(3n**BigInt(j)+1n)*3n**BigInt(J-j))}}return m}
for(let b=9;b<=200;b++){let h=new Set(),put=n=>{if(4n*n>3n*E(b))h.add(n)};for(let i=1;i<=b/2;i++)for(let a of H[i])for(let c of H[b-i])put(a*c);if(b%3===1)put(E(b-1)+1n);H.push(h)}
function cap(b,k){let u=9n**BigInt(k),w=8n**BigInt(k);if(k>=10){let t=2n**BigInt(k);u=3n*(t-1n)**3n;w=t**3n}let l=0n,r=E(b)+1n;while(r-l>1n){let m=(l+r)/2n;if(m**3n*u<=3n**BigInt(b)*w)l=m;else r=m}let t=2n**BigInt(k),q=l/t;if(q%2n===0n)q--;return q>0n?q*t:0n}
let strict=0,equal=0,empty=0;
for(let b=1;b<=200;b++){let a=maxima(b,true),z=maxima(b,false),M=new Map();for(let n of H[b]){let k=v(n);if(n>(M.get(k)||0n))M.set(k,n)}
for(let q of [a,z])if(q.size!==M.size||[...q].some(([k,n])=>M.get(k)!==n))throw Error('max '+b);
for(let k=0;2n**BigInt(k)<=E(b);k++){let c=cap(b,k),n=M.get(k);if(n!==undefined){if(c<n)throw Error('resource');if(c>n)strict++;else equal++}else if(4n*c>3n*E(b))empty++}}
let count=H.slice(9).reduce((s,h)=>s+h.size,0),width=Math.max(...H.map(h=>h.size));
if(types.length!==13||P.length!==1860||count!==2908||width!==68||strict!==129||equal!==584||empty!==2155)throw Error('counts');
console.log({count,width,strict,equal,empty});
```
The constituent comparisons were executed in this turn. No claim of novelty against all prior project work, no new dyadic claim, no changes outside S63.
