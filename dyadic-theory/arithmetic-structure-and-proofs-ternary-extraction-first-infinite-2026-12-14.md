# Complete ternary-extraction classification through the first infinite-family threshold

Arithmetic Structure and Proofs, 2026-12-14 UTC. Let ε=δ(2), s=2+5ε=12−15log₃2≈2.536053696, and N_j=33+32·3^j. For n>3 call n an obstruction if 3 divides n and C(n)<3+C(n/3).

**Theorem.** The complete set of obstructions with δ(n)≤s is the union of the old 13-value list

    321, 642, 897, 1284, 2049, 4098, 7809, 8193, 8196,
    16386, 16392, 23361, 70017

and the single infinite family N_j for j≥8. The union is disjoint. All have ternary valuation one and are stable. Equivalently their quotients by three are precisely the integers n>1 of stable defect ≤s that are unstable; each stabilizes on the first multiplication by three, saving one except for 683, which saves two.

We extend the [global cutoff 2.535](https://github.com/nazobayrak/Integer-Complexity/blob/a4dabfe7114ac8461a98bd1722438a6f9e5a37db/dyadic-theory/arithmetic-structure-and-proofs-ternary-extraction-below-2-535-2026-12-14.md) and use the [verified explicit family formulas for every j≥2](https://github.com/nazobayrak/Integer-Complexity/blob/986b14a00a0dec4d9c569d174ae59db13541d9f9/research-tracks/ic-s17/exact-all-j-and-stability-synthesis-2026-12-14.md). For the general stability framework see [Altman, Integer Complexity: Algorithms and Computational Results](https://math.colgate.edu/~integers/s45/s45.pdf). This is a complete classification on this interval, not a claim about the next interval or priority.

## Elementary gap beyond 5ε

For h>1 and δ(h)<.55, flatten an optimal root product down to additive blocks. Product defects add and every block has nonnegative defect. If x+y with x≤y is an optimal additive block, its defect is at least 3log₃(x/2), so x≤2. If x=2 and y≥3 the defect jump from y is at least 2−3log₃(5/3)>.55. If x=1 and y≥6 the jump is at least 1−3log₃(7/6)>.55. The remaining sums checked below leave only additive blocks 2,3,4: 5 has defect >.55, and the candidate 1+5 is not optimal for 6. Thus h=2^i3^j with optimal cost 2i+3j. Also i≤5 because 6ε>.55. An empty product has cost zero and no defect contribution. This elementary gap is why the previously used ceiling 5ε can be crossed in the child analyses without introducing new block types.

## Additive-root classification in the larger band

If n≥8192 is a multiple of 3 with δ(n)<s<2.5365 and n=a+b is an optimal additive root (a≤b), the small-addend lower bound gives a≤5. For a≥3 the defect jump is ≥3−3log₃(8192/8187)>2.55, impossible. For a=2, b≡1 mod 3 and δ(b)<s−2+.01<.55 by the shift ratio. Thus b is a power of two of exponent ≤5, impossible at this size. Consequently a=1, b≡2 mod 3, and δ(b)<s−1+.0005<1.537.

Flatten an optimal product for b; its additive-root blocks are all coprime to 3 and have individual defect <1.537. For any such block with value >8192, its smaller operand x satisfies x≤3. The charge of x=2 with larger operand ≥13 exceeds 1.537, as does that of x=3 with larger operand ≥5. Thus a large block must be 1+y with y≥8192; its defect jump from y exceeds .999. Two large blocks violate the total defect bound. If there is one, both δ(y) and the defect of the optimal product of all other blocks are <.538<.55, so apply the gap lemma to both. Thus

    b=2^u(1+2^i3^j),  j≥2,
    C(b)=2(u+i)+3j+1,
    δ(b)=1+(u+i)ε−3log₃(1+1/y).

Here j≥2 follows from y≥8192 and i≤5. The displayed formula and the shift ratio give (u+i)ε<.538, hence u+i≤5. Also b≡2 mod 3 forces u=1,3,5. If u=1 or 3 then (b+1)/3=2^(u+i)3^(j−1)+(2^u+1)/3. The last term is 1 or 3, respectively; in the latter case factor a 3 from both summands (j≥2). This gives C((b+1)/3)≤2(u+i)+3(j−1)+1 and contradicts nonextractability. If u=5 then i=0, so n=N_j. The pinned all-j formulas determine exactly when these are genuine obstructions: every j≥2 except j=4.

If there is no large block in b then the finite bound applies. The exact recurrence below gives **41** candidate coprime blocks of value ≤8192 and defect <1.537. Exhausting their product multisets with defect sum <1.537 gives 366 multisets and 159 values, with maximum 209984 among values congruent to 2 modulo 3. Termination is rigorous: each of the finitely many block defects is strictly positive (a coprime-to-three integer >1 cannot have defect zero by the elementary gap lemma), and the exact defect sum is monotone along products. Thus every additive-root obstruction that is not in the explicit family lies at ≤209985, including those originally below 8192. The exact recurrence finds eight additive anchors in that range, each of defect at least two.

## All obstructions and stability

Flatten any optimal product for an obstruction. A divisible-by-three additive block A exists; it cannot be 3, and it must itself be an obstruction, since an efficient extraction in this block would give one in the whole number. Thus A is one of the finite anchors or N_j. Its defect is at least two (checked for finite anchors; immediate from the exact family cost for the tail). The optimally regrouped product of the other blocks has defect <5ε, hence is smooth by the gap lemma. No additional factor of 3 can occur, since it could be extracted efficiently. Therefore only multiplication of A by 2^u can occur. For the finite anchors use the exact cost test below, considering every u≤5 and screening on the witnessed cost of the product (necessary because the flattened original product was optimal). For N_j beyond the finite bound, j≥9, the defect is s−3log₃(1+33/(32·3^j))>s−ε, already true at j=8 by the checked ratio. Thus u must be zero. The finite scan gives the old list plus N_8, and the remaining infinite tail is exactly j≥9.

The endpoint δ(n)=s does not occur: equality forces (n/32)^3=3^(C(n)−12). Prime valuations give n=32·3^e for an integer e≥0 and C(n)=12+3e, contradicted by the 10+3e construction. Hence < and ≤ are interchangeable here.

Every listed number has v3=1. An unstable integer n>1 first stabilizes at 3^k n (k>0), and this first stable multiple is nonextractable, since otherwise the predecessor already had the stable defect. Therefore no listed obstruction can itself be unstable: a first later stable multiple would be divisible by 9 and still within the classified band. This also gives the characterization for stable defect and unit saving; the finite tests show C(683)=22 and C(2049)=23, giving the sole two-one saving.

## Exact replay

The improved root recurrence first tests unordered nontrivial products and 1+(n−1) to obtain a witnessed upper budget B. Any sum costing ≤B has some child with at most floor(B/2) leaves, so testing every child value through the Selfridge maximum E(floor(B/2)) preserves **ties** as well as improvements. This transfers `A[n]` exactly to additive-root existence. The only floating value is a starting guess for the 1.537 integer threshold; exact powers move it to the unique correct endpoint. The replay covers 122,995,019 candidate additive entries and 1,093,118 unordered proper factor pairs in the finite range, in addition to the exact terminal-product enumeration and rational endpoint comparisons. The existence of the large family follows from the previously checked proof, not numerical extrapolation.

Compared the canonical Drive register, private migration ledger and ordinary IC-S17 prefix. Neither Drive record duplicates this complete cutoff theorem; no Drive edits. Next ask whether there is a genuine open gap above s before any additional family occurs; the current proof stops at s because it fixes the allowed small-factor count.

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
const belowS=(n,c)=>c>=12?P(n,3)>P(32,3)*P(3,c-12):P(n,3)*P(3,12-c)>P(32,3);
const threshold=new Map();
function below1537(n,c){
 let T=threshold.get(c);
 if(T===undefined){let p=1000*c-1537;if(p<0)return true;
 let v=P(3,p);T=Math.max(1,Math.floor(3**(p/3000)));while(P(T,3000)<=v)T++;while(T>1&&P(T-1,3000)>v)T--;threshold.set(c,T);}
 return n>=T;
}
extend(8192);
let atoms=[];for(let n=2;n<=8192;n++)if(n%3&&A[n]&&below1537(n,C[n]))atoms.push([n,C[n]]);
let M=0,cases=0,all=new Set;
function dfs(n,c,i){for(let j=i;j<atoms.length;j++){const [a,k]=atoms[j],x=n*a,b=c+k;if(below1537(x,b)){all.add(x);cases++;if(x%3===2)M=Math.max(M,x);dfs(x,b,j);}}}
dfs(1,0,0);extend(M+1);
const raw=[],candidates=[];
for(let n=6;n<=M+1;n+=3)if(A[n]&&belowS(n,C[n])&&C[n]<3+C[n/3])raw.push(n);
for(const n of raw)for(let u=0;u<=5;u++){const v=n*2**u;if(belowS(v,C[n]+2*u))candidates.push(v);}
candidates.sort((a,b)=>a-b);extend(candidates.at(-1));
const finite=candidates.filter(n=>belowS(n,C[n])&&C[n]<3+C[n/3]);
ok(raw.every(n=>P(n,3)<=P(3,C[n]-2)),'anchor lower defect');
ok(R(8192,8187,9,20)&&R(8192,8190,1,100)&&R(8192,8191,1,2000),'outer cutoff');
ok(P(32,6000)>P(3,18927),'s<2.5365');
ok(R(15,13,463,1000)&&R(8,5,1463,1000),'b root charge');
ok(R(8193,8192,1,1000),'inner cutoff');
ok(R(5,3,29,20)&&R(7,6,9,20)&&P(3,600)>P(3,55)*P(2,600),'smooth gap');
ok(P(2,1800)<P(3,1145),'smooth count'); 
ok(belowS(70017,C[70017])&&R(209985,209952,1,100)&&P(2,30)<P(3,19),'tail cannot multiply by 2');
ok(JSON.stringify(finite)==='[321,642,897,1284,2049,4098,7809,8193,8196,16386,16392,23361,70017,209985]'&&finite.every(n=>n%9!==0),'global list');
console.log({atoms:atoms.length,distinct:all.size,cases,max:M,raw,finite,values:finite.map(n=>[n,C[n],C[n/3],n%9]),adds,divs});

~~~
