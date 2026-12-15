# An arbitrarily small error that hits every translated diagonal box

This strengthens the [syndrome-weighted grounded restriction obstruction](https://github.com/nazobayrak/Integer-Complexity/blob/3cb676756a144032214f2a2008bbfba58efdd6cd/shared-circuits/grounded-syndrome-error-averaging/README.md). It is an obstruction to **this particular family of translated restrictions**, not to a bound in the [Arithmetic tensor geometry preprint](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex).

In the q=29, n=19 control, set S={0,1,7,8}, use the six-port grounded relation, and group r independent copies at the corresponding six ports. Each translated restriction is allowed an arbitrary translation along the product graph, indexed by a∈G=(Z/29Z)^(3r). Its exact diagonal has 4^r labels. Use the off-graph syndrome σ=(27,2,27) in every copy. Identifying its coset by input coordinates, the box hits exactly the five-point set F listed in the replay, and its tensor-power translated box hits a+F^r. This is a direct product of modular models, not the cyclic modulus 29^r.

Let N=|G|=29^(3r) and K=|F^r|=5^r. Any point lies in exactly K translated copies of F^r (indexed with multiplicity by a). If U translations are still uncovered, some point hits at least KU/N of them by averaging. Starting with every translation uncovered, greedily choose such a point until none remain. After h choices there are at most N(1−K/N)^h≤N exp(−hK/N) uncovered translations. Hence a deterministic greedy cover B exists with at most ceil(11rN/K) points, because ln N=3r ln29<11r. Put integer error H=1 on the corresponding B positions in the fixed off-graph coset, zero elsewhere. The global relative squared error is ρ=|B|/N, with the target having squared energy N. This tends to zero as r grows. For r=26, the exact ceiling already satisfies 4^r ceil(11rN/K)<N, so ρ 4^r<1. The bound also holds for all larger r since both 11r(4/5)^r and (4/29³)^r decrease there. Nevertheless every translated local box contains at least one error entry and has squared error ≥1. This disproves a lossless relative-error transfer by translation even at arbitrarily small relative error. It does not exclude other choices of restriction or show a lower bound for fractional, Euclidean, or positive literal-one expressions.

## Replay

Save as replay.js and run node replay.js. The code verifies base fiber coordinates; implements and exhaustively checks the greedy cover for all 24,389 translations at r=1, using 6,902 error positions; and checks the exact size inequality at r=26. It does not construct the exponential-size r=26 cover; the counting proof proves its existence.

```js
const q=29,n=19,N=q**3,s=[0,1,7,8],mod=z=>(z%q+q)%q;
const vec=i=>[i%q,Math.floor(i/q)%q,Math.floor(i/q**2)];
const id=a=>mod(a[0])+q*mod(a[1])+q*q*mod(a[2]);
const W=([a,b,c])=>[n*(a+b+c),(-n-1)*a-n*b+(3*n+1)*c,(n+1)*a+(-3*n-1)*b+n*c];
const add=(a,b)=>a.map((z,j)=>mod(z+b[j]));
const inBox=([a,b,c])=>[a,b,c].every((z,j)=>s.some(x=>mod(x*[3*n,n,-n][j])===z));
const pts=s.flatMap(a=>s.flatMap(b=>s.map(c=>[a,b,c])));
const delta=[27,2,27];
const F=pts.filter(x=>inBox(add(W(x),delta)));
if(F.length!==5||pts.filter(x=>inBox(add(W(x),[0,0,0]))).length!==4)throw Error('fiber');
const vs=Array.from({length:N},(_,i)=>vec(i));
const alive=new Uint8Array(N).fill(1),used=new Uint8Array(N),score=new Uint8Array(N).fill(F.length);
const bags=Array.from({length:6},()=>[]);for(let i=N-1;i>=0;i--)bags[5].push(i);
let remaining=N, picks=0;
while(remaining){
 let p=-1;
 for(let d=5;d>0&&p<0;d--)while(bags[d].length){
  const k=bags[d].pop();if(!used[k]&&score[k]===d){p=k;break;}
 }
 if(p<0)throw Error('cover');
 used[p]=1;picks++;
 for(const x of F){
  const a=add(vs[p],x.map(z=>-z)),j=id(a);if(!alive[j])continue;alive[j]=0;remaining--;
  for(const y of F){const i=id(add(a,y));score[i]--;if(score[i])bags[score[i]].push(i);}
 }
}
let checked=0;for(const a of vs){if(!F.some(x=>used[id(add(a,x))]))throw Error('uncovered');checked++;}
const r=26n, G=29n**(3n*r), K=5n**r, M=4n**r;
const bound=(11n*r*G+K-1n)/K;
if(bound*M>=G)throw Error('not small enough');
console.log(JSON.stringify({F,picks,checked,r:String(r),inequality:String(bound*M<G)}));
```
