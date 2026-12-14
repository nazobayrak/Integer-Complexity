# S36 partial certificate
Pinned source 719b13379474cc29cf314f0ab60e035bff3c68f2. Target C(632251804906048342272329998349065996)>=232 remains open. Descendant N=79031475613256042784041249793633248 at budget 223.
Complete factorization N=32*p*q, p=10478826949496471, q=235687985383986809. Recursive Lucas witnesses below: each row n,a, factorization of n-1. Verify product, recursively certified primes (base 2), a^(n-1)=1 mod n and gcd(a^((n-1)/r)-1,n)=1 for each distinct r.
```
5 2 2^2
41 6 2^3*5
3 2 2
7 3 2*3
43 3 2*3*7
11 2 2*5
67 2 2*3*11
1877 2 2^2*7*67
173 2 2^2*43
4153 5 2^3*3*173
353 3 2^5*11
76249 7 2^3*3^3*353
10478826949496471 11 2*5*41*43*1877*4153*76249
23 5 2*11
47 5 2*23
283 3 2*3*47
73 5 2^3*3^2
293 2 2^2*73
1783 10 2*3^4*11
19 2 2*3^2
17 3 2^4
137 3 2^3*17
29 2 2^2*7
59 2 2*29
1063 3 2*3^2*59
4253 2 2^2*1063
199270063 3 2*3^2*19*137*4253
235687985383986809 3 2^3*283*293*1783*199270063
```
All 11 proper unordered factor pairs have smaller factors 2,4,8,16,32,p,2p,4p,8p,16p,q. All survive the unrestricted maximum E(k) screen (lower bound sums respectively 220,220,220,220,220,220,220,221,221,221,221).
Additive cap 3 follows by enumerating i=1..222 with E(i)+E(223-i)>=N and taking max min(E(i),E(223-i)); E(1)=1, E(3j)=3^j, E(3j+1)=4*3^(j-1) for j>=1, E(3j+2)=2*3^j.
Independent at-most-budget residue recurrence T[1,1]=1, other entries zero (absent); T[k] starts as T[k-1], then for i=1..floor(k/2) combine every nonzero x=T[i,a], y=T[k-i,b] by max updates at (a+b)%m and ab%m with x+y and xy respectively. Induction by root decomposition and monotonicity proves exact maxima. Tested m=125,169 with integer arithmetic; both exclude N-3 at 220, neither excludes N-1 at 222 or N-2 at 221. Neither excludes N/2^j at 223-2j for j=1..5. No claim on mixed product pairs beyond E screen. Next exact obligation e.g. C(N-1)>=223; other roots remain. No full descendant or exponent closure.
