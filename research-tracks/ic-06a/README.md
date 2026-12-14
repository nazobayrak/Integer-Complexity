# IC 06A — additive-gate loss audit
Source: arithmetic-trees/joint-prime-robustness-and-finite-core-audit.md, blob 4fbacb453b034de818ca24f3c6d832b7c0f8a9c2, main.
Define signed loss ell_p=r_p(A)+r_p(B)-r_p(A+B), hidden h_p=v_p(A+B)-r_p(A+B).
Proof: by source recurrence, ell_p=-1 at birth, max(r_p(A),r_p(B)) at inheritance, and sum of child robust valuations at absence. Thus positive losses exclude birth. Simultaneous positive loss requires L>=5 by applying source joint weight bound to both children; 2+3 attains it and is optimal.
Finite state search of reduced trees through 14 leaves: first ternary loss/binary hiding at L=4 (1+3); both losses L=5 (2+3); binary loss/ternary hiding L=7 (1+2*4); both hidden L=12 (1+5*7). No simultaneous positive losses and simultaneous hiding through 14.
Optimal-only search through 20 leaves: first ternary loss/binary hiding at 4, both losses at 5; no binary loss/ternary hiding, both hidden, both losses with both robust primes retained, or both losses and both hidden. These are finite checks, not conjecture proofs. The search uses the source recurrence, not direct perturbation grids.
Replay (Python, equivalent state recurrence to executed JS):
```python
def run(N, optimal):
    S=[set(),{(1,0,0)}]
    C={1:1}
    first={}
    def v(n,p):
        k=0
        while n%p==0:
            n//=p;k+=1
        return k
    for L in range(2,N+1):
        M=set()
        for i in range(1,L//2+1):
            for a in S[i]:
                for b in S[L-i]:
                    for prod in (False,True):
                        if prod and min(a[0],b[0])==1: continue
                        n=a[0]*b[0] if prod else a[0]+b[0]
                        if optimal and C.get(n,L)<L: continue
                        C.setdefault(n,L)
                        r=tuple(a[k]+b[k] if prod else (0 if n%p else 1 if a[0]%p else min(a[k],b[k])) for k,p in enumerate((2,3),1))
                        M.add((n,*r))
                        if prod: continue
                        x,y=(a[k]+b[k]-r[k-1] for k in (1,2))
                        h,j=v(n,2)-r[0],v(n,3)-r[1]
                        for key,ok in [('bothLoss',x>0 and y>0),('bothHidden',h>0 and j>0),('bothLossHidden',min(x,y,h,j)>0),('cross',x>0 and j>0),('crossReverse',y>0 and h>0),('bothLossRetained',min(x,y,*r)>0)]:
                            if ok: first.setdefault(key,(L,n,a,b,r))
        S.append(M)
    print(first)
    print([len(s) for s in S[1:]])
run(14,False)
run(20,True)
```
Completeness: split every binary tree at its root; valuation states determine parent states. Excluding unit products gives reduced trees. Optimal-only pruning is valid by subtree replacement and increasing leaf count. Replay code is equivalent to executed JS, not separately executed.
Next: determine whether optimal additive roots can exhibit binary loss with ternary hiding, or find the first counterexample beyond 20 leaves. No claim of novelty across the archive.
