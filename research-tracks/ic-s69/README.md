# IC S69 — radical obstruction to low-defect transfer

Sources read: OpenAI, The abc conjecture, Dec 11 2026, https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/build/main.tex lines 112–132 (Theorem A); S57 a812259cc0996d3fd3837a1943a83e150507a582 and S59 54ba91b082a1f746c0c65a1dd590f8d66bb48975 commit diffs. The preprint is a conditional hypothesis here, not independently verified.

Theorem A claims for every real eps>0 and all coprime positive a+b=c, c <= max(H_eps,rad(abc)^(1+eps)), where H_eps=T_6(10^15(1+ceil(1/eps))), T_0(t)=t, T_(j+1)(t)=2^T_j(t). It also claims the least multiplicative constant is computable for rational eps>0.

## Unconditional obstruction
Write delta(n)=C(n)-3 log_3 n. Growth bound and construction give 0<=delta(1+3^k)<=1-3 log_3(1+3^-k)<1 for k>=1. For odd k, each divisor d>1 of k has a primitive prime divisor p_d of 3^(2d)-1 by Bang–Zsigmondy (standard theorem used, not reproved). Exponent 2 exception excluded; exponent 6 exception (2,1) not (3,1). Order 2d implies p_d odd and 3^d=-1 mod p_d, hence p_d divides 3^k+1 since k/d odd. Distinct d give distinct primes. Including 2, omega>=tau(k), unbounded on products of distinct odd primes. Also p_d>=2d+1, so for odd k>1, log rad(3^k+1)>tau(k) log 2+(tau(k)/2) log k by divisor product identity. This lower bound is o(k), not a linear lower bound. No uniform bound on omega or absolute log radical follows from defect<1.

Conditionally on Theorem A, applying to 1+3^k gives log rad(1+3^k)>=log(1+3^k)/(1+eps)-log 3 for c>H_eps. Thus log rad(n)/log n tends to 1 on this family, excluding any universal fixed proportional radical saving even at defect<1 under the hypothesis.

## Comparison
S57 and S59 give exact costs 3(r+k+l)+8 and +10 respectively for 3^r(1+2*3^k)(1+4*3^l) and 3^r(1+4*3^k)(1+4*3^l), k,l>=2,r>=0. Their defect ceilings are 8-3log_3 8 and 10-3log_3 16. Their smooth lemmas constrain children and outer multipliers of hypothetical cheaper expressions, not prime support of additive outputs. The proof packets were read, not independently replayed. No transfer of smoothness through addition is valid in general.

## Target conditional inequality
Let M_k=3^k-2^k, k>=1. It is positive, odd and prime to 3, so the triple (2^k,M_k,3^k) is pairwise coprime and rad(abc)=6 rad(M_k). If 3^k>H_eps, Theorem A gives rad(M_k)>=3^(k/(1+eps))/6.
Suppose an independently proved bound for a specified low-defect candidate class is rad(M_k)<=A*3^(theta*k), with A>0, 0<=theta<1, uniformly for the candidates. Choose eps>0 with theta<1/(1+eps). Then every candidate above H_eps must satisfy k <= log_3(6A)/(1/(1+eps)-theta). All candidates therefore satisfy k <= max(log_3 H_eps, log_3(6A)/(1/(1+eps)-theta)). This is conditional and does not assert such a bound exists. Equivalently a proved divisibility M_k divisible by Q with Q/rad(Q)>=B gives rad(M_k)<=M_k/B; combining yields B<=6 M_k/3^(k/(1+eps)) above threshold. Repeated prime multiplicities, not merely small residue support, are the relevant resource.

At trial C(M_k)<=3k+s, defect <=s-3log_3(1-(2/3)^k); fixed s yields bounded defect but no known radical saving. The general low-defect-to-radical-saving proposal fails conditionally by the unit-shift family; a special bound for M_k is not ruled out. No finite leaf exclusion, no dyadic endpoint, no claim about validity of abc proof. Only this lane written. No computational replay required for the new symbolic inequalities.
