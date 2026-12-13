# Odd roots with a prime-power complement

Let \(C\) be integer complexity. In the binary problem take the least failing \(N=2^k\). In the mixed problem take a failing \(N=2^a3^b>1\) minimal under divisibility. Write \(w(N)=2a+3b\), with \(b=0\) in the binary case. Every proper divisor greater than one has standard complexity within the relevant conjecture. Every optimal root is additive, since any nontrivial product decomposition would cost the sum of the standard costs of its factors.

## A square-root size exclusion

In an optimal additive split \(N=A+B\) of a first counterexample with \(N\ge8\), the smaller child is strictly less than \(\sqrt N\). Otherwise \(AB\ge N^{3/2}/2\). The standard growth bound \(C(n)\ge3\log_3 n\) would give
\[
 C(A)+C(B)\ge 3\log_3(N^{3/2}/2)>2\log_2 N\ge w(N).
\]
For the strict inequality, use \(3^5<2^8\) and \(\log_2 N\ge3\). The last inequality follows from \(3<2\log_2 3\). This intentionally coarse bound suffices for the factorization below. The smooth numbers from two through seven already have standard cost by the growth bound and integrality.

## One power among the children

Consider an odd–odd optimal root. Set \(g=\gcd(A,B)\), an odd divisor of \(N\), hence a power of three, possibly one. Suppose, in either order, that
\[
 N/g=H^d,\qquad A/g=X^d,\qquad B/g=p^s
\]
for the **same** \(d\ge2\), an odd prime \(p\), and \(s\ge1\). Then a first counterexample in this class must have
\[
 H=2,\quad X=1,\quad d\text{ prime},\quad s=1,\quad p=2^d-1.
\]

Indeed \(H\) is even, \(X\) odd, \(H>X\), and \(\gcd(H,X)=1\). For a prime \(\ell\mid d\), put \(U=H^{d/\ell}\) and \(V=X^{d/\ell}\). Factor
\[
 p^s=(U-V)Q,\qquad Q=U^{\ell-1}+U^{\ell-2}V+\cdots+V^{\ell-1}.
\]
If \(U-V>1\), then both factors are positive powers of \(p\), so \(p\mid U-V\). Modulo \(p\), \(Q\equiv\ell V^{\ell-1}\), forcing \(\ell=p\). Expanding \(U=V+(U-V)\) in the quotient gives \(Q\equiv pV^{p-1}\pmod{p^2}\): the second term contains \(\binom p2(U-V)\), the later terms contain \((U-V)^2\). Hence \(Q=p\), whereas its \(p\) positive summands include one exceeding one. Thus \(U-V=1\). If \(d/\ell\ge2\), the difference of these two positive powers exceeds one. Consequently \(d=\ell\) and \(X=H-1\).

If \(H\ge4\), then \((H-1)^d\ge H^{d/2}\), and
\(H^d-(H-1)^d\ge H^{d-1}\ge H^{d/2}\) by the difference-of-powers factorization. After restoring the factor \(g\), both children are at least \(\sqrt N\), contradicting the size exclusion. This leaves \(H=2\) and \(p^s=2^d-1\). An even \(s\) is impossible modulo four. For odd \(s>1\), the quotient \((p^s+1)/(p+1)\) is odd and greater than one, so \(p^s+1\) cannot be a power of two. This proves the claim.

The shared exponent is a genuine arithmetic condition. For a pure target it is enough that \(d\mid k\) and \(A\) is a \(d\)-th power. For a mixed target with \(g=3^c\) it requires \(d\mid a,\ d\mid(b-c)\), and that \(A/g\) is a \(d\)-th power. In either case the other normalized child must be a prime power.

## Transferring the survivor to the even family

If an odd child \(B>1\) has an optimal addition \(B=E+O\), with \(E\) even and \(O\) odd, reassociate \(A+B=E+(O+A)\). Both children are even and the leaf count stays optimal. In particular \(C(O+A)=C(O)+C(A)\). Any cheaper construction there would improve the original tree.

The arithmetic survivor has \(A=g=3^c,\ B=3^c p\). For \(c=0\), primality gives the required additive root for \(B\). For \(c>0\), any nontrivial product split of \(B\) has a factor \(3^v,\ v\ge1\), because \(p\ne3\) occurs to exponent one. An optimal product split can display this factor canonically. Both \(A\) and \(B\) would then display a factor three. Remove it from each and rebuild the sum with one exterior three. Division saves at least two leaves on each side, including a quotient one that must appear as a summand. Reconstruction costs three, a strict improvement. Thus the optimal \(B\) must be additive. The exceptional Mersenne prime \(p=3\) makes \(B\) itself a pure power of three, so for \(c>0\) the same common-factor improvement excludes it directly. For \(c=0\) it gives the standard endpoint four.

More generally this transfer works whenever the other odd child displays a three and \(B=3^v p\) with \(v\ge1\) and \(p\ne3\) prime. It uses no perfect-power assumption. Every member of the classified family is therefore either excluded outright or covered by the even–even analysis. Writing its new optimal root as \(E+D\) and its saving as \(e=w(N)-C(N)>0\), leastness requires
\[
 C(E/2)+C(D/2)\ge C(E)+C(D)+e-2
\]
whenever \(N/2>1\). A combined two-leaf saving excludes the tree. No argument here forces that saving in every transferred tree, or covers all the other odd product roots.

## Two distinct primes at least five are needed on a divisible odd split

Suppose \(A\mid B\), with \(A,B\) odd. Then \(A=3^c\). Put \(W=B/A\). If \(W=1\) the endpoint is \(2\cdot3^c\), of standard cost by the growth bound. If \(W\) has at most one distinct prime divisor at least five, write \(W=3^u p^s\), where \(p\ge5\) is prime and zero exponents are allowed.

For \(u>0\), \(1+W\) is coprime to three and smooth, hence \(1+W=2^a\). Reduction modulo three gives \(a=2h\). For \(h\ge3\), \(2^h-1\) and \(2^h+1\) are coprime integers greater than one whose product is \(W\). If \(s=0\) this is already impossible. Otherwise one factor must be a pure power of three. The minus factor is seven modulo eight, hence the plus factor is \(3^v\). Its residue one modulo eight makes \(v\) even. The integers \(3^{v/2}-1\) and \(3^{v/2}+1\) are then positive powers of two differing by two, so they are two and four. This forces \(h=3\). Including \(h<3\) gives \(a\le6\). Every \(2^a3^c\) with \(1\le a\le6\) has standard cost, since the growth bound falls short of \(2a+3c\) by at most \(6(2-3\log_3 2)<1\).

For \(u=0,\ s>0\), consider \(1+p^s\). Even \(s\) gives two modulo eight and a value coprime to three, which is impossible for this smooth integer greater than two. For odd \(s\ge3\), \(Q=(p^s+1)/(p+1)>1\) is odd, hence a power of three. Reduction modulo three forces \(3\mid p+1\), and odd-exponent lifting of the exponent gives \(v_3(Q)=v_3(s)\). Thus \(Q\le s\), contrary to \(Q>p^{s-1}/2>s\). This leaves \(s=1\), exactly the transfer case \(A=3^c,\ B=3^c p\) proved above, independent of any shared exponent at the endpoint.

Consequently, if a first counterexample with an odd divisible split has no optimal even–even regrouping, \(B/A\) must contain at least **two distinct primes at least five**. For \(A=1\) this applies directly to \(2^k-1\) or \(2^a3^b-1\).

[Uploaded path and smoothness argument](</workspace/attachments/7951b390-77aa-4a9a-a0ce-2d73ad93feff/Pasted text.txt>) · [Even-root rounding bounds](</workspace/Sign codes and the cost of a balanced quarter.md>)
