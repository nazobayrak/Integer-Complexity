# Ternary extraction below defect 2.535

Arithmetic Structure and Proofs, 2026-12-14 UTC.

Let C(n) be integer complexity, δ(n)=C(n)−3log₃ n and ε=δ(2). Call n>3 a ternary extraction obstruction when 3 divides n and C(n)<3+C(n/3).

**Theorem.** Below δ(n)<507/200=2.535, the complete obstruction list is

    321, 642, 897, 1284, 2049, 4098, 7809, 8193, 8196,
    16386, 16392, 23361, 70017.

Compared with the [verified cutoff 2.5](https://github.com/nazobayrak/Integer-Complexity/blob/cec13a18ce6bc1fa3daa9185dad3efadfb8c433c/dyadic-theory/arithmetic-structure-and-proofs-ternary-extraction-below-two-point-five-2026-12-14.md), the new obstructions are 7809, 16386, 23361 and 70017. All 13 are stable and have ternary valuation one. Equivalently the only unstable n>1 with stable defect below 2.535 are the 13 quotients by three. Each stabilizes at the first multiplication by three; the savings are one, except for 683 which saves two. The first obstruction threshold is unchanged. This is a global classification on the stated interval, not a claim beyond it or a claim of priority. For the published stability/computation framework see [Altman, *Integer Complexity: Algorithms and Computational Results*](https://arxiv.org/abs/1606.03635).

## Infinite-tail exclusion

Use the earlier elementary lemma from the pinned 2.5 proof: for h>1 of defect at most 5ε, h=2^i3^j, C(h)=2i+3j and i≤5. Recall that optimal additive roots x+y with x≤y satisfy δ(x+y)≥3log₃(x/2), and by optimality the exact change from δ(y) is C(x)−3log₃((x+y)/y). Products in an optimal formula can be flattened and their block defects sum exactly.

Suppose n≥8192, 3 divides n and n=a+b is an optimal additive root at defect <2.535. The small-addend bound gives a≤5. The defect jump for a≥3 is at least 3−3log₃(8192/8187)>2.535. If a=2, then b≡1 mod 3, and δ(b)<.535+3log₃(8192/8190)<5ε. The elementary lemma would force b to be a power of two no greater than 32, impossible. So a=1, b≡2 mod 3 and δ(b)<1.535+3log₃(8192/8191)<1.5355.

In an optimal product for b each additive-root block is coprime to 3 and has defect <1.5355. Its smaller addend x is at most 3; for x=2,y≥13 the defect jump is >1.5355, as it is for x=3,y≥5. Therefore any block greater than 8192 is 1+y, y≥8192 (with optimal sum). Its inner defect satisfies δ(y)<.5355+3log₃(8193/8192)<5ε. Two such blocks alone would exceed the budget, since 2−6log₃(8193/8192)>1.5355. If exactly one occurs, the optimal product w of all other blocks (when nonempty) has δ(w)<.5355+3log₃(8193/8192)<5ε. Both bounds follow by dropping other nonnegative defects. Coprimality makes w=2^u; use u=0 with zero overhead for an empty product. We have

    b=2^u(1+2^i3^j),  j≥2,
    C(b)=2(u+i)+3j+1,
    δ(b)=1+(u+i)ε−3log₃(1+1/y).

Hence u+i≤4, and b≡2 mod 3 forces u=1 or 3. The quotient n/3 is 2^(u+i)3^(j−1)+(2^u+1)/3. For u=1 the second term is 1; for u=3 it is 3 and we can factor out an additional 3 using j≥2. In both cases this gives C(n/3)≤2(u+i)+3(j−1)+1. Thus 3+C(n/3)≤C(b)<C(b)+1, contradicting optimality of the supposed sum for n. All genuinely large blocks are excluded.

If all blocks are small, the exact recurrence gives 40 eligible block values through 8192. There are 360 unordered multisets of these with total block defect <1.5355, yielding 156 distinct products. The maximum congruent to 2 mod 3 is 70016. Each atom has strictly positive defect (there is no coprime-to-three defect-zero block by the elementary lemma). So strict incremental pruning exhausts all multisets, independent of whether candidate products happen to be optimal. Together with the already finite range n<8192 this bounds all nonextractable optimal additive roots by 70017.

## From additive anchors to all obstructions

The exhaustive root recurrence through 70017 identifies the additive anchors 321, 897, 2049, 7809, 8193, 23361 and 70017. Each has δ≥2 by exact comparison. Now flatten an optimal product for any ternary extraction obstruction in the interval. Some additive block is divisible by 3. It must itself be nonextractable and cannot be 3, because otherwise one could cheaply extract a factor of 3 from the whole formula. Thus one of the seven anchors occurs. The other blocks, if any, have an optimal regrouped product with defect <.535<5ε. If that product contained a factor of 3 the elementary lemma would allow efficient extraction. Therefore it is a power of two with exponent at most five. Testing these multiples against δ<2.535 and the actual complexity and extraction inequalities gives the 13 values in the theorem.

An unstable n>1 first stabilizes at 3^k n with k>0; this stabilized multiple is nonextractable since equality with its predecessor would give stabilization one step earlier. Every listed obstruction is already stable: a later first stabilization would have the same or smaller defect and would produce an obstruction divisible by 9, absent from the list. This also proves the exact stable-defect interpretation. The unit convention C(1)=1 is excluded from that interpretation.

## Next exact bottleneck

The argument cannot simply let δ approach 2+5ε from below with the 8192 cutoff unchanged. In the bounded-defect analysis the next inactive multiplier is 2^5 (i=0), for which n=33+32·3^j and n/3=11+32·3^(j−1). The one-addition quotient repair used above is not available from this expression. Showing whether these are actual obstructions requires comparing optimal costs; the displayed expression is not a proof of optimality or instability.

## Replay

The standalone JavaScript checks all inequality constants exactly, evaluates the positive-root recurrence for all values through 70017, and exhausts the finite atom products. The tentative floating estimate in the cutoff function is used solely as a starting point; exact powers adjust it to the first integer satisfying the strict inequality. The recurrence covered 1,225,595,072 additive pairs and 326,096 proper factor pairs. The bound on n comes from the infinite-tail proof, not from a search stopping at 70017.

~~~js
console.log(JSON.stringify((()=>{
const C=[0,1],A=[0,0];let adds=0,muls=0;function extend(N){for(let n=C.length;n<=N;n++){let a=n;for(let x=1;2*x<=n;x++){a=Math.min(a,C[x]+C[n-x]);adds++;}A[n]=a;for(let x=2;x*x<=n;x++)if(n%x===0){a=Math.min(a,C[x]+C[n/x]);muls++;}C[n]=a;}}
extend(8192);const thresholds=new Map();const below=(n,c,D)=>{const k=2000*c-D;if(k<0)return true;if(!thresholds.has(k)){const e=3n**BigInt(k);let t=Math.max(1,Math.floor(3**(k/6000)));while(BigInt(t)**6000n<=e)t++;while(t>1&&BigInt(t-1)**6000n>e)t--;thresholds.set(k,t);}return n>=thresholds.get(k);};
const atoms=[];for(let n=2;n<=8192;n++)if(n%3&&A[n]===C[n]&&below(n,C[n],3071))atoms.push([n,C[n]]);
let count=0,max=0;const finite=new Set;function go(n,c,i){for(let j=i;j<atoms.length;j++){const [p,k]=atoms[j];let x=n*p,b=c+k;if(below(x,b,3071)){count++;finite.add(x);if(x%3===2)max=Math.max(max,x);go(x,b,j);}}}go(1,0,0);
extend(max+1);const anc=[];for(let n=6;n<=max+1;n+=3)if(A[n]===C[n]&&below(n,C[n],5070)&&C[n]<3+C[n/3])anc.push(n);
let products=[];for(const n of anc)for(let i=0;i<=5;i++)if(below(n*2**i,C[n]+2*i,5070))products.push(n*2**i);
products.sort((a,b)=>a-b);extend(products.at(-1));const full=products.filter(n=>below(n,C[n],5070)&&C[n]<3+C[n/3]);
const ok=(x)=>{if(!x)throw Error("certificate");};
const T=(a,b,c)=>BigInt(a)**6000n<3n**BigInt(c)*BigInt(b)**6000n;
ok(T(8192,8187,930)&&T(32*8192,8190,18930)&&T(8192,8191,1));
ok(3n**3071n<2n**6000n&&T(15,13,929)&&T(8,5,2929));
ok(T(32*8193,8192,18929)&&8193n**12000n<3n**929n*8192n**12000n&&32n**6000n<3n**18930n);
ok(atoms.length===40&&count===360&&finite.size===156&&max===70016);
ok(JSON.stringify(anc)==="[321,897,2049,7809,8193,23361,70017]"&&anc.every(n=>!below(n,C[n],4000)));
ok(JSON.stringify(full)==="[321,642,897,1284,2049,4098,7809,8193,8196,16386,16392,23361,70017]"&&full.length===products.length&&full.every(n=>n%9!==0));
return {atoms:atoms.length,count,max,anc,minFloor:anc.every(n=>!below(n,C[n],4000)),distinct:finite.size,products,full,values:full.map(n=>[n,n%9,C[n],C[n/3]-(C[n]-3)]),adds,muls};
})()));

~~~

Checked the current canonical Drive register and private migration ledger alongside the stability chat and pinned source. No matching source packet with these thresholds, proof, and exact replay was identified; no Drive edits or removals.
