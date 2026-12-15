# Equal marginal prime slopes do not determine joint price

Inputs: d59d795e76b68b4d561692e4fb1f65e43837a4c4, arithmetic-trees/general-two-prime-cost-cones/README.md; a35c86968655fe4865e3bb91f2346e8837225964, research-tracks/ic-s63/2026-12-15-general-weighted-binomial-prime-order.md. This is a finite-menu specialization of the earlier product-of-binomial grammar, not a claim about unrestricted trees or all exponents. No literal-one model or specialized targets.

## Charged grammar
Primes p=5,r=7. Addition fee 3, multiplication fee 1. Leaves 6,19,8,41,12 have declared weight 2; leaf 23 has weight 3. The only permissible atoms are A=(6+19)=25, B=(8+41)=49, C=(12+23)=35. A formula is any nonempty binary product tree of these atoms, with independent paid occurrences. No other additions or leaf-only products allowed. Actual atom costs 7,7,8; augmented charges (including one outer multiplication fee) 8,8,9. Valuation vectors (2,0),(0,2),(1,1). All atom leaves are units at both primes. Both one-coordinate optimum slopes are 4 augmented cost per valuation unit (max gain 1/4), attained by repeating the respective axis atom. Exact marginal augmented prices are H5(s)=8 ceil(s/2) and H7(t)=8 ceil(t/2), including zero as empty marginal demand. Every atom supplies at most 2 in either coordinate and costs >=8, proving these marginal formulas. Actual nonempty tree cost is augmented charge minus 1; this is the same normalization as S63's earlier single-prime weighted-average theorem.

## Joint price
For nonnegative integers s,t not both zero require v5>=s and v7>=t. Let H(s,t) be minimum augmented charge. Then
H(s,t)=4(s+t)+D(s mod 2,t mod 2),
where D(0,0)=0,D(1,0)=D(0,1)=4,D(1,1)=1.
Actual price H-1.

Proof: dual lambda=(4,4) is tight on the independent A,B vectors, while C has reduced cost 1. Tight lattice is 2Z x 2Z. In quotient (Z/2)^2, C toggles both coordinates at price 1, slack -e1 or -e2 toggles one at price 4, and A,B have zero reduced length and zero class. Shortest distances from zero are exactly D as above: to a single odd coordinate one must use at least one slack; to both odd, C suffices and any nonzero class needs a positive step. The pinned cone theorem then gives the lower bound globally. It is attained everywhere here: when both even, use s/2 A and t/2 B; when exactly one odd, round that coordinate up to even and use axis atoms; when both odd, use one C plus (s-1)/2 A and (t-1)/2 B. In each case the selected shortest signed displacement leaves a nonnegative even vector. This explicit construction also proves equality independently of the cone theorem. For s,t>0, H(s,t)>max(H5(s),H7(t)): both odd difference is 4 min(s,t)-3>=1; otherwise the formula or axis construction gives strict inequality (if the larger coordinate is odd, difference is at least 4 times smaller; if smaller odd and larger even, at least 4 times smaller plus 4; both even difference 4 times smaller). The same strict separation holds after subtracting the one multiplication fee from both sides. Example (1,1): single-prime actual bounds 7 each, joint 8. At (2,2): marginal 7, joint 15. At (3,3): marginal 15, joint 24.

## Stronger control: indistinguishable marginal profiles, different joint profiles
Extend the menu by D=(612+613)=1225=5^2*7^2, both new leaves weight 2, same operation fees, augmented charge 8, valuation (2,2). Call new price H'. Marginal slopes AND exact marginal functions are unchanged (all atoms still cost >=8 and supply at most 2 each). Repeating D gives H'(s,t)=8 ceil(max(s,t)/2), matching the marginal maximum everywhere. Thus even knowing entire one-coordinate optimum functions cannot distinguish menus whose joint costs differ; joint pricing is not simply the sum of marginal lower bounds, which would be false in the extended menu. In the first menu the common dual is feasible, in the second lambda=(4,4) is no longer feasible (16>8). The correct comparison is at fixed charged grammar, not between unrestricted optimal formula costs.

## Exact replay
```js
const assert=x=>{if(!x)throw Error('check')};
function v(n,p){let k=0;while(n%p===0n){n/=p;k++}return k}
let atoms=[[6n,19n,2,2,2,0,8],[8n,41n,2,2,0,2,8],[12n,23n,2,3,1,1,9],[612n,613n,2,2,2,2,8]];
for(let [a,b,w,z,i,j,c] of atoms){assert(v(a,5n)===0&&v(b,5n)===0&&v(a,7n)===0&&v(b,7n)===0);assert(v(a+b,5n)===i&&v(a+b,7n)===j&&w+z+3+1===c)}
const menus=[atoms.slice(0,3),atoms].map(m=>m.map(a=>a.slice(4)));
const B=63;
for(let idx=0;idx<2;idx++){
 let D=Array.from({length:B+1},()=>Array(B+1).fill(0)),strict=0,checks=0;
 for(let i=0;i<=B;i++)for(let j=0;j<=B;j++){
  if(!i&&!j)continue;
  D[i][j]=Math.min(...menus[idx].filter(([a,b])=>i&&a||j&&b).map(([a,b,c])=>c+D[Math.max(0,i-a)][Math.max(0,j-b)]));
  let l=8*Math.ceil(Math.max(i,j)/2),f=idx?l:4*(i+j)+(i%2&&j%2?1:4*((i%2)+(j%2)));
  assert(D[i][j]===f);if(D[i][j]>l)strict++;checks++;
 }
 assert(checks===4095&&strict===(idx?0:3969));
 console.log({idx,checks,strict});
}
```
Executed the exact covering recurrence on both menus in this turn: 8190 nonzero threshold pairs, zero mismatches, 3969 strict joint improvements in first menu and zero in extended menu. Atom identities and weights are explicit; standalone combined replay not separately executed. No literature-priority or unrestricted-tree claim. Only this S63 file written; no Drive, Codex, shared indexes or new chats.
