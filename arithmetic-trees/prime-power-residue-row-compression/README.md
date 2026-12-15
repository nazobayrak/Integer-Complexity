# Prime-power compression for folded residue exchange

The [termwise exchange fold](https://github.com/nazobayrak/Integer-Complexity/blob/683146a60f092264c1288a98598dd0dc73ef2d79/arithmetic-trees/termwise-residue-exchange-lattice/README.md) builds homogeneous rows constraining shifts in fixed phases. Multiply their columns by the period vector and split any composite order into prime powers using CRT. Each block is a system A s≡0 modulo p^k.

Maintain active rows at one common modulus. If a row contains a unit, normalize that entry to one, keep its equation, and eliminate the pivot column from every remaining active row. Subtracting multiples of the saved equation preserves the common kernel. If there is no unit and an active row is nonzero, every entry of every active row is divisible by p. Divide active rows and their common modulus by p, which is an equivalence; keep previously emitted equations at their own original moduli. Remove zero equations. A pivot column is zero in all subsequent active rows, so at most one equation per slot is retained per prime-power block, possibly with different moduli. The integer multiplications and divisions are exact. Example: 2s≡0 modulo 8 is s≡0 modulo 4, not the unrestricted or modulo-8 unit-pivot case. The procedure preserves the exact joint kernel; it does not assert completeness for numerical residue cancellations excluded by the termwise model.

## Replay

Save as replay.js and run node replay.js. Compare the emitted rows to complete expanded exponent supports for 27,000 shifts in 300 positive formulas, using moduli 8,9,16 with varied period charges. All decisions match. The full expanded side contains 3,982 deduplicated rows; the structural fold has 1,386; the prime-power compiler emits 833, including 278 modulus reductions and 1,831 row operations to build them. These are operation and constraint counts, not a timing claim. The simple inverse search in the replay may be replaced by extended Euclid for larger moduli.

```js
let seed=10979;const r=n=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0,(seed>>>8)%n);
const dims=4,Z=()=>Array(dims).fill(0), op=(a,b,s=1)=>a.map((x,i)=>x+s*b[i]);
function form(d){if(!d||r(4)===0)return r(5);return [r(3)?'*':'+',form(d-1),form(d-1)];}
function leaf(f){const a=Z();if(f<dims)a[f]=1;return a;}
function expand(f){if(typeof f==='number')return [leaf(f)];const A=expand(f[1]),B=expand(f[2]);return f[0]==='+'?[...A,...B]:A.flatMap(a=>B.map(b=>op(a,b)));}
function fold(f){if(typeof f==='number')return [leaf(f),[]];
 const [v,A]=fold(f[1]),[w,B]=fold(f[2]);return f[0]==='+'?[v,[...A,...B,op(w,v,-1)]]:[op(v,w),[...A,...B]];}
function filtered(rows,p,s,k){return rows.every(a=>a.reduce((t,x,i)=>t+x*p[i]*s[i],0)%k===0);}
const rem=(x,m)=>(x%m+m)%m;
function compact(inRows,p,m,stats){
 let rows=inRows.map(a=>a.map(x=>rem(x,m)));
 const out=[];
 while(m>1){
  rows=rows.filter(a=>a.some(Boolean));if(!rows.length)break;
  const i=rows.findIndex(row=>row.some(x=>x%p));
  if(i<0){rows=rows.map(a=>a.map(x=>x/p));m/=p;stats.divides++;continue;}
  const a=rows.splice(i,1)[0],j=a.findIndex(x=>x%p);
  let inv=1;while(a[j]*inv%m!==1)inv++;
  const v=a.map(x=>rem(x*inv,m));out.push([m,v]);
  for(const u of rows)if(u[j]){const s=u[j];for(let t=0;t<dims;t++)u[t]=rem(u[t]-s*v[t],m);stats.rowOps++;}
 }
 return out;
}
const report={shapes:0,tests:0,expandedRows:0,foldedRows:0,compressedRows:0,divides:0,rowOps:0,eligible:0};
const control=compact([[2,0,0,0]],2,8,{divides:0,rowOps:0});if(String(control)!=="4,1,0,0,0")throw Error('nonunit');
for(let i=0;i<300;i++){
 const t=form(5+i%2), A=expand(t),[v,B]=fold(t);
 const rows=[...new Map([v,...B].map(s=>[String(s),s])).values()].filter(x=>x.some(Boolean));
 const raw=[...new Map(A.map(s=>[String(s),s])).values()];
 const period=Z().map(()=>1+r(6));report.shapes++;report.expandedRows+=raw.length;report.foldedRows+=rows.length;
 const mod=[[2,8],[3,9],[2,16]][i%3];
 const compactRows=compact(rows.map(a=>a.map((x,j)=>x*period[j])),...mod,report);
 if(compactRows.length>dims)throw Error('row budget');
 report.compressedRows+=compactRows.length;
 for(let j=0;j<90;j++){const s=Z().map(()=>r(13)-6);
  const a=filtered(raw,period,s,mod[1]),b=compactRows.every(([k,c])=>c.reduce((v,x,h)=>v+x*s[h],0)%k===0);
  if(a!==b)throw Error('signature mismatch');
  report.tests++;if(a)report.eligible++;
 }
}
console.log(JSON.stringify(report));
```
