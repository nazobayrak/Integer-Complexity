# Exact eventual costs on the first infinite ternary-extraction family

Swarm Git synthesis, 2026-12-14 UTC. This extends the [ordinary IC-S15 quotient proof](https://github.com/nazobayrak/Integer-Complexity/blob/422613ad37034fa9ee32ff7b5f2220b4379d13d9/research-tracks/ic-s15/eventual-quotient-exclusion.md) using [Altman, Theorem 4.9 and Definition 2.10](https://arxiv.org/pdf/1603.06122#page=29).

For all sufficiently large j, set N_j=33+32·3^j and Q_j=N_j/3=11+32·3^(j−1). Then

- C(Q_j)=3j+10;
- C(3^r N_j)=3(r+j)+12 for every r≥0;
- C_st(Q_j)=3j+9, and it first stabilizes after one multiplication by 3.

In particular these are genuine stable N_j with v_3(N_j)=1 and nonextractable 3; their defect approaches 2+5δ(2) from below. No explicit onset is asserted.

## Quotient

The S15 eventual lower bound uses the finite efficient cover with s=2+5δ(2)<3 and hence degree ≤2. Definition 2.10 ensures exact costs C(f)+3∑u_i for the leaders counted here. The quadratic shape Axy+Bx+Cy+D having A,D>0 and B+C>0 follows by the recursive construction: up to positive scalar multiplication it is a product of two allowed degree-one polynomials or a degree-one expression times a variable plus a positive constant. In S15's two-growing-variables argument the leading-term comparison is made *after* subtracting the forced constant 11, so 3^(u+v)≤32·3^t is valid. Its one-growing-variable proof uses the constructive constant budget (the cost label), not a bare equality of polynomial values. Exact powers certify the slope cost: for 1≤a≤5, 3^(2a−1)<2^(3a)≤3^(2a), so C(2^a3^b)=2a+3b by the growth bound and construction; pure powers of 3 are immediate, omitting factors of 1. This checks the inputs and endpoints of the S15 argument.

The matching upper bound, not present in S15, is the read-once identity
`2*(4*(4*x+1)+1)+1 = 32*x+11`.
The multipliers cost 2+4+4=10 and the three adds cost 3. Set x=3^(j−1), so the total is 3(j−1)+13=3j+10.

## Uniform stability of N_j

The expression `1+32*(1+3^j)` costs 3j+12. Suppose that for arbitrarily large j there exists r≥0 with C(3^r N_j)≤3(r+j)+11. Its defect is strictly below s'=11−15 log_3 2=1+5δ(2)<2. The same finite cover, now of degree at most one, efficiently represents every such number after augmenting by a power of three: by deleting efficient powers of 3 one reaches a leader of unchanged defect. Thus on a subsequence one fixed polynomial F and its cost label c give either 3^r N_j=3^e F or 3^r N_j=3^e(A3^u+B), with A,B>0. The constant case cannot grow in prime-to-three part, which equals Q_j (because v_3(N_j)=1 for j≥2). For the same reason a bounded u along an infinite subsequence is impossible. Pass to u→∞.

Write d=v_3(B). For sufficiently large u, v_3(A3^u+B)=d, so e=r+1−d and h=r−e=d−1 is fixed with h≥−1. Therefore
`A3^u+B=32·3^(j+h)+33·3^h`.
Both growing powers are eventually divisible by arbitrarily large powers of 3, and 33·3^h is integral even when h=−1. This forces B=33·3^h and A=32·3^k with k=j+h−u≥0 (integrality and 3∤32). The efficient budget gives c≤3(r+j)+11−3e−3u=3k+11.

In a read-once linear expression all root-path multipliers multiply to A; each is 2^a3^b with a≤5 and costs exactly 2a+3b, so together they already cost at least 10+3k. At most one additive unit is left. It gives a constant term that is a suffix product of these multipliers, hence smooth at 2 and 3. Zero additive gates give constant zero. Neither case equals B=33·3^h, which has prime factor 11. Contradiction. The quantifiers rule out savings for every r≥0 simultaneously beyond a single j threshold.

Since N_j=3Q_j, these formulas imply the exact stable complexity and first stabilization exponent. The defect of N_j is 12−3log_3(32+33·3^(−j)), tending up to 2+5δ(2). This does not assert the global classification one bin further, or a priority claim.

## Bounded sanity check

In addition to the algebra above, verify the quotient identity and costs for arbitrary BigInt powers, and the slope ceilings by the exact inequalities just given. These checks are not a replacement for the finite-cover proof. The next question is an effective uniform onset, preferably first in the degree-one stability argument; computing the full degree-two cover would also make the quotient threshold effective. No Drive or shared-index edits.
