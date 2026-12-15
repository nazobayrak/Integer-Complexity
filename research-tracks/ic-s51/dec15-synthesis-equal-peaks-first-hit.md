# S51 synthesis: equal peaks and unequal first-hit depths (Dec 15)

Sources: S51 peak criterion at a6ae36bb03001b15c57da7f08f2f2950ad6a19c9; S65 research-tracks/ic-s65/general-two-prime-first-hit-rotation-dec15.md, blob 2fcd174f25a0ebdd939894a8ad0de21674ca1032. S65 uses exact multiplicative orders on a marked leaf-to-root path, leaf depth zero. Its mixed rotation does not preserve final value. Here only additive reassociation, fixed ordered leaf occurrences, positive declared leaf weights, separately declared operation costs.

For distinct primes p,r and levels k,l let J(x) mean ord_(p^k)(x)=alpha and ord_(r^l)(x)=beta; nonunits fail. First hit tau is the least bottom-up depth with J, infinity if none. Internal valuation peaks are maxima of v_p,v_r over internal nodes including root (as in S51); also report internal order peaks over path internal nodes, and path order peaks including marked leaf. Orders are not valuations. For ((a+b)+c) vs (a+(b+c)), mark middle leaf b. Paths [b,a+b,z] vs [b,b+c,z], z=a+b+c. If J(b)=false and J(z)=true, tau=1 iff the respective intermediate satisfies J, else 2. Thus strict separation iff the two intermediate predicates differ. Equal peaks require coordinatewise max of intermediate and root to agree; unchanged eligible nodes may be included via the S51 max criterion. If root dominates both intermediate order vectors, internal order peaks agree. For equal cost with local rates require c+(a,b)+c+(a+b,c)=c+(b,c)+c+(a,b+c); leaf costs cancel. This is an exact criterion, not a claim that maxima generally determine order-hit depths.

Small witness: ordered leaves [5,6,6], occurrence weights [2,3,3], c+(a,b)=1+min(a,b), c*=2 unused. Both value 17 and cost 21 (8+6+7 or 8+7+6); 2 additions, zero multiplications. Mark middle 6. p=5,r=7, moduli 25,49; target (20,42). Paths [6,11,17] and [6,12,17]. Order rows [(5,14),(5,21),(20,42)] and [(5,14),(20,42),(20,42)]. Internal and full marked path order peaks both (20,42); internal valuation peaks both (0,0), all-node valuation peaks both (1,0). First hits 2 and 1. Leaf 5 is a nonunit at p but is unmarked; all internal nodes and marked path are units at both primes. Minimal binary size: reassociation requires three nonempty constituents, so at least three leaves; this attains it. No numerical-label minimality claim.

Matched S65 target: ordered [3,13,30], occurrence weights [2,4,6], c+=2,c*=5 unused. Both value 46, cost 16, 2 additions. Mark middle 13. Exact target (ord25,ord49)=(5,21) as S65. Paths [13,16,46] vs [13,43,46]. Orders [(20,14),(5,21),(5,21)] vs [(20,14),(4,7),(5,21)]. First hits 1 and 2. Internal order peaks (5,21), marked-path order peaks including leaf (20,21), internal valuation peaks (0,0), all-node valuation peaks (1,0) on both. Both examples have same depth and final value, so neither depth change nor changed endpoint explains separation. If proper internal peaks exclude root, order peaks need not agree; valuation peaks still agree. No claim about that stronger order convention or nonzero internal valuation peaks. All checks in replay executed before save.

```js
const assert=x=>{if(!x)throw Error('mismatch')};
function order(x,m){let y=1;for(let d=1;d<=m;d++){y=y*x%m;if(y===1)return d}return null}
function val(x,p){let k=0;while(x%p===0){x/=p;k++}return k}
function evaluate(a,b,c,target,weights,charge){
 const paths=[[b,a+b,a+b+c],[b,b+c,a+b+c]];
 const rows=paths.map(P=>P.map(x=>[order(x,25),order(x,49)]));
 const hits=rows.map(R=>R.findIndex(x=>x.join()===target.join()));
 const peaks=rows.map(R=>[0,1].map(i=>Math.max(R[1][i],R[2][i])));
 const allOrderPeaks=rows.map(R=>[0,1].map(i=>Math.max(...R.map(x=>x[i]))));
 const valuationPeaks=paths.map(P=>[5,7].map(p=>Math.max(...P.slice(1).map(x=>val(x,p)))));
 const allValuationPeaks=paths.map(P=>[5,7].map(p=>Math.max(...[a,b,c,...P].map(x=>val(x,p)))));
 const costs=[charge(a,b)+charge(a+b,c),charge(b,c)+charge(a,b+c)].map(x=>x+weights.reduce((s,w)=>s+w,0));
 assert(rows.flat(2).every(x=>x!==null)&&hits.every(x=>x>0)&&hits[0]!==hits[1]);
 assert(peaks[0].join()===peaks[1].join()&&allOrderPeaks[0].join()===allOrderPeaks[1].join());
 assert(valuationPeaks[0].join()===valuationPeaks[1].join()&&allValuationPeaks[0].join()===allValuationPeaks[1].join()&&costs[0]===costs[1]);
 return {paths,rows,hits,peaks,allOrderPeaks,valuationPeaks,allValuationPeaks,costs};
}
const small=evaluate(5,6,6,[20,42],[2,3,3],(a,b)=>1+Math.min(a,b));
const matched=evaluate(3,13,30,[5,21],[2,4,6],()=>2);
assert(small.hits.join()==='2,1'&&matched.hits.join()==='1,2');
console.log(JSON.stringify({small,matched}));
```
