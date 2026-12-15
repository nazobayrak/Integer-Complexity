# A dual certificate for failure of mixed diagonal restrictions

This tests the possible transfer of the small-error model in the [Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) using the private [mixed induced-diagonal restriction method](https://github.com/nazobayrak/Integer-Complexity/blob/1a10bfd12409e604e892d89a21492d5e3bc1e4bc/shared-circuits/mixed-diagonal-restriction-error/README.md). Restrict attention to a finite family of b same-size boxes of the grounded W_n graph model, each inducing an m-label diagonal. Index their multiplicity table by candidate box and syndrome. A probability distribution on syndromes such that every box has average multiplicity at least u>m rules out every mixture with mean relative-error transfer: test each proposed mixture by averaging its columns under that distribution. The same dual distribution in independent blocks gives a product certificate u^r, even against arbitrarily correlated choices of product boxes, because the average of each deterministic product row factors before mixing.

Conversely a mixture with every syndrome average ≤m survives independent tensor powers. More generally by finite linear program duality the minimum worst multiplicity of a product family is the product of the minimum worst multiplicities of its factors: independent primal mixtures give the upper bound and independent dual witnesses give the lower bound. This concerns product boxes, not all possible diagonal restrictions or the preprint's unrestricted errors.

## Exact positive and negative controls

For q=17, all three exceptional grounded parameters n=4,5,16 have 3-label mixtures, despite no one normalized box working. At q=37,n=9, one syndrome encoded as 42692 in base q has multiplicities [13,7,10,6,7,12] on the complete six normalized candidate sets with m=5. No mixture works. At q=49,n=12, the equal mixture of the four syndrome IDs 98874,21225,4754,28284 gives row sums [44,35,45,50,26,30,42] over the seven normalized candidates with m=6. The dual minimum is at least 26/4=6.5. Normalization subtracts the smallest input label; this is a graph translation and does not change multiplicities. The replay enumerates all candidates S of the appropriate size in [0,floor((q−1)/3)] free of nonconstant averages of three, not other diagonal construction families.

**Arbitrarily small errors hitting all product boxes.** In the two negative controls choose a syndrome from the listed uniform dual, then a uniformly random graph position in that syndrome coset. For r copies every product box, translated separately in all factors or by any graph element of the product, is hit by one random error position with probability at least u^r/q^(3r). The same applies to the union of translations of all product choices, numbering at most (bq³)^r. Greedy covering by points (take one hitting at least the average proportion of uncovered boxes) therefore uses at most ceil((1+r log(bq³))q^(3r)/u^r) positions. Put integer 1 at each chosen position. Global relative squared error times m^r tends to zero since u>m, yet every such restriction contains at least one error. This disproves relative-loss transfer for every correlated mixture of these translated product boxes in the stated models; it says nothing about non-product restrictions, cyclic powers, or literal-one complexity. The large covers are proved by averaging, not built or replayed.

## Replay
Save as replay.js and run node replay.js. It exhaustively checks base-box histograms and all displayed integer certificates.

```js
function candidates(q,k){
 const out=[];
 function rec(s,lo){if(s.length===k){out.push(s);return}for(let a=lo;a<=Math.floor((q-1)/3);a++){let t=[...s,a];if(t.every(x=>t.every(y=>t.every(z=>(x===y&&y===z)||(x+y+z)%3||!t.includes((x+y+z)/3)))))rec(t,a+1);}}
 rec([],0);return out;
}
function hist(q,n,S){
 const m=x=>(x%q+q)%q, W=([a,b,c])=>[n*(a+b+c),(-n-1)*a-n*b+(3*n+1)*c,(n+1)*a+(-3*n-1)*b+n*c];
 const d=new Map();
 for(const a of S)for(const b of S)for(const c of S){const [u,v,w]=W([a,b,c]);for(const x of S)for(const y of S)for(const z of S){
  const l=(m(3*n*x-u)*q+m(n*y-v))*q+m(-n*z-w);
  d.set(l,(d.get(l)??0)+1);
 }}
 if(d.get(0)!==S.length)throw Error('not diagonal');
 return d;
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(const [q,k,n,ids] of [[37,5,9,[42692]],[49,6,12,[98874,21225,4754,28284]]]){
 const S=candidates(q,k).filter(x=>x[0]===0),H=S.map(s=>hist(q,n,s));
 const sums=H.map(h=>ids.reduce((a,j)=>a+(h.get(j)??0),0));
 const v=Math.min(...sums);if(v<=k*ids.length)throw Error('not obstructed');
 console.log(JSON.stringify({q,k,n,sets:S.length,ids,sums,v,den:ids.length}));
}
for(const [n,ii] of [[4,[0,1,3]],[5,[0,0,1]],[16,[0,0,1]]]){
 const S=candidates(17,3).filter(x=>x[0]===0),H=S.map(s=>hist(17,n,s));
 const peak=h=>Math.max(...h.values());if(Math.min(...H.map(peak))<=3)throw Error('single control');
 const sum=new Map();for(const i of ii)for(const [s,v] of H[i])sum.set(s,(sum.get(s)??0)+v);
 if(peak(sum)!==9)throw Error('mix control');
 console.log(JSON.stringify({q:17,n,S:ii.map(i=>S[i]),peak:9,den:3}));
}
```
