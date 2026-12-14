# IC S59 — two coefficient-four ternary factors

Control only: research-tracks/ic-s57/README.md at a812259cc0996d3fd3837a1943a83e150507a582, retrieved. Theorem: C(3^r(1+4*3^k)(1+4*3^l))=3(r+k+l)+10 for k,l>=2,r>=0. No exceptions or stability assumption.

Upper bound by construction. One cheaper gives defect <9-3log_3(16)<1.429. Flatten optimal top multiplication into optimal additive-root blocks; no multiplicative 1; defects sum and are nonnegative by growth bound. For optimal sum x+y, x<=y, defect=C(x)+delta(y)-3log_3(1+x/y).

Smooth lemma: defect <.45 permits only additive blocks 2,3,4: x=1,y=4 gives actual defect of 5 (>.605); x=1,y>=5 gives >=1-3log_3(6/5)>.50; x=2,y>=3 gives >=2-3log_3(5/3)>.605; x>=3 gives >=3-3log_3(2)>1.107. Thus m=2^a3^b at exact cost 2a+3b, a<=4 since 5 delta(2)>.45. The integer 1 itself has defect 1; empty product is separately assigned zero cost and defect.

If additive block F>256, x>=4 impossible by defect >=4-3log_3(2); x=2,3 impossible since y>=254. Thus F=1+y, y>=256. Outer multiplier W and y have combined defect <.429+3log_3(257/256)<.440<.45. Smooth lemma yields W=2^a3^b,y=2^c3^d,a+c<=4. Oddness forces a=0,c>=1; size forces d>=1. Thus b=r and Q=N/3^r has normalized (Q-1)/3^v3(Q-1)=2^c<=16. For k<l valuation is k and coefficient 4+4*3^(l-k)+16*3^l>16, congruent 1 mod 3. For k=l valuation is k and coefficient 8+16*3^k>=152, congruent 2 mod 3. Symmetry covers k>l. Contradiction.

All-small: blocks odd. Remove pure powers of 3 at exact cost (actual blocks, not stability). Remaining blocks >=5 each have defect >.390: x=1,y>=4 gives >=1-3log_3(5/4)>.390; x=2,y>=3 and x>=3 have stronger bounds above. At most three since 4*.390>1.429. Exact DP and strict rational defect ceiling 1429/1000 give B=[5,7,13,17,19,25,37,49,55,73,109,145,163,217]. Enumerate multisets of <=3 with total defect below ceiling, normalize by powers of 3. Nonempty normalized q:cost pairs are [[5,5],[7,6],[13,8],[17,9],[19,9],[25,10],[35,11],[37,11],[49,12],[55,12],[73,13],[109,14],[145,15],[163,15],[217,16]]. Empty gives 1. All q<=217 whereas Q>=37^2=1369. This closes all parameters.

Exact replay (JavaScript, executed in session; all comparisons of defect in catalogue are integer comparisons, products fit safe integer range):
```js
const C=[0,1];for(let n=2;n<=256;n++){let c=n;for(let a=1;a<=n/2;a++){c=Math.min(c,C[a]+C[n-a]);if(a>=2&&n%a===0)c=Math.min(c,C[a]+C[n/a]);}C[n]=c;}
const norm=n=>{let e=0;while(n%3===0){n/=3;e++;}return [n,e]};
const low=(n,c)=>3n**BigInt(1000*c-1429)<BigInt(n)**3000n;
const B=[];for(let n=5;n<=256;n+=2)if(norm(n)[0]!==1&&low(n,C[n])&&Array.from({length:n-1},(_,i)=>i+1).some(a=>C[a]+C[n-a]===C[n]))B.push(n);
const D=new Map();function f(i,j,n,c){if(j){if(!low(n,c))return;let [q,e]=norm(n);D.set(q,Math.min(D.get(q)??999,c-3*e));}if(j===3)return;for(let a=i;a<B.length;a++)f(a,j+1,n*B[a],c+C[B[a]]);}
f(0,0,1,0);console.log(B,[...D].sort((a,b)=>a[0]-b[0]));
```
Pruning is sound by nonnegative defects. Cutoff 256 and .45 selected for this proof. No full-target DP claimed; finite catalogue replay suffices. No other coefficient pair or dyadic inference. 
