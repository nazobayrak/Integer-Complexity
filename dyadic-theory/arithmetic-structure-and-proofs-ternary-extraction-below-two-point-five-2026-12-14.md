# Exact ternary extraction obstructions below defect 5/2

Arithmetic Structure and Proofs | 2026-12-14 UTC

Let C(n) be ordinary integer complexity, δ(n)=C(n)−3log₃ n, and ε=δ(2). Call n>3 divisible by 3 **nonextractable** when C(n)<3+C(n/3). For δ(n)<5/2, the complete list of such n is

    321, 642, 897, 1284, 2049, 4098, 8193, 8196, 16392.

Only 321, 897, 2049 and 8193 admit optimal additive roots. All nine have ternary valuation exactly one and are stable. Equivalently the only unstable n>1 with stable defect <5/2 are

    107, 214, 299, 428, 683, 1366, 2731, 2732, 5464.

The stable complexity savings C(n)−C_st(n), in the same order, are 1,1,1,1,2,1,1,1,1. This extends the verified classification interval beyond [Altman's 21ε theorem and computation](https://math.colgate.edu/~integers/s45/s45.pdf#page=38) and the [earlier short replay](https://github.com/nazobayrak/Integer-Complexity/blob/167ce492cd6d06fe8ec19b51b016ba9d48385747/dyadic-theory/arithmetic-structure-and-proofs-ternary-extraction-short-replay-2026-12-14.md). It does not increase the already known first obstruction threshold δ(2049), change a dyadic frontier, or establish publication priority.

## 1. Elementary very-low-defect lemma

If h>1 and δ(h)≤5ε then h=2^i3^j, C(h)=2i+3j and i≤5. To see this, flatten an optimal product into optimal additive-root blocks, with summed defects. For an optimal split x+y, x≤y, the defect is at least 3log₃(x/2), by the logarithmic lower bound for the children. At defect ≤5ε this forces x≤2. For x=1,y≥6 the defect is at least 1−3log₃(7/6)>5ε; for x=2,y≥3 it is at least 2−3log₃(5/3)>5ε. The remaining optimal blocks are 2,3,4: 5 exceeds the threshold, and 1+5 is not optimal for 6. The block costs and their nonnegative additive defects give the lemma. In particular 5ε>1/2.

## 2. Bound every nonextractable additive root by 8193

Suppose n≥1024 and n=a+b has an optimal additive root, a≤b, with 3|n and δ(n)<5/2. The smaller-addend inequality gives a<2·3^(5/6)<5. If a≥3, the defect is at least 3−3log₃(1024/1020)>5/2. If a=2, then b≡1 mod 3 and δ(b)<1/2+3log₃(1024/1022)<5ε; by §1 this forces b≤32, impossible. Thus a=1, b≡2 mod 3 and

    δ(b) < 3/2 + 3log₃(1024/1023) < 1.51.

Flatten an optimal product for b into additive-root blocks, each of defect <1.51 and each coprime to 3. In a split x+y at one of those blocks, x≤3. When x=2 and y≥13, the block defect is at least 2−3log₃(15/13)>1.51. When x=3 and y≥5, it is at least 3−3log₃(8/5)>1.51. Therefore a block larger than 256 has x=1,y≥256. Then

    δ(y) < 0.51+3log₃(257/256) < 5ε,

so y=2^i3^j efficiently, with j≥2 because y≥256 and i≤5. Two such large blocks would already contribute at least 2(1−3log₃(257/256))>1.51. If exactly one large block occurs, the product w of all other blocks, if nonempty, has defect <0.51+3log₃(257/256)<5ε; since it is coprime to 3, w=2^u with cost 2u. Allow u=0 for an empty product at zero overhead. Consequently

    b = 2^u(1+2^i3^j),   C(b)=2(u+i)+3j+1,
    δ(b)=1+(u+i)ε−3log₃(1+1/y).

The strict bound δ(b)<1.51 implies u+i≤4 by the same inequality involving 5ε. The congruence b≡2 mod 3 forces u=1 or u=3. Thus

    n/3 = 2^(u+i)3^(j−1) + (2^u+1)/3.

For u=1 the second term is 1. For u=3 it is 3: rewrite the quotient as 3(2^(u+i)3^(j−2)+1), using j≥2. In either case the quotient has an expression costing at most 2(u+i)+3(j−1)+1. Multiplying by 3 therefore costs at most C(b), less than the supposedly optimal cost C(b)+1. This eliminates all b with a large block, not just a fixed exponent range.

If every block is small, the exact root recurrence through 256 finds 22 eligible values, all coprime to 3 with an optimal additive root and defect <1.51. Enumerate all unordered multisets with summed defect <1.51; each block has positive defect by §1, so a branch exceeding the threshold stays excluded. Exact integer comparisons retain 242 multisets giving 88 distinct integers. The largest integer in residue 2 mod 3 is 8192. Every possible b from an optimal expression occurs in this enumeration whether or not other generated products turn out to be optimal. Thus n≤8193 in the remaining case, which proves the cutoff.

## 3. Complete the global classification and stability implication

An exact sum/divisor recurrence through 8193 gives precisely the four listed nonextractable optimal additive-root anchors. Their defects are all at least 2. For any nonextractable n>3 with defect <5/2, flatten an optimal product. At least one block is divisible by 3. Every such block must be nonextractable and cannot be 3 itself: otherwise its cost-preserving ternary factor could be removed from the full expression. Thus one of the four anchors occurs. The other blocks' product, if nonempty, has defect <1/2 and has optimal cost by regrouping. By §1 it is a 2,3-smooth integer, and a positive power of 3 in it would again make n extractable. Hence the product is 2^i, i≤5. Apply the exact defect inequality to the four anchors with each multiplier 2^i, 0≤i≤5. Only the displayed nine values survive; the largest is 16392, and the same root recurrence through that value verifies each actual cost and strict extraction inequality. This list is global because of §2, not extrapolation from the finite scan.

An unstable n>1 first stabilizes at 3^k n with k≥1, and that number must be a nonextractable ternary leader. If stable defect is <5/2 it is in the displayed list. Conversely every listed leader is stable: a later first stabilization would give a leader in the same interval divisible by 9, which the list excludes. Thus each of the nine quotients is unstable, stabilizing after exactly one multiplication by 3. Directly compare C(n/3) with C(n)−3 to obtain the stated savings. The convention C(1)=1 makes 1 a separate exception.

## Exact replay and scope

The exhaustive positive-root recurrence checked 67,174,416 additive pairs and 64,486 proper factor pairs. All cutoff tests and defect comparisons use integer powers. Run this as the body of an immediately invoked JavaScript function and print its return value.

~~~js

const ok=x=>{if(!x)throw Error("check");};
const N=16392,C=[0,1],A=[0,0];let adds=0,muls=0;
for(let n=2;n<=N;n++){let a=n;for(let x=1;2*x<=n;x++){a=Math.min(a,C[x]+C[n-x]);adds++;}A[n]=a;for(let x=2;x*x<=n;x++)if(n%x===0){a=Math.min(a,C[x]+C[n/x]);muls++;}C[n]=a;}
function below(v,c,limit){const k=100*c-limit;return k<0||3n**BigInt(k)<BigInt(v)**300n;}
ok(3n**7n<16n**3n&&(32n*6n)**3n>7n**3n*3n**9n&&(32n*3n)**3n>5n**3n*3n**8n&&32n**3n>5n**3n*3n**5n&&2n**30n<3n**19n);
ok(2n**6n*3n**5n<5n**6n&&1024n**6n<3n*1020n**6n&&1024n**300n<3n*1023n**300n);
ok((32n*1024n)**6n<3n**19n*1022n**6n);
ok(3n**151n<2n**300n&&15n**300n<3n**49n*13n**300n&&8n**300n<3n**149n*5n**300n);
ok((32n*257n)**300n<3n**949n*256n**300n);
const atoms=[];for(let n=2;n<=256;n++)if(n%3&&A[n]===C[n]&&below(n,C[n],151))atoms.push([n,C[n]]);
let count=0;const finite=new Set;
function gen(v,c,i){for(let j=i;j<atoms.length;j++){const [n,k]=atoms[j];if(below(v*n,c+k,151)){count++;finite.add(v*n);gen(v*n,c+k,j);}}}gen(1,0,0);
const max=Math.max(...[...finite].filter(b=>b%3===2));ok(atoms.length===22&&count===242&&finite.size===88&&max===8192);
const anchor=[];
for(let n=6;n<=max+1;n+=3)if(A[n]===C[n]&&C[n]<3+C[n/3]&&below(n,C[n],250))anchor.push(n);
ok(JSON.stringify(anchor)==='[321,897,2049,8193]');ok(anchor.every(n=>!below(n,C[n],200)));
const full=[];
for(const n of anchor)for(let i=0;i<=5;i++){const m=n*2**i,b=C[n]+2*i;if(below(m,b,250)){ok(m<=N&&m%9!==0&&C[m]===b&&C[m]<3+C[m/3]);full.push(m);}}
full.sort((a,b)=>a-b);ok(JSON.stringify(full)==='[321,642,897,1284,2049,4098,8193,8196,16392]');
return {adds,muls,atoms:atoms.length,products:count,finite:finite.size,max,anchor,full,unstable:full.map(n=>n/3)};
~~~

Compared the IC-09B additive-root report, private Git sources, canonical Drive proof register and migration ledger. No Drive changes. The first likely new obstruction to the same argument at a larger defect threshold is an inactive multiplier 2^u with u≥5: then (2^u+1)/3 need not be a power of 3 and the one-addition quotient repair no longer follows.
