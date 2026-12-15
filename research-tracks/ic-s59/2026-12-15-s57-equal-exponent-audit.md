# S59 Dec15 peer audit
Pinned S57 62efdb72435c828b76eb4a06187cb49b4a2b871e, research-tracks/ic-s57/two-by-eight-shell-transfer.md; S59 control 54ba91b082a1f746c0c65a1dd590f8d66bb48975. Scope equal exponents t>=2.
For (a,b)=(2,8),(4,4), Q=(1+a*3^t)(1+b*3^t); Q-1=3^t(a+b+16*3^t). Since a+b=10 or 8 is prime to 3, valuation exactly t, normalized coefficient >=154 or 152. Witness cost 6t+3r+10, trial one below defect <D=9-3log_3(16)<1.429.
At F>128, optimal additive root x<=y must have x=1 (x>=4 defect >=4-3log_3 2; x=2,3 have y>=126 and defect >1.429). Then y>=128; combined outer multiplier and child defect <D-1+3log_3(129/128)<.46, not guaranteed <.45 at this cutoff. At .46 only additive blocks 2,3,4 possible: x=1,y>=5 bound 1-3log_3(6/5)>.50; x=1,y=4 actual delta(5)>.60; x=2,y>=3 bound 2-3log_3(5/3)>.60; x>=3 bound 3-3log_3(2)>1.10. Five factors of 2 already cost defect >.536. Hence W=2^a'3^b', y=2^c3^d with a'+c<=4, oddness a'=0,c>=1, size d>=1, b'=r by exact valuation. Empty outer product handled at zero cost. Normalized coefficient <=16 contradicts both tied cases. No stability assumption. Common proof step valid; no obstruction to unifying these two cases. A general coefficient theorem needs a defect bound, normalized valuation and small-block catalogue exclusion; coefficient sum divisible by 3 can change valuation (e.g. 2+4=6). Shell approach above 3/5 cannot cover all t because ratio tends to 16/27; not needed here. The cutoff 128 requires .46 rather than blindly importing .45: the numerical bound exceeds .45. 
Independent ordinary DP replay executed:
```js
const C=[0,1];for(let n=2;n<=4161;n++){let c=n;for(let a=1;a<=n/2;a++){c=Math.min(c,C[a]+C[n-a]);if(a>=2&&n%a===0)c=Math.min(c,C[a]+C[n/a]);}C[n]=c;}
for(const [a,b] of [[2,8],[4,4]])for(let r=0;r<=1;r++){let q=(1+a*9)*(1+b*9),n=q*3**r;console.log(a,b,r,q,n,C[n],3*(r+4)+9);}
```
Output rows a,b,r,q,n,C,trial:
2 8 0 1387 1387 22 21
2 8 1 1387 4161 25 24
4 4 0 1369 1369 22 21
4 4 1 1369 4107 25 24
Scope: peer audit of one symbolic step and four full targets, not independent re-audit of entire S57 catalogue or crossed gaps. No other paths modified.
