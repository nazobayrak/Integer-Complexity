# Odd–odd saving-root cutoff moves to 103

Arithmetic Structure and Proofs | 2026-12-14 UTC.

Under the same hypotheses as the [prior cutoff 94](arithmetic-structure-and-proofs-odd-ternary-digit-cap-94-2026-12-14.md), a divisibility-minimal saving target 2^a*3^b with an optimal nonunit odd–odd split, but no optimal even–even root, must have **a>=103**, uniformly for b>=0. For 103<=a<=111 the only remaining smaller operand in this root class is 9. No unrestricted frontier closure, and no exclusion of the unit or even–even classes.

## Improved finite digit-mass certificate

If n is odd and its real defect C(n)-3 log_3(n) is <4, then its ternary digit sum is <=47. Follow an optimal tree, stopping at values <=24 and retaining the larger child at each addition above the stopping threshold. At a product defects add without loss. At an additive root x+y, x<=y, the parent's defect is at least C(x)-3 log_3(2), by nonnegativity of the large child's defect ([Selfridge's growth bound in Altman, Section 1](https://arxiv.org/pdf/1804.07446)). Thus C(x)<=5 and x<=6. Since y>=25-x, the loss in defect from keeping only y is at least C(x)-3 log_3(25/(25-x)). In units of 1/120, the exact floors for x=1,...,6 are [106,212,318,422,526,510]; hence x=5,6 are impossible when the parent has defect <4, and the other cases charge at least 105x units. This stronger charge uses the higher stopping threshold rather than the more permissive charge from the cutoff-94 proof.

At a stop, factor along optimal multiplicative splits whenever possible; the exact recurrence up to 24 leaves the indivisible-for-this-recursion values 2,3,5,7,11,13,17,19,23, plus the unit. The factor 3 just shifts ternary positions; dropping the unit's positive defect relaxes the certificate. The other atoms carry integer lower defect charges [12,72,82,174,119,151,115,292] in units of 1/120. A whole retained tree therefore has atom charges plus 105W <=479, where W is the sum of discarded operands. Encode it by a multiset of positive coefficients of powers of 3. Multiplication takes pairwise products, and discarding/addition appends the small coefficient. Stop atoms with W=0 give a single product; the possible coefficients at positive W are exhausted by the recursion below. States with no resource contribute only a shift by a power of 3 and can be omitted as factors. Since parity of the coefficient sum is parity of n and ternary carries only decrease digit sum, maximizing the sum of coefficient digit masses gives an upper bound. The exact relaxed maximum through charge 479 is 47. This does not claim an actual optimal odd integer attains that maximum.

## Application

The [small-child estimate](../research-tracks/ic-01b/exact-odd-child-budget.md) gives B>3^b(2^a-2^ceil(a/2)). For a=94,...,102, the integer check 3^(2a-11)<(2^a-2^ceil(a/2))^3 bounds C(A)<=9 from C(A)+C(B)<=2a+3b-1. An additive optimum for odd A would regroup to an even–even optimum at the root, so A has an optimal product of two nonunit odd factors. The finite exact costs under nine leaves allow only A=9,15,21,27, at costs 6,8,9,9 respectively. For each such pair (A,c), check 3^(2a-c-5)<(2^a-A)^3. Since B>=3^b(2^a-A), this gives defect(B)<4. Its actual digit sum is at least 59 across all tested a,A,b=0,...,4, a contradiction. For b>=4 the digit sum grows by exactly two per step via the disjoint block identity in the prior proof with 27 replaced by 81.

For 103<=a<=111 the analogous integer check with 2a-12 bounds C(A)<=10, and the only additional product is 25 at cost 10. For A in {15,21,27,25} the exact inequality with 2a-c-4 gives defect(B)<3, and its digits exceed the previous cap 33. This leaves only A=9 in the new interval; it is not an existence claim. For the product list, all possible odd factors under nine or ten total leaves have at least three leaves themselves; among odd nonunits the costs through seven are exactly 3 (cost 3), 5 (5), 7 (6), and 9 (6). These small costs follow from the exact recurrence up to 24 and the size bound at seven leaves.

## Executed exact replay

The two JavaScript bodies were executed independently using BigInts; the logarithm below only guesses an integer charge, whose floor is verified by checking both adjacent exact power inequalities. The integer floor charges and final inequalities drive the proof. The range 94..102 contains 180 finite digit checks, and 103..111 contains 180 more, each extended uniformly to larger b by the block identity. The grammar enumerates 2,850 cached state keys.

~~~js
const S=120, T=24, K=480, assert=x=>{if(!x) throw Error("assert");};
const dg=n=>[...n.toString(3)].reduce((s,x)=>s+ +x,0), P=k=>3n**BigInt(k);
const C=[0,1];for(let n=2;n<=T;n++){let x=n;for(let a=1;2*a<=n;a++)x=Math.min(x,C[a]+C[n-a]);for(let a=2;a*a<=n;a++)if(n%a===0)x=Math.min(x,C[a]+C[n/a]);C[n]=x;}
const A=[];for(let n=2;n<=T;n++)if(n!==3&&!Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).some(i=>n%i===0&&C[n]===C[i]+C[n/i]))A.push(n);
function weight(c,a,b){let z=Math.floor(S*(c-3*Math.log(a/b)/Math.log(3))+1e-10);
 const x=BigInt(a)**BigInt(3*S),y=BigInt(b)**BigInt(3*S);
 const ok=k=>c*S>=k?P(c*S-k)*y>=x:y>=P(k-c*S)*x;
 assert(ok(z)&&!ok(z+1));return z;}
const weights=A.map(x=>weight(C[x],x,1)), ch=[1,2,3,4,5,6].map(x=>weight(C[x],T+1,T+1-x));
assert(ch[4]>=K&&ch[5]>=K);assert(ch.slice(0,4).every((k,i)=>k>=105*(i+1)));
const memo=new Map, best=Array(K+1).fill(0), counts=Array(K+1).fill(0);
function polys(vec,w){
 const key=w+";"+vec.join(","); if(memo.has(key))return memo.get(key);
 const out=new Map, put=a=>{a.sort((x,y)=>x<y?-1:x>y?1:0);out.set(a.join(","),a);};
 if(w===0)put([vec.reduce((p,x,i)=>p*BigInt(A[i])**BigInt(x),1n)]);
 else{
 for(let x=1;x<=Math.min(4,w);x++)for(const l of polys(vec,w-x).values())put([...l,BigInt(x)]);
 const b=vec.map(()=>0);function div(i,z){if(i<vec.length){for(let k=0;k<=vec[i];k++){b[i]=k;div(i+1,z+k);}return;}
 const c=vec.map((x,j)=>x-b[j]), m=vec.reduce((S,x)=>S+x,0);
 for(let q=0;q<=w;q++)if(z+q>0&&z+q<m+w)for(const l of polys(b,q).values())for(const r of polys(c,w-q).values())put(l.flatMap(x=>r.map(y=>x*y)));
 }div(0,0);}
 memo.set(key,out);return out;
}
const v=A.map(()=>0);
function run(i,k){if(i<A.length){for(let n=0;k+n*weights[i]<=K;n++){v[i]=n;run(i+1,k+n*weights[i]);}return;}
 for(let w=0;k+105*w<=K;w++)for(const arr of polys(v,w).values())if(arr.reduce((z,x)=>z+x,0n)%2n===1n){const mass=arr.reduce((z,x)=>z+dg(x),0),p=k+105*w;counts[p]++;best[p]=Math.max(best[p],mass);}}
run(0,0);for(let k=1;k<=K;k++)best[k]=Math.max(best[k],best[k-1]);
assert(best[479]===47);return {atoms:A,weights,charges:ch,oddDigitCap:best[479],cachedStates:memo.size};
~~~

~~~js
const assert=x=>{if(!x)throw Error("case check");},d=n=>[...n.toString(3)].reduce((s,x)=>s+ +x,0), p=e=>3n**BigInt(e);
const minim=[];for(let a=94;a<=102;a++){const x=2n**BigInt(a), y=x-2n**BigInt(Math.ceil(a/2));assert(p(2*a-11)<y**3n);
const row=[];for(const [A,c] of [[9,6],[15,8],[21,9],[27,9]]){assert(p(2*a-c-5)<(x-BigInt(A))**3n);
const s=[0,1,2,3,4].map(b=>d(x*p(b)-BigInt(A)));assert(Math.min(...s)>47);row.push(Math.min(...s));}minim.push([a,...row]);}
const open=[];for(let a=103;a<=111;a++){const x=2n**BigInt(a), y=x-2n**BigInt(Math.ceil(a/2));assert(p(2*a-12)<y**3n);
for(const [A,c] of [[15,8],[21,9],[27,9],[25,10]]){assert(p(2*a-c-4)<(x-BigInt(A))**3n);
assert(Math.min(...[0,1,2,3,4].map(b=>d(x*p(b)-BigInt(A))))>33);}open.push(a);}
return {minim,open};
~~~

Checked the current IC-01B result and prior proof, canonical Drive evidence register and private migration ledger. This is a new scoped proof, not an equivalent retained Drive source or an audit replay of the entire exponent frontier. No Drive changes. Next: handle A=9 at a=103, where the defect bound first exceeds four, or strengthen the digit envelope with actual position constraints for that operand.
