# IC S19: budget 257 boundary
Input a9812dc1f3a87762e94d66f1d95e10c0e29f01d8, IC-141-R5-closure/README.md. Inherit (not replay) C(R-5)>=257. Y=R-4=5530938789318110898198342825557629341757. Selfridge E(1)=1, E(3j)=3^j, E(3j+2)=2*3^j, E(3j+4)=4*3^j (Altman, Integer complexity: the integer defect, Thm 1.1). E255=35917545547686059365808220080151141317043; E256=47890060730248079154410960106868188422724. For a sum with allocated budgets i<=257-i, padding slack is sound for at-most budgets. Necessarily Y<=E(i)+E(257-i). Exact integer scan gives feasible i=1..6, cap 9. Reproduce with Python:
```python
Y=((2**141-1)//7-1)//72-4
def E(k):
    if k==1:return 1
    if k%3==0:return 3**(k//3)
    if k%3==1:return 4*3**((k-4)//3)
    return 2*3**((k-2)//3)
assert [i for i in range(1,129) if E(i)+E(257-i)>=Y]==list(range(1,7))
```
The only child potentially costing 256 is in 1+(Y-1): a cost-one operand must equal 1. The inherited certified lower bound C(Y-1)>=257 excludes this split exactly, without table extension. A minimal product expression cannot contain a factor 1 (delete it), so both proper factors cost at least 2 and at most 255. All other sums likewise have both child costs <=255. No factorization used. Remaining sums have smaller operand 2..9; proper product roots remain untested. No claim of closure of R-4, R or exponent 141. No extrapolation, no DAG replay. The numerical cap scan was independently executed; the preceding closure is inherited.