# IC-08C multiplicity-aware hybrid replay

Source baseline: IC-LIT-006/IC-LIT-006-replay.py on main (read before test). Independent JS transcription of descending scan, with shared precomputed factors 0..63. IC-LIT-005 is broader and is not benchmarked here.

For stripped R and z zero factors, branch on z, then at each positive residual n choose multiplicity r=1..s and m=v3(n-1)-v3(r). Require m>=previous+1 and exact divisibility by (1+3^m)^r. Recurse with s-r slots. If every successive minimum has next distinct exponent > m+v3(r), the valuation identity from IC-08C applies by binomial expansion: v3(binomial(r,l))>=v3(r)-v3(l), and (l-1)m-v3(l)>=1 for l>=2. If r is prime to 3 the gap condition is automatic. Without the gap, this is only a fast path, not an exhaustive branch rule. Any accepted tuple is an exact identity; fixed-degree uniqueness follows from IC-LIT-006's primitive-divisor argument (largest exponent >=2 removed uniquely, then 2/4 counts fixed). On fast-path failure use descending scan; therefore the hybrid is complete whenever the factor array covers all possible exponents. Domain N>0, d>=0, stripped N<3^64. No claim outside this bound for this implementation. No integer complexity optimality claim.

Coverage: all sorted tuples of degrees 0..4 with exponents 0..5 and exterior shifts 0,1, plus three explicit higher-degree tuples and matched 13-times negatives. Negative labels proved by ord_13(3)=3, so 13 divides neither exterior power nor binomials. Expected singleton sets from construction plus IC-LIT-006 uniqueness, empty sets from mod 13. No shared negative prefilter was used. Both methods matched expected sets on all queries; accepted hybrid products independently reconstructed. Setup is shared and timed separately; timings are coarse Date.now wall clock in one JS isolate, one run, no performance generalization. Counters count candidate exact remainder tests only (not valuation, powers, loop comparisons or zero-factor trials). Hybrid counts include fallback. Pair is the degree-4 tuple (2,2,2,12) with exterior shift 2 and its negative, as shown in executed output. Corpus construction and correctness checks are outside the timed search; corpus construction was not separately timed.

Executed output:
```json
{
  "setupMs": 0,
  "queries": 846,
  "pair": [
    [
      "4782978000",
      4,
      [
        2,
        [
          2,
          2,
          2,
          12
        ]
      ]
    ],
    [
      "62178714000",
      4,
      null
    ]
  ],
  "pairCounts": [
    {
      "tests": 33,
      "nodes": 0,
      "fallback": 0,
      "ms": 0,
      "reps": 1
    },
    {
      "tests": 34,
      "nodes": 16,
      "fallback": 1,
      "ms": 0,
      "reps": 1
    }
  ],
  "batchCounts": [
    {
      "tests": 8432,
      "nodes": 0,
      "fallback": 0,
      "ms": 2,
      "reps": 1
    },
    {
      "tests": 8816,
      "nodes": 4984,
      "fallback": 423,
      "ms": 4,
      "reps": 1
    }
  ],
  "pairTiming": [
    {
      "tests": 33000,
      "nodes": 0,
      "fallback": 0,
      "ms": 5,
      "reps": 1000
    },
    {
      "tests": 34000,
      "nodes": 16000,
      "fallback": 1000,
      "ms": 18,
      "reps": 1000
    }
  ]
}
```

Replay: save the following as replay.js and run node replay.js. The same function was executed in the connector JS runtime, not in Node itself.

```js
// IC-08C standalone Node.js replay. Date.now timings are coarse, environment dependent.
function replay(){
 const strip=(n)=>{let j=0;while(n%3n===0n){n/=3n;j++}return [n,j]};
 const v3=n=>strip(n)[1];
 const value=(ks,j=0)=>ks.reduce((a,k)=>a*(1n+3n**BigInt(k)),3n**BigInt(j));
 const setup=()=>Array.from({length:64},(_,i)=>1n+3n**BigInt(i));
 function descending(N,d,F,c){
  let [n,j]=strip(N), ks=[];
  for(let k=F.length-1;k>=2;k--){
   if(F[k]>n)continue;
   while(n>=F[k]){c.tests++;if(n%F[k])break;n/=F[k];ks.push(k);if(ks.length>d)return null;}
  }
  let t=0;while(n%2n===0n){n/=2n;t++}
  let r=d-ks.length,a=t-r,z=2*r-t;
  return n===1n&&a>=0&&z>=0?[j,[...Array(z).fill(0),...Array(a).fill(1),...ks.reverse()]]:null;
 }
 function hybrid(N,d,F,c){
  let [R,j]=strip(N);
  function visit(n,s,lo){
   c.nodes++;
   if(s===0)return n===1n?[]:null;
   if(n<=1n)return null;
   const w=v3(n-1n);
   for(let r=1;r<=s;r++){
    const m=w-v3(BigInt(r));
    if(m<lo||m>=F.length)continue;
    const p=F[m]**BigInt(r);
    c.tests++;if(n%p)continue;
    const tail=visit(n/p,s-r,m+1);
    if(tail!==null)return [...Array(r).fill(m),...tail];
   }
   return null;
  }
  for(let z=0;z<=d;z++){
   const p=2n**BigInt(z);
   if(R%p)break;
   const t=visit(R/p,d-z,1);
   if(t!==null)return [j,[...Array(z).fill(0),...t]];
  }
  c.fallback++;
  return descending(N,d,F,c);
 }
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const now=()=>Date.now();
 let t=now(), F=setup(), setupMs=now()-t;
 // All tested stripped values are smaller than 3^64; no missing factor index.
 const corpus=[];
 const rec=(d,lo,ks)=>{if(!d){for(let j=0;j<=1;j++){let N=value(ks,j);corpus.push([N,ks.length,[j,ks]],[13n*N,ks.length,null]);}return;}for(let k=lo;k<=5;k++)rec(d-1,k,[...ks,k]);};
 for(let d=0;d<=4;d++)rec(d,0,[]);
 for(const ks of [[2,2,2,12],[0,1,1,1,8,9],[1,2,3,4,5,6,7,8]]){const N=value(ks,2);corpus.push([N,ks.length,[2,ks]],[13n*N,ks.length,null]);}
 for(const [N,d,want] of corpus){assert(strip(N)[0]<3n**64n,"bound");const a=descending(N,d,F,{tests:0}),b=hybrid(N,d,F,{tests:0,nodes:0,fallback:0});assert(eq(a,want)&&eq(b,a),"mismatch "+N);if(b)assert(value(b[1],b[0])===N,"identity");}
 const pair=corpus.slice(-6,-4);
 const measure=(fn,rows,reps)=>{const c={tests:0,nodes:0,fallback:0};const t=now();for(let i=0;i<reps;i++)for(const [N,d] of rows)fn(N,d,F,c);return {...c,ms:now()-t,reps}};
 return {setupMs,queries:corpus.length,pair:pair.map(([n,d,w])=>[String(n),d,w]),pairCounts:[measure(descending,pair,1),measure(hybrid,pair,1)],batchCounts:[measure(descending,corpus,1),measure(hybrid,corpus,1)],pairTiming:[measure(descending,pair,1000),measure(hybrid,pair,1000)]};
}
console.log(JSON.stringify(replay(),null,2));
```

Next: add common mod-13 rejection to both algorithms and test harder nonmembers not divisible by 13, including cases where the gap hypothesis fails; measure repeated trials with a high-resolution clock.
