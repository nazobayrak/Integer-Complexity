# Exact projection of private residue coordinates at a prime-power interface

The [prime-power compiler](https://github.com/nazobayrak/Integer-Complexity/blob/1482925c1df1f912910372ea1a346abb6d9f1218/arithmetic-trees/prime-power-residue-row-compression/README.md) preserves joint shift kernels. To join two sides on a smaller residue interface, private coordinates can also be projected out **when they are free residue variables**. This is existence of a residue completion, not an exact cost projection.

Work in Z/M with M=p^k and affine rows. To eliminate private x, choose a nonzero coefficient of lowest p-valuation and normalize its row by a unit so that the coefficient is g=p^v. Every other coefficient of x is a multiple of g. Subtract the corresponding multiple of the normalized pivot from each other row. Those residual rows now involve other coordinates only. The pivot equation g x+R=0 has a solution iff R=0 mod g; retain this as (M/g)R=0 mod M. Thus elimination is existentially exact and can be repeated. A zero column needs no equation. Projection over distinct prime-power blocks can be rejoined by CRT when the private variables range over the entire joint residue ring.

For example 2x+y=0 modulo 8 projects to y even, not to an unrestricted y. If x is instead capped at zero, only y=0 survives. Thus the irreducible physical information in a residue join is the projected congruence system plus whatever constraints bound the private lifts: exponent intervals, shared exact values, and budgets remain separate. This does not certify that an arbitrary residue completion attains a claimed magnitude or carry bound.

## Replay

Save as replay.js and run node replay.js. Compare against exhaustive private assignments on 180 affine systems with 41,256 public inputs. All 7,625 feasible public inputs and every rejected input match. The run includes 30 nonunit eliminations, 593 row operations, and 454 output rows from 689 inputs. These are bounded synthetic controls, not a full solver or runtime claim.

```js
let z=14031;const r=n=>(z=(Math.imul(z,1664525)+1013904223)>>>0,(z>>>8)%n);
const A=(n,f)=>Array.from({length:n},(_,i)=>f(i)),mod=(x,m)=>(x%m+m)%m;
function gcd(a,b){return b?gcd(b,a%b):a;}
function project(In,k,M,st){
 let rows=In.map(a=>a.map(x=>mod(x,M)));
 for(let j=0;j<k;j++){
  let best=M,i=-1;rows.forEach((a,t)=>{const g=gcd(a[j],M);if(g<best){best=g;i=t;}});
  if(i<0)continue;
  const a=rows.splice(i,1)[0],g=best,h=M/g;let inv=1;
  while((a[j]/g*inv)%h!==1)inv++;
  const pivot=a.map(x=>mod(x*inv,M));
  for(const row of rows)if(row[j]){const z=row[j]/g;for(let l=0;l<row.length;l++)row[l]=mod(row[l]-z*pivot[l],M);st.rowOps++;}
  if(g>1){const witness=pivot.map(x=>mod(h*x,M));if(witness.some(Boolean))rows.push(witness);st.nonunit++;}
 }
 return rows.filter(x=>x.some(Boolean));
}
const row=[2,1,0],temp=project([row],1,8,{rowOps:0,nonunit:0});if(String(temp)!=="0,4,0")throw Error('nonunit projection');
const report={systems:0,tests:0,feasible:0,rowOps:0,nonunit:0,rowInputs:0,rowOutputs:0};
function evalRows(rows,x,M){return rows.every(a=>(a.at(-1)+x.reduce((v,t,j)=>v+t*a[j],0))%M===0);}
for(let j=0;j<180;j++){
 const M=[4,8,9,16,27][j%5], n=3+(j%2), k=n-2,c=1+r(7);
 const rows=A(c,()=>A(n+1,()=>r(M)));
 if(j%3===0)for(const a of rows)a[n]=0;
 const P=project(rows,k,M,report);report.systems++;report.rowInputs+=rows.length;report.rowOutputs+=P.length;
 if(P.some(a=>a.slice(0,k).some(Boolean)))throw Error('uneliminated variable');
 let x=A(n,()=>0);
 function accept(i){if(i===k)return evalRows(rows,x,M);for(let j=0;j<M;j++){x[i]=j;if(accept(i+1))return true;}return false;}
 for(let a=0;a<M;a++)for(let b=0;b<M;b++){
  x[k]=a;x[k+1]=b;
  const feasible=accept(0);
  if(evalRows(P,x,M)!==feasible)throw Error('projection mismatch');
  report.tests++;if(feasible)report.feasible++;
 }
}
console.log(JSON.stringify(report));
```
