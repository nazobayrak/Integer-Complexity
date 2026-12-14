# R−10: certified additive closure and five remaining products

Integer Complexity Verification | 2026-12-14 UTC.

Let C count literal ones in positive read-once + and × formulas, Q=(2^141−1)/7, R=(Q−1)/72, and X=R−10. To exclude the outer split 10+X at 261 leaves would require C(X)>=255 because C(10)=7. This packet excludes **all additive roots for X at 254 leaves** and reduces the multiplicative case to **five explicit pairs**. The split 10+X, R itself, and exponent 141 remain open. The [R−11 certificate](../IC-141-R11/README.md) remains the most recent fully closed split in this branch.

## Exact replay summary

The complete factorization is
`X = 29*8707*462410063*3713272393*12756990273405463`.
The replay verifies 32 primes including 2, using complete recursive p−1 factorizations with Pocklington witnesses. Factor discovery used modular probable-prime tests and a bounded Pollard rho search, but no probable-prime claim is accepted by the verifier. Each listed prime divisor is certified before enumerating all 15 proper unordered product pairs.

The exact unrestricted maxima E(t) first give smaller-addend cap six; exact costs up to 1000 leave three candidate addends, 1, 2 and 3. The exact residue envelope recurrence eliminates 3, and the two known unrestricted descendant bounds C(R−11)>=254 and C(R−12)>=255 respectively exclude 1+(R−11) and 2+(R−12). Their pinned sources are [R−11](https://github.com/nazobayrak/Integer-Complexity/blob/d716250c9fd6d07180a23bc3143805286f73e4ef/dyadic-certificates/IC-141-R11/README.md) and [R−12](../IC-141-R13-R12/README.md); these packets were **not rerun** in this pass. The new standalone code intentionally prints its two pre-import additive candidates.

For each modulus, the maximum for each residue with at most t leaves equals the max of the previous row and all products and sums of the appropriate two child maxima: same-residue replacements preserve the parent residue and do not decrease values. The code computes full rows (no unverified pruning) and lifts child lower bounds by comparing the concrete value to these maxima. Modulo 27 reduces 15 product pairs to six, and modulo 32 reduces six to five. The following are the lower bounds after all 18 moduli, not evaluations of C.

| a | X/a | lower C(a) | lower C(X/a) |
|---:|---:|---:|---:|
| 29 | 190722027217865893041322166398538942819 | 11 | 243 |
| 8707 | 635228986943621327460473507012476093 | 27 | 227 |
| 4026204418541 | 1373735214200174807745205811 | 81 | 173 |
| 3713272393 | 1489505267576019408441588795007 | 62 | 192 |
| 107684899397 | 51362250606069634773847889483 | 71 | 183 |

Each pair is exactly on the remaining budget 254, so increasing either bound by one would suffice. Start with X/29 at budget 243. Because the target is squarefree, the five descendant factorizations are subsets of the already certified primes; no new prime discovery is needed for these descendants.

## Replay

Executed the JavaScript function body below with BigInts. Its result records all stages and the pre-import survivor pairs. To rerun as a Node file, put the function body inside a function and print its return value. This replay does not certify the five open product cases or the earlier descendant assertions.

~~~js
const certificates=[["2",[]],["3",[["2",1,"2"]]],["7",[["2",1,"3"],["3",1,"2"]]],["29",[["2",2,"2"],["7",1,"2"]]],["5",[["2",2,"2"]]],["1451",[["2",1,"2"],["5",2,"2"],["29",1,"2"]]],["8707",[["2",1,"2"],["3",1,"5"],["1451",1,"2"]]],["11",[["2",1,"2"],["5",1,"2"]]],["199",[["2",1,"3"],["3",2,"2"],["11",1,"2"]]],["2389",[["2",2,"2"],["3",1,"2"],["199",1,"2"]]],["13",[["2",2,"2"],["3",1,"2"]]],["53",[["2",2,"2"],["13",1,"2"]]],["41",[["2",3,"3"],["5",1,"2"]]],["83",[["2",1,"2"],["41",1,"2"]]],["96779",[["2",1,"2"],["11",1,"2"],["53",1,"2"],["83",1,"2"]]],["462410063",[["2",1,"5"],["2389",1,"2"],["96779",1,"2"]]],["67",[["2",1,"2"],["3",1,"2"],["11",1,"2"]]],["79",[["2",1,"3"],["3",1,"2"],["13",1,"2"]]],["37",[["2",2,"2"],["3",2,"2"]]],["29231",[["2",1,"11"],["5",1,"2"],["37",1,"2"],["79",1,"2"]]],["3713272393",[["2",3,"5"],["3",1,"2"],["67",1,"2"],["79",1,"2"],["29231",1,"2"]]],["23",[["2",1,"5"],["11",1,"2"]]],["193",[["2",6,"5"],["3",1,"2"]]],["19",[["2",1,"2"],["3",2,"2"]]],["17",[["2",4,"3"]]],["103",[["2",1,"3"],["3",1,"2"],["17",1,"2"]]],["31",[["2",1,"3"],["3",1,"3"],["5",1,"2"]]],["683",[["2",1,"2"],["11",1,"2"],["31",1,"3"]]],["2673263",[["2",1,"5"],["19",1,"2"],["103",1,"2"],["683",1,"2"]]],["27860746987",[["2",1,"2"],["3",3,"2"],["193",1,"2"],["2673263",1,"2"]]],["1281594361403",[["2",1,"2"],["23",1,"2"],["27860746987",1,"2"]]],["12756990273405463",[["2",1,"3"],["3",2,"2"],["7",1,"2"],["79",1,"2"],["1281594361403",1,"2"]]]];
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
const powmod=(a,b,n)=>{let r=1n;for(;b;b>>=1n,a=a*a%n)if(b&1n)r=r*a%n;return r;};
const proven=new Set([2n]);for(const [s,row] of certificates.slice(1)){const n=BigInt(s);let pr=1n;const ps=new Set;for(const [p,e,u] of row){const q=BigInt(p),w=BigInt(u);if(!proven.has(q)||q>=n||ps.has(q)||!(e>0)||powmod(w,n-1n,n)!==1n||gcd(powmod(w,(n-1n)/q,n)-1n,n)!==1n)throw Error("prime witness");ps.add(q);pr*=q**BigInt(e);}if(pr!==n-1n||proven.has(n))throw Error("incomplete witness");proven.add(n);}
const X=( ( (2n**141n-1n)/7n-1n)/72n )-10n,T=254;
if(7n*(72n*(X+10n)+1n)!==2n**141n-1n)throw Error('R identity');
const E=[0n,1n];for(let t=2;t<=T;t++){let best=0n;for(let i=1;2*i<=t;i++){const a=E[i]+E[t-i],b=E[i]*E[t-i];if(a>best)best=a;if(b>best)best=b;}E[t]=best;}
const G=[0,1];for(let x=2;x<=1000;x++){let b=x;for(let a=1;2*a<=x;a++)b=Math.min(b,G[a]+G[x-a]);for(let a=2;a*a<=x;a++)if(x%a===0)b=Math.min(b,G[a]+G[x/a]);G[x]=b;}
let cap=0n;for(let i=1;i<T;i++)if(2n*E[T-i]>=X&&E[i]>cap)cap=E[i];
if(cap!==6n||G[10]!==7)throw Error("cap or small cost");
const A=[];for(let j=1n;j<=cap;j++)if(E[T-G[Number(j)]]>=X-j)A.push([j,X-j]);
const P=[29n,8707n,462410063n,3713272393n,12756990273405463n];
if(P.some(p=>!proven.has(p))||P.reduce((s,p)=>s*p,1n)!==X)throw Error("bad factor input");
let divs=[1n];for(const p of P)divs=[...divs,...divs.map(d=>d*p)];
const B=divs.filter(d=>d>1n&&d*d<=X).map(d=>[d,X/d]);
if(A.length!==3||B.length!==15)throw Error("enumeration size");
const LB=new Map([...A,...B].flat().map(n=>[n,n<=1000n?G[Number(n)]:E.findIndex(e=>e>=n)]));
const stages=[];
for(const M of [3,5,7,9,11,13,16,17,19,23,25,27,31,32,37,41,43,47]){
 const d=Array.from({length:T+1},()=>Array(M).fill(0n)); d[1][1]=1n;
 const plus=[],times=[];for(let a=0;a<M;a++)for(let b=0;b<M;b++){plus.push((a+b)%M);times.push(a*b%M);}
 for(let t=2;t<=T;t++){const dst=d[t-1].slice();for(let i=1;2*i<=t;i++){
 const l=d[i],r=d[t-i];for(let a=0;a<M;a++)if(l[a])for(let b=0;b<M;b++)if(r[b]){
 const s=l[a]+r[b],p=l[a]*r[b],j=a*M+b;if(s>dst[plus[j]])dst[plus[j]]=s;if(p>dst[times[j]])dst[times[j]]=p;
 }}d[t]=dst;}
 for(const [n,k0] of LB){let k=k0, v=Number(n%BigInt(M));while(k<=T&&d[k][v]<n)k++;LB.set(n,k);}
 const left=rows=>rows.filter(([a,b])=>LB.get(a)+LB.get(b)<=T).map(([a,b])=>[a.toString(),b.toString(),LB.get(a),LB.get(b)]);
 stages.push([M,left(A).length,left(B).length]);
 if(left(A).length===0&&left(B).length===0)break;
}
const L=rows=>rows.filter(([a,b])=>LB.get(a)+LB.get(b)<=T).map(([a,b])=>[a.toString(),b.toString(),LB.get(a),LB.get(b)]);
if(proven.size!==32||L(A).length!==2||L(B).length!==5)throw Error("coverage");
return {certifiedPrimes:proven.size,stages,A:L(A),B:L(B)};
~~~

Checked against the project Drive evidence register, private migration ledger, and the current predecessor certificate. No equivalent Drive packet was identified or edited.
