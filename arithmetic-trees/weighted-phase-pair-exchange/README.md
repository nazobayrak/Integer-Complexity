# Weighted phase compression by pair exchange

The [sparse multislot vertex fold](https://github.com/nazobayrak/Integer-Complexity/blob/397ded8de275d68120fbcc7e5acaba58c2ca117c/arithmetic-trees/sparse-multislot-vertex-fold/README.md) assumes equal charges per spare period. Weighted occurrences or unequal periods need a different interface. For example, maximizing (3^x)^2(3^y)^3 with 2x+3y≤5 gives 243 at (1,1), whereas the best pure allocation gives 81. The following compression gives exact magnitude maxima for an already matched phase without treating its modular-passes as witnesses.

Let slot i have a fixed lower exponent e_i and period p_i, so its exponent is e_i+p_i u_i for u_i≥0 integer. Each slot may occur many times. Let c_i be its positive integer cost per extra period, and assume the residual constraint is Σ c_i u_i≤B with no additional upper bounds. Define t_i=max(1,max_{j≠i} c_j/gcd(c_i,c_j)). For every positive polynomial in these powers there is a maximizing allocation with all but at most one u_i<t_i.

**Proof.** Choose a maximizing allocation with maximum Σu_i² among ties. If two coordinates i,j are both above or at their thresholds, put g=gcd(c_i,c_j) and move by ±(c_j/g,−c_i/g) in those coordinates. Both moves are feasible and have exactly the same weighted cost. The objective is a sum of positive exponentials of linear forms on the resulting line, so it is convex. Since the midpoint is already globally maximizing, both endpoints must have the same maximum value. The average of their squared norms strictly exceeds the squared norm of the midpoint, contradicting the tie selection. Therefore an exact algorithm enumerates a single free anchor and the bounded increments on all other coordinates, then increases the anchor as far as the remaining budget permits. Even a maximum with no high slot is retained in value by this final coordinate increase, by monotonicity. Frozen slots are excluded from the exchange; if all are frozen, evaluate once. Affine phases are preserved because the exchanges are in period increments. For equal c_i every threshold is one, recovering the pure-vertex result. Unlike a global LCM residue grid, this uses only pairwise gcds.

If an expanded literal-one skeleton actually pays three ones for each increment of an exponent leaf and slot i occurs w_i times, then c_i=3w_i p_i is valid for **that skeleton**. This does not bound all possible formulas or justify using a representation's sharing as a lower cost in a literal tree. No general solver asymptotic is claimed: an unbalanced set of weights or many slots can make the bounded enumeration large; the exact test may use whichever of exhaustive and compressed counts is cheaper.

## Replay

Save as replay.js and run node replay.js. On 180 weighted positive synthetic shapes across five budgets, plus the explicit mixed optimum, all 901 maxima agree with complete integer allocation. Exhaustive evaluation visits 200,156 allocations; the compressed enumeration produces 43,725 anchored candidates, or 29,105 distinct candidates after deduplication. These counts do not establish elapsed time, memory savings or a new exclusion.

```js
let seed=538123;
const rand=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0, (seed>>>8)%n);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const prod=(a,b)=>['*',a,b], sum=(a,b)=>['+',a,b];
function val(f,b){if(typeof f==='number')return b[f];if(typeof f==='bigint')return f;const a=val(f[1],b),c=val(f[2],b);return f[0]==='+'?a+c:a*c}
const arrays=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const count={cases:0,windows:0,brute:0,anchorsRaw:0,anchorsDistinct:0,unweightedControl:""};
function compare(f,p,w,base,B){
 const d=w.map((x,i)=>x*p[i]),n=d.length,idx=arrays(n,i=>i);
 const bound=d.map((x,i)=>idx.filter(j=>j!==i).reduce((m,j)=>Math.max(m,d[j]/gcd(x,d[j])),1));
 const v=idx.map(i=>arrays(1+Math.floor(B/d[i]),t=>3n**BigInt(base[i]+p[i]*t)));
 const carry=Array(n).fill(0);const evalv=()=>val(f,carry.map((x,i)=>v[i][x]));
 let all=0n,best=0n;
 function slow(i,left){if(i===n){count.brute++;const y=evalv();if(y>all)all=y;return;}for(let j=0;j*d[i]<=left;j++){carry[i]=j;slow(i+1,left-j*d[i]);}}
 const seen=new Set();
 function fast(i,left,k){
  if(i===n){carry[k]=Math.floor(left/d[k]);count.anchorsRaw++;const K=String(carry);
   if(!seen.has(K)){seen.add(K);count.anchorsDistinct++;const y=evalv();if(y>best)best=y;}return;
  }
  if(i===k)return fast(i+1,left,k);
  for(let j=0;j<bound[i]&&j*d[i]<=left;j++){carry[i]=j;fast(i+1,left-j*d[i],k);}
 }
 slow(0,B);idx.forEach(k=>fast(0,B,k));
 if(all!==best)throw Error('mismatch');
 count.windows++;return best;
}
const ctrl=prod(prod(0,0),prod(1,prod(1,1)));
if(compare(ctrl,[1,1],[2,3],[0,0],5)!==243n)throw Error('mixed vertex expected');
const anchorOnly=[val(ctrl,[9n,1n]),val(ctrl,[1n,3n])];
if(anchorOnly[0]!==81n||anchorOnly[1]!==27n)throw Error('control');
count.unweightedControl="243>81";
for(let q=0;q<180;q++){
 const n=2+rand(3), p=arrays(n,()=>1+rand(3)),w=arrays(n,()=>1+rand(4)),base=arrays(n,()=>rand(4));
 const factors=w.map((x,i)=>arrays(x,()=>i).reduce((g,j)=>prod(g,j),1n));
 let f=factors.reduce((g,x)=>rand(2)?sum(g,x):prod(g,x),1n);
 count.cases++;
 for(const B of [10,17,24,31,38])compare(f,p,w,base,B);
}
console.log(JSON.stringify(count));
```
