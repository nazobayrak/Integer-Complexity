# Exact interval and magnitude lift for one private exponent slot

The [unrestricted interface projection](https://github.com/nazobayrak/Integer-Complexity/blob/a309739cdd2ff1d8f57fbe2086a17577e1aac8dc/arithmetic-trees/prime-power-interface-projection/README.md) cannot discard a private coordinate's budget or cap. With a single private affine phase parameter x, fixed public coordinates y, and congruences over powers of one prime, the missing information has a compact exact description.

Write each row as a_i x + b_i(y)≡0 modulo M_i. Let g_i=gcd(a_i,M_i), h_i=M_i/g_i. If g_i does not divide b_i(y), no lift exists. Otherwise divide by g_i and invert a_i/g_i modulo h_i (ignore h_i=1), obtaining one residue x≡t_i modulo h_i. Because the h_i are powers of the same prime, they form a divisibility chain. Keep a strongest congruence and check its residue against every weaker row. The answer is a single class x≡t modulo h, or empty. In an integer interval [L,U] the extremal lifts are t+h ceil((L−t)/h) and t+h floor((U−t)/h); the interval is empty if the first exceeds the last. A positive remaining linear cost cap is simply another upper bound U. The low endpoint minimizes private linear cost and the high endpoint maximizes a positive formula along this fixed phase, by monotonicity. The two endpoints need not be the same witness, so one cannot simultaneously take minimum cost and maximum value without keeping the interval or recomputing its upper end at the matched budget.

Coordinated caps on multiple private slots are outside this theorem; identical public residues do not make private choices independent. Nonlinear numerical residue constraints must first have an explicitly sufficient affine representation.

## Replay

Save as replay.js and run node replay.js. It tests 240 affine controls and 21,600 interval/budget queries with mixed prime-power rows. All feasible cases and endpoints agree with direct private enumeration; 1,379 public projections that appear feasible without interval bounds have no bounded lift. The sweep compares 176,982 direct private probes to 705 row setups and 39,919 row checks. These are operation counts, not a runtime or dyadic claim.

```js
let z=615337;const rand=n=>(z=(Math.imul(z,1664525)+1013904223)>>>0,(z>>>8)%n);
const mod=(x,m)=>(x%m+m)%m,gcd=(a,b)=>b?gcd(b,a%b):a;
function compile(rows,st){
 const R=[];
 for(const [a,b,c,d,m] of rows){
  const g=gcd(a,m),h=m/g;let inv=0;
  if(h>1){inv=1;while(mod(inv*a/g,h)!==1)inv++;}
  R.push({b,c,d,g,h,inv});st.rowSetup++;
 }
 return R.sort((a,b)=>b.h-a.h);
}
function recover(R,y,z,L,U,s){
 let p=0,h=1;
 for(const {b,c,d,g,h:k,inv} of R){
  const t=-(b*y+c*z+d);s.rowTests++;
  if(t%g)return null;
  const x=mod(inv*t/g,k);
  if(k>h){h=k;p=x;}
  else if(mod(p-x,k))return null;
 }
 const lo=p+h*Math.ceil((L-p)/h),hi=p+h*Math.floor((U-p)/h);
 return hi<lo?{uncapped:true,interval:null}:{uncapped:true,interval:[lo,hi]};
}
const control=compile([[2,1,0,0,8]],{rowSetup:0});
if(String(recover(control,2,0,0,20,{rowTests:0}).interval)!=='3,19')throw Error('control');
const stat={systems:0,queries:0,feasible:0,uncappedFalsePositives:0,brutePrivateProbes:0,rowSetup:0,rowTests:0};
for(let j=0;j<240;j++){
 const p=j%2?2:3;
 const rows=Array.from({length:1+rand(5)},()=>{
  const m=p**(1+rand(3));return [rand(m),rand(m),rand(m),j%3?rand(m):0,m];
 });
 const R=compile(rows,stat),cost=1+rand(4);
 stat.systems++;
 for(let q=0;q<90;q++){
  const y=rand(9),z=rand(9),L=rand(6),U=Math.min(L+rand(18),Math.floor((50-2*y-z)/cost));
  let first=null,last=null;
  for(let x=L;x<=U;x++){stat.brutePrivateProbes++;
   if(rows.every(([a,b,c,d,m])=>(a*x+b*y+c*z+d)%m===0)){if(first===null)first=x;last=x;}
  }
  const g=recover(R,y,z,L,U,stat),h=g?.interval??null;
  if(String(h)!==String(first===null?null:[first,last]))throw Error('lift mismatch');
  if(h)stat.feasible++;else if(g)stat.uncappedFalsePositives++;
  stat.queries++;
 }
}
console.log(JSON.stringify(stat));
```
