# Additive augmentation filtration and nonlinear positive pruning

Research continuation, 2026-12-13. Builds on the earlier central-gap and mixed-derivative notes, not a literature-priority claim. The pure dyadic conjecture remains open. New contributions are a common filtered parity algebra for addition and fixed-valuation multiplication, a sign-nilpotence improvement at product nodes, an exact endpoint isolation recursion, and a linear-tree-traversal sufficient certificate stronger than the previous carrier mass on the tested displays.

## 1. Parity distributions and endpoint isolation

For a finite set S of nonnegative integers and a distinguished endpoint e in S, use finite F_2 distributions mu supported on S with coefficient mu(e)=1. Write

    P_mu(X) = sum_n mu(n)(1+X)^n in F_2[X],
    o(mu) = ord_X P_mu,
    I(S,e) = max_{mu(e)=1} o(mu).

The zero distribution has order infinity. Nonzero distributions on distinct integers have nonzero P_mu because the polynomials (1+X)^n are independent. The maximum is finite. The j-th coefficient is sum mu(n) binom(n,j) mod 2. Thus by finite-dimensional linear duality, I(S,e) is also the minimum k such that a linear combination of the functions binom(n,j) mod 2, j<=k, is 1 at e and 0 on S\{e}. Lucas identifies this with Boolean polynomial degree when bit j is assigned weight 2^j. This is the least index where the endpoint evaluation row is independent of the other rows, so it is exactly the maximal vanishing order, not an offset by one.

For M=2^m, o(mu)>=M iff the parity sums in each residue class mod M vanish: reduce P_mu modulo X^M, where (1+X)^M=1, and use the independent basis (1+X)^r, 0<=r<M. Therefore

    I(S,e)>=M iff some other n in S is congruent to e modulo M.

Necessity follows from cancellation of the distinguished coefficient; sufficiency uses the distribution supported on {e,n}. For S=P^+(T), the positive arbitrary pruning values, and e=V(T)=2^a, I>=2^(a-1) iff a positive half pruning exists. Earlier work established that every reduced least dyadic counterexample must have no such pruning (a one-leaf deletion to a half can be converted into a complete-cut pruning deleting at least two marked leaves). This exact test is another representation of half detection, not a proof that every tree has a half.

## 2. Exact high-bit recursion and multiplicity

Let H=2^h be the highest bit place of max S, for |S|>1. Put A={n in S:n<H}, B={n-H:n in S:n>=H}, f=e mod H. Then

    I(S,e) = I(A union B,f)                    if f is not in A intersection B;
             H + I(A intersection B,f)         otherwise.

Singleton index is zero. Proof: a Boolean polynomial of weighted degree <H ignores the top bit. If the endpoint has no paired top-bit counterpart, it is possible to isolate it using just lower bits, with the first formula. Otherwise a separating polynomial must have form g(low)+b_h h(low). On paired residues, h must isolate f, requiring least degree I(A intersection B,f). Every such h can be completed by choosing g arbitrarily on the other low residues to meet the desired values; g has weighted degree <=H-1. This proves exactness. The recursion can be implemented by sparse sets; O(|S| log(max S+1)) elementary set operations (expected hash-table cost), excluding generation of S itself.

A related count: for any m, the number of n in S congruent to e modulo 2^m is at least 2^popcount(floor(I(S,e)/2^m)). At each recursion step above bit m-1, an intersection step doubles the guaranteed count in the surviving residue set, while a union step does not decrease it. Induction proves the statement. It bounds multiplicity of attainable values, not distinct expression masks.

## 3. Two products on parity distributions

Define additive and multiplicative convolutions over F_2 by pushing pairs forward under + and multiplication, respectively. Additive convolution satisfies P_(mu*+nu)=P_mu P_nu, hence orders add. Scaling support by c=2^e u with u odd multiplies order by 2^e, since X is replaced by (1+X)^c-1 of order 2^e.

**Odd multiplication law.** If mu and nu are supported on positive odd integers, then

    o(mu *times nu) >= o(mu)+o(nu).

There is an additional +2 whenever both orders are 2 modulo 4, and +4 for the square of a single distribution of order 2 modulo 4 (relative to 2 o(mu)). These statements include a zero output with infinite order.

Proof: first work on odd residues modulo any 2^m, m>=3, with additive order computed in F_2[X]/(X^(2^m)), zero having infinite order. For the stated positive-integer convolution choose 2^m larger than all input and product support values so reduction is injective and preserves the orders. The odd units are uniquely (-1)^s 5^t, s in F_2, t modulo 2^(m-2). Their multiplicative group ring over F_2 is F_2[z,y]/(z^2,y^(2^(m-2))), with z=[-1]-1, y=[5]-1. Assign weights 2 to z and 4 to y. We claim that additive order of mu equals the minimum weighted degree of a nonzero coefficient in this ring. Indeed the coefficient of z^epsilon y^j is sum mu(u) binom(s,epsilon) binom(t,j). Write q=(u-1)/2. The bits of q are a triangular invertible function of s,t_0,t_1,...: q_0=s and q_i=t_(i-1)+a function of lower bits for i>=1. This follows from 5^(2^j)=1+2^(j+2) mod 2^(j+3). In either direction, substitution preserves the Boolean degree filtration with weights 1,2,4,..., since a polynomial in strictly lower bits has weighted degree <=2^i-1. By Lucas, binom(u,2j) and binom(u,2j+1) both equal binom(q,j) modulo two. Thus raw additive orders correspond exactly to weights 2 epsilon+4j in the odd-unit group ring.

Multiplicative convolution is multiplication in the weighted truncated polynomial ring, proving superadditivity. Each degree 2 mod 4 has a single basis monomial z y^j, and z^2=0, so the leading terms cancel when both orders are of this type. The next possible degree is at least two higher. In a square in characteristic two, all cross terms cancel and every z-term squares to zero; the first possible surviving y-only term has weight at least o(mu)+2 before squaring. This yields the +4 improvement. No assumptions about the expression trees are required for this algebraic law.

For arbitrary fixed valuations e,f, normalize the supports by 2^e,2^f to odd integers; scaling back gives

    o(mu *times nu) >= 2^f o(mu)+2^e o(nu),

with the bonus from the odd normalized distributions multiplied by 2^(e+f). This filtration is distinct from the earlier intrinsic signed group algebra: its states are parity distributions on legal pruning values.

## 4. Restricting to an endpoint residue class

If mu has order D and mu(e)=1, restrict it to n=e mod 2^k. The new distribution retains the endpoint and has order at least

    2^k floor(D/2^k).

The residue indicator is a Boolean polynomial of weighted degree <=2^k-1. Multiplying a moment of index j by the indicator has degree <=j+2^k-1, so moments vanish below D-(2^k-1). Also, the new polynomial factors as (1+X)^r Q(X^(2^k)) with r=e mod 2^k, hence its order is a multiple of 2^k. Rounding proves the bound. In particular k=v2(e)+1 enforces exactly the endpoint valuation and positivity.

## 5. Recursive certified bounds, no pruning enumeration

Define F(T),P(T) to be constructed lower bounds for I(P(T)_all,V(T)) and I(P(T)_positive,V(T)), respectively (the capital P as a numerical bound is distinguished from the pruning set by its arguments). At a literal 1, F=1,P=0. Let children have values A,B and bounds F_A,F_B,P_A,P_B. At addition:

    F=F_A+F_B,
    P=max(P_A+F_B,F_A+P_B).

Indeed the endpoint of the sum has a unique representation by the two original child values; keeping one child positive makes the sum positive. At multiplication write l=lowbit(A), k=lowbit(B) and normalized even numbers

    u=2 floor(F_A/(2l)), w=2 floor(F_B/(2k)).

Put b=2 if u,w are both 2 mod 4, otherwise 0. If the two displayed child trees are identical and u=2 mod 4, replace b by 4 (use the same restricted distribution in both factors). Define H=lk(u+w+b). Then

    F=max(k F_A,l F_B,H),
    P=max(k P_A,l P_B,H).

The first two terms use one child distribution with the other at its endpoint. The H term uses the residue restriction and fixed-valuation odd convolution law. The actual normalized orders may exceed u,w, but are even; if either exceeds the lower bound it increases by at least two, preserving the +2 claim. In the square case either the actual order equals u or is at least u+2, preserving the +4 claim. Positivity and uniqueness of the original product ensure its coefficient is one. Thus all bounds are rigorous, even without calculating a distribution or its support.

F>=D(T), the earlier affine carrier mass, inductively. No universal bound P>=D-1 is asserted: at a product the positive restriction can lose the lowbit of the fixed factor. For a least dyadic counterexample of value 2^a we must have P(T)<2^(a-1). This is a one-pass arithmetic certificate (linear number of tree nodes, not a bit-complexity assertion). The exact isolation index detects all half prunings but may require exponentially many pruning values. The recursive lower bounds are deliberately inexpensive and incomplete.

Concrete example: 64=27+37, using 27=3*(3*3) and 37=1+(2*3)*(2*3). The carrier mass is 16, below half 32. The new F=P=43; the exact positive index is 53. The half can be realized as 8+24 or 27+5; this is an inefficient 20-leaf display, not a counterexample. For a canonical product of three threes, the old mass is 3, the new bound is 10, and its exact positive index is 10. In particular the nonlinear bonus is a genuinely useful extension of linear cuts.

## 6. Reproducible computational audit

The companion `pruning_augmentation_index.py` builds one DP-optimal tree per value through 1024, then examines the 1020 additive root splits of 2^a, 3<=a<=10, using those child displays. It independently compares the exact high-bit index with direct linear span calculations for 500 random finite supports. It also checks the odd product law, square bonus, and endpoint residue projection on 1500 randomly generated parity-distribution cases. All checks pass. In the tree experiment, every constructed F and P is checked against the exact index of its attainable set; exact threshold equivalence is checked for every root split. Results are in `pruning_augmentation_index.csv`.

Totals: old strict carrier-mass certificate 145/1020; new positive-index certificate 168/1020; overlap 145, new-only 23; exact arbitrary half 999/1020. The full index lower bound F strictly exceeds carrier mass on 957 displays. The 23 new cases are improvements to a sufficient test, not additional exponent certificates. There is no enumeration of all optimal expressions here. The 21 half-free displays and the possibility of repairing their values remain central limitations.

## 7. Next proof target

The filtration identifies the nilpotent sign generator as a source of extra nonlinear pruning capacity, especially at squares. Extend the scalar order to a two-component leading valuation profile for the y-only and z-containing terms, retaining exact coefficient information when product factors interact. Develop a cost-aware version by limiting allowable distributions to pruning sets with a specified leaf saving. Neither the universal bound P(T)>=2^(a-1) under L(T)<2a, nor the original integer complexity conjecture, has been proved. This work uses elementary finite group algebra and Lucas's theorem; no assertion of literature novelty is made.
