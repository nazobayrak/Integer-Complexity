# Periodic residue frequencies in high integer-complexity shells

Fix a modulus m≥2 and a strict cutoff θ>3/5. Let H be the numbers of literal-one complexity at most b=3K+s and strictly above θ E(b). The [exact leading-shell classification](https://github.com/nazobayrak/Integer-Complexity/blob/43a4beeac2f957c6eb4b0f1aed588e9fcde04885/integer-complexity/linear-growth-shell-leading-coefficients/README.md) determines the total linear coefficient. Retaining the residue information yields the following periodic linear coefficients for individual congruence classes.

## Periodic coefficient formula

Write m=3^α q with (q,3)=1, and p=ord_q(3), taking p=1 for q=1. In the leading-shell grammar, all but O_θ(1) integers in H come from disjoint families
```
N=W+f·3^r,   W=c·3^t,   f|c,   0≤r≤t−2,
```
where t=K, K−1 or K−2 according to the exact leading value W. Use only the admitted leading values in that packet; in particular equality W=θ E(b) is admitted. The right cutoff ensures global disjointness, and the omitted finite profiles and last two r values account for the bounded remainder.

For K sufficiently large, the W residues depend only on K modulo p: mod 3^α they vanish, and mod q they are periodic. Likewise once r≥α, the residues of f·3^r repeat in periods of length p (they can have a shorter period for nonunit f). For a fixed residue u, define
```
L_s,K(u) = sum over admitted (c,t), f|c of
            #{0≤j<p : (W+f·3^(α+j)) mod m = u}.
```
Then the number of shell values in residue u is
```
(K/p) L_s,K(u) + O_{θ,m}(1).
```
The proof counts the preperiod r<α separately, at cost O_m(1), then counts full periods and one remainder in α≤r≤t−2. No values are overcounted when different families have the same residue. Summing this formula recovers the scalar slopes. It gives an exact periodized leading coefficient, not an exact membership test.

For example, at θ=2/3 and m=8 in budget class s=0, even K has positive slope only in residues 0,1,4,7, and odd K only in 0,3,4,5; each displayed slope is 1/2. A zero slope does **not** imply emptiness. Modulo 9, in class s=1 the leading density is concentrated at zero, while 3^K+1 is an explicit strict-shell witness at residue 1 for every K≥2, using the preperiod correction r=0. Thus dropping all zero-frequency residues in an exact solver would be unsound. Outside them the formula is a count of growth families, not a new complexity exclusion for any dyadic value.

## Exact control

    node replay.js | cmp - results.json

The replay compares a closed period count (including the short prefix) against all explicit family values and checks their membership in exact root-DP shell sets. It covers 232,780 matched threshold, budget and residue cells over five thresholds, six moduli, and budgets up to 232. The stored examples tabulate the numerators L_s,K modulo representative small moduli, with denominator p. The finite maximum remainders and zero-slope occupancies are measurements only. Any search application needing an exact zero must verify the bounded profiles and preperiod separately; no new dyadic endpoint or formula cost is certified.
