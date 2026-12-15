# The fixed-budget growth shell changes from linear to quadratic at one-half

Write $E(b)$ for the maximal value of an expression with $b$ literal ones, and $H_b(\theta)=\{n:C(n)\leq b,\ n>\theta E(b)\}$. This uses literal-one costs and positive addition/products; it is not a wire-cost statement. Budget at most $b$ and exact-$b$ attainability give the same shell by padding with unit factors. Extend the [above-nine-sixteenths grammar](https://github.com/nazobayrak/Integer-Complexity/blob/cf4f7622c38f8ceac84ff6ba834893395ab02ffa/integer-complexity/linear-shells-above-nine-sixteenths/README.md) by using the [exact two-thirds shell](https://github.com/nazobayrak/Integer-Complexity/blob/cf4f7622c38f8ceac84ff6ba834893395ab02ffa/integer-complexity/two-thirds-growth-shell/README.md) and the exact two-step growth ratios.

## Strictly above one-half: at most linear

Use the exact growth partition formula $E(3m)=3^m$, $E(3m+1)=4\cdot3^{m-1}$, $E(3m+2)=2\cdot3^m$ for the respective budgets at least 2. At a sufficiently large cost $a$, $E(a-2)/E(a)$ is $4/9,1/2,1/2$, according to $a$ modulo 3. A product in the shell forces each child into its own shell because the maximum child product is at most the parent maximum. Split products until there are only small leaves or additive atoms. For a large additive root, a smaller child of cost two gives at most $2+E(a-2)$. If both costs are at least three, the cap is $E(a)/3+(3/4)^{\lceil a/2\rceil}E(a)$. Both are below the strict threshold above a cutoff depending only on $\theta>1/2$. Therefore each large atom is $x+1$. Its predecessor $x$ is strictly in the two-thirds shell at cost $a-1$, since $E(a-1)\le3E(a)/4$ and $x>\theta E(a)-1$.

The two-thirds grammar writes the predecessor as a finite prefix times $3^r$, with at most one additional unit-additive atom $y+1$. If that atom occurs, remove both unit additions to get a formula of cost $a-2$. The resulting bound is $x+1\le E(a-2)(1+1/y)+1$. Therefore $y$ is bounded by a cutoff depending only on $\theta$; a shell atom $y+1$ of bounded value also has bounded stated cost under its strict two-thirds requirement. Absorb it into the finite prefix. This leaves only a constant number of large atom candidates at each cost.

Crucially, **two** large outer unit atoms in the same product are impossible. Remove their two added units together; the remaining formula costs $b-2$. For large enough cutoffs the ratio of the original product to that to-be-reconstructed product is at most $(1+\varepsilon)^2$ with $(1+\varepsilon)^2/2<\theta$. (The predecessors grow uniformly once their additive atoms are high.) Thus choose at most one large atom. After absorbing all pure ternary factors, there is only a bounded prefix of low-cost nonpure factors: every one has normalized value $n/3^{b/3}<1$, finitely many types occur below the cutoff, and any full shell member has normalized value $>.9\theta$ for $b\ge2$. The pure ternary scale is fixed by the remaining budget. Therefore each fixed $1/2<\theta<1$ has an exact grammar with $O_\theta(b)$ candidates. Along $b=3K+1$, the values $3^K+3^r$, $0\le r\le K-1$, already give a linear lower bound for $\theta\le3/4$: use $3^r(3^{K-r}+1)$, with cost $3K+1$.

## At one-half: quadratic, and why

For $a\ge15$, a large additive atom can only have smaller cost one or two by the same caps. A smaller value 1 budgeted at cost two can also be represented at smaller cost one with padding allocated to the other child.

- **Cost-one addend:** For $a\equiv1\pmod3$, any predecessor outside the strict two-thirds shell must equal $E(a)/2=(2/3)E(a-1)$. That number is attainable at budget $a-1$: for $a=3m+1$ use $2\cdot3^{m-1}$, padded by one. For the other residues $E(a-1)=(2/3)E(a)$, so the predecessor still exceeds $(2/3)E(a-1)$ for $a\ge15$. Thus take all unit successors of the two-thirds shell, plus the stated boundary atom in the one residue class.
- **Cost-two addend of value 2:** Only $a\not\equiv0\pmod3$ can survive. The other summand must be $E(a-2)$ or $E(a-2)-1$. The latter is in the strict four-fifths magnitude band but is not divisible by 3, whereas [the exact four-fifths list](https://github.com/nazobayrak/Integer-Complexity/blob/12f6596935accd6e52024194f05965b21319283c/integer-complexity/four-fifths-growth-shell/README.md) at cost $a-2\ge13$ contains only multiples of 3. Hence the atom is exactly $E(a-2)+2$.

Count removable correction sites as follows. Each large outer $+1$ has weight one, each large $+2$ has weight two, and a possible nested two-thirds atom $y+1$ (cost at least nine) inside a large $+1$ has weight one. All these have large enough predecessor that deleting the indicated addition changes value by a factor at most $9/8$: for a nested atom $y\ge18$, and all outer predecessors exceed 120. This comparison remains valid when deleting both a nested and its outer correction: if the predecessor is $U(y+1)$, compare the ratios by deleting the outer $+1$ first, then the inner $+1$. If total weight is at least three, remove at most three sites with combined weight at least three, choosing outer sites first if both a nested and its outer site are selected. The new formula costs at most $b-3$ and the value falls by a factor at most $(9/8)^3<3/2$. For such budgets $E(b-3)=E(b)/3$, so the original value would have been below $E(b)/2$, impossible.

Thus there are at most two correction sites, with at most two free ternary exponents in total. To make this last count explicit: a nonnested outer atom is a fixed coefficient times $3^r$ plus 1 or 2 (the extra endpoint predecessor is also of this form). A nested outer atom has the form $U3^r(1+V3^j)+1$ with $U,V$ from finite lists; this follows from the exact four-fifths predecessor list used for the inner atom. The finitely many smallest cases can be included in those lists, or by a separate finite branch. Both exponents have ranges $O(b)$; the pure external ternary scale is fixed by the cost tally. The same normalized-ratio argument bounds the small nonpure prefix. Consequently $|H_b(1/2)|=O(b^2)$.

For a matching lower family, set $b=3K+2$ and take $3^r(1+3^u)(1+3^v)$ with $1\le u<v$ and $r+u+v=K$. The leading term is $3^K=E(b)/2$, and the three positive remaining terms make the value strictly exceed it. The four 1-digits at positions $r,r+u,r+v,K$ uniquely recover the parameters. There are $\lfloor(K-1)^2/4\rfloor$ distinct values, so the endpoint width is $\Theta(b^2)$ along $b\equiv2\pmod3$. The theorem is a width classification, not a new dyadic equality.

## Exact replays and a matched dyadic screen

At $\theta=8/15$ use additive cutoff 15. There $E(a)\ge243$. The first possible nested atom from the two-thirds grammar has $y\ge18$, and $(1/2)(1+1/18)+1/243<8/15$, so **no** large nested atom is needed at this threshold. Two large outer atoms fail by the two-unit removal bound with predecessors at least 128. A large atom's normalized value is $<7/10$, so a normalized prefix bound of $24/35=(12/25)/(7/10)$ is safe when trying one large atom. The root DP and compiled grammar agree on all **150,424** exact shell values at budgets 15–259 (peak 1,675). At the half endpoint, an independent root DP through budget 90 compares the large additive atom lists and verifies **1,925** distinct lower-family values across all tested budgets.

In the [eight-root R−2 light frontier](https://github.com/nazobayrak/Integer-Complexity/blob/adba35108018d06dfaa1e86f0916bb8c77aa6d40/dyadic-certificates/IC-141-eight-complement-child-reuse/README.md), scalar magnitude admits 72 allocations; the $8/15$ shell individually rejects 25. The matched baseline (exact small costs through 2,000 and the exact mod-8,27,32,64 maxima) leaves 50 allocations; the joint screen leaves 46. The four additional exclusions are the allocations with smaller divisor and its budget (197,22), (1379,27), (1733,28), and (12131,33). These are new relative to that light baseline only, not necessarily relative to the strongest existing certificates. No parent root closes, no exact complexity value follows for exponent 141, and the fully certified dyadic prefix ends at 140.

Save the code as `replay.js`, then run `node replay.js`.

```js
const B=259,cut=15,P=[1n],E=[0n,1n];
for(let i=1;i<=B;i++)P.push(3n*P.at(-1));
for(let b=2;b<=B;b++)E.push(b%3===0?P[b/3]:b%3===1?4n*P[(b-4)/3]:2n*P[(b-2)/3]);
const desc=(a,b)=>a<b?1:a>b?-1:0;
const gt=(n,b)=>15n*n>8n*E[b],gt2=(n,b)=>3n*n>2n*E[b];
const F=[[],[1n]];
for(let b=2;b<=18;b++){const z=new Set();for(let i=1;i<=b-i;i++)for(const x of F[i])for(const y of F[b-i]){z.add(x+y);z.add(x*y);} F[b]=[...z].sort(desc);}
function shell(high,start){
 const X=[[],[1n]],A=[];
 for(let b=2;b<=B;b++){
  const z=new Set();A[b]=[];
  if(b<start)for(const v of F[b]){if(high(v,b))z.add(v);}
  else for(let i=1;i<=b-i;i++){
   const j=b-i;
   if(high(E[i]+E[j],b)){
    if(i!==1)throw Error('non-unit '+b);
    for(const v of X[b-1]){if(!high(v+1n,b))break;z.add(v+1n);A[b].push(v+1n);}
   }
   for(const x of X[i]){
    if(!high(x*E[j],b))break;
    for(const y of X[j]){const v=x*y;if(!high(v,b))break;z.add(v);}
   }
  }
  X[b]=[...z].sort(desc);
  if(b<=18){const Y=F[b].filter(x=>high(x,b));if(Y.length!==X[b].length||Y.some((x,i)=>x!==X[b][i]))throw Error('exact small');}
 }
 return [X,A];
}
const [X,A]=shell(gt,cut),[Y]=shell(gt2,9);
const shell2Types=[];
for(let b=1;b<=8;b++)for(const x of Y[b])if(x**3n!==P[b])shell2Types.push([b,x]);
function prefix(T,c,d){
 const profiles=new Map(),seen=new Set(),c3=BigInt(c)**3n,d3=BigInt(d)**3n;
 function gen(i,b,n){
  const k=b+':'+n,sk=i+':'+k;if(seen.has(sk))return;seen.add(sk);profiles.set(k,[b,n]);
  for(let j=i;j<T.length;j++){
   const [v,x]=T[j],t=b+v,y=n*x;
   if(t<=B&&d3*y**3n>c3*P[t])gen(j,t,y);
  }
 }
 gen(0,0,1n);return [...profiles.values()];
}
const pr2=prefix(shell2Types,3,5),A2=[];
for(let a=cut;a<=B;a++){
 const z=new Set();for(const [d,u] of pr2){const r=a-1-d;if(r<0||r%3!==0)continue;const x=u*P[r/3];if(gt(x+1n,a)&&gt2(x,a-1))z.add(x+1n);}
 if(A[a].length!==z.size||A[a].some(x=>!z.has(x)))throw Error('large grammar '+a);
 A2[a]=[...z];
}
const T=[];
for(let b=1;b<cut;b++)for(const x of X[b])if(x**3n!==P[b])T.push([b,x]);
const pr=prefix(T,12,25);let all=0,peak=0,add=0;
for(let b=cut;b<=B;b++){
 const z=new Set();
 function put(d,n){const r=b-d;if(r>=0&&r%3===0){const x=n*P[r/3];if(gt(x,b))z.add(x);}}
 for(const [d,u] of pr){
  if(d>b)continue;put(d,u);if(42875n*u**3n<=13824n*P[d])continue;
  for(let a=cut+((b-d-cut)%3+3)%3;a+d<=b;a+=3)for(const x of A2[a])put(a+d,u*x);
 }
 if(X[b].length!==z.size||X[b].some(x=>!z.has(x)))throw Error('grammar '+b);
 all+=z.size;peak=Math.max(peak,z.size);add+=A2[b].length;
}
const roots=[3n,7n,21n,197n,591n,1379n,1733n,12131n],N=5530938789318110898198342825557629341759n;
const ms=[8,27,32,64],R=ms.map(m=>{const D=[[],Array(m).fill(0n)],mb=BigInt(m);D[1][1]=1n;for(let b=2;b<B;b++){const a=D[b-1].slice();
 for(let i=1;i<=b-i;i++){const L=D[i],H=D[b-i];for(let d=0;d<m;d++)if(L[d])for(let e=0;e<m;e++)if(H[e]){let j=(d+e)%m,n=L[d]+H[e];if(n>a[j])a[j]=n;j=d*e%m;n=L[d]*H[e];if(n>a[j])a[j]=n;}}
 D[b]=a;}return D;});
const sm=2000,C=[0,1];
for(let n=2;n<=sm;n++){let v=n;for(let i=1;i<=n/2;i++)v=Math.min(v,C[i]+C[n-i]);for(let d=2;d*d<=n;d++)if(n%d===0)v=Math.min(v,C[d]+C[n/d]);C[n]=v;}
const sets=X.map(s=>new Set(s));const ok=(x,b)=>x<=BigInt(sm)?C[Number(x)]<=b:ms.every((m,i)=>x<=R[i][b][Number(x%BigInt(m))]);
let raw=0,light=0,removed=0,extra=[];
for(const r of roots){if(N%r)throw Error('not divisor');let x=N/r;for(let i=1;i<B;i++){let j=B-i;if(r>E[i]||x>E[j])continue;raw++;let miss=(gt(r,i)&&!sets[i].has(r))||(gt(x,j)&&!sets[j].has(x));if(miss)removed++;
 if(ok(r,i)&&ok(x,j)){light++;if(miss)extra.push([String(r),i,j]);}
}}
const Z=[[],[1n]], endB=90;let endTotal=0,endAtoms=0,lowerMembers=0;
const ge=(x,b)=>2n*x>E[b];
for(let b=2;b<=endB;b++){
 const z=new Set(),atoms=new Set();
 if(b<cut)for(const x of F[b]){if(ge(x,b))z.add(x);}
 else{
  for(let i=1;i<=b-i;i++){
   const j=b-i;
   if(ge(E[i]+E[j],b)){
    if(i>2)throw Error('endpoint additive cap');
    for(const y of Z[j]){const n=y+BigInt(i);if(!ge(n,b))break;z.add(n);atoms.add(n);}
   }
   for(const x of Z[i]){if(!ge(x*E[j],b))break;for(const y of Z[j]){const w=x*y;if(!ge(w,b))break;z.add(w);}}
  }
  const H=new Set(Y[b-1].map(x=>1n+x).filter(x=>ge(x,b)));
  if(b%3===1)H.add(1n+E[b]/2n);
  if(b%3!==0)H.add(2n+E[b-2]);
  if(H.size!==atoms.size||[...H].some(t=>!atoms.has(t)))throw Error('endpoint atom grammar '+b);
 }
 Z[b]=[...z].sort(desc);
 if(b<=18){const q=F[b].filter(x=>ge(x,b));if(q.length!==Z[b].length||q.some((x,i)=>x!==Z[b][i]))throw Error('endpoint small');}
 if(b%3===2){
  const K=(b-2)/3,lower=new Set();
  for(let u=1;u<=K;u++)for(let v=u+1;v<=K-u;v++)lower.add(P[K-u-v]*(1n+P[u])*(1n+P[v]));
  if(lower.size!==Math.floor((K-1)**2/4)||[...lower].some(x=>!z.has(x)))throw Error('endpoint witness');
  lowerMembers+=lower.size;
 }
 endTotal+=z.size;endAtoms+=atoms.size;
}
console.log(JSON.stringify({B,cut,types:T.length,prefixes:pr.length,add,all,peak,raw,light,removed,extra,endB,endTotal,endAtoms,lowerMembers}));
```
