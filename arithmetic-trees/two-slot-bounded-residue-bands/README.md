# Exact boundary bands for two bounded private exponent slots

Combine the [one-slot bounded residue lift](https://github.com/nazobayrak/Integer-Complexity/blob/cd675b846be3e3efcb1fc36d2fe18bf7e42c2bc7/arithmetic-trees/one-slot-bounded-residue-lift/README.md) with [centered-slack weighted exchange](https://github.com/nazobayrak/Integer-Complexity/blob/bac3668fab677ee4160f5f93e4f9714f1451f9ef/arithmetic-trees/multi-resource-phase-injectivity/README.md). Freeze the public coordinates, leaving two private nonnegative capped increments and one linear positive budget. Affine residue constraints have moduli dividing a common M. Enumerate the second slot's residue t modulo M. For fixed t the one-slot lift gives either no first-slot values or one residue class modulo h; this is immediate for one row, and holds for rows over powers of one prime by nested moduli. Thus a surviving slice is a rectangular capped lattice in parameters u,v≥0 after subtracting its least representatives, with resulting charges c,d and budget W. The slice count can be large; this method does not remove phase enumeration.

Apply the [canonical centered-slack exchange theorem](../multi-resource-phase-injectivity/README.md#canonical-centered-slack-exchange-theorem) in one slice to A=(c,d). With g=gcd(c,d), the vectors (d/g,0),(0,c/g) collide, so a norm-maximal magnitude optimizer cannot have both min(u,U−u)≥d/g and min(v,V−v)≥c/g. Thus some maximum lies within d/g of an end of the first interval or within c/g of an end of the second. Enumerate those two pairs of bands; with either variable fixed, fill the other as high as its cap and the remaining budget permit. Positivity makes this sufficient for exact magnitude. The same procedure is not a certificate for equality to a particular target; general nonlinear coupling is outside scope.

## Replay

Save as replay.js and run node replay.js. On 360 two-private-slot controls with one affine congruence, including 30 empty systems, all maxima match. Direct enumeration visits 470,972 lattice points before modular testing. The same residue slices contain 66,150 feasible lattice points; the bands emit 16,997 candidates, 13,564 distinct. This separates gain from lifting (first reduction) and gain from bounded convexity (second reduction). No timing claim or dyadic endpoint.

```js
let z=35713;const r=n=>(z=(Math.imul(1664525,z)+1013904223)>>>0,(z>>>8)%n);
const mod=(a,m)=>(a%m+m)%m,gcd=(a,b)=>b?gcd(b,a%b):a;
const stat={windows:0,raw:0,residueSlices:0,sliceFull:0,bandChecks:0,distinctBand:0,empty:0};
for(let j=0;j<360;j++){
 const M=[4,8,9,16,27][j%5],cx=1+r(5),cy=1+r(5),Ux=24+r(49),Uy=24+r(49),B=58+r(210);
 const A=r(M),C=r(M),D=j%4?r(M):0;
 const pv=Array.from({length:Math.max(Ux,Uy)+1},(_,i)=>3n**BigInt(i));
 const value=(x,y)=>pv[x]*(3n+pv[y])+2n*pv[y];let raw=0n,fast=0n;
 for(let x=0;x<=Ux&&cx*x<=B;x++)for(let y=0;y<=Uy&&cx*x+cy*y<=B;y++){
  stat.raw++;if(mod(A*x+C*y+D,M))continue;const a=value(x,y);if(a>raw)raw=a;
 }
 const seen=new Set();
 for(let t=0;t<M&&t<=Uy;t++){
  const g=gcd(A,M),h=M/g,Z=-(C*t+D);if(Z%g)continue;
  let inv=0;if(h>1){inv=1;while(mod((A/g)*inv,h)!==1)inv++;}
  const x0=mod(inv*(Z/g),h),w=B-cx*x0-cy*t;
  if(x0>Ux||w<0)continue;
  stat.residueSlices++;
  const U=Math.floor((Ux-x0)/h),V=Math.floor((Uy-t)/M),c=cx*h,d=cy*M;
  for(let u=0;u<=U&&u*c<=w;u++)stat.sliceFull+=1+Math.min(V,Math.floor((w-u*c)/d));
  const zz=gcd(c,d);
  function put(u,v){if(u<0||v<0||u>U||v>V||u*c+v*d>w)return;
   stat.bandChecks++;const X=x0+h*u,Y=t+M*v,key=X+':'+Y;if(seen.has(key))return;
   seen.add(key);stat.distinctBand++;const y=value(X,Y);if(y>fast)fast=y;}
  function band(max,steps,apply){for(let i=0;i<=max&&i<steps;i++)apply(i);
   for(let i=Math.max(steps,max-steps+1);i<=max;i++)apply(i);}
  band(U,d/zz,u=>put(u,Math.min(V,Math.floor((w-u*c)/d))));
  band(V,c/zz,v=>put(Math.min(U,Math.floor((w-v*d)/c)),v));
 }
 if(fast!==raw)throw Error('maximum mismatch');
 stat.windows++;if(!raw)stat.empty++;
}
console.log(JSON.stringify(stat));
```
