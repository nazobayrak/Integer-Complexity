# S63 — T−2 matched frontier audit: zero marginal gain

Inputs:
- a39475b27f5a20ed8d21541dd23c0a59849bec54, research-tracks/ic-s63/valuation-price-optimal.md.
- 694eec5d7eb624cff3b3b607491b3fce1db2bee6, dyadic-certificates/IC-141-factor5199-Tminus2-two-roots/{README.md,replay.py,results.json,seed.json}.
- da0a69f24987c82f2c20bab2eb5be035d6475fc9, dyadic-certificates/IC-K200-fast-envelope/bound-table.cpp (source read).

## Theorem audit

The pinned proof is sound for the specified class. Set L=2-3log_3(2), h(m)=1+3log_3(1-2^-m). The splits 1+1 and 1+2 force g(1)=L, multiplication of twos forces g(m)<=mL, and 1+(2^m-1) forces g(m)<=h(m) for m>=2. Concavity of h, h(2)=2L, h(9)>9L and 10L>1 show the stated switch. For multiplication, g is subadditive: if both positive valuations <=9 use the linear bound; if one >=10, h(10)+L>1 bounds every output surcharge. For addition of nonunits, unequal valuations use ab>=a+b and v2(a+b)=min; equal valuations other than (2,2) give ab/(a+b)>=3/2 and hence real slack >1; (2,2) is equality. Unit addition to even b uses g(v2(b))>=L and real slack >=-L; to odd b>=3 use h(m) if m>=2, and b>=5 if m=1. 1+1 is equality. The price is not a tensor-wire cost. No extra assumptions on formula shape needed.

For n>=2 define W(v)=(9/8)^v for v<=9 and 3(1-2^-v)^3 otherwise. S(n)=min integer c with 3^c>=n^3 W(v2(n)); S(1)=1. Combine only by max, not by adding defects. E(n) is the least budget b with the standard exact integer-break maximum E_b>=n.

## Matched product rows

N=1063846660765168474360135184758151439, budget 231. The pinned results give baseline tuples (a,231-L(N/a),231-L(a)), so both original lower bounds are exactly recoverable without regenerating envelopes. Here L=max(E,res225,res729), with exact DP for n<=1000. Every operand is odd, hence W=1 and S<=E. The following rows list a, cofactor, existing lower bounds (left,right), admissible individual maximum budgets (left,right), magnitude bounds (left,right); surcharge bounds equal those magnitude bounds in all these rows.

| a | N/a | L(a), L(N/a) | max budgets | E(a), E(N/a) |
|---|---|---|---|---|
|3|354615553588389491453378394919383813|3,227|4,228|3,224|
|9|118205184529463163817792798306461271|6,224|7,225|6,221|
|17|62579215339127557315302069691655967|9,222|9,222|8,219|
|51|20859738446375852438434023230551989|12,219|12,219|11,216|
|153|6953246148791950812811341076850663|15,216|15,216|14,213|
|38403|27702175891601397660602952497413|31,200|31,200|29,198|

All six pass the baseline budget screen (sums 230,230,231,231,231,231). None newly fails. The independent pinned factor 12801 audit gives L=29,203, sum 232 >231 (already excluded), E=S=26,201. Its individual remaining budgets would be 28,202; neither operand is admissible at those maxima. No new closure.

The pinned proofRows raise the right lower bounds to 223,220,217,201 for a=17,51,153,38403 respectively. Each corresponding pair is therefore excluded already (sum 232). The surviving a=3,9 pairs stay admissible under the screen; this does not establish formulas exist. Pinned import C(N-1)>=231 removes root unit sum. Pinned descendant N/3 at trial 228 has only product root 3 with complement N/9, lower pair (3,224), individual maxima (4,225). It remains admissible at the screen. The shared child N/9 at trial 225 has only unit sum, complement X=N/9-1=118205184529463163817792798306461270 at trial 224. Its exact magnitude lower bound E=221, S=221, v2=1; therefore max(L(X),S)=L(X) irrespective of exact residue lower bound. Pinned admissibility implies 221<=L(X)<=224, and L(1)=1. No new exclusion. Other matched even children: N-1 at trial 230 has v2=1, E=S=227, inherited bound 231; N/3-1 at trial 227 has v2=2, E=S=224, inherited bound 228. Neither existing closure is marginal. N itself E=S=227.

## Replay and limitations

Node replay below checks all listed E and S values by BigInt; baseline and descendant row data are taken from the pinned results.json, not a new replay of residue tables or prime witnesses. This is sufficient for exact marginal comparison because S<=E independently of their values. Indeed every product of an odd target has odd factors, so even unlisted product descendants cannot benefit from this surcharge directly. No extrapolation to exponent 141 or any global claim. No files outside S63 changed.

```js
const N=1063846660765168474360135184758151439n;
function E(k){return k===1?1n:k%3===0?3n**BigInt(k/3):k%3===1?4n*3n**BigInt((k-4)/3):2n*3n**BigInt((k-2)/3)}
function audit(n,e,p,v0){
 let m=0,x=n;while(x%2n===0n){m++;x/=2n}
 let u=9n**BigInt(m),w=8n**BigInt(m);
 if(m>=10){let t=2n**BigInt(m);u=3n*(t-1n)**3n;w=t**3n}
 let b=1,s=1;while(E(b)<n)b++;
 while(3n**BigInt(s)*w<n**3n*u)s++;
 if(b!==e||s!==p||m!==v0||s>b)throw Error(String(n));
}
for(const [a,l,r] of [[3,3,224],[9,6,221],[17,8,219],[51,11,216],[153,14,213],[38403,29,198],[12801,26,201]]){
 audit(BigInt(a),l,l,0);audit(N/BigInt(a),r,r,0);
}
audit(1n,1,1,0);audit(N,227,227,0);
audit(N-1n,227,227,1);audit(N/3n-1n,224,224,2);audit(N/9n-1n,221,221,1);
if(!(3n*511n**3n>3n**18n&&3n**20n>2n**30n&&9n*1023n**3n>8n*1024n**3n))throw Error('price constants');
console.log('matched dominance: zero marginal exclusions');
```

The comparisons were executed in JS with exact integers for all nonunit listed rows; the replay additionally checks constants and the unit. No Codex, Drive, shared indexes or new chats.
