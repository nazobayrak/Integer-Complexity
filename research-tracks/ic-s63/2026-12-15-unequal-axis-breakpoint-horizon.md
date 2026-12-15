# Unequal-axis diagonal pricing: exact breakpoints and residue-only obstruction

Inputs: S63 e0d00dc87b70a1aaf65974b9cb373248478b4224 and two-prime cone d59d795e76b68b4d561692e4fb1f65e43837a4c4. General weighted positive arithmetic trees only.

## Model and exact finite horizon
Fixed product menu of subtrees with valuation vectors (d,0),(0,e),(1,1), positive augmented charges A,B,C, widths integers d,e>=2, and outer multiplication fee mu>0. No other operations between atoms; independent occurrences, actual nonempty price H-mu. Thresholds s,t>=0 integers, not both zero. Assume epsilon=C-A/d-B/e>0. With k diagonals the exact minimum is F(k)=kC+A max(0,ceil((s-k)/d))+B max(0,ceil((t-k)/e)).
Let L=lcm(d,e). Replacing L diagonals by L/d first-axis and L/e second-axis atoms preserves valuation and saves L epsilon>0. Thus every optimizer k<L. Also k>max(s,t) is dominated by k=max(s,t). Safe inclusive horizon K=min(L-1,max(s,t)).
Only k=0 and positive breakpoints k<=K are needed: k=s-id for integer i>=0 with k>0, or k=t-je for integer j>=0 with k>0. Between these the two clipped ceilings are constant and F increases strictly. Thus H is the minimum over this finite union. Its size is <=1+ceil(K/d)+ceil(K/e)<=1+L/d+L/e. This is an exact extension of the equal-width formula, not a constant-size family in general.

## Correct surcharge and boundary
Put a=A/d,b=B/e. The [general axis-menu exterior correction and sharp boundary theorem](../../arithmetic-trees/general-axis-menu-boundary-antichains/README.md#exact-quotient-and-exterior-correction), specialized to V=(k,k), E=k epsilon, gives
F(k)-as-bt=k epsilon+a([k-s]_d+d max(0,-ceil((s-k)/d)))+b([k-t]_e+e max(0,-ceil((t-k)/e))).
The bracket [x]_m denotes least nonnegative residue. Use the sharper single-diagonal horizon k<L from the preceding section: any extra block of L diagonals has zero quotient class and strictly positive reduced charge. The quotient distance is Delta(u,v)=min_{0<=k<L}(k epsilon+a[k-u]_d+b[k-v]_e), u=s mod d,v=t mod e. The general boundary theorem makes equality with the quotient lower bound equivalent to some minimizing k satisfying k<s+d and k<t+e. In particular s,t>=L-1 suffice. The quotient distance is subadditive by path concatenation; global residue-only equality is not claimed.

Example d=3,e=4,A=4,B=9,C=4, epsilon=5/12>0. At (s,t)=(4,4), F(0..4)=(17,17,21,25,16), so unique optimum k=4 is missing from old candidates {0,1,0}. Larger k dominated by horizon. At (0,2), clipped H=8, unclipped quotient lower bound including linear term is 7 (k=4 would use a negative first-axis count). Realization p=5,r=7, alpha=mu=1: atoms 2+123=125, 12+2389=2401, 17+18=35; leaf weights (1,1),(3,4),(1,1) respectively give augmented 4,9,4. All leaves units at both primes. For (4,4) actual price 15 versus old candidate price 16. No unrestricted grammar claim.

## No bounded-size residue-only candidate family
This statement specifically concerns families of actual diagonal counts depending only on d,e,A,B,C and residues (s mod d,t mod e), not algorithms allowed to depend on the full thresholds. For each N>=3 choose
d=N,e=N+1,a=N+1,b=1,epsilon=1/(2N)
in rational units; multiply all charges by 2N for positive integer augmented charges A=2N^2(N+1), B=2N(N+1), C=2N(N+2)+1. Fix t=1+N(N+1). Take s=jN for j=0,...,N-1. All have identical residues (0,1) and identical charged menu. Claim unique minimizing k=s=jN.
Proof in unscaled rational units. At k=s, first-axis overshoot is zero, second-axis overshoot [jN-1]_(N+1)=N-j since t>k. Reduced cost is j/2+N-j=N-j/2<=N. For k>s, first-axis overshoot >=1, hence reduced cost >=a=N+1>N. For k<=s not divisible by N, first overshoot >=1 again. For remaining k=iN, 0<=i<=j, second-axis overshoot N-i and reduced cost N-i/2 strictly decreases with i. Thus unique optimum jN, as claimed. There are N distinct optimal k values for the same residue pair and same menu. Every exact residue-only candidate family must include all N; no uniform constant size is possible. This does not rule out constant-time arithmetic optimization using full thresholds or a succinct parameterized family. These menus have genuine positive weighted realizations: p=5,r=7, atom sums 2+(5^N-2), 2+(7^(N+1)-2), 2+33; labels positive (a repeated label 2 can have common weight 1), addition and multiplication fees 1, declare second leaf weight equal to augmented charge minus 3. If label collision occurs one can instead use separate declared weighted leaf types; the displayed labels for N>=3 are distinct apart from the intended common 2. No unit assumption needed in this family.

## Replay (Node)
```js
const assert=x=>{if(!x)throw Error('check')};
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0,oldFails=0,residueUnder=0;
for(let d=2;d<=8;d++)for(let e=2;e<=8;e++){
 if(d===e)continue;let L=d*e/gcd(d,e);
 for(let A=3;A<=9;A++)for(let B=3;B<=9;B++)for(let C=1;C<=12;C++){
  if(C*d*e<=A*e+B*d)continue;
  let D=Array.from({length:15},()=>Array(15).fill(0));
  for(let s=0;s<=14;s++)for(let t=0;t<=14;t++){
   if(!s&&!t)continue;
   let z=[C+D[Math.max(0,s-1)][Math.max(0,t-1)]];
   if(s)z.push(A+D[Math.max(0,s-d)][t]);
   if(t)z.push(B+D[s][Math.max(0,t-e)]);
   D[s][t]=Math.min(...z);
   let K=Math.min(L-1,Math.max(s,t));
   let f=k=>k*C+A*Math.max(0,Math.ceil((s-k)/d))+B*Math.max(0,Math.ceil((t-k)/e));
   let cand=[0];
   for(let k=s%d||d;k<=Math.min(s,K);k+=d)cand.push(k);
   for(let k=t%e||e;k<=Math.min(t,K);k+=e)cand.push(k);
   let h=Math.min(...cand.map(f));
   assert(h===D[s][t]&&h===Math.min(...Array.from({length:K+1},(_,k)=>f(k))));
   if(Math.min(...[0,s%d,t%e].map(f))>h)oldFails++;
   let q=Math.min(...Array.from({length:L},(_,k)=>k*C+A*Math.ceil((s-k)/d)+B*Math.ceil((t-k)/e)));
   assert(q<=h);if(q<h)residueUnder++;checks++;
  }
 }
}
let family=0;
for(let N=3;N<=40;N++){
 let d=N,e=N+1,A=2*N*N*(N+1),B=2*N*(N+1),C=2*N*(N+2)+1,t=1+N*e;
 for(let j=0;j<N;j++){
  let s=j*N,f=k=>k*C+A*Math.max(0,Math.ceil((s-k)/d))+B*Math.max(0,Math.ceil((t-k)/e));
  let best=Infinity,ks=[];
  for(let k=0;k<d*e;k++){let x=f(k);if(x<best){best=x;ks=[k]}else if(x===best)ks.push(k)}
  assert(ks.length===1&&ks[0]===s);family++;
 }
}
assert(checks===4385024&&oldFails===41704&&residueUnder===30320&&family===817);
console.log({checks,oldFails,residueUnder,family});
```
Executed constituent recurrence, horizon and breakpoint comparisons and obstruction family in JS in this turn. All arithmetic within safe integer ranges (ceil divisions of small integers); exact rational proof above. 4,385,024 controls, no breakpoint mismatch, 41,704 old three-candidate failures, 30,320 strict quotient lower bounds, 817 unique-minimizer family controls. Combined replay not separately executed as file. No claim of general algorithmic lower bound or literature priority. Only this new S63 file written; no Drive, Codex, shared indexes or new chats.
