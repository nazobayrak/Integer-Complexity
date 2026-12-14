
# Close the small-leader dependency and repair the density support reduction

Arithmetic Literature Review | 2026-12-14 UTC

This audits the primary-source dependencies in [IC-S09's review](https://github.com/nazobayrak/Integer-Complexity/blob/67eb9d198dce9cfa2a3f8db5dc971012175852f1/research-tracks/ic-s09/density-3065-independent-audit-2026-12-14.md) of the candidate density-one lower bound 3.065 log₃ n. The exact 17-leader classification below is now independently proved globally, not merely reproduced through a search cutoff. The structural decomposition remains a published theorem applied with verified hypotheses; no stronger density constant or priority claim.

## 1. Elementary exhaustion of the 17 leaders

Use C for complexity, δ(n)=C(n)−3log₃ n, σ=12/25, and ε=δ(2). Flatten an optimal outer product into blocks with optimal additive roots; unit factors never appear for a value >1. All block defects are nonnegative and sum exactly to δ(n) by efficiency. For an optimal additive split x+y with x≤y,

    δ(x+y) ≥ 3log₃(x/2),
    δ(x+y) = δ(y)+C(x)−3log₃(1+x/y).

The first inequality follows from nonnegative child defects and xy/(x+y)≥x/2. If block defect is below 2σ then x≤2 because 2^25<3^17. The minimum positive defect is ε: for defect <ε examine x=1 or 2. If x=1 and y≥3 the block costs at least 1−3log₃(4/3)=2ε in defect. If x=2 and y≥3 it costs at least 2−3log₃(5/3)>ε. The cases 1+1 and 2+2 cost ε and 2ε, respectively, leaving only 1+2. Hence a number of defect <ε is a positive power of 3 (1 has defect one).

For an additive-root block of defect <2σ, x=2 forces y≤4 by 7^75<3^26·5^75. For x=1, y≥19 implies δ(y)<−1/25+3log₃(20/19)<ε, by 40^75<3^51·19^75; hence y is a power of 3. For y≥81, even δ(y)=0 is insufficient, by 82^75<3·81^75. Only y=27 remains in this large range. Thus it suffices to calculate all additive-root blocks through 28. The exact root recurrence gives (block,cost):

    (2,2), (3,3), (4,4), (5,5), (7,6), (10,7), (19,9), (28,10).

Apart from 3 itself, a leader with defect <2σ cannot have an optimal outer product with a 3 block, since removing that block gives cost-preserving division. Every other leader is a product of the seven remaining atoms, each with strictly positive defect. Enumerating all unordered products while the sum of atom defects is <2σ is therefore exhaustive, including products with repeated atoms. Compare costs exactly for the 40 surviving multisets, all values ≤256, and verify all admitted values are coprime to 3. With D_i=[(i−1)σ,iσ), this produces

    D₁ leaders: 2, 3, 4, 8, 16.
    D₂ leaders: 5, 7, 10, 14, 19, 20, 28, 32, 40, 64, 128, 256.

This verifies the lists in [Konyagin–Oganesyan §3](https://arxiv.org/html/2603.20876v2#S3) independently of the larger [Altman–Zelinsky Theorem 5.1](https://arxiv.org/pdf/1207.4841#page=14). Stripping efficient threes yields every defect <2σ number from these 17 anchors, with at most one representative of each anchor per ternary shell. Distinguish this defect-preserving stripping operation from multiplication of arbitrary leaders by three.

## 2. Map the decomposition and tighten the base shell

[Altman–Zelinsky Theorem 4.4, printed page 11](https://arxiv.org/pdf/1207.4841#page=11) is the precise matching source (the later paper uses a different theorem numbering). Set α=σ and the theorem index equal to shell defect-bin index k−1. For k≥3, it yields two lower-defect factors whose threshold indices sum to k+1, or an efficient additive split with smaller solid (additively irreducible) child, possibly times a single low-bin multiplier, or a finite T_σ exception possibly times a low-bin multiplier. Each product factor is in a bin at most k−1. Since the total defect is at least (k−1)σ and defects add in efficient products, the actual two bin indices sum to at least k; the threshold bounds give at most k+1. Definition 4.3 and (6/5)^75<3^13 exclude all n≥6 from T_σ. Checking n≤5 gives T_σ={1,2,3,5}. For an efficient additive block times v, the possible multipliers are V={1,2,4,8,16}; v=3 is incompatible with being a leader.

For k=3 and ternary shell m≥11, the exceptional products are ≤80. The efficient two-factor case has both factors among the 17 anchors. The exact product-label table has no D₃-labeled pair at m≥11 (and Q₃≤8, Q₄≤9 across shells). These are counts of candidate product values with summed labels; actual efficiency can only reduce them.

In the additive case the decomposition bounds C(b)<3σ+3log₃2<4, and b solid implies b=1. Now a>3^10/16−1>3500, so 3log₃(1+1/a)<1/100. The identity δ((a+1)v)=δ(a)+1+δ_eff(v)−3log₃(1+1/a) uses δ_eff(1)=0 and δ_eff(2^s)=sε for s≥1. It forces δ(a)<σ. By the five-anchor list δ(a)=iε with i=0,…,4, and by 5ε>9/20 it forces s+i≤4. For each (s,i) write a=x_i3^t with x_0=3, x_i=2^i for i≥1. In the target shell, t≥3 because even 16·(16·3^2+1)<3^10. Also t≤m−1. The two shell boundaries are divisible by 3^t and v≤16<3^t, so the condition on (a+1)v is equivalent to 3^{m−1}≤v x_i3^t<3^m, which selects at most one t. Therefore the base improves from 178 to **15** for m≥11. The six finite base shells in IC-S09 are unchanged.

## 3. Repair a separate normalization error in the k≥10 support argument

The retuning and IC-S09 wrote that λ^(k−2)≥k³ gives a direct lower bound after factoring the shell envelope. The needed identity instead is

    u(k,m)/3^m = (λ/k³) ((Cm/k)·3^{−m/(k−2)})^{k−2}.

No parameter change is necessary. For C=450 and τ=11/3, the inner factor is >100/3 at the lower endpoint m=(k−1)/τ and ≥2160/729>5/2 at the upper endpoint m=6(k−2), for k≥10. Its logarithm is concave in m, so throughout the interval it is >5/2. Now (5/2)^{k−2}>k³ for all k≥10 by the k=10 comparison and (1+1/k)^3<5/2. Since λ=15/2>1, the trivial bound is indeed stronger throughout the discarded interval. This repairs the displayed inference, not the conclusion; the finite k=4,…,9 support comparisons and the independently replayed budget are unchanged.

## Replay and limitations

The root recurrence through 256 covers 16,384 sum pairs and 485 factor pairs. Exact rational-power comparisons certify every cutoff, the two finite leader bands, and product bounds. The argument above, not an extrapolation of this small recurrence, excludes all larger leaders below 2σ.

~~~js

const ok=x=>{if(!x)throw Error("check");};
const N=256,C=[0,1],A=[0,Infinity];
let adds=0,divs=0;
for(let n=2;n<=N;n++){
 let a=n;for(let x=1;2*x<=n;x++){a=Math.min(a,C[x]+C[n-x]);adds++;}
 A[n]=a;for(let x=2;x*x<=n;x++)if(n%x===0){a=Math.min(a,C[x]+C[n/x]);divs++;}C[n]=a;
}
function under(n,c,b){const k=25*c-12*b;return k<0||3n**BigInt(k)<BigInt(n)**75n;}
const atoms=[];for(let n=2;n<=28;n++)if(A[n]===C[n]&&under(n,C[n],2))atoms.push([n,C[n]]);
ok(JSON.stringify(atoms)==='[[2,2],[3,3],[4,4],[5,5],[7,6],[10,7],[19,9],[28,10]]');
ok(2n**25n<3n**17n&&7n**75n<3n**26n*5n**75n);
ok(40n**75n<3n**51n*19n**75n&&82n**75n<3n*81n**75n);
ok(3501n**300n<3n*3500n**300n&&2n**300n<3n**191n);
ok(6n**75n<3n**13n*5n**75n && 2n**75n<3n**64n);
const non=atoms.filter(([n])=>n!==3),leader=new Map([[3,3]]);
let nodes=0;
function enumerate(v,c,i){
 for(let j=i;j<non.length;j++){
  const [n,z]=non[j],w=v*n,k=c+z;
  if(!under(w,k,2)) continue; nodes++;ok(w<=256&&C[w]===k);
  leader.set(w,k);enumerate(w,k,j);
 }
}
enumerate(1,0,0);
const bands=[[],[]];
for(const [n,c] of [...leader].sort((x,y)=>x[0]-y[0]))bands[under(n,c,1)?0:1].push(n);
ok(JSON.stringify(bands)==='[[2,3,4,8,16],[5,7,10,14,19,20,28,32,40,64,128,256]]');
const product=[new Map,new Map];
for(const [a,c] of leader)for(const [b,d] of leader){
 const n=a*b;const idx=under(n,c+d,3)?0:1;
 if(idx===0&&under(n,c+d,2))continue;
 ok(under(n,c+d,4));let m=1;while(3**m<n)m++;
 if(!product[idx].has(m))product[idx].set(m,new Set());product[idx].get(m).add(n);
}
const Q=product.map(p=>Math.max(...Array.from(p.values(),x=>x.size)));
ok(JSON.stringify(Q)==='[8,9]');ok(![...product[0]].some(([m])=>m>=11));
ok(5n**8n>2n**8n*10n**3n&&5n*10n**3n>2n*11n**3n);
return {atoms,bands,nodes,adds,divs,Q,maxProductBin3:Math.max(...product[0].keys())};
~~~

Compared with the currently visible IC-S09 report, canonical Drive register and current private Git migration ledger; no edits or source retirements. Remaining optional work: recompute the induction parameter optimum with these sharper base constants. The high-shell induction estimates still require the explicitly audited published decomposition, not just the small catalogue.
