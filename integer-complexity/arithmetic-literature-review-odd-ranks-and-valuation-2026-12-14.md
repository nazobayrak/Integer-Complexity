# Published rank formulas already give two sharp odd envelopes

Arithmetic Literature Review | 2026-12-14 UTC. Model: positive read-once +,× formulas on literal ones.

## Direct overlap with the IC-01B result

[Altman, Integer complexity: the integer defect, Theorem 1.12 and Tables 1–2](https://msp.org/cnt/2019/8-3/moscow-v8-n3-p01-s.pdf#page=5) uses E_r(k) for zero-indexed descending values at complexity at most k. For k=3q and q>=4, Table 1's first four values have ratios to 3^q of 1, 8/9, 64/81, and 7/9. The two middle values are even and the first and fourth are odd. Thus the project's [odd nonmaximizer](../research-tracks/ic-01b/sharp-odd-nonmaximizer.md) value 7*3^(q−2) is already a consequence of the published rank theorem in that range (q=2,3 are finite base cases). The project's independent induction and conditional use at mixed-power roots should be presented separately from the known rank identity.

The same source also answers IC-01B's queued question at budget 3q+2. For q>=4, Table 2 gives the first **seven** ratios relative to E_0(3q+2)=2*3^q:
`1, 8/9, 5/6, 64/81, 7/9, 20/27, 13/18`.
Among those rows only ranks 2 and 6 are odd. Consequently the largest odd value is 5*3^(q−1) and the second-largest is **13*3^(q−2)** for q>=4. Exact base checks give the same latter formula at q=2,3, and second value 3 at q=1. This is a literature deduction, not a novelty claim. The archived project cutoff has already advanced past the original a=72 application by a different digit-mass method; this result does not extend the current a=103 restriction.

### Independent small recurrence

For each parity keep the two largest **distinct** attainable values at every at-most budget. A third-ranked child cannot produce a top-two parent by either gate: fixing the other child, the two higher same-parity values produce two distinct higher parents of the same parity, by strict positivity and monotonicity. Include the previous budget row. The exact replay tested q=1..12, not the general proof.

~~~js
const D=[[],[[],[1]]]; const assert=x=>{if(!x)throw Error("check");};
for(let t=2;t<=38;t++){
 const row=D[t-1].map(a=>a.slice());
 const add=(x,p)=>{if(!row[p].includes(x)){row[p].push(x);row[p].sort((a,b)=>b-a);row[p].length=Math.min(row[p].length,2);}};
 for(let i=1;2*i<=t;i++)for(let p=0;p<2;p++)for(let q=0;q<2;q++)for(const a of D[i][p])for(const b of D[t-i][q]){add(a+b,p^q);add(a*b,p&q);}
 D[t]=row;
}
const rows=[];for(let q=1;3*q+2<=38;q++){const [x,y]=D[3*q+2][1];assert(x===5*3**(q-1));assert(y===(q===1?3:13*3**(q-2)));rows.push([q,x,y]);}
return rows;
~~~

## Valuation-conditioned comparison and source boundaries

A search surfaced a metadata record proposing a valuation-conditioned envelope of the form 2^a times an odd envelope at residual budget K−2a. I could not retrieve the purported [Zenodo primary record](https://zenodo.org/records/22732347) or [DOI](https://doi.org/10.5281/zenodo.22732347) in this pass, so I do not attribute a proof, exact convention, or theorem to that record. It does not change the conjecture's status.

Independently, the tempting proof step C(2^a u)>=2a+C(u) for odd u>1 is false: C(46)=12 and C(23)=11. An exhaustive direct sum/divisor recurrence through 12,000 confirmed those exact costs; the transparent upper bound C(46)<=12 is 46=45+1=5*9+1. This counterexample does **not** refute an identity for maxima; 46 is not the extremal value at 12 and valuation one. An independent exact residue-envelope replay modulo 256 found no discrepancy for maximum at K=1..36 and a=0..7, with empty classes zero and the K=2a>0 endpoint interpreted as 2^a (the omitted unit factor costs zero in a product). The endpoint convention matters and is not a claim that C(1)=0. Code below uses Number only for integers <=3^12=531441 at this budget, hence every arithmetic operation on populated rows is exact.

~~~js
const T=36,R=8,M=1<<R,s=[],p=[];
for(let a=0;a<M;a++)for(let b=0;b<M;b++){s.push((a+b)&(M-1));p.push((a*b)&(M-1));}
const H=Array.from({length:T+1},()=>Array(M).fill(0));H[1][1]=1;
for(let k=2;k<=T;k++){const row=H[k-1].slice();for(let i=1;2*i<=k;i++){const l=H[i],r=H[k-i];for(let a=0;a<M;a++)if(l[a])for(let b=0;b<M;b++)if(r[b]){
 const j=a*M+b;row[s[j]]=Math.max(row[s[j]],l[a]+r[b]);row[p[j]]=Math.max(row[p[j]],l[a]*r[b]);
 }}H[k]=row;}
const odd=H.map(row=>Math.max(...row.filter((_,j)=>j%2===1)));const bad=[];
for(let k=1;k<=T;k++)for(let a=0;a<R;a++){const t=1<<a;
 let m=0;for(let j=t;j<M;j+=2*t)m=Math.max(m,H[k][j]);
 let b=a>0&&k===2*a?t:t*(odd[k-2*a]??0);
 if(m!==b)bad.push([k,a,m,b]);}
return {bad,odd};
~~~

Baseline scope check: [Altman, Algorithms and computational results, Theorem 1.6](https://arxiv.org/pdf/1606.03635#page=4) covers k<=48 in 2^k3^ell for all ell>=0, excluding the unit. [He, Improved Algorithms, Appendix A.1](https://arxiv.org/pdf/2308.10301#page=9) separately reports pure powers through k=126 and a bounded-value mixed-power search; the author's current [source README](https://github.com/hqztrue/integer_complexity) names its 128-bit implementation, not a 128-exponent verification claim. The README's 2026 Horner title linked only to a bare PDF path, so no later endpoint is inferred. These are concrete literature baselines, not a priority statement or a replay of the project's whole exponent frontier.

Checked the IC-01B and IC-08A chat results, canonical Drive evidence register, and private migration ledger. No equivalent unpreserved source for this comparison was identified; no Drive changes. Next: use the published rank tables to annotate only the first overlap in each existing parity theorem, then isolate which proof components really need parity-specific techniques.
