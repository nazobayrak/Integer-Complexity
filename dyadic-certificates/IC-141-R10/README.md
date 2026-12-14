# Exponent 141: exact exclusion of the outer R−10 split

Integer Complexity Verification | 2026-12-14 UTC.

Put Q=(2^141−1)/7, R=(Q−1)/72 and X=R−10. The replay below proves **C(X)>=255**, using the earlier proved bounds on R−11 and R−12. Since C(10)=7, 10+X costs at least 262 leaves and cannot be an additive root of R at budget 261. With the earlier [R−11](../IC-141-R11/README.md) and predecessor certificates, the remaining smaller operands in **this R additive branch** are 1 through 9. The remaining branches of exponent 141 are not closed.

The [first R−10 screen](partial-screen-2026-12-14.md) left five product cases, using 18 moduli and small exact costs only through 1000. This pass needs only moduli 27 and 32. It increases the small exact range to 8707 and explores ascending squarefree descendants for unrestricted child lower bounds. Its initial full-target lower bound from these two moduli is 253; the root sweep rules out budgets 253 and 254.

## Discharge of the five previous product cases

| Product | Which of the previous conservative bounds increases |
|---|---|
| 29·(X/29) | C(X/29)>=244 |
| 8707·(X/8707) | C(8707)=29 (and C(X/8707)>=228) |
| 4026204418541·1373735214200174807745205811 | Bounds rise to 82 and 174 |
| 3713272393·1489505267576019408441588795007 | Bounds rise to 63 and 193 |
| 107684899397·51362250606069634773847889483 | Bounds rise to 73 and 184 |

The checker looks at every proper pair, not just this diagnostic list. It verifies 32 recursively certified primes (including 2), checks the product X, and uses all 31 nonunit divisors. For each target and budget it computes the exact ceiling on the smaller addend by the ordinary E(t) recurrence, and checks all smaller values up to that ceiling when within its exact table; a cap above the exact table refuses to certify that node. The exact residue maxima are valid because positive addition and multiplication are monotone in each operand and preserve parent residues under same-residue replacements. Small exact costs, ordinary size, residues, and earlier certified descendants are the only exclusions. All accepted root exclusions are proved in increasing value order, and the per-node iteration bound can only leave additional cases open.

The imports are [C(R−11)>=254](https://github.com/nazobayrak/Integer-Complexity/blob/d716250c9fd6d07180a23bc3143805286f73e4ef/dyadic-certificates/IC-141-R11/README.md) and [C(R−12)>=255](../IC-141-R13-R12/README.md). They remove the two final additive possibilities of the preceding screen. This replay is conditional on those existing certificates; it does not re-execute them. The new arithmetic and primality portion does not rely on a library, catalogue, or probabilistic test.

## Executed replay

JavaScript function body, BigInt for targets and all envelope values. Execution returned 32 certified primes, 31 nonunit divisors, and 22 improved bounds including the final X lower bound 255. The two-modulus run and factor witness checks were executed together. No inferred speedup claim, no higher cutoff, and no update to the whole-exponent frontier.

~~~js
const certificates=[["2",[]],["3",[["2",1,"2"]]],["7",[["2",1,"3"],["3",1,"2"]]],["29",[["2",2,"2"],["7",1,"2"]]],["5",[["2",2,"2"]]],["1451",[["2",1,"2"],["5",2,"2"],["29",1,"2"]]],["8707",[["2",1,"2"],["3",1,"5"],["1451",1,"2"]]],["11",[["2",1,"2"],["5",1,"2"]]],["199",[["2",1,"3"],["3",2,"2"],["11",1,"2"]]],["2389",[["2",2,"2"],["3",1,"2"],["199",1,"2"]]],["13",[["2",2,"2"],["3",1,"2"]]],["53",[["2",2,"2"],["13",1,"2"]]],["41",[["2",3,"3"],["5",1,"2"]]],["83",[["2",1,"2"],["41",1,"2"]]],["96779",[["2",1,"2"],["11",1,"2"],["53",1,"2"],["83",1,"2"]]],["462410063",[["2",1,"5"],["2389",1,"2"],["96779",1,"2"]]],["67",[["2",1,"2"],["3",1,"2"],["11",1,"2"]]],["79",[["2",1,"3"],["3",1,"2"],["13",1,"2"]]],["37",[["2",2,"2"],["3",2,"2"]]],["29231",[["2",1,"11"],["5",1,"2"],["37",1,"2"],["79",1,"2"]]],["3713272393",[["2",3,"5"],["3",1,"2"],["67",1,"2"],["79",1,"2"],["29231",1,"2"]]],["23",[["2",1,"5"],["11",1,"2"]]],["193",[["2",6,"5"],["3",1,"2"]]],["19",[["2",1,"2"],["3",2,"2"]]],["17",[["2",4,"3"]]],["103",[["2",1,"3"],["3",1,"2"],["17",1,"2"]]],["31",[["2",1,"3"],["3",1,"3"],["5",1,"2"]]],["683",[["2",1,"2"],["11",1,"2"],["31",1,"3"]]],["2673263",[["2",1,"5"],["19",1,"2"],["103",1,"2"],["683",1,"2"]]],["27860746987",[["2",1,"2"],["3",3,"2"],["193",1,"2"],["2673263",1,"2"]]],["1281594361403",[["2",1,"2"],["23",1,"2"],["27860746987",1,"2"]]],["12756990273405463",[["2",1,"3"],["3",2,"2"],["7",1,"2"],["79",1,"2"],["1281594361403",1,"2"]]]];
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a;};
const powmod=(a,b,n)=>{let r=1n;for(;b;b>>=1n,a=a*a%n)if(b&1n)r=r*a%n;return r;};
const proven=new Set([2n]);for(const [s,row] of certificates.slice(1)){const n=BigInt(s);let pr=1n;const ps=new Set;for(const [p,e,u] of row){const q=BigInt(p),w=BigInt(u);if(!proven.has(q)||q>=n||ps.has(q)||!(e>0)||powmod(w,n-1n,n)!==1n||gcd(powmod(w,(n-1n)/q,n)-1n,n)!==1n)throw Error("prime witness");ps.add(q);pr*=q**BigInt(e);}if(pr!==n-1n||proven.has(n))throw Error("incomplete witness");proven.add(n);}
const T=254,S=8707, R=((2n**141n-1n)/7n-1n)/72n, X=R-10n;
const primes=[29n,8707n,462410063n,3713272393n,12756990273405463n];
if(proven.size!==32||primes.some(p=>!proven.has(p))||primes.reduce((a,b)=>a*b,1n)!==X||7n*(72n*R+1n)!==2n**141n-1n)throw Error("factor or R");
function divisors(ps){let d=[1n];for(const p of ps)d=[...d,...d.map(x=>x*p)];return d.sort((a,b)=>a<b?-1:a>b?1:0);}
const E=[0n,1n];for(let t=2;t<=T;t++){let b=0n;for(let i=1;i*2<=t;i++){let s=E[i]+E[t-i],p=E[i]*E[t-i];if(s>b)b=s;if(p>b)b=p;}E[t]=b;}
const C=[0,1];for(let n=2;n<=S;n++){let b=n;for(let i=1;i*2<=n;i++)b=Math.min(b,C[i]+C[n-i]);for(let i=2;i*i<=n;i++)if(n%i===0)b=Math.min(b,C[i]+C[n/i]);C[n]=b;}
const old=new Map([[R-11n,254],[R-12n,255]]);
const all=divisors(primes).slice(1);if(all.length!==31)throw Error("divisor coverage"); const maps=new Map, screens=new Map;
function growth(n){let l=1,r=T+1;while(l<r){const k=(l+r)>>1;if(E[k]>=n)r=k;else l=k+1;}return l;}
function lower(n){if(n<=BigInt(S))return C[Number(n)];if(maps.has(n))return maps.get(n); let l=Math.max(growth(n),old.get(n)??0); for(const[M,D] of screens){const r=Number(n%BigInt(M));while(l<=T&&D[l][r]<n)l++;}return l;}
function screen(M){
 const d=Array.from({length:T+1},()=>Array(M).fill(0n)); d[1][1]=1n;
 const sres=[],pres=[];for(let a=0;a<M;a++)for(let b=0;b<M;b++){sres.push((a+b)%M);pres.push(a*b%M);}
 for(let t=2;t<=T;t++){const dst=d[t-1].slice();for(let i=1;2*i<=t;i++){const l=d[i],r=d[t-i];
 for(let a=0;a<M;a++)if(l[a]){const z=l[a];for(let b=0;b<M;b++)if(r[b]){const s=z+r[b],p=z*r[b],j=a*M+b;if(s>dst[sres[j]])dst[sres[j]]=s;if(p>dst[pres[j]])dst[pres[j]]=p;}
 }}d[t]=dst;}
 return d;
}
function split(n,B,ps){
 let cap=0n;for(let i=1;i<B;i++)if(2n*E[B-i]>=n&&E[i]>cap)cap=E[i];
 if(cap>BigInt(S))return {cap:String(cap),A:null,P:null};
 const A=[],P=[];for(let a=1n;a<=cap&&2n*a<=n;a++)if(lower(a)+lower(n-a)<=B)A.push([String(a),String(n-a),lower(a),lower(n-a)]);
 for(const a of divisors(ps))if(a>1n&&a*a<=n&&lower(a)+lower(n/a)<=B)P.push([String(a),String(n/a),lower(a),lower(n/a)]);
 return {cap:String(cap),A,P};
}
function sweep(){
 maps.clear();const trace=[];
 for(const n of all){if(n<=BigInt(S))continue;const ps=primes.filter(p=>n%p===0n);let l=lower(n),l0=l,b;
 for(;l<=T&&l<=l0+5;l++){b=split(n,l,ps);if(b.A===null||b.A.length||b.P.length)break;maps.set(n,l+1);}
 if(n===X||l>l0)trace.push([String(n),l0,l]);
 }
 return trace;
}
for(const m of [27,32])screens.set(m,screen(m));
const result=sweep();
if(C[10]!==7||C[29]!==11||C[8707]!==29||result.length!==22||result.at(-1)[0]!==String(X)||result.at(-1)[2]!==255)throw Error("unexpected verification outcome");
return {certifiedPrimes:proven.size,squarefreeDivisors:all.length,improvedBounds:result};
~~~

Compared the Drive register, private migration ledger, previous R−10 screen, and residue-envelope benchmark chat. This is a new verified closure of one complementary additive split, not a duplicate Drive packet. No Drive edits. Next: investigate outer split 9, whose budget is 255 for R−9 because C(9)=6; factor and certify R−9 before a root sweep.
