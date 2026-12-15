# Exact dominance on every geometric spare-budget window

Refine the [fixed-phase tail dominance rule](https://github.com/nazobayrak/Integer-Complexity/blob/8d1d89756da0e284ddf50afd0bc2d0f7e15abfa3/arithmetic-trees/multislot-tail-dominance/README.md). The baseline powers, phases, eligible distinct slots, and common period p are fixed. The budget window changes only through the integer number w≥0 of spare periods, so the boost multiplier is t=3^(p w). This concerns exact maxima in the shared-slot model, not preservation of all witnesses or literal-one costs.

For two eligible slots, P_i(t),P_j(t) are exact global univariate vertex values with P_i(1)=P_j(1). Write D(t)=(P_i(t)−P_j(t))/(t−1). Its coefficients are the differences of degree tails from the earlier rule. If D=0, both slots tie; if its leading coefficient is negative, i cannot dominate j at all budgets because the geometric grid is unbounded. Otherwise let a>0 be the leading coefficient and B be the sum of absolute values of the strictly negative lower coefficients. If deg D=d≥1 and t≥1, then D(t)≥t^(d−1)(at−B). A positive constant needs no checks. Thus checking the grid points with 1<t<ceil(B/a) is necessary and sufficient for all-budget dominance. The grid point at t=1 is already a tie for P. Ties in the resulting dominance preorder keep the least ID. Delete only globally dominated vertices; a dominating chain ends at a retained vertex.

For x²+5y with unit baselines, the x vertex does not dominate at p=1: t=3 gives gains 8 versus 10. It does dominate at p=2, where the first positive budget gives t=9 and the order cannot reverse later on the grid. Thus the common period from the exact orbit phase matters. A budget change that alters the phase, available slots, or period is not covered.

## Replay and limits

Save the following as replay.js and run node replay.js. On the same 320 synthetic fixed phases as the tail rule, 679 original candidates become 331 by tail dominance and 322 by the exact geometric criterion. All 5,440 maxima from budgets 0–16 match direct vertex evaluation. The code encountered six finite inequality evaluations in the dominance comparisons, including the explicit crossing control. These counts do not include univariate coefficient extraction, a potentially costly pairwise comparison, or a genuine large-input solver trial. The exact stopping threshold is needed for the infinite claim; the finite replay alone is not the proof. No target exclusions or dyadic endpoint.

```js
let seed=97431;
function rng(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
function poly(n,b){
 if(typeof n==='number')return [b[n]];
 if(typeof n==='bigint')return [n];
 const a=poly(n[1],b),c=poly(n[2],b);
 if(n[0]==='+')return Array.from({length:Math.max(a.length,c.length)},(_,k)=>(a[k]??0n)+(c[k]??0n));
 const out=Array(a.length+c.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<c.length;j++)out[i+j]+=a[i]*c[j];
 return out;
}
const val=(a,t)=>a.reduceRight((v,c)=>v*t+c,0n);
const mul=(a,b)=>['*',a,b], add=(a,b)=>['+',a,b];
const equal=(a,b)=>{if(a!==b)throw Error('mismatch '+a+' '+b)};
const dom=(a,b,tail)=>{
 let d=0n;
 for(let j=Math.max(a.length,b.length)-1;j>0;j--){
  d=(tail?d:0n)+(a[j]??0n)-(b[j]??0n);
  if(d<0n)return false;
 }
 return true;
};
function repr(shape,b,i){
 function visit(n){
  if(typeof n==='number')return n===i?[0n,b[n]]:[b[n]];
  if(typeof n==='bigint')return [n];
  const a=visit(n[1]),c=visit(n[2]);
  const out=Array(n[0]==='+'?Math.max(a.length,c.length):a.length+c.length-1).fill(0n);
  if(n[0]==='+'){for(let j=0;j<out.length;j++)out[j]=(a[j]??0n)+(c[j]??0n);}
  else for(let j=0;j<a.length;j++)for(let k=0;k<c.length;k++)out[j+k]+=a[j]*c[k];
  return out;
 }return visit(shape);
}
function gen(d){if(!d||rng(5)===0)return rng(5)===0?BigInt(1+rng(9)):rng(4);return [rng(3)?'*':'+',gen(d-1),gen(d-1)]}
const scalar=(s,b)=>val(poly(s,b),1n);
function exactDom(a,b,p){
 const d=Array(Math.max(a.length,b.length)).fill(0n);
 for(let j=d.length-1;j>0;j--)d[j-1]=(d[j]??0n)+(a[j]??0n)-(b[j]??0n);
 while(d.length&&d.at(-1)===0n)d.pop();
 if(!d.length)return true;
 const top=d.at(-1);if(top<0n)return false;
 const neg=d.slice(0,-1).reduce((s,k)=>s+(k<0n?-k:0n),0n);
 const r=(neg+top-1n)/top, step=3n**BigInt(p);
 for(let t=step;t<r;t*=step){rows.points++;if(val(d,t)<0n)return false;}
 return true;
}
const rows={phases:0,base:0,tails:0,exact:0,maxima:0,points:0};
const ids=[0,1,2,3];
function gen(d){if(!d||rng(5)===0)return rng(5)===0?BigInt(1+rng(9)):rng(4);return [rng(3)?'*':'+',gen(d-1),gen(d-1)]}
const f=add(mul(0,0),mul(5n,1)),g=[repr(f,[1n,1n],0),repr(f,[1n,1n],1)];
equal(exactDom(g[0],g[1],1),false);equal(exactDom(g[0],g[1],2),true);
for(let q=0;q<320;q++){
 const f=gen(3+q%2), b=ids.map(()=>3n**BigInt(rng(5))), p=1+q%3;
 const eligible=ids.filter(i=>(q%15+1)&(1<<i));
 const v=eligible.map(i=>repr(f,b,i));
 function keep(s){
 const relation=v.map(a=>v.map(c=>s(a,c)));
 return v.filter((_,i)=>!v.some((_,j)=>i!==j&&relation[j][i]&&(!relation[i][j]||j<i)));
 }
 const A=keep((a,b)=>dom(a,b,true)),B=keep((a,b)=>exactDom(a,b,p));
 rows.phases++;rows.base+=v.length;rows.tails+=A.length;rows.exact+=B.length;
 const get=(l,t)=>l.map(a=>val(a,t)).reduce((x,y)=>x>y?x:y);
 for(let w=0;w<=16;w++){
 const t=3n**BigInt(p*w);equal(get(v,t),get(B,t));rows.maxima++;
 }
}
console.log(JSON.stringify(rows));
```
