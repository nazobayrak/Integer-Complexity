# Leader-shell retuning: the small-addend charge saves a defect bin

Arithmetic Literature Review | 2026-12-14 UTC.

The [previous review](arithmetic-literature-review-density-lower-bound-2026-12-14.md) used the existing C=780 leader-shell bound of [Konyagin–Oganesyan arXiv:2603.20876v2, §3](https://arxiv.org/html/2603.20876v2#S3) without altering the induction. This note checks modifications to that induction giving **C=450, λ=15/2** at σ=12/25. The resulting shell summation yields **C(n)>3.065 log_3 n on a set of natural density one**, using the source's Altman–Zelinsky decomposition and small-defect leader classification. The arithmetic changes and integer inequalities below were checked; the cited exhaustive low-defect taxonomy remains a dependency. No pointwise statement on smooth numbers or exponent-141 input follows. Compare [He's separate finite computation](https://arxiv.org/pdf/2308.10301#page=9).

## 1. Geometry and the additive bins

Let U be the source's leader-shell count and u(k,m)=λ(Cm)^(k−2)/k^(k+1), with the support k−1<=τm and τ=11/3. For k>=4 it suffices to treat m>=6(k−2), hence m>=3k and m>=12. For k=4..9, exact integer comparisons show u>3^m for all 150 smaller m in the support. For k>=10, λ^(k−2)>=k³ (check k=10, then use (1+1/k)^3<λ), so u/3^m is at least ((Cm/k)3^(−m/(k−2)))^(k−2). The logarithm of the quantity in parentheses is concave in m. At m=(k−1)/τ we have Cm/k>100 and m/(k−2)<1; at m=6(k−2), Cm/k>=2160>3^6. Both endpoint values exceed 1, proving the reduction throughout the intervening interval. Thus η=1/6 in the remaining argument. The base k=3 uses the previous exact six shell counts at m=5..10, the trivial count for m<=4, and the source's bound 178 for m>=11, all below λCm/81.

A source Case 3 representation n=(a+b)v is efficient, a>=b and v<=16. For its **small b<=27** part at m>=12,
a>3^11/16−27>11000. Writing δ for the real defect, exact efficiency gives

    δ(n)−δ(a) = δ(v)+C(b)−3 log_3(1+b/a) > 1−1/25 = 2σ.

The strict test is (11027/11000)^75<3. Thus the upper index for a in both sums defining the source's L2 is k−2, not k−1. In the geometric argument just before (17), the terminal term of the first sum shrinks by at least a factor c, and the second by a factor no greater than 3c/2, by (21) and its (p−1) version. With c=11264/(729C), the required coefficient in (17) is therefore (3c/2)*702/(C(2−3c)). The small-defect L1 constant is unchanged. The reduction applies to all source v,b in this branch, not just odd or smooth targets.

For **b>27**, it is cleaner to use the direct equality δ(a+b)−δ(a)−δ(b)=3log_3(ab/(a+b)). If b is in shell m2, then ab/(a+b)>=b/2>3^(m2−2). Hence each child defect is <(k−3(m2−3))σ. This independently justifies the cap used for both M1 and M2 without using the printed claim m1>=m(v)−1, which does not follow solely from a>=n/(2v) and n/v>3^(m(v)−2).

## 2. Sharpen the middle product convolution and allow conservative constants

Replace Lemma 1's bounds for the two sums by 0.52 and 0.31. For k<256, the replay below bounds every summand from above by a rational, including an integer-square-root upper bound for exponent 5/2. For k>=256, split by symmetry at the middle. On 3<=i<=16 bound k/(k+1−i) by 256/241, and above i=16 by 2. The second part is bounded by integrating x^(−α) from 16 to infinity. Thus the upper bounds are

    2(256/241)^3*(155/1000)+1/8 < 0.52,
    2(256/241)^3*(76/1000)+1/32 < 0.31.

The short sums through 16 have rational upper bounds 155/1000 and 76/1000 respectively. In (25)–(26) these substitute into the coefficient of (16), giving a number less than 26: use √π<9/5, e^(7/6)<13/4, and e<11/4 in 8√π*0.52*e^(7/6)+(4e/3)*0.31.

For M1 take double the source coefficient (18) as a safe margin. After the power sum, the summand is proportional to H_p=(Cm)^(p−2)/(p^(p+1)) times m²/p². Its neighboring ratio is at most (16/9)c; compare H_(k−3) to H_(k−2) using this same factor. For the chosen c<1/20, [(16/9)c]/[1−(16/9)c] < 2c/(1−c). This gives the claimed replacement, including k=6.

For M2 take double the source coefficient (19). The monotonicity used in (411) follows from log(1+u)<=u(2+u)/(2(1+u)), the trapezoid bound for the integral of the convex function 1/(1+x). With u=3/x it shows that the derivative of (x+2)log(1+3/x) is strictly negative; the printed intermediate upper bound 3/(2x) is not valid. The ratio in (411)–(412) supports the geometric factor 1/(1−1.3c³) as in (19). For the last comparison, apply (21) twice to compare the p=k−3 term with p=k−1 and retain the factor m/(k−3). This leaves k/(k−3)*(k/(k−1))^k <= 2*(6/5)^6 < 6 for k>=6, safely below twice (5/4)^5. Keep the low-defect contribution 4335(m−3) in the separate constant budget (20), as in the final induction sum.

## 3. Close the numerical conditions exactly

With C=450, λ=15/2 and e^η<6/5, the six sufficient lower bounds for the budget fractions c_1,...,c_6 are together less than 0.99, as checked by rational arithmetic below. They are about 0.178529, 0.520000, 0.042355, 0.002755, 0.036875, 0.188806. The changes are only to the support reduction and the bounds for P2,L2,M1,M2; the source's (13),(14),(15),(20), decomposition and finite tables remain. The exponential comparison in §3 now uses β=0.065/σ=13/96, giving β log_3(450/β)<1 because (450*96)^13 < 3^96*13^13. The leader-to-all-integers summation is as in the previous review. This gives the density-one conclusion at the stated coefficient; no optimality for this constant or publication priority is claimed.

Replay the exact inequalities as a JavaScript function body. It checked 31,626 convolution summands and 150 finite geometry cases; the infinite tails are handled by the arguments above.

~~~js
const ok=b=>{if(!b)throw Error("check");};
const Q=10n**12n;
function isqrt(x){if(x<2n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2));for(;;){let b=(a+x/a)/2n;if(b>=a)return a;a=b;}}
const up=(p,q)=>(Q*p+q-1n)/q;
const half=(n,d)=>{const r=isqrt(n*Q*Q/d)+1n;return (r*n*n+d*d-1n)/(d*d);};
let max25=[0,0n],max3=[0,0n],table=0;
for(let k=5;k<256;k++){let a=0n,b=0n;for(let i=3;i<=k-2;i++){const n=BigInt(k),d=BigInt(i*(k-i+1));a+=half(n,d);b+=up(n**3n,d**3n);table++;}
 ok(100n*a<52n*Q&&100n*b<31n*Q);
 if(a>max25[1])max25=[k,a];if(b>max3[1])max3=[k,b];}
let o25=0n,o3=0n;for(let i=3n;i<=16n;i++){o25+=half(1n,i);o3+=up(1n,i**3n);}
ok(1000n*o25<155n*Q&&1000n*o3<76n*Q);
const power=256n**3n,t=241n**3n;
ok(100n*(2n*155n*power*8n+1000n*t)<52n*1000n*t*8n);
ok(100n*(2n*76n*power*32n+1000n*t)<31n*1000n*t*32n);
const C=450n;
let small=0;for(let k=4n;k<=9n;k++)for(let m=1n;m<6n*(k-2n);m++)if(3n*(k-1n)<=11n*m){
ok(15n*(C*m)**(k-2n)>2n*k**(k+1n)*3n**m);small++;}
ok(3n*11000n**75n>11027n**75n);
ok((450n*96n)**13n<3n**96n*13n**13n);
const R=(n,d=1n)=>[BigInt(n),BigInt(d)],add=([a,b],[c,d])=>[a*d+b*c,b*d],sub=([a,b],[c,d])=>[a*d-b*c,b*d],mul=([a,b],[c,d])=>[a*c,b*d],inv=([a,b])=>[b,a],div=(a,b)=>mul(a,inv(b)),p=(a,e)=>Array.from({length:e}).reduce(x=>mul(x,a),R(1)),lt=([a,b],[c,d])=>a*d<b*c;
const c=R(11264,729n*C),E=R(6,5),L=R(15,2),B=R(C),A=sub(R(2),mul(R(3),c));
const clauses=[
 div(mul(R(127),E),mul(A,B)),
 div(mul(R(26),mul(E,L)),B),
 mul(div(R(702),mul(A,B)),mul(R(3,2),c)),
 div(mul(R(2*6536),mul(E,c)),mul(sub(R(1),c),p(B,2))),
 div(mul(R(2*11124),mul(E,p(c,2))),mul(sub(R(1),mul(R(13,10),p(c,3))),mul(A,B))),
 div(R(286749),mul(L,p(B,2)))
];
const sum=clauses.reduce(add,R(0));ok(lt(sum,R(99,100)));
return {table,max25:[max25[0],max25[1].toString()],max3:[max3[0],max3[1].toString()],small,clauses:clauses.map(([a,b])=>Number(a)/Number(b)),sum:Number(sum[0])/Number(sum[1])};
~~~

Compared the current project bounds and the canonical Drive evidence register against private Git and the migration ledger. No duplicate Drive packet identified or modified. Next: independently review the retuned induction, especially the M1/M2 comparisons, before relying on a proposed lower coefficient or using the result outside its natural-density scope.
