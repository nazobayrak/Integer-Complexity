# Ternary extraction through defect 2.641: a two-step stabilization

Arithmetic Structure and Proofs, 2026-12-14 UTC.

An obstruction is a multiple n>3 of three such that C(n)<3+C(n/3). Write δ(n)=C(n)−3log₃n, ε=δ(2), η=δ(5), and N_j=33+32·3^j.

**Theorem.** Through defect 2.641, the complete obstruction set is the [pinned set through 2.603](https://github.com/nazobayrak/Integer-Complexity/blob/19e7833746b1f314f1d5840ebacdb09a6f69c9b3/dyadic-theory/arithmetic-structure-and-proofs-next-ternary-obstruction-2026-12-14.md) plus exactly
`5217, 15585, 15618, 32769, 32772, 32784, 46722`.
All obstructions in the band are stable. Only 32769 is divisible by nine. It produces the **unique integer of stable defect at most 2.641 that first stabilizes after two multiplications by three**, namely 3641. Its cost sequence is 26,29,31 for 3641,10923,32769, so its normalized complexity is 26,26,25. No integer of stable defect in this band takes more than two steps. The other unstable integers in the band are exactly the quotients of the listed obstructions by three. This is not a claim about delayed stabilization outside the band, or about priority. For general stability see [Altman's algorithmic treatment](https://math.colgate.edu/~integers/s45/s45.pdf).

## Children below .643 and the large-block tail

The .605 smooth gap in the pinned predecessor implies that every nonpower of three h>1 has defect at least ε. Any optimal additive-root block of defect <.643 has smaller operand x≤2. For x=2 and y≥4 its charge is at least 2−3log₃(3/2)>.643. For x=1 and y≥6, if y is ternary smooth with no factor of 2, then y≥9 and the jump alone is >.643. Otherwise δ(y)≥ε, so the total is at least ε+1−3log₃(7/6)>.643. Checking the remaining sums leaves only the atoms 2,3,4,5. Exact comparisons give 6ε>.643, η+ε>.643 and 2η>.643. Consequently a positive h>1 of defect <.643, flattened optimally into additive blocks, is either 2^i3^j with i≤5 or 5·3^j, and its witnessed cost is exact in that decomposition. An empty product has accounted cost zero. This independently verifies and extends the initial smooth-child classification proposed in the ordinary IC-S27 project chat.

For an optimal additive root n=a+b≥8192 with δ(n)<2.641, the log lower bound first forces a≤5, and the shift ratio eliminates a≥3 (their charge exceeds 2.99). If a=2 then δ(b)<.642 and b≡1 mod 3. The expanded child classification then permits only a small power of two, since b is large and the 5·3^j branch at j=0 does not have residue 1. Hence a=1. The exact shift charge yields δ(b)<1.642 and b≡2 mod 3.

Flatten b into coprime-to-three additive blocks. A block of value >8192 has smaller operand at most 3. If that operand is 2 or 3, its charge exceeds 1.642 by the ratio bounds for y≥16 or y≥5 respectively (each necessarily holds at this size). Thus the block is 1+y with y≥8192, and its charge exceeds .999, so at most one such block occurs. With this block present, let M be the optimal product of the other blocks. We have δ(y)+δ(M)<.643 using accounted costs. If both are smooth, the predecessor's tail classification applies with u+i≤5: when M=2^u and y=2^i3^j, then u is 1, 3 or 5, the first two cases extract efficiently, and only the existing N_j family is possible. If a factor five occurs it cannot coexist with a two or a second five. With M coprime to three, there are only two nonsmooth possibilities:
- y=5·3^j, M=1, gives b≡1 mod 3 and is impossible.
- y=3^j, M=5, gives n=6+5·3^j with witnessed optimal additive construction cost 3j+7 in this analysis. But n/3=2+5·3^(j−1) has complexity ≤3j+4, so extraction is not obstructed.

Hence the new atom 5 introduces no other infinite family within this interval.

## Finite census and remaining product factors

Without a large block in b, enumerate all coprime-to-three additive-root atoms at most 8192 with defect <1.642. There are 52 atoms; positivity of their defects makes multiset enumeration exhaustive. There are 496 nonempty product multisets passing their defect sum test, 204 distinct values, and maximum 209984 in residue 2 modulo 3. The exact arithmetic below scans additive roots through 209985 and finds 12 anchors (including N_8). Every anchor has defect at least two. The no-large-block reduction confines all additive obstructions not in the inherited infinite family to this scan.

In an optimal product decomposition of any obstruction, some divisible-by-three additive block must itself be an obstruction; otherwise an efficient division inside the block yields efficient division of the product. Its complement has accounted defect <.641 because the block's defect is at least two, also true of every tail N_j by the pinned exact cost formulas. Thus the only candidate complements without an extractable ternary factor are 1,2,4,8,16,32,5. The replay tests the finite anchor products using witnessed costs before checking actual optimal costs, which is necessary and sufficient for outputs in this reduction. No multiplier larger than one fits for N_j in the unbounded tail: even the smallest positive defect among those multipliers already crosses the target band at j=8, by the exact witnessed cost comparison, and δ(N_j) increases. The endpoint δ=2.641 cannot occur, since the equality n^3000=3^(1000C(n)−2641) would give an impossible valuation modulo 1000.

## Consequences for ordinary and stable complexity

As in the predecessor proof, a first stable ternary multiple of an unstable integer must itself be an obstruction. Therefore an unstable obstruction in our list would eventually lead to an obstruction in the band divisible by nine. The only such value is 32769, whose only earlier multiple of three in its ternary chain is 10923; exact costs below verify that 10923 is extractable because C(10923)=3+C(3641). Thus every obstruction in the band is stable. Conversely each obstruction's quotient is unstable and stabilizes after one multiplication; the sole extra earlier predecessor permitted by divisibility is 3641, and the exact three costs above verify its two-step delay. Every new case saves one in stable complexity (including 3641); 683 still saves two.

## Exact replay

Same tie-complete exact root recurrence as the predecessor, checking 122,995,019 sums and 1,093,118 proper unordered products. The terminal cutoff is regenerated for the expanded atom set and the cost checks at the endpoints use integers. No extrapolation from finite j replaces the [all-j proof](https://github.com/nazobayrak/Integer-Complexity/blob/986b14a00a0dec4d9c569d174ae59db13541d9f9/research-tracks/ic-s17/exact-all-j-and-stability-synthesis-2026-12-14.md).

~~~js
const ok=(x,m)=>{if(!x)throw Error(m);},C=[0,1],A=[false,true];
const E=k=>k<2?k:k%3===0?3**(k/3):k%3===1?4*3**((k-4)/3):2*3**((k-2)/3);
let adds=0,divs=0;
function extend(N){
 for(let n=C.length;n<=N;n++){
  let b=C[n-1]+1;
  for(let x=2;x*x<=n;x++)if(n%x===0){b=Math.min(b,C[x]+C[n/x]);divs++;}
  const cap=Math.min(n-1,E(b>>1)); let add=Infinity;
  for(let x=1;x<=cap;x++){add=Math.min(add,C[x]+C[n-x]);adds++;}
  C[n]=Math.min(b,add);A[n]=add===C[n];
 }
}
const P=(n,k)=>BigInt(n)**BigInt(k);
const R=(n,d,p,q)=>P(n,3*q)<P(3,p)*P(d,3*q); // log ratio charge <p/q
const belowS=(n,c)=>{const e=1000*c-2641;return e>=0?P(n,3000)>P(3,e):true;};
const threshold=new Map();
function below1642(n,c){
 let T=threshold.get(c);
 if(T===undefined){let p=1000*c-1642;if(p<0)return true;
 let v=P(3,p);T=Math.max(1,Math.floor(3**(p/3000)));while(P(T,3000)<=v)T++;while(T>1&&P(T-1,3000)>v)T--;threshold.set(c,T);}
 return n>=T;
}
extend(8192);
let atoms=[];for(let n=2;n<=8192;n++)if(n%3&&A[n]&&below1642(n,C[n]))atoms.push([n,C[n]]);
let M=0,cases=0,all=new Set;
function dfs(n,c,i){for(let j=i;j<atoms.length;j++){const [a,k]=atoms[j],x=n*a,b=c+k;if(below1642(x,b)){all.add(x);cases++;if(x%3===2)M=Math.max(M,x);dfs(x,b,j);}}}
dfs(1,0,0);extend(M+1);
const raw=[],candidates=[];
for(let n=6;n<=M+1;n+=3)if(A[n]&&belowS(n,C[n])&&C[n]<3+C[n/3])raw.push(n);
for(const n of raw)for(const [m,k] of [...Array.from({length:6},(_,u)=>[2**u,2*u]),[5,5]]){const v=n*m;if(belowS(v,C[n]+k))candidates.push(v);}
candidates.sort((a,b)=>a-b);extend(candidates.at(-1));
const finite=candidates.filter(n=>belowS(n,C[n])&&C[n]<3+C[n/3]);
ok(raw.every(n=>P(n,3)<=P(3,C[n]-2)),'anchor lower defect');
ok(R(8192,8187,1,100)&&R(8192,8190,1,1000)&&R(8192,8191,1,2000),'outer cutoff');

ok(R(18,16,358,1000)&&R(8,5,1358,1000),'b root charge');
ok(R(8193,8192,1,1000),'inner cutoff');
ok(R(3,2,1357,1000)&&R(10,9,357,1000)&&R(7,3,2357,1000)&&P(10,3000)<P(3,6357),'smooth gap');
ok(P(2,18000)<P(3,11357),'smooth count'); 
ok(belowS(70017,C[70017])&&R(209985,209952,1,100)&&P(2,30)<P(3,19),'tail cannot multiply by 2');
ok(!belowS(2*209985,C[209985]+2)&&!belowS(5*209985,C[209985]+5),'tail bound at new threshold');


ok(C[1761]===23&&C[587]===21&&P(1761,3)<P(32,3)*P(3,11),'new obstruction and its order');
ok(JSON.stringify(finite)==='[321,642,897,1284,1761,2049,4098,5217,7809,8193,8196,15585,15618,16386,16392,23361,32769,32772,32784,46722,70017,209985]','finite obstructions');
ok(finite.filter(n=>n%9===0).join()==='32769'&&32769%27!==0,'exact valuation classes');
ok(C[3641]===26&&C[10923]===29&&C[32769]===31,'two-step stabilization');
console.log({atoms:atoms.length,distinct:all.size,cases,max:M,raw,finite,values:finite.map(n=>[n,C[n],C[n/3],n%9]),adds,divs,prefix:[3641,10923,32769].map(n=>[n,C[n],n%27])});



~~~

Drive reconciliation: compared the canonical register and private migration ledger; no exact duplicate of this classification was identified. No Drive edits. Next break in the structural argument: allowing six factors of 2 in a child at defect 6ε≈.6432644.
