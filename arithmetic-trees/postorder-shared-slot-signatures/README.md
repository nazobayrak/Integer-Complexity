# Compile budget-uniform slot signatures without expanding the tree

S62's [coefficient tensor](https://github.com/nazobayrak/Integer-Complexity/blob/main/research-tracks/ic-s62/README.md) identifies the repeated exponent globally. The [read-once magnitude fold](https://github.com/nazobayrak/Integer-Complexity/blob/117ffc39fec95580844a23caadd4d0229f4e99e1/arithmetic-trees/linear-read-once-vertex-fold/README.md) loses that parallel effect and requires disjoint child slots. The [budget-uniform gain quotient](https://github.com/nazobayrak/Integer-Complexity/blob/50dc8c26182a7cba4721f36caf1a54ca8ad3ce7d/arithmetic-trees/budget-uniform-shared-slot-gain-quotient/README.md) is sufficient for repeated slots, but its monomial-incidence compiler assumes the polynomial has already been expanded. The following postorder compiler removes that requirement.

At a subtree T store its scalar base value V and, for each eligible slot i occurring below T, the coefficients of the univariate polynomial (F_{T,i}(z)=T(x_1,\ldots,z x_i,\ldots)), with all other inputs fixed to their exact bases. A missing record is the constant polynomial V. The constant leaf has no record and a leaf of an eligible slot i has ([0,x_i]). Sum adds the corresponding polynomials; product convolves them. This is exact by induction, because specializing one coherent global exponent is a ring homomorphism and both children must use the same z. The positive-degree coefficients are exactly the former weighted degree signature for i, so grouping pairs of child arrays is sound and recovers all tied vertex IDs. Degree never exceeds the number of occurrences of that slot in the subtree. This stores no coefficient indexed by a tuple of degrees across different slots. It does not remove the cost of all univariate convolutions and makes no polynomial-time claim in the size of an arbitrary shared circuit.

**Non-expansion control.** Each child \(\prod_{j=1}^{h}(1+c s x_j)\), with (c>0), has exactly (2^h) distinct monomials, identified by the subset of private slots. If all bases are 1, the shared slot has length (h+1) and each of the h private profile arrays has length 2. Thus the two children at h=48 together have only 290 root coefficients, versus (2^{48}) monomials per child (before any root operation). There are two signature classes, shared and private. This is not a claim about a constant number of live coefficients throughout the compiler.

**Exact replay.** The 144 general trees include repeated variables, nonunit sums, frozen slots and joint modular checks; the four structured controls have h=8,16,32,48. For every action and budget tested compare the exact sum and product values, not just the winners, with direct factored-tree substitution. All **14,712** value checks over **888** fixed-cell queries match. The structured controls collapse 108 individual slot IDs across the four inputs to 8 signatures. The synthetic general trees do not collapse any IDs. No phase enumeration, cost-labelled coverage, or dyadic conclusion follows. Use inside the [exact fixed residue-cell vertex theorem](https://github.com/nazobayrak/Integer-Complexity/blob/d31f48c1ffb0a92c0602843fbcc14f7b085813fa/arithmetic-trees/residue-conditioned-vertex-envelope/README.md) only where its common-period unconstrained simplex hypothesis holds.

Save as `replay.js`; run `node replay.js`. Counters are exact, not wall times.

```js
const leaf=i=>['x',i],c=v=>['c',BigInt(v)],op=(m,a,b)=>[m,a,b],plus=(a,b)=>op('+',a,b),times=(a,b)=>op('*',a,b);
function ev(A,X){const [s,a,b]=A;if(s==='c')return a;if(s==='x')return X[a];const u=ev(a,X),v=ev(b,X);return s==='+'?u+v:u*v;}
function compile(A,X,allowed,counts){
 const [s,a,b]=A;
 if(s==='c')return [a,new Map()];
 if(s==='x')return [X[a],allowed.has(a)?new Map([[a,[0n,X[a]]]]):new Map()];
 const [u,U]=compile(a,X,allowed,counts),[v,V]=compile(b,X,allowed,counts);
 const M=new Map(),ids=new Set([...U.keys(),...V.keys()]);
 for(const i of ids){
  const f=U.get(i)??[u],g=V.get(i)??[v];
  let w;
  if(s==='+'){w=Array.from({length:Math.max(f.length,g.length)},(_,j)=>(f[j]??0n)+(g[j]??0n));counts.add+=w.length;}
  else{
   w=Array(f.length+g.length-1).fill(0n);
   for(let a=0;a<f.length;a++)if(f[a])for(let b=0;b<g.length;b++)if(g[b]){w[a+b]+=f[a]*g[b];counts.mul++;counts.add++;}
  }
  M.set(i,w);counts.states+=w.length;
 }
 return [s==='+'?u+v:u*v,M];
}
function ePoly(a,q){let n=0n;for(let i=a.length-1;i>=0;i--)n=n*q+a[i];return n;}
function evalPair(A,B,x,slots,q,mod,expected){
 const left=ev(A,x),right=ev(B,x);
 const P=[[],[]];
 for(const i of [-1,...slots]){
  const z=x.slice();if(i>=0)z[i]*=q;
  const l=ev(A,z),r=ev(B,z);
  if((l+r)%mod!==expected[0]||l*r%mod!==expected[1])throw Error('baseline residues');
  P[0].push(l+r);P[1].push(l*r);
 }
 return P;
}
function work(F,statistics){
 const {L,R,X,slots,base,period,mod,Ts}=F;
 const allowed=new Set(slots);
 const [l,U]=compile(L,X,allowed,statistics),[r,V]=compile(R,X,allowed,statistics);
 const expected=[(l+r)%mod,l*r%mod];
 const ids=new Set([...U.keys(),...V.keys()]);
 const groups=new Map();
 for(const i of slots){const f=U.get(i)??[l],g=V.get(i)??[r],s=f.join(',')+'|'+g.join(',');if(groups.has(s))groups.get(s).push(i);else groups.set(s,[i]);}
 statistics.inputIDs+=slots.length;statistics.signatureIDs+=groups.size;
 statistics.peakRoot=Math.max(statistics.peakRoot,[...U.values(),...V.values()].reduce((n,z)=>n+z.length,0));
 for(const T of Ts){
  const q=base**BigInt(period*T),y=evalPair(L,R,X,slots,q,mod,expected);
  for(const slots2 of [[-1],...groups.values()]){
   const i=slots2[0],lv=ePoly(U.get(i)??[l],q),rv=ePoly(V.get(i)??[r],q);
   if((lv+rv)%mod!==expected[0]||lv*rv%mod!==expected[1])throw Error('profile residues');
   for(const j of slots2){const k=j<0?0:1+slots.indexOf(j);if(y[0][k]!==lv+rv||y[1][k]!==lv*rv)throw Error('witness value');statistics.recordChecks+=2;}
  }
  statistics.queries++;
 }
}
function balanced(a){if(a.length===1)return a[0];const m=a.length>>1;return times(balanced(a.slice(0,m)),balanced(a.slice(m)));}
let seed=184;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)%n;}
function orbit(b,m){let a=1%m,j=0,M=new Map();while(!M.has(a)){M.set(a,j++);a=a*b%m;}return [M.get(a),j-M.get(a)];}
function mk(k){
 const m=[4,5,7,8,9,11][k%6],bb=2+rnd(2),base=BigInt(bb),[pre,period]=orbit(bb,m);
 const n=4+rnd(8),E=Array.from({length:n},(_,i)=>i%4===0&&pre?rnd(pre):pre+rnd(period));
 const X=E.map(i=>base**BigInt(i)),slots=E.flatMap((e,i)=>e>=pre?[i]:[]);
 function child(){const a=[];
  for(let j=0;j<3+n;j++){
   const i=rnd(n),v=rnd(n),w=1+rnd(9);
   const z=j%2===0?times(leaf(i),leaf(v)):plus(leaf(i),leaf(v));
   a.push(plus(c(1),times(c(w),z)));
  }
  return balanced(a);
 }
 return {L:child(),R:child(),X,slots,base,period,mod:BigInt(m),Ts:[0,1,2,3,6,10]};
}
function control(n){
 const base=3n,period=4,mod=5n,X=Array(n+1).fill(1n),slots=Array.from({length:n+1},(_,j)=>j);
 const L=balanced(slots.slice(1).map(i=>plus(c(1),times(leaf(0),leaf(i)))));
 const R=balanced(slots.slice(1).map(i=>plus(c(1),times(c(2),times(leaf(0),leaf(i))))));
 return {base,period,mod,X,slots,L,R,Ts:[0,1,2,3,6,10]};
}
const blank=()=>({inputIDs:0,signatureIDs:0,peakRoot:0,states:0,queries:0,recordChecks:0,add:0,mul:0});
const s=blank(),g=blank();
for(let k=0;k<144;k++)work(mk(k),s);
for(const n of [8,16,32,48])work(control(n),g);
console.log(JSON.stringify({synthetic:s,controls:g}));
```
