# IC-08C hard-negative inversion

Pinned baseline 1cda2e765efdd2fd704ca763e839e646c1257420, multiplicity-hybrid-replay.md. Replayed its embedded JS first: 846 comparisons; exact original counts 8432 descending and 8816 hybrid. This extension preserves the two algorithms and adds instrumentation and a common mod-13 prefilter, with a shared dynamically sized factor table.

## Independent labels and scope

Fixed degree d, N>0, nonnegative exterior and internal exponents, sorted multisets. By the primitive-divisor proof in IC-LIT-006, any representation of the same N has the same multiset of exponents >=2 (remove largest recursively); then the remaining product of 2 and 4 must fill the remaining slots. Thus each constructed positive has exactly its specified singleton solution set. For each positive N, the hard negative N*(1+3^e), e=1301+i, has d+1 exponents >=2 if no zero was present; impossible at degree d. In the zero case it has exactly d exponents >=2 and a remaining factor 2, also impossible at degree d. These labels use the structural theorem, not a solver's rejection. Both positives and hard negatives survive mod 13 since ord_13(3)=3; easy controls 13*N are independently excluded by that same order. The hard controls are wrong-degree products, not representative of every possible nonmember. The i=2 pattern deliberately violates the sufficient gap condition (triple minimum followed by minimum+1); fallback protects completeness. All table entries needed are present because 3^k <= N for any factor in a representation. No claim about full low-defect catalogue or integer complexity optimality.

## Exact coverage and counters

12 positives at degrees 4/6/8, four patterns each, with exponents up to 1111; 12 matched hard and 12 easy controls. All four configurations checked against exact singleton or empty labels (144 comparisons); every acceptance reconstructed. Candidate tests count factor/power remainder tests including fallback; valuationTests count each mod-3 test including terminal nondivisibility and multiplicity valuations; zeroTests count hybrid zero guesses; terminalTests count mod-2 operations in descending; scanSteps count descending index visits; filterTests count mod-13 operations. Counts do not model bit complexity or exponentiation cost. Timing uses Date.now in connector JS runtime, three trials of three repetitions of 24 positive/hard queries, shared setup and corpus construction separately measured, correctness checks outside timings. No high-resolution timer available in this run, no general speed claim. Source below is standalone Node.js replay; exact counts reproducible, timing not necessarily.

## Executed output

```json
{
  "corpusMs": 1,
  "setupMs": 2,
  "tableLength": 6208,
  "queries": 36,
  "comparisons": 144,
  "results": {
    "positive": {
      "descendingRaw": {
        "queries": 12,
        "filterTests": 0,
        "rejects": 0,
        "tests": 28209,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 74472,
        "valuationTests": 30,
        "zeroTests": 0,
        "terminalTests": 15
      },
      "descendingFiltered": {
        "queries": 12,
        "filterTests": 12,
        "rejects": 0,
        "tests": 28209,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 74472,
        "valuationTests": 30,
        "zeroTests": 0,
        "terminalTests": 15
      },
      "hybridRaw": {
        "queries": 12,
        "filterTests": 0,
        "rejects": 0,
        "tests": 69,
        "nodes": 75,
        "fallback": 0,
        "scanSteps": 0,
        "valuationTests": 30914,
        "zeroTests": 15,
        "terminalTests": 0
      },
      "hybridFiltered": {
        "queries": 12,
        "filterTests": 12,
        "rejects": 0,
        "tests": 69,
        "nodes": 75,
        "fallback": 0,
        "scanSteps": 0,
        "valuationTests": 30914,
        "zeroTests": 15,
        "terminalTests": 0
      }
    },
    "hard": {
      "descendingRaw": {
        "queries": 12,
        "filterTests": 0,
        "rejects": 0,
        "tests": 42569,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 73428,
        "valuationTests": 30,
        "zeroTests": 0,
        "terminalTests": 6
      },
      "descendingFiltered": {
        "queries": 12,
        "filterTests": 12,
        "rejects": 0,
        "tests": 42569,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 73428,
        "valuationTests": 30,
        "zeroTests": 0,
        "terminalTests": 6
      },
      "hybridRaw": {
        "queries": 12,
        "filterTests": 0,
        "rejects": 0,
        "tests": 42861,
        "nodes": 230,
        "fallback": 12,
        "scanSteps": 73428,
        "valuationTests": 31717,
        "zeroTests": 84,
        "terminalTests": 6
      },
      "hybridFiltered": {
        "queries": 12,
        "filterTests": 12,
        "rejects": 0,
        "tests": 42861,
        "nodes": 230,
        "fallback": 12,
        "scanSteps": 73428,
        "valuationTests": 31717,
        "zeroTests": 84,
        "terminalTests": 6
      }
    },
    "easy": {
      "descendingRaw": {
        "queries": 12,
        "filterTests": 0,
        "rejects": 0,
        "tests": 28273,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 74472,
        "valuationTests": 30,
        "zeroTests": 0,
        "terminalTests": 15
      },
      "descendingFiltered": {
        "queries": 12,
        "filterTests": 12,
        "rejects": 12,
        "tests": 0,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 0,
        "valuationTests": 0,
        "zeroTests": 0,
        "terminalTests": 0
      },
      "hybridRaw": {
        "queries": 12,
        "filterTests": 0,
        "rejects": 0,
        "tests": 28552,
        "nodes": 226,
        "fallback": 12,
        "scanSteps": 74472,
        "valuationTests": 1446,
        "zeroTests": 84,
        "terminalTests": 15
      },
      "hybridFiltered": {
        "queries": 12,
        "filterTests": 12,
        "rejects": 12,
        "tests": 0,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 0,
        "valuationTests": 0,
        "zeroTests": 0,
        "terminalTests": 0
      }
    },
    "all": {
      "descendingRaw": {
        "queries": 36,
        "filterTests": 0,
        "rejects": 0,
        "tests": 99051,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 222372,
        "valuationTests": 90,
        "zeroTests": 0,
        "terminalTests": 36
      },
      "descendingFiltered": {
        "queries": 36,
        "filterTests": 36,
        "rejects": 12,
        "tests": 70778,
        "nodes": 0,
        "fallback": 0,
        "scanSteps": 147900,
        "valuationTests": 60,
        "zeroTests": 0,
        "terminalTests": 21
      },
      "hybridRaw": {
        "queries": 36,
        "filterTests": 0,
        "rejects": 0,
        "tests": 71482,
        "nodes": 531,
        "fallback": 24,
        "scanSteps": 147900,
        "valuationTests": 64077,
        "zeroTests": 183,
        "terminalTests": 21
      },
      "hybridFiltered": {
        "queries": 36,
        "filterTests": 36,
        "rejects": 12,
        "tests": 42930,
        "nodes": 305,
        "fallback": 12,
        "scanSteps": 73428,
        "valuationTests": 62631,
        "zeroTests": 99,
        "terminalTests": 6
      }
    }
  },
  "timings": {
    "descending": [
      754,
      759,
      745
    ],
    "hybrid": [
      603,
      609,
      622
    ]
  }
}
```

## Source

```js
function hardReplay(){
 const now=()=>Date.now(), eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const val=(ks,j)=>ks.reduce((n,k)=>n*(1n+3n**BigInt(k)),3n**BigInt(j));
 let t=now();const rows=[];
 for(const d of [4,6,8])for(let i=0;i<4;i++){
  let ks=Array.from({length:d},(_,h)=>101+17*i+137*h);
  if(i===1)ks.splice(0,3,ks[0],ks[0],ks[0]);
  if(i===2)ks.splice(0,4,ks[0],ks[0],ks[0],ks[0]+1);
  if(i===3)ks[0]=0;
  const j=i, N=val(ks,j), extra=1301+i;
  // For zero-containing positives, extra factor alone could trade two zeros for one 1,
  // but there is only one zero. All negative controls have >=d large factors,
  // and in the zero case exactly d large factors PLUS a residual 2.
  rows.push({kind:"positive",N,d,want:[j,ks]},{kind:"hard",N:N*(1n+3n**BigInt(extra)),d,want:null},{kind:"easy",N:13n*N,d,want:null});
 }
 const corpusMs=now()-t;
 t=now();let max=rows.reduce((a,b)=>a>b.N?a:b.N,0n);
 const F=[];for(let p=1n;p<=max;p*=3n)F.push(p+1n);
 const setupMs=now()-t;
 const counts=()=>({queries:0,filterTests:0,rejects:0,tests:0,nodes:0,fallback:0,scanSteps:0,valuationTests:0,zeroTests:0,terminalTests:0});
 function strip(n,c){let j=0;while(true){c.valuationTests++;if(n%3n)return [n,j];n/=3n;j++}}
 function descending(N,d,c){
  let [n,j]=strip(N,c),ks=[];
  for(let k=F.length-1;k>=2;k--){
   c.scanSteps++;if(F[k]>n)continue;
   while(n>=F[k]){c.tests++;if(n%F[k])break;n/=F[k];ks.push(k);if(ks.length>d)return null;}
  }
  let a2=0;while(true){c.terminalTests++;if(n%2n)break;n/=2n;a2++}
  let r=d-ks.length,a=a2-r,z=2*r-a2;
  return n===1n&&a>=0&&z>=0?[j,[...Array(z).fill(0),...Array(a).fill(1),...ks.reverse()]]:null;
 }
 function hybrid(N,d,c){
  let [R,j]=strip(N,c);
  function visit(n,s,lo){
   c.nodes++;if(s===0)return n===1n?[]:null;if(n<=1n)return null;
   const w=strip(n-1n,c)[1];
   for(let r=1;r<=s;r++){
    const m=w-strip(BigInt(r),c)[1];
    if(m<lo||m>=F.length)continue;
    const p=F[m]**BigInt(r);
    c.tests++;if(n%p)continue;
    const tail=visit(n/p,s-r,m+1);
    if(tail!==null)return [...Array(r).fill(m),...tail];
   }return null;
  }
  for(let z=0;z<=d;z++){
   const p=2n**BigInt(z);c.zeroTests++;if(R%p)break;
   const tail=visit(R/p,d-z,1);
   if(tail!==null)return [j,[...Array(z).fill(0),...tail]];
  }
  c.fallback++;return descending(N,d,c);
 }
 function run(fn,row,c,filter){
  c.queries++;if(filter){c.filterTests++;if(row.N%13n===0n){c.rejects++;return null}}
  return fn(row.N,row.d,c);
 }
 for(const row of rows){
  assert((row.N%13n===0n)===(row.kind==="easy"),"filter label");
  for(const fn of [descending,hybrid])for(const filter of [false,true]){
   const ans=run(fn,row,counts(),filter);assert(eq(ans,row.want),"solution set mismatch "+row.kind);
   if(ans)assert(val(ans[1],ans[0])===row.N,"identity");
  }
 }
 const results={};
 for(const kind of ["positive","hard","easy","all"]){
  const batch=rows.filter(r=>kind==="all"||r.kind===kind);
  results[kind]={};
  for(const [name,fn] of [["descending",descending],["hybrid",hybrid]])for(const filter of [false,true]){
   const c=counts();for(const row of batch)run(fn,row,c,filter);
   results[kind][name+(filter?"Filtered":"Raw")]=c;
  }
 }
 const timings={};const batch=rows.filter(r=>r.kind!=="easy");
 for(const [name,fn] of [["descending",descending],["hybrid",hybrid]]){
  const times=[];for(let trial=0;trial<3;trial++){const c=counts(),t=now();for(let i=0;i<3;i++)for(const row of batch)run(fn,row,c,true);times.push(now()-t)}
  timings[name]=times;
 }
 return {corpusMs,setupMs,tableLength:F.length,queries:rows.length,comparisons:rows.length*4,results,timings};
}
console.log(JSON.stringify(hardReplay(),null,2));
```
