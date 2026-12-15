# S69 — leading slopes versus adaptive-prime certificates

Pinned sources read: 43a4beeac2f957c6eb4b0f1aed588e9fcde04885 (leading shell coefficients and replay); cfadf4e071fe33be9cc7e7f30a451c8253e37d74 (half-growth-shell-width-transition README); 8ebf7f81cc2d44a09db3f9849541c4d0cd474995 (S69 adaptive-prime S57 packet). No abc hypothesis used.

Matched scope exactly previous S69: Q=(1+2*3^k)(1+4*3^l), all 64 ordered pairs 2<=k,l<=9, r=0, trial b=3s+7 with s=k+l. Write K=s+2 so b=3K+1 and E(b)=12*3^s. Q/E(b)=2/3+(2*3^k+4*3^l+1)/(12*3^s), strictly above 2/3 and below 3/4: the excess is at most (2/9+4/9+1/81)/12<1/12. Thus strict 2/3 is the applicable shell; any fixed theta>2/3 eventually misses these targets as both exponents grow.

At theta=2/3 the slope is 5, from leading W=3^(s+2) and W=8*3^s. Explicit families N=W+f*3^r with f|coefficient(W), 0<=r<=t-2 (t the ternary exponent of W). Since Q is odd and prime to 3, any leading-family match needs r=0. For W=3^(s+2), f=1 gives an even number. For W=8*3^s, oddness forces f=1. Hence the only leading candidate is 8*3^s+1, and v3(N-1)=s. But v3(Q-1)=min(k,l) for k!=l and k+1 for k=l: divide the expansion Q-1=2*3^k+4*3^l+8*3^s by the stated power; remaining coefficient is nonzero mod 3. In both cases v3(Q-1)<s. This is a factorization-free valuation screen for the leading families, NOT by itself a shell exclusion. Exact obstruction to using slopes alone: the bounded remainder, whose membership and residues are not specified by its cardinality. Further, this leading condition implies the same smooth-shift necessary condition as S57, rather than introducing a new independent prime obstruction.

## Exact finite remainder audit
Regenerate strict 2/3 shells by exact-cost root DP through 61. At most budget equals exact budget via multiplication by 1. For products xy in the shell, both children are in their own strict shells since E(i)E(j)<=E(b). For additions above base horizon 18, code checks E(i)+E(j) against threshold at every split; only i=1 can pass, and 2E(b)-3>=2E(b-1) ensures a surviving y+1 has y in the strict child shell. Base full exact-cost enumeration through 18. Finite remainder audit exhaustive, not a fit to observed slope offsets. Checks all 15 distinct matched budgets 19,22,...,61. Explicit leading family included in exact shell at every budget. Total residual entries across these budgets 104 (6 at 19, seven at each other budget); zero coprime to 6. Exactly one coprime-to-6 shell member per budget, 8*3^s+1. All 64 targets fail its valuation condition. Exact membership independently rejects 64/64. Compared to prior fixed-prime baseline 40/64 this alternative closes the other 24, but compared to prior adaptive baseline 64/64 there are ZERO added complexity exclusions. No factorization needed for this alternative, but no runtime improvement claimed because exact shell DP has a cost. No asymptotic assertion about remainder made. No new endpoint.

Executed exact replay below (Node.js). Row columns: b, number of matched targets, exact shell size, explicit leading size, remainder size, remainder coprime-to-6 count.
```js
const B=61,P=[1n],E=[0n,1n],F=[[],[1n]],X=[[],[1n]];
for(let i=1;i<=B;i++)P.push(3n*P.at(-1));
for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
for(let b=2;b<=18;b++){let z=new Set();for(let i=1;i<=b-i;i++)for(let x of F[i])for(let y of F[b-i]){z.add(x+y);z.add(x*y)}F[b]=[...z]}
for(let b=2;b<=B;b++){let z=new Set(),high=n=>3n*n>2n*E[b];if(b<=18){for(let n of F[b])if(high(n))z.add(n)}else for(let i=1;i<=b-i;i++){let j=b-i;if(high(E[i]+E[j])){if(i!==1||2n*E[b]-3n<2n*E[j])throw Error('cap');for(let y of X[j])if(high(y+1n))z.add(y+1n)}for(let x of X[i])for(let y of X[j])if(high(x*y))z.add(x*y)}X[b]=[...z]}
const v3=n=>{let v=0;while(n%3n===0n){n/=3n;v++}return v};
let targets=0,missing=0,leading=0,residual=0,rows=[],survivors=0,valuationReject=0;
for(let s=4;s<=18;s++){let b=3*s+7,K=s+2,W=8n*P[s],Y=new Set();for(let [c,t] of [[1,K],[8,s]])for(let f=1;f<=c;f*=2)for(let r=0;r<=t-2;r++)Y.add(BigInt(c)*P[t]+BigInt(f)*P[r]);if([...Y].some(n=>!X[b].includes(n)))throw Error('leading');let R=X[b].filter(n=>!Y.has(n)),odd=R.filter(n=>n%2n&&n%3n);residual+=R.length;if(odd.length)throw Error('residual');let units=X[b].filter(n=>n%2n&&n%3n);if(units.length!==1||units[0]!==W+1n)throw Error('unit shell');survivors+=units.length;let count=0;for(let k=2;k<=9;k++){let l=s-k;if(l<2||l>9)continue;let q=(1n+2n*P[k])*(1n+4n*P[l]);if(3n*q<=2n*E[b]||4n*q>=3n*E[b])throw Error('ratio');targets++;count++;if(!X[b].includes(q))missing++;if(Y.has(q))leading++;if(v3(q-1n)<s)valuationReject++;}rows.push([b,count,X[b].length,Y.size,R.length,odd.length]);}
if(targets!==64||missing!==64||leading!==0||residual!==104||survivors!==15||valuationReject!==64)throw Error('counts');
console.log({targets,missing,leading,residual,survivors,valuationReject,rows});
```

ABC preprint not invoked: neither radical upper bound nor prime multiplicity growth needed. This test supplies no such bound. Only this file added in S69; no other lane or shared index modified. No Codex, Drive, new chats or external communication.
