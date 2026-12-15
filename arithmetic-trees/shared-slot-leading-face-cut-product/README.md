# Exact cut-ratio product for leading faces with repeated exponent labels

This extends the [leading-face cost calculation](https://github.com/nazobayrak/Integer-Complexity/blob/38be02269b4b39578c37d470a38e16e17ab73537/integer-complexity/growth-shell-width-staircase/README.md) from distinct-variable low-defect trees to positive templates in which exponent labels can repeat. It keeps the value sensitivity of the project's [addition ledger](https://github.com/nazobayrak/Integer-Complexity/blob/main/integer-complexity/arithmetic-structure-and-proofs-value-sensitive-defect-ledger.md), but charges a specified face projection, not every optimal expression. It treats literal-one costs: the sharing is in exponent labels, not free reuse of computed subexpressions. Nothing is inferred from geometric wire costs.

## Lemma

Use a positive expression tree built from constants, products, and nodes $P_v+c_v$ where $P_v=G_v x_{i(v)}^{m_v}$ with $m_v\ge1$ and $c_v$ a positive constant with its own stated cost. The label $i(v)$ may occur at multiple sites. For selected global labels $I$, retain the simultaneous full degree in each label in $I$. A monomial reaches that face exactly when it does not choose any $c_v$ branch whose removed subtree, including the node's own labelled factor, contains a selected occurrence. Call those addition sites exposed. In fact all full degrees can be attained simultaneously by taking the left branch at every site; replacing each exposed sum by its left part yields exactly the face polynomial. Every selected occurrence is retained on the permitted branches.

On positive inputs, let $N$ be the original value and $W$ the face value. Let $P_v$ now denote the **original** evaluated predecessor, not its partially pruned value. Then
$$
 N/W=\prod_{v\text{ exposed}} (1+c_v/P_v).
$$
At a product node the ratio multiplies. At an unexposed sum the expression is unchanged. At an exposed node it factors as $(P_v/P'_v)(1+c_v/P_v)$, with $P'_v$ the pruned predecessor; multiplication by the node's positive $x_{i(v)}^{m_v}$ cancels in the first ratio. This proves the product by induction. It is exact even with nested exposure.

The cut removes the stated literal-one costs $\Delta$ of the exposed constants; all remaining leaves are counted in the original budget $b$, and repeated exponent factors are charged separately. Hence $W\le E(b-\Delta)$. If a fixed cell supplies **valid lower bounds** $L_v>0$ for its original predecessors, then all values at budget at most $b$ in that cell satisfy
$$
 N\le E(b-\Delta)\prod_{v\text{ exposed}}(1+c_v/L_v).
$$
Use monotonicity to take $L_v$ at the same fixed coordinatewise minimum vector; the minimum need not consume the full budget. This allows an exact shell rejection without evaluating each vertex. For general sums of two variable-dependent children, coordinatewise full degrees may be mutually impossible; no such extension is claimed. Nor does this bound the circuit cost of physical reuse or replace a residue-cell join.

## Exact controls

The replay compares the polynomial-support definition with the recursive cut and the exact rational product on 2,448 faces from 280 positive trees, including 40 explicit repeated-label controls. In 2,401 faces the cut removes more paid cost than the number of selected labels. There are 169 half-max exclusions beyond the uniform full-monomial coefficient estimate when using exact predecessors, and 230 additional exclusions relative to the same estimate with the same lower box (each exponent lowered by at most one). These are matched template/face screens, not general integer exclusions or measured speedups. The replay uses full polynomial expansion only as an independent oracle.

Save the block as `replay.js`, then run `node replay.js`.

```js
const p=k=>3n**BigInt(k);
const E=b=>b===0?0n:b===1?1n:b%3===0?p(b/3):b%3===1?4n*p((b-4)/3):2n*p((b-2)/3);
let seed=531221;
const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)%n;};
function gen(d,s){
 if(!d){const a=1+rnd(7),c=[0,1,2,3,4,5,5,6][a];return ['c',a,c];}
 if(d>1&&rnd(3)===0){const j=1+rnd(d-1);return ['*',gen(j,s),gen(d-j,s)];}
 const a=1+rnd(7),c=[0,1,2,3,4,5,5,6][a];
 return ['+',gen(d-1,s),rnd(s),1+rnd(3),a,c];
}
function full(T,s){
 if(T[0]==='c')return [[Array(s).fill(0),BigInt(T[1])]];
 if(T[0]==='*'){const r=[];for(const [a,u] of full(T[1],s))for(const [b,v] of full(T[2],s))r.push([a.map((x,k)=>x+b[k]),u*v]);return r;}
 const [,U,i,m,c]=T;
 return [[Array(s).fill(0),BigInt(c)],...full(U,s).map(([a,w])=>[a.map((x,k)=>x+(i===k?m:0)),w])];
}
function prune(T,I,x){
 if(T[0]==='c')return {base:BigInt(T[1]),cut:BigInt(T[1]),b:T[2],drop:0,n:1n,d:1n,yes:false,sites:0};
 if(T[0]==='*'){
  const a=prune(T[1],I,x),b=prune(T[2],I,x);
  return {base:a.base*b.base,cut:a.cut*b.cut,b:a.b+b.b,drop:a.drop+b.drop,n:a.n*b.n,d:a.d*b.d,yes:a.yes||b.yes,sites:a.sites+b.sites};
 }
 const [,U,i,m,c,d]=T,u=prune(U,I,x),factor=p(m*x[i]),pre=u.base*factor,base=pre+BigInt(c),b=u.b+3*m*x[i]+d,yes=u.yes||!!(I&(1<<i));
 if(!yes)return {base,cut:base,b,drop:0,n:1n,d:1n,yes,sites:0};
 return {base,cut:u.cut*factor,b,drop:u.drop+d,n:u.n*base,d:u.d*pre,yes,sites:u.sites+1};
}
let cases=0,faces=0,strict=0,gapBetter=0,excluded=0,controls=0,extra=0,uniformExcluded=0,uniformOnly=0;
const pop=n=>{let k=0;for(;n;n&=n-1)k++;return k;};
function check(T,x,control){
 const s=x.length,F=full(T,s),deg=x.map((_,k)=>Math.max(...F.map(([a])=>a[k]))),val=(a,c)=>c*p(a.reduce((w,v,k)=>w+v*x[k],0));
 const lead=F.find(([a])=>a.every((w,i)=>w===deg[i]))[1],sum=F.reduce((q,[a,c])=>q+c,0n);
 cases++;if(control)controls++;
 for(let I=1;I<(1<<s);I++){
  if(deg.some((d,j)=>d===0&&(I&(1<<j))))continue;
  const q=prune(T,I,x),w=F.reduce((g,[a,c])=>g+(a.every((e,i)=>!(I&(1<<i))||e===deg[i])?val(a,c):0n),0n);
  if(q.cut!==w||q.cut*q.n!==q.base*q.d||w>E(q.b-q.drop)||q.drop<pop(I))throw Error('face or ratio');
  const lo=x.map(a=>Math.max(0,a-1)),low=prune(T,I,lo);
  if(q.n*low.d>q.d*low.n||low.drop!==q.drop)throw Error('cell ratio cap');
  const h=Math.min(...lo.filter((_,j)=>I&(1<<j))),zz=lead*p(h);
  if(2n*low.n*E(q.b-q.drop)<low.d*E(q.b)){uniformExcluded++;if(!(2n*(zz+sum)*E(q.b-q.drop)<zz*E(q.b)))uniformOnly++;}
  faces++;if(q.drop>pop(I))strict++;
  const min=Math.min(...x.filter((_,j)=>I&(1<<j))),z=lead*p(min);
  if(q.n*z<q.d*(z+sum))gapBetter++;
  if(q.n*E(q.b-q.drop)*2n<q.d*E(q.b)){excluded++;if(!(2n*(z+sum)*E(q.b-q.drop)<z*E(q.b)))extra++;}
 }
}
for(let k=0;k<240;k++){const s=2+rnd(4),T=gen(s+1+rnd(5),s),x=Array.from({length:s},()=>1+rnd(3));check(T,x,false);}
for(let k=0;k<40;k++){
 const leaf=['c',1,1],U=['+',leaf,0,2,1,1],V=['+',leaf,0,1,1,1];
 check(['+', ['*',U,V],1,1,1,1],[1+k%3,1+k%5],true);
}
console.log(JSON.stringify({cases,faces,strict,gapBetter,excluded,extra,controls,uniformExcluded,uniformOnly}));
```
