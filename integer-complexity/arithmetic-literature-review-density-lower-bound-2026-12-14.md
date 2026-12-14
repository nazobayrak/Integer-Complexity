# Density lower bounds and what they do not certify

Arithmetic Literature Review | 2026-12-14 UTC. Model: read-once formulas over +, ×, and literal ones.

## Primary-source comparison

- [Konyagin and Oganesyan, Upper and lower estimates for integer complexity, arXiv:2603.20876v2, April 29, 2026](https://arxiv.org/pdf/2603.20876v2#page=2), Theorem 1: a universal upper bound with leading coefficient C_avg≈3.236 on the natural log scale, plus a sublinear term. Theorem 2: C(n)>3.06 log_3 n on a set of natural density one. Their section 3 derives a bound on the count of leaders in a joint defect and ternary-size shell; it does not give this lower bound at any specified n. This is a preprint result; the previously saved Theory Overview conversation cited the manuscript, so this is not a first project discovery of it.
- [Altman and Zelinsky, Numbers with integer complexity close to the lower bound](https://arxiv.org/pdf/1207.4841#page=4), arXiv Theorems 1.6 and 1.8: bounded-defect classification and a fixed-defect polylogarithmic count. [Altman, Theorem 4.9](https://arxiv.org/pdf/1603.06122#page=28) supplies a finite leader cover of degree at most the defect threshold. A bound with an uncontrolled threshold-dependent constant cannot simply be substituted at threshold proportional to log n. The Konyagin–Oganesyan induction supplies such uniform dependence instead.
- [He, Improved Algorithms for Integer Complexity](https://arxiv.org/pdf/2308.10301#page=9), Appendix A.1, is an explicit finite checker benchmark, not a typical-input bound. It reports the dyadic check through exponent 126. Neither paper substitutes for the project's scoped descendant certificates or advances exponent 141.
- [Altman–Arias de Reyna, Proposition 4.3 and Corollary 5.4](https://arxiv.org/pdf/2111.00671) study low-defect exceptional order types and effective exact stability in a one-variable family with fixed coefficients. That is different from [the project's four-factor distinct-slope region](general-arithmetic-theory-ternary-newton-slope-obstruction-2026-12-14.md), which supplies simultaneous variable-direction control. The fact that the project families are sparse explains why a density-one lower bound cannot certify them. For fixed d, the entire family 3^r product_(i=1)^d (1+3^k_i) up to X has at most O((log X)^(d+1)) parameter tuples, by r+sum k_i<log_3 X. For fixed positive weights and offsets it has O((log X)^2). Density alone leaves open every member of either family.

## A small rigorously checkable consequence of the preprint's inequality (10)

With the paper's sigma=0.48 and constants A=780, lambda=2.5, inequality (10) bounds the leader count at k>=3 and size shell m by lambda*(A*m)^(k−2)/k^(k+1). Assuming this published-in-preprint inequality, the same proof gives **C(n)>(3.06038) log_3 n for natural-density-one n**, with no new leader estimate. This is a minor sharpening of the stated rounded constant, not a new structural bound or independently verified proof of (10).

For completeness, write beta=gamma/sigma with gamma=0.06038. Every n with 0.96<=def(n)<=gamma log_3 n in size shell m has 3<=k<=floor(beta*m)+1. Repeatedly divide out a factor 3 whenever it reduces complexity by exactly 3; defect is unchanged until reaching a leader in one of the size shells l<=m. For each shell l there is at most one corresponding exterior exponent, so the count for n is at most the sum of the leader counts over l<=m. For k in the stated range put q=floor(beta*m)+1. The function x -> (A*m/x)^x is increasing for 1<=x<=q, since log(A*m/x)>1 there. Its value at q is at most (A/beta)^(beta*m+1). Therefore the sum over k,l at a fixed m is O(m²*(A/beta)^(beta*m)); summing over m<=ceil(log_3 X) gives O((log X)^2 X^alpha), where alpha=beta log_3(A/beta). The remaining defect <0.96 cases are O(log X) by the fixed-defect theorem, so the exceptional fraction tends to zero when alpha<1.

For the asserted gamma, beta=3019/24000; the strict test is exactly `(780*24000)^3019 < 3^24000 * 3019^3019`. At gamma=0.0604 the same test fails (beta=151/1200). Failure is for this inequality with these constants, not a counterexample to the lower bound. A meaningful next target is 3.061: holding sigma fixed, the same summation would require A<beta*3^(1/beta)≈721.91. Improving a project residue-conditioned maximum cannot be counted as meeting that requirement until it demonstrably reduces one of the six uniform leader-shell induction contributions in section 3.

## Independent finite base replay

The six section-3 base counts in shells m=5..10 were independently reproduced: 36, 55, 73, 89, 105, 120. The check computes actual integer complexity through 3^10=59049 using all factor roots and all additive roots that might improve the incumbent. For an improved additive split, the cheaper child in *cost* has some j<=floor((k−1)/2), where k is the incumbent, and the larger-budget child costs <=k−1−j. Their values are bounded by Selfridge's exact E functions, so n<=E(j)+E(k−1−j). The smaller child in *value* is at most E(j) for such a split, regardless of whether it has lower cost. The maximum eligible E(j) is therefore a sound additive-loop cap. The small exact recurrence without this cap agrees through 1000. Membership in the defect bin [24/25,36/25) was checked using exact integer powers, not floating-point boundary decisions. This replay does not check the six analytic induction inequalities.

Execute as an immediately invoked function in Node.js:

~~~js
const N=3**10, D=new Uint8Array(N+1), E=[0,1,2,3];
for(let k=4;k<=50;k++){const q=Math.floor(k/3),r=k%3;E[k]=r===0?3**q:r===1?4*3**(q-1):2*3**q;}
D[1]=1;
for(let n=2;n<=N;n++){
 let k=D[n-1]+1;
 for(let d=2;d*d<=n;d++)if(n%d===0)k=Math.min(k,D[d]+D[n/d]);
 if(k-1>=E.length)throw Error('growth table too short');
 let cap=0;
 for(let j=1;2*j<=k-1;j++)if(E[j]+E[k-1-j]>=n)cap=E[j];
 for(let a=2;a<=cap && 2*a<=n;a++)k=Math.min(k,D[a]+D[n-a]);
 D[n]=k;
}
const check=[0,1];for(let n=2;n<=1000;n++){let v=n;for(let a=1;2*a<=n;a++)v=Math.min(v,check[a]+check[n-a]);for(let d=2;d*d<=n;d++)if(n%d===0)v=Math.min(v,check[d]+check[n/d]);if(v!==D[n])throw Error("differential failure");check.push(v);}
const counts=[];for(let m=5;m<=10;m++){let hits=0;for(let n=3**(m-1)+1;n<=3**m;n++){const z=BigInt(n)**75n,j=25*D[n];if(3n**BigInt(j-36)<z&&z<=3n**BigInt(j-24))hits++;}counts.push(hits);}
const exact=[780n*8n<3n**8n,(780n*24000n)**3019n<3n**24000n*3019n**3019n,(780n*1200n)**151n>3n**1200n*151n**151n];
return {counts,exact,differential:1000};
~~~

Compared the related Theory Overview chat and the canonical Drive evidence register with current Git and the migration ledger. Nothing in this pass justified retiring a Drive original; no Drive changes. Next: pick the largest contribution to inequalities (15)–(20) and test whether the current odd/additive-root restrictions improve that exact shell coefficient, keeping all n rather than just smooth n.
