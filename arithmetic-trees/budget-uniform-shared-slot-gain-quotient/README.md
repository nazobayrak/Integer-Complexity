# Budget-uniform quotient of shared-slot gain signatures

This is an exact magnitude pass **inside** a matched residue cell, not phase joins across cells. It combines the [joint residue vertex theorem](https://github.com/nazobayrak/Integer-Complexity/blob/d31f48c1ffb0a92c0602843fbcc14f7b085813fa/arithmetic-trees/residue-conditioned-vertex-envelope/README.md) and the [coherent shared-slot gain scores](https://github.com/nazobayrak/Integer-Complexity/blob/152062357fbed47cd4c8428722216cd38105aad1/arithmetic-trees/shared-slot-lifted-midpoint-compression/README.md). The [OpenAI arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex) motivates sharing one index coherently across sites. It does not supply this quotient, a complexity bound, or a speed guarantee.

## Proof

Let \(x\) be the fixed base vector of the cell, and write either nonnegative polynomial child as \(P=\sum_{\alpha}c_\alpha x^\alpha\). For each possible globally identified action i (an eligible exponent slot) store the sparse array

    A(P,i,d) = sum(c_alpha * x^alpha over alpha with alpha_i=d), for d>0.

If the boost multiplies slot i by q, that child's exact gain is \(\sum_{d>0} A(P,i,d)(q^d-1)\). A repeated occurrence contributes its full degree, not one Boolean flag. Compile arrays in a single monomial-incidence pass by computing each base monomial value once and distributing it by degree to its participating slots. For a fixed cell the common-period budget T means q=b^(pT) and is the same for all eligible actions. Slots frozen in the modular preperiod are not eligible.

Group actions with identical **pairs** of sparse arrays for the two children. The formula gives equal child gains for any budget, hence equal sum and product vertex values and equal joint residues. Conversely, if both gains agree for infinitely many distinct budget values, each difference polynomial in q has infinitely many zeros and is identically zero, so the array pairs agree. This converse concerns equality of **both gains**, not merely equality of parent scores. The quotient stores every member ID so the full tied winning vertex set can be reconstructed; it does not represent mixed-slot interior maximizers. It must be formed after identifying shared slots and matching a phase tuple, and does not permit suppressing an interface needed later. The proof is for one common budget and no extra slot caps; unequal caps can prevent reuse of a representative.

## Matched benchmark

288 deterministic fixed cells, 13 budget values per cell, ordinary and noninvertible moduli. Compare full substitution at each eligible vertex; compiled weighted degree arrays with **all** IDs evaluated; and precisely the same arrays with equal signatures grouped. Every method checks the same sum/product residue pair modulo the selected joint modulus. The complete vertex winner lists agree for **3,744 queries**. For budget 3 in every cell, a further exhaustive allocation oracle matched the maxima on 22,513 allocations. Core counts include BigInt + and × (not powering, modulo, comparisons, strings, or compilation of the synthetic fixtures).

| Work on the identical inputs | BigInt additions | BigInt multiplications |
|---|---:|---:|
| Ordinary vertex substitution | 775,749 | 1,158,274 |
| One shared compilation pass | 18,385 | 12,548 |
| Compiled, without quotient | 146,198 | 96,590 |
| Compiled, with quotient | 110,734 | 71,266 |

The quotient shrinks 1,581 eligible IDs across the cells to 1,191 evaluated signatures; 191 cells actually compress. The implementation keeps the full arrays and member lists, not a smaller-memory encoding: 5,951 nonzero entries in total, at most 33 live in a single compiled cell, plus O(number of slots) group members. Heap memory was not measured. Seven same-process V8 sweeps had median measured times of 345 ms substitution, 14 ms compilation, 50 ms compiled unquotiented, 32 ms compiled quotiented, with fixed pass order and integer-millisecond clock. These are local timings on the synthetic distribution, not end-to-end solver timings or a general speed claim. A solver may use the result on a complete, cost-labelled positive polynomial residue cell, but this packet neither constructs such a catalogue nor closes any dyadic or budget-608 obligation.

Save as `replay.js` and run `node replay.js`.

```js
let seed=112358;
function next(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>12)%n;}
function orbit(b,m){let x=1%m,A=new Map(),j=0;while(!A.has(x)){A.set(x,j++);x=x*b%m;}return [A.get(x),j-A.get(x)];}
function evalp(P,X,C){
 let s=0n;
 for(const [w,I] of P){let t=BigInt(w);for(const i of I){t*=X[i];C.mult++;}s+=t;C.add++;}
 return s;
}
function sparse(P,X,C){
 let value=0n;const A=X.map(()=>new Map());
 for(const [w,I] of P){
  let t=BigInt(w);const d=new Map();
  for(const i of I){t*=X[i];C.mult++;d.set(i,(d.get(i)??0)+1);}
  value+=t;C.add++;
  for(const [i,k] of d){A[i].set(k,(A[i].get(k)??0n)+t);C.add++;}
 }
 return [value,A.map(h=>[...h].sort(([a],[b])=>a-b))];
}
function compile(F,C,quotient){
 const [l,L]=sparse(F.L,F.X,C),[r,R]=sparse(F.R,F.X,C),groups=new Map();
 for(const i of F.A){
  const s=quotient?[L[i],R[i]].map(z=>z.map(([d,v])=>d+':'+v).join(',')).join('|'):String(i);
  if(groups.has(s))groups.get(s).push(i);else groups.set(s,[i]);
 }
 return {l,r,L,R,groups:[...groups.values()]};
}
function maxpush(A,v,id){if(A[0]===null||v>A[0]){A[0]=v;A[1]=id.slice();}else if(v===A[0])A[1].push(...id);}
function record(A,l,r,id,C){maxpush(A[0],l+r,id);maxpush(A[1],l*r,id);C.add++;C.mult++;}
function normalize(A){return A.map(([v,I])=>[String(v),I.sort((a,b)=>a-b)]);}
function baseline(F,T,C){
 const {L,R,X,b,p,A}=F,q=b**BigInt(p*T),out=[[null,[]],[null,[]]];
 for(const i of [-1,...A]){const Y=X.slice();if(i>=0){Y[i]*=q;C.mult++;}
  const l=evalp(L,Y,C),r=evalp(R,Y,C);
  if((l+r)%F.m!==F.target[0]||l*r%F.m!==F.target[1])throw Error('joint modulus mismatch');
  record(out,l,r,[i],C);
 }
 return normalize(out);
}
function compiled(F,S,T,C){
 const {l,r,L,R,groups}=S,out=[[null,[]],[null,[]]],q=F.b**BigInt(F.p*T);
 const cache=new Map();const f=d=>{if(!cache.has(d)){cache.set(d,q**BigInt(d)-1n);C.add++;}return cache.get(d);};
 const gain=G=>{let v=0n;for(const [d,w] of G){v+=w*f(d);C.mult++;C.add++;}return v;};
 record(out,l,r,[-1],C);
 for(const ids of groups){const i=ids[0],x=l+gain(L[i]),y=r+gain(R[i]);C.add+=2;
  if((x+y)%F.m!==F.target[0]||x*y%F.m!==F.target[1])throw Error('joint modulus mismatch');
  record(out,x,y,ids,C);
 }
 return normalize(out);
}
function all(F,T){
 let n=0,m=[0n,0n],C={add:0,mult:0};
 const rec=(j,t,X)=>{if(j===F.A.length){
 const l=evalp(F.L,X,C),r=evalp(F.R,X,C);
 if((l+r)%F.m!==F.target[0]||l*r%F.m!==F.target[1])throw Error('full cell residue');
 if(l+r>m[0])m[0]=l+r;if(l*r>m[1])m[1]=l*r;n++;return;
 }const i=F.A[j],x=X[i];for(let k=0;k<=t;k++){X[i]=x*F.b**BigInt(F.p*k);rec(j+1,t-k,X);}X[i]=x;};
 rec(0,T,F.X.slice());return [m.map(String),n];
}
const fixtures=[];
for(let k=0;k<288;k++){
 const type=k%3,sym=type!==2,n=4+next(5),bb=2+next(2),mm=[4,5,7,8,9,13,17][k%7],b=BigInt(bb),m=BigInt(mm),[pre,p]=orbit(bb,mm);
 const E=Array.from({length:n},(_,i)=>pre&&i%4===0?next(pre):pre+next(p));
 if(sym){for(let i=0;i<n;i++)if(E[i]>=pre)E[i]=pre+((i>>>1)%p);}
 const X=E.map(e=>b**BigInt(e)),A=E.flatMap((e,i)=>e>=pre?[i]:[]);
 let L=[[1,[]]],R=[[2,[]]];
 if(sym){
  for(let i=0;i<n;i+=2){const c=1+next(9),d=1+next(9);
   for(let j=i;j<Math.min(i+2,n);j++){
    L.push([c,[j]],[d,[j,j]]);R.push([d,[j]],[c,[j,j]]);
   }
   if(i+1<n){L.push([c+d,[i,i+1]]);R.push([2*c+d,[i,i+1]]);}
  }
  if(type===1){const j=next(n);L.push([1,[j,j,j]]);}
 }else{
  for(let i=0;i<n;i++){L.push([1+next(11),[i]],[1+next(5),[i,next(n)]]);R.push([1+next(11),[i]],[1+next(5),[i,next(n)]]);}
 }
 const cc={add:0,mult:0},l=evalp(L,X,cc),r=evalp(R,X,cc);
 fixtures.push({id:k,L,R,X,A,b,m,p,target:[(l+r)%m,l*r%m]});
}
let ct={cells:0,queries:0,allocs:0,members:0,classes:0,signatureEntries:0,peakSignatureEntries:0,compressedCells:0};
const B={add:0,mult:0},P={add:0,mult:0},Q={add:0,mult:0},U={add:0,mult:0};
let times={setup:0,baseline:0,compiledUnquotiented:0,compiledQuotiented:0};
function now(){return typeof performance==='undefined'?Date.now():performance.now();}
for(const F of fixtures){
 let t=now(),S=compile(F,P,true);times.setup+=now()-t;
 const R={...S,groups:F.A.map(i=>[i])};
 let count=S.L.reduce((n,a)=>n+a.length,0)+S.R.reduce((n,a)=>n+a.length,0);
 ct.cells++;ct.members+=F.A.length;ct.classes+=S.groups.length;ct.signatureEntries+=count;ct.peakSignatureEntries=Math.max(ct.peakSignatureEntries,count);
 for(let T=0;T<=12;T++){
  t=now();const a=baseline(F,T,B);times.baseline+=now()-t;
  t=now();const b=compiled(F,R,T,U);times.compiledUnquotiented+=now()-t;
  t=now();const c=compiled(F,S,T,Q);times.compiledQuotiented+=now()-t;
  if(JSON.stringify(a)!==JSON.stringify(b)||JSON.stringify(a)!==JSON.stringify(c))throw Error('winner mismatch '+F.id+' '+T);
  ct.queries++;
  if(T===3){const [e,n]=all(F,T);ct.allocs+=n;if(e.some((v,i)=>v!==a[i][0]))throw Error('full-cell mismatch');}
 }
 if(S.groups.length<F.A.length)ct.compressedCells++;
}
console.log(JSON.stringify({ct,B,P,U,Q,times}));
```
