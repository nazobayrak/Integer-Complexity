# S69 continuation — exact multiplicity split and independent digit-charge route

Sources read from private main: research-tracks/ic-s69/README.md (commit 9d7506602294186d77c7d2d03c613dcea45b2553), integer-complexity/sharp-dyadic-width-ternary-windows/README.md, arithmetic-trees/residue-conditioned-vertex-envelope/README.md, and integer-complexity/near-ternary-power-windows/README.md at 61085e81f111cb7c2dd47034236f7f0437948c9f. Repository searches for valuation, primitive divisor, Wieferich and logarithmic defect returned no matches, which is not proof of novelty. Public abc source reopened at https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/build/main.tex; no new claim about its proof. Bang–Zsigmondy reference: https://mathworld.wolfram.com/ZsigmondyTheorem.html.

## 1. Exact decomposition of excess multiplicity

Let M=3^k-2^k, k>=1. For every prime p>=5 let d_p=ord_p(3/2), a_p=v_p(3^d_p-2^d_p). Since d_p divides p-1 it is prime to p. If d_p does not divide k then v_p(M)=0. Otherwise odd-prime LTE gives v_p(M)=a_p+v_p(k). In particular v_p(M)>=v_p(k) for every p|M.

Consequently the following identity is exact, including k=1 (empty products):
M/rad(M) = gcd(M,k) * product_{p>=5 : d_p|k, a_p>=2} p^(a_p-1).
Indeed both sides have identical p-adic valuations. Write W_k for the product. By another application of LTE, a_p=v_p(3^(p-1)-2^(p-1)); hence W_k is supported exactly on the rational-base 3/2 Wieferich primes whose order divides k. The ordinary exponent contribution gcd(M,k) is <=k.

For any fixed finite prime set S, the product of p^(v_p(M)-1) over p in S dividing M is at most k*product_{p in S}p^(a_p-1), so no fixed finite set of modular valuation probes can certify excess multiplicity linear in k asymptotically. The constant may depend on S. This does NOT rule out finite exclusions or adaptive prime sets, or bounds arising from formula structure beyond valuations. The residue-conditioned envelope remains a valid independent exact finite filter; its passing phase state does not imply a radical bound.

If W_k=1, then rad(M)>=M/k unconditionally. More generally, a uniform radical saving rad(M)<=A*3^(theta*k) with theta<1 would force W_k >= (1-(2/3)^k)*3^((1-theta)*k)/(Ak). Hence the abc bridge of S69 requires exponentially large exceptional contribution, not merely many ordinary prime congruences. Conversely conditional abc gives W_k <= 6*M/(gcd(M,k)*3^(k/(1+eps))) above its preprint threshold. No new complexity exclusion follows.

## 2. Exact bounded replay

The code below was executed in session: 33,200 prime/exponent checks (166 primes 5..1000, k=1..200); zero mismatches. Only exceptional prime in this range: (p,d,a)=(23,11,2). For k=200, the primes in range dividing M with (p,d,a,v) are (5,2,1,3),(11,10,1,1),(13,4,1,1),(41,40,1,1),(97,8,1,1),(101,25,1,1),(211,5,1,1),(281,40,1,1). gcd(M_200,200)=25 since M is odd and d_5=2. No claim of full factorization or W_200=1.
```js
const primes=[];for(let p=5;p<=1000;p++)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(d=>p%d))primes.push(p);
const val=(n,p)=>{let a=0;while(n%p===0n){n/=p;a++}return a};
let checks=0,exceptional=[],target=[];
for(const p of primes){let P=BigInt(p),a=3n,b=2n,d=1;while((a-b)%P){a=a*3n%P;b=b*2n%P;d++}const e=val(3n**BigInt(d)-2n**BigInt(d),P);if(e>1)exceptional.push([p,d,e]);for(let k=1;k<=200;k++){const n=3n**BigInt(k)-2n**BigInt(k);let v=val(n,P);let expected=k%d?0:e+val(BigInt(k),P);if(v!==expected)throw Error("mismatch");checks++;if(k===200&&v)target.push([p,d,e,v]);}}
console.log({checks,exceptional,target});
```

## 3. Independent unconditional asymptotic bound from existing digit charges

The pinned cutoff-45 window proof suggests an asymptotic strengthening without abc or any prime factorization. For every fixed integer cutoff L>=4 define q=1-3log_3(1+1/L)>0. Compress maximal subtrees with value <=L into atoms. All subexpressions of an optimal expression are optimal. Powers of three have zero defect and can be treated as pure ternary atoms; every other atom of value >=2 has positive defect because equality C(n)=3log_3 n forces n to be a power of 3 (integer equality n^3=3^C). Let K=max log_3(a)/delta(a) over nonternary nonunit atom values 2<=a<=L; finite and positive. Units are handled as residual unit additions, not charged separately. For n>L, residual additions have output s>L. Unit addition has charge at least q. For nonunit addition x+y=s, xy>=2(s-2), so charge 3log_3(xy/s)>=3log_3(2(L-1)/(L+1))>=q for L>=4; the last inequality is equivalent to [2(L-1)/L]^3>=3. Multiplication adds defect; unit addition charge accounts for its literal one; nonunit addition charge is additive relative to both children. Hence A<=D/q and total nonternary atom log_3 mass <=KD when delta(n)=D.

Expand the residual tree into <=2^A monomials (induction on + and times). Each monomial uses a submultiset of atom occurrences; its coefficient after removing pure ternary powers has log_3 <=KD. Its ternary digit sum is <=2(KD+1); multiplication by 3^e preserves digit sum and adding/carrying cannot increase the sum beyond the sum of the input digit sums. Therefore
s_3(n) <= 2^(D/q)*2(KD+1).
This extends the numerical window method symbolically, not a replacement for sharper finite tables.

For M_k the existing complement proof gives s_3(M_k)>=8k/11-2, via 2^11<3^7. Thus D/q+log_2(2(KD+1))>=log_2(8k/11-2) for sufficiently large k. On any subsequence with D/log_2 k bounded, the second term is O(log log k); on unbounded subsequences no smaller liminf can arise. So liminf D/log_2 k>=q for each fixed L. Taking the supremum over fixed L (q tends to 1) proves
liminf_{k->infty} (C(M_k)-3k)/log_2 k >= 1.
The correction from D to C(M_k)-3k is 3log_3(1-(2/3)^k), tending to zero. No uniformity in L or explicit large-k threshold inferred from this limiting argument. No novelty claim relative to the wider literature or unindexed repository, and no new finite 608/609 or dyadic endpoint. This independent unconditional digit route is stronger for bounded-excess asymptotics than the presently blocked abc transfer.

## Scope
Only S69 lane modified; earlier README retained. No Codex, Drive, shared index, or external communication. The cutoff normalization argument was audited symbolically here; inherited numerical window replay not rerun. 
