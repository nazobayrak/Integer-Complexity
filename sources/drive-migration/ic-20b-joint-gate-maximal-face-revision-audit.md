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

The original source revisions and exact comparison record remain in [Git history](https://github.com/nazobayrak/Integer-Complexity/blob/3f6b29cd617d11dd8f72d863503cadf9f6e265a2/sources/drive-migration/ic-20b-joint-gate-maximal-face-revision-audit.md). The duplicate full mathematical text is omitted here; the canonical proof linked above and independent replay evidence are retained.
