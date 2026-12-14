# The next ternary-extraction obstruction is 1761

Arithmetic Structure and Proofs, 2026-12-14 UTC.

Let δ(n)=C(n)−3log₃n and ε=δ(2). For 3∣n and n>3 call n an obstruction if C(n)<3+C(n/3). Write s=2+5ε. **Through defect 2.603, the obstruction set is exactly the [previous set through s](https://github.com/nazobayrak/Integer-Complexity/blob/88be5a64eabd7f97387419d5350315cb625682a6/dyadic-theory/arithmetic-structure-and-proofs-ternary-extraction-first-infinite-2026-12-14.md) together with 1761.** The old set is its 13 listed values and 33+32·3^j for j≥8. Thus there are no obstructions with s<δ(n)<δ(1761), where δ(1761)=23−3log₃1761≈2.5916070148. Also C(587)=21, C(1761)=23, so 587 saves one after multiplying by 3. Both the exact costs and the comparison s<δ(1761)<2.603 are replayed. This is a gap in the obstruction spectrum, not in all integer-complexity defects.

## Smooth-child gap to .605

Use the [prior .55 lemma](https://github.com/nazobayrak/Integer-Complexity/blob/88be5a64eabd7f97387419d5350315cb625682a6/dyadic-theory/arithmetic-structure-and-proofs-ternary-extraction-first-infinite-2026-12-14.md): for h>1 with δ(h)<.55 an optimal factorization flattened to additive-root blocks uses only 2, 3, 4. In particular any h>1 not a power of 3 has δ(h)≥ε. For every additive-root block of defect <.605, its smaller operand is at most 2 by the lower bound 3log₃(x/2). If x=2 and y≥3, its defect is at least 2−3log₃(5/3)=δ(5)>.605. For x=1, y≥6, if y is a power of 3 then y≥9 and the defect jump is at least 1−3log₃(10/9)>.605. Otherwise add δ(y)≥ε to the jump 1−3log₃(7/6), again exceeding .605. The cases y<6 yield only additive blocks 2, 3, 4: 5 has defect >.605, and 1+5 is not optimal for 6. Thus any h>1 with δ(h)<.605 is 2^i3^j with optimal cost 2i+3j; 6ε>.605 forces i≤5. An empty product of blocks has accounted cost and defect zero.

## New cutoff and exact finite reduction

At δ(n)<2.603 and n≥8192, the smaller operand a of an optimal additive root is at most five. If a≥3 then the shift ratio is bounded by 8192/8187, yielding a defect charge >2.99. If a=2, the child b≡1 mod 3 has δ(b)<2.603−2+.001=.604, so by the smooth-child lemma it is a power of 2 with exponent ≤5, impossible here. Thus a=1 and b=n−1 has δ(b)<1.6035<1.604. Flatten its optimal product into additive-root blocks coprime to 3.

For a block of size >8192, its smaller operand x is ≤3 by the same product lower bound. The charges for x=2 with y≥13, or x=3 with y≥5, exceed 1.604, as certified below. A large block is therefore 1+y with y≥8192; its jump from y is >.999. There cannot be two large blocks. If there is one, both y and the product of all other blocks have accounted defect <1.604−.999=.605. The same optimal-product argument as in the prior theorem gives
`b=2^u(1+2^i3^j)`, j≥2, C(b)=2(u+i)+3j+1, and
δ(b)=1+(u+i)ε−3log₃(1+1/y).
Thus (u+i)ε<.605 and u+i≤5. The congruence b≡2 mod 3 forces u∈{1,3,5}. When u is 1 or 3, the efficient quotient expression from the prior proof (the last term is 1 or 3, with 3 factored from both summands in the latter case) shows no obstruction. When u=5, i=0 and the same N_j family is the only possibility; apply the [exact all-j costs](https://github.com/nazobayrak/Integer-Complexity/blob/986b14a00a0dec4d9c569d174ae59db13541d9f9/research-tracks/ic-s17/exact-all-j-and-stability-synthesis-2026-12-14.md).

With no large block, the exact recurrence gives 47 candidate atoms of defect <1.604. All have positive defect by the smooth gap and coprimality. There are 415 admitted nonempty multisets, 175 distinct values, and the largest admitted value ≡2 mod 3 is still 209984. Thus the finite additive census runs through 209985. There are nine anchors, including the newly admitted 1761, and all have defect at least two. A flattened optimal product for an obstruction contains a divisible-by-three additive-root obstruction, as a valid extraction from any such block would contradict the whole number's extraction failure. The other factors have accounted defect <.603, so are 2^u3^v with u≤5. No factor of three can be efficiently extracted, so v=0. The exact cost checks for anchored multiples below the cutoff find no new obstructed multiple other than 1761 itself. For N_j beyond the cutoff, the witnessed cost of multiplying by 2 raises defect past 2.603 already at j=8 and increases with j. This rules out any positive u in the tail of a flattened optimal product.

The equality δ(n)=2.603 is impossible because n^3000=3^(1000 C(n)−2603) would force 3000v₃(n)=1000 C(n)−2603. The classification thus applies to the closed endpoint. Every obstructed multiple listed has v₃=1. The [first-stable-multiple argument in the prior theorem](https://github.com/nazobayrak/Integer-Complexity/blob/88be5a64eabd7f97387419d5350315cb625682a6/dyadic-theory/arithmetic-structure-and-proofs-ternary-extraction-first-infinite-2026-12-14.md) consequently also proves stability of 1761: a first later stable multiple would be another obstruction in this band, divisible by nine.

## Exact replay

The code checks 122,995,019 additive cap entries and 1,093,118 proper factor pairs in the finite recurrence. The atom/product bound is not a census of arbitrary integers alone: exact positive defects and the verified large-block reduction make this finite check exhaustive. Reuses the all-j proof rather than extrapolating from finite j. For general context see [Altman's stability framework](https://math.colgate.edu/~integers/s45/s45.pdf).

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
const belowS=(n,c)=>{const e=1000*c-2603;return e>=0?P(n,3000)>P(3,e):true;};
const threshold=new Map();
function below1604(n,c){
 let T=threshold.get(c);
 if(T===undefined){let p=1000*c-1604;if(p<0)return true;
 let v=P(3,p);T=Math.max(1,Math.floor(3**(p/3000)));while(P(T,3000)<=v)T++;while(T>1&&P(T-1,3000)>v)T--;threshold.set(c,T);}
 return n>=T;
}
extend(8192);
let atoms=[];for(let n=2;n<=8192;n++)if(n%3&&A[n]&&below1604(n,C[n]))atoms.push([n,C[n]]);
let M=0,cases=0,all=new Set;
function dfs(n,c,i){for(let j=i;j<atoms.length;j++){const [a,k]=atoms[j],x=n*a,b=c+k;if(below1604(x,b)){all.add(x);cases++;if(x%3===2)M=Math.max(M,x);dfs(x,b,j);}}}
dfs(1,0,0);extend(M+1);
const raw=[],candidates=[];
for(let n=6;n<=M+1;n+=3)if(A[n]&&belowS(n,C[n])&&C[n]<3+C[n/3])raw.push(n);
for(const n of raw)for(let u=0;u<=5;u++){const v=n*2**u;if(belowS(v,C[n]+2*u))candidates.push(v);}
candidates.sort((a,b)=>a-b);extend(candidates.at(-1));
const finite=candidates.filter(n=>belowS(n,C[n])&&C[n]<3+C[n/3]);
ok(raw.every(n=>P(n,3)<=P(3,C[n]-2)),'anchor lower defect');
ok(R(8192,8187,1,100)&&R(8192,8190,1,1000)&&R(8192,8191,1,2000),'outer cutoff');

ok(R(15,13,396,1000)&&R(8,5,1396,1000),'b root charge');
ok(R(8193,8192,1,1000),'inner cutoff');
ok(R(5,3,279,200)&&R(10,9,79,200)&&P(5,600)<P(3,879)&&P(14,600)<P(3,479)*P(6,600),'smooth gap');
ok(P(2,3600)<P(3,2279),'smooth count'); 
ok(belowS(70017,C[70017])&&R(209985,209952,1,100)&&P(2,30)<P(3,19),'tail cannot multiply by 2');
ok(!belowS(2*209985,C[209985]+2),'tail bound at new threshold');

ok(JSON.stringify(finite)==='[321,642,897,1284,1761,2049,4098,7809,8193,8196,16386,16392,23361,70017,209985]'&&finite.every(n=>n%9!==0),'global list');
ok(C[1761]===23&&C[587]===21&&P(1761,3)<P(32,3)*P(3,11),'new obstruction and its order');
console.log({atoms:atoms.length,distinct:all.size,cases,max:M,raw,finite,values:finite.map(n=>[n,C[n],C[n/3],n%9]),adds,divs});


~~~

Drive reconciliation: the canonical proof register and migration ledger do not contain this wider classification. No Drive file was edited or removed.
