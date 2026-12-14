# IC-20B joint gate/maximal-face revision audit

Drive source https://docs.google.com/document/d/1E7yZgAthb3UvXaQSMdV0_Kuu6FK2udhoSgW4UvyPOUw/edit . Main target ../../arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md, blob 069b669f14ee6c5532ed7b6e6a284438367b4d93. Ledger sources/drive-migration/README.md blob 615ae343e8dcd4350936e1165a7af0e74a7a3cb4 inspected; no specific joint-gate entry found. Revision 3 normalized full-text equality: true. Normalization removes BOM, Markdown title marker, timestamp and whitespace only. All definitions, actual maximal witness hypothesis, both envelopes, labelled domination, converse construction, feasibility, recurrence, example, scope and next direction match. Original links (observed in prior native Docs read): https://docs.google.com/document/d/1uMW7NVs7RPQuSSke1hw_ZNlWF6aKSveVPnLp4ow_jA4/edit -> ../../arithmetic-trees/general-arithmetic-theory-eliminating-unit-products-in-gate-signatures.md (blob 5b998cfc793c9598d48e7232f5810b14ea53308a); https://drive.google.com/open?id=1ybCRdWABwzspWg2rdiRoullfSDkbBHff -> ../../integer-complexity/residual-skeleton-xxxii.md (blob 608c837eecd151bb4dc0203bf6ddea2fe3eb93ba); https://11011110.github.io/blog/2026/07/19/integer-complexity-cographs.html .

Proof audit: at a join the nonempty maximal witness lies wholly in one child and is maximal there; at union both restrictions are nonempty maximal witnesses. At addition the extra B times the other pieces dominates B coefficientwise after substitution. The singleton case changes its count from 1 to p_B, as required. Unit-free nontrivial pieces have value >=2; inner normalization preserves absence of singleton blocks for nonunit expressions. Feasibility follows by allocating extra k counts to one piece; unrestricted p<L permits allocating all p-s extra counts to one piece of size k+1 and distributing excess leaves. The lone leaf is exceptional. No inference about optimal target formulas. Original executable not supplied in revisions; independent replay below, with text replaced by console.log for Node. All values safe integers (L<=30).

```js
const N=30;
const cube=()=>Array.from({length:N+1},()=>Array.from({length:N+1},()=>Array(N+1).fill(0)));
const E=(l,k)=>l<k?0:Math.floor(l/k)**(k-l%k)*(Math.floor(l/k)+1)**(l%k);
for(const unit of [false,true]){
 const A=cube(),B=cube(); A[1][1][1]=1; B[0][0][0]=1;
 for(let l=2;l<=N;l++)for(let i=1;i<l;i++)for(let a=1;a<=i;a++)for(let b=1;b<=l-i;b++)for(let s=1;s<=i;s++)for(let t=1;t<=l-i;t++){
 const x=A[i][a][s],y=A[l-i][b][t];if(!x||!y)continue;
 if(!unit||x>1&&y>1)A[l][a+b][s+t]=Math.max(A[l][a+b][s+t],x*y);
 A[l][a+b-1][s]=Math.max(A[l][a+b-1][s],x+y);
 A[l][a+b-1][t]=Math.max(A[l][a+b-1][t],x+y);
 }
 for(let l=1;l<=N;l++)for(let r=1;r<=l;r++)for(let k=1;k<=r;k++){
 let w=r===1&&k===1?1:r>=2&&k<r&&(!unit||r===2&&k===1||r-1>=2*k)?1+E(r-1,k):0;
 if(!w||unit&&r===1&&l!==1)continue;
 for(let p=0;p<=l-r;p++)for(let s=0;s<=l-r;s++)if(B[l-r][p][s]&&(!unit||l-r!==1))B[l][p+k][s+1]=Math.max(B[l][p+k][s+1],w*B[l-r][p][s]);
 }
 let checks=0,bad=0,positive=0,strict=0,feasBad=0;
 for(let l=1;l<=N;l++)for(let p=1;p<=l;p++)for(let s=1;s<=l;s++){
 let x=A[l][p][s];checks++;if(x!==B[l][p][s])bad++;
 let feasible=unit?(l===1&&p===1&&s===1||s<=p&&l>=2*p+Number(s<p)):(s<=p&&(p<l||s===p));
 if(Boolean(x)!==feasible)feasBad++;
 if(x){positive++;if(x<Math.min(Math.max(...A[l][p]),Math.max(...A[l].map(row=>row[s]))))strict++;}
 }
 console.log({unit,checks,bad,positive,strict,feasBad,example:A[7][3][1]});
}
```

## Revision snapshots

### Revision 1 — 2026-12-13T22:12:38.737Z

```text
﻿
```

### Revision 3 — 2026-12-13T22:12:59.480Z

```text
﻿Exact joint growth with fixed gate counts and a maximal independent set
General Arithmetic Theory | 13 December 2026, 16:10 Central
Sharp three-resource envelope
Let T be a positive read-once arithmetic formula using L literal ones, with p=1+(number of multiplication gates). In its cograph put a join at every addition and a disjoint union at every multiplication. Fix an actual maximal independent set S of size s, not necessarily smallest or largest. Let E(l,k) be the balanced-product maximum at fixed l,k from the earlier lane note. Then the exact maximum of T(1), conditional on (L,p,s), is the maximum of ∏W(r_i,k_i) over s pieces with Σr_i=L and Σk_i=p. A singleton witness piece has W(1,1)=1. For r≥2 and 1≤k≤r−1, W(r,k)=1+E(r−1,k). Other pieces are infeasible.
The joint result is not obtained by merely taking the smaller of the previously known p-only and s-only bounds. There is also an exact version forbidding every multiplication by one: outside the lone-leaf case, forbid singleton witness pieces; allow (r,k)=(2,1), and otherwise require r−1≥2k. Use the same W for all remaining pieces. This uses the exact growth correction established in the previous lane note.
Labelled domination proof
Label each leaf by a separate x_v and substitute x_v=1+y_v. Inductively dominate the formula coefficientwise by a product with one piece per witness vertex v. Each piece is x_v alone or x_v+P_v, where P_v is a product of sums of disjoint nonwitness leaves. Every nonwitness leaf occurs in precisely one inner block, and the product retains the prescribed p.
At a leaf the assertion is immediate. At multiplication a maximal independent set is a union of maximal independent sets in both children, so concatenate the two collections; the p-counts add. In the unit-free case neither child is a lone leaf. At addition the whole witness lies in one child A and is maximal there. Replace any one witness piece x_v+P_v of A (possibly a singleton) by x_v+(P_v+B), where B uses all leaves in the other child and P_v is omitted if absent. This increases the product by B times the other pieces, which coefficientwise dominates B after the substitution because each other piece has constant term at least one. Then apply the earlier block-sum normalization to the new inner expression. For a nonsingleton piece the inner p-count equals its piece p-count; inserting B by addition therefore changes the global p-count to p_A+p_B−1, as needed. A singleton becomes x_v+B with piece count p_B and gives the same total rule. This replacement creates no unit products if the original has none, and the inner block normalization can preserve that. No singleton witness piece remains once the original unit-free tree is nontrivial.
Conversely, every feasible multiset of pieces has a realization: take x_v plus a balanced product of inner block sums, or the permitted singleton, and multiply the pieces. Choosing the marked literal in each piece gives a maximal independent set of size s. Thus the coefficientwise lemma proves the upper bound and the construction attains it. Related prior results fix just p or just s; they are not combined numerically but via an explicit normalization.
Exact feasibility and independent checks
Unrestricted feasibility is 1≤s≤p≤L, with p=L permitted only if s=p. In the unit-free version (besides the lone leaf), s≤p and L≥2p+[s<p]. Indeed each piece of count k uses at least 2k leaves, and k>1 forces at least one extra leaf. If s<p, put all p−s extra counts into one piece with 2k+1 leaves, use 2-leaf pieces elsewhere, and place any excess leaves in one inner block. If s=p, start with s two-leaf pieces.
Exact recurrence over original root splits checked 9,455 triples with 1≤L≤30, 1≤p,s≤L in each convention. Seed (1,1,1) with value 1. At products add both p and s; at sums use p_A+p_B−1 and either child’s witness size. Use only positive states and, in the unit-free case, multiply only two nonunits. Compare the result to a separate product-of-pieces DP over (L,p,s). All 18,910 checks matched, including infeasible profiles. Among the positive states, the joint maximum was strictly below min(p-only,s-only) for 1,806 of 4,525 unrestricted states and 791 of 1,136 unit-free states.
A small unit-free example is L=7,p=3,s=1: the sharp joint maximum is 9, witnessed by 1+2·2·2. The gate-only maximum is 12; the witness-only maximum is 10. Thus target 10 is excluded by these resources together even though both marginal tests accept it.
Scope: this is a bound on formulas conditioned on an actual witness, not a proof about a target integer’s optimal formula unless the resources are independently justified. It does not identify s with the project’s minimum ternary-link face size τ. If either resource is completely free, maximizing over it recovers the corresponding marginal envelope; no solver speedup is claimed. Next: apply it to actual residual skeletons with a witnessed maximal face and provable multiplication-count restrictions from their projected graph, rather than assume those restrictions from the target.
Earlier lane note: growth without unit products
Residual skeleton XXXII: maximal-face-only envelope
David Eppstein, Integer complexity and cographs (the complementary maximal-clique formulation)
```

### Revision 4 — 2026-12-14T00:12:40.082Z

```text
﻿Exact joint growth with fixed gate counts and a maximal independent set
General Arithmetic Theory | 13 December 2026, 16:10 Central
Verified duplicate removed from Drive on 2026-12-13. Full mathematical text, proofs, computational details and limitations: https://github.com/nazobayrak/Integer-Complexity/blob/main/arithmetic-trees/general-arithmetic-theory-joint-gate-and-maximal-face-growth.md
GitHub blob SHA at comparison: 069b669f14ee6c5532ed7b6e6a284438367b4d93
Earlier lane note: growth without unit products
Residual skeleton XXXII: maximal-face-only envelope
David Eppstein, Integer complexity and cographs (the complementary maximal-clique formulation)
```
