# S69 adaptive-prime test on S57
Pinned inputs retrieved: research-tracks/ic-s69/valuation-digit-synthesis.md at cf09c4adea72ca13ea41727998168f03a4d2afab; research-tracks/ic-s57/README.md at a812259cc0996d3fd3837a1943a83e150507a582. No abc assumption used in the finite test.

## Scope and proof
Choose r=0 and all 64 ordered pairs 2<=k,l<=9, Q=(1+2*3^k)(1+4*3^l), trial C(Q)<=3(k+l)+7. The S57 structural proof gives the following necessary alternatives: either b=(Q-1)/3^v3(Q-1) is a power of 2 <=8 (large additive block), or Q belongs to the normalized all-small catalogue D. The proof uses additive defect charges, the smooth-child lemma, and exact small-block enumeration; it does not infer smoothness of additive outputs. We reuse its structural implication, not the final theorem as a test. All-small catalogue regenerated exactly below. The empty normalized product 1 is included. Relaxing large-branch powers to include 1 is safe.

Large-branch test: choose an odd prime p|b. Since 3 does not divide b, p>=5 and Q=1 mod p, contradicting Q-1=2^a*3^d. Alternatively 16|b contradicts a<=3. Small-branch test: for every c in D choose p|Q with p not dividing c; Q cannot equal c. A single p need not work for all c. These are sufficient exclusions; a pass is not a construction. Fixed baseline restricts both prime selections to p<=1000, keeps the same 16 divisibility test, and uses no magnitude comparisons. Adaptive test allows all prime divisors, using exact trial division with shrinking remainder. This is finite target-dependent prime selection, not an asymptotically uniform algorithm or speed claim. It differs from fixed-prime multiplicity accumulation for 3^k-2^k in the preceding S69 packet: here a single forbidden prime can contradict a structurally smooth shifted child, without bounding the radical of the output. No radical-only constraint on defect is assumed.

## Results
Fixed baseline large branch 46/64, small branch 54/64, both 40/64. Adaptive large branch 64/64 (all have an odd prime), small branch 64/64, both 64/64. All 768 target-catalogue pairs rejected by adaptive support mismatch alone. Largest selected least odd prime of b is 80191 (k=3,l=9). Examples (k,l,Q,b,factorization of b): (2,2,703,26,2*13), (2,3,2071,230,2*5*23), (2,4,6175,686,2*7^3). At (2,6), b=6158=2*3079, so the fixed large-branch test fails and the adaptive prime 3079 succeeds. These 24 extra complete exclusions relative to the fixed modular baseline are not new endpoints relative to S57, whose magnitude proof already closes all inputs. No full-target DP is claimed.

## Replay
The following consolidates the exact session replays (Node.js, no dependencies).
```js
const C=[0,1];
for(let n=2;n<=128;n++){let c=n;for(let a=1;a<=n/2;a++){c=Math.min(c,C[a]+C[n-a]);if(a>=2&&n%a===0)c=Math.min(c,C[a]+C[n/a]);}C[n]=c;}
const norm=n=>{let e=0;while(n%3n===0n){n/=3n;e++;}return [n,e];};
const low=(n,c)=>3n**BigInt(100*c-133)<n**300n;
const B=[];for(let n=5;n<=128;n+=2)if(norm(BigInt(n))[0]!==1n&&low(BigInt(n),C[n])&&Array.from({length:n-1},(_,i)=>i+1).some(a=>C[a]+C[n-a]===C[n]))B.push(n);
const D=new Map();function rec(i,j,n,c){if(j){if(!low(n,c))return;let [q,e]=norm(n);D.set(q,Math.min(D.get(q)??999,c-3*e));}if(j===3)return;for(let a=i;a<B.length;a++)rec(a,j+1,n*BigInt(B[a]),c+C[B[a]]);}
rec(0,0,1n,0);D.set(1n,0);
const keys=[...D.keys()].sort((a,b)=>a<b?-1:a>b?1:0);
if(B.join()!= '5,7,13,17,19,25,37,55,73,109'||keys.join()!='1,5,7,13,17,19,25,35,37,55,73,109')throw Error('catalogue');
function factor(n){let r=[];for(let p=2n;p*p<=n;p+=p===2n?1n:2n){let a=0;while(n%p===0n){n/=p;a++;}if(a)r.push([p,a]);}if(n>1n)r.push([n,1]);return r;}
let fixed=[0,0,0],adaptive=[0,0,0],pairCount=0,max=0n;
for(let k=2;k<=9;k++)for(let l=2;l<=9;l++){
 const Q=(1n+2n*3n**BigInt(k))*(1n+4n*3n**BigInt(l)),b=norm(Q-1n)[0],fb=factor(b),fq=factor(Q);
 const p=fb.find(([p])=>p>2n)?.[0];
 if(p&&p>max)max=p;
 for(const [limit,out] of [[1000n,fixed],[null,adaptive]]){
 const permitted=p=>limit===null||p<=limit;
 const large=b%16n===0n||fb.some(([p])=>p>2n&&permitted(p));
 let small=true;for(const c of keys){const hit=fq.some(([p])=>permitted(p)&&c%p!==0n);if(!hit)small=false;if(limit===null&&hit)pairCount++;}
 out[0]+=Number(large);out[1]+=Number(small);out[2]+=Number(large&&small);
 }
}
if(fixed.join()!='46,54,40'||adaptive.join()!='64,64,64'||pairCount!==768||max!==80191n)throw Error('mismatch');
console.log({fixed,adaptive,pairCount,max:String(max)});
```

## Conditional abc discussion
The previous S69 fixed-prime obstruction for G_k concerns the growth of excess prime multiplicity, not the existence of a forbidden prime in a smooth child. This replay provides no upper bound on rad(G_k), no exponential lower bound on its exceptional Wieferich contribution, and no finite abc exclusion. The preprint is not used and its threshold is not bypassed. The adaptive test is potentially useful in other lanes only after an independently proved smooth-child or finite-catalogue necessary condition. No claim of new asymptotic radical saving or new dyadic endpoint.

Only this S69 file added; no Codex, Drive, new chat, shared-index or external communication. Range and fixed cutoff chosen for matched comparison, not optimized. No runtime improvement or repository-wide novelty claim.
