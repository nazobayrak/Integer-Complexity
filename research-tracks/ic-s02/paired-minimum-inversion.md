# IC-20B — Paired-minimum inversion

Pinned predecessor: [dual-prime-minimum-branch.md](https://github.com/nazobayrak/Integer-Complexity/blob/45da30b8e2af16a92795c2dac7599802ed7cb346/research-tracks/ic-s02/dual-prime-minimum-branch.md), retrieved and read.

## Theorem
Inputs: positive integer N, nonnegative integer totals W,J, integer gaps g,h>=1, interval 0<=L<=U<=J. Exponents j_i>=1,u_i>=0. Promise unique dyadic minimum a with other j>=a+g and unique ternary minimum b with other u>=b+h, on DISTINCT monomials, and ternary exponent u of dyadic-minimum monomial in [L,U]. Let T=N-1-2^W3^J=e1+e2 (e3 is the separate product). Reject T<=0 or impossible budgets. Then a=v2(T), b=v3(T) by the predecessor isolation proof. Let A be the set of u in [L,U] with 3^u=T/2^a mod 2^g. Let Uset=A intersect [b+h,J-2b-h]. Let C be the c in [a+g,W-2a-g] with 2^c=T/3^b mod 3^h. Enumerate Uset x C. The pair forces triple ((a,u),(c,b),(W-a-c,J-b-u)). Accept iff exact product is N.

Soundness: the intervals force all gaps and distinct minima, the totals hold by construction and exact verification establishes N. Completeness: canonical roles of the two unique distinct minima in any admissible triple force u,c into these sets by modular isolation and exponent budgets, and its third monomial is forced. Each unordered triple is emitted at most once by uniqueness of the roles. This does not cover coincident minima; handle them separately by the predecessor's single-candidate quadratic branch if desired.

## Fair comparison
Dyadic-only candidate generator uses A; each candidate incurs one verification call, first binomial divisibility, then (only if divisible) a quadratic stage with residual sum and product. Decode positive roots into 2,3 powers; verify the SAME distinct-minimum and gap promises and original target. This is complete by dyadic isolation and the two-star theorem. Paired solver has |Uset|*|C| calls (one exact product check per candidate), baseline |A| calls. Strict reduction iff |Uset|*|C|<|A|, and multiplication of candidates may increase count. These are candidate-level counts, not equal-cost operations. Modular candidate generation uses bounded scans in the implementation, not discrete-log optimization; no runtime measured. Baseline intentionally does not use ternary interval filtering before verification. A hybrid quadratic solver using Uset and testing C nonempty would have |Uset| calls, so paired enumeration never has fewer calls than that hybrid when C is nonempty (it may avoid quadratics). No speedup claim.

## Executed exact BigInt cases
Hard positive: ((1,50),(40,1),(59,49)), W=J=100,g=3,h=40,L=1,U=98. N=653318623500268969372238354504858053124985161105167824494309727924162022590355.
Hard negative: N'=N+2^4*3^41=653318623500268969372238354504858053124985161105167824494893295866196755172803. Perturbation preserves both valuations and residues since it is divisible by 2^(a+g)*3^(b+h), a=b=1. Negative only within promised class (both exhaustive candidate solvers returned no hits).
Existing collision N=2377375,W=10,J=7,L=1,U=5.
Case | A | Uset | C | paired calls | baseline calls | baseline divisions | baseline quadratic stages | hits
hard+ |49|9|1|9|49|49|1|1
hard- |49|9|1|9|49|49|0|0
collision g=h=1 |5|3|3|9|5|5|3|2
collision g=h=2 |3|1|1|1|3|3|2|1
Paired solver has zero binomial divisions and quadratic stages in all cases. Both solvers returned identical hit sets. Weak collision hits ((1,2),(2,4),(7,1)) and ((1,3),(3,1),(6,3)); strong retains only latter. No broad finite box check; these are four exact regression cases and proof is independent.

## Reproduction
JavaScript (Node, standard BigInt); executed equivalent code with output sent to tool instead of console. Inputs assumed to meet domain above; no timing instrumentation. Candidate scan rather than efficient modular logarithm. 
```js
function pow(p,k){return BigInt(p)**BigInt(k)}
function val(n,p){let k=0;while(n%BigInt(p)===0n){n/=BigInt(p);k++}return k}
function mon(j,u){return pow(2,j)*pow(3,u)}
function target(t){return t.reduce((n,[j,u])=>n*(1n+mon(j,u)),1n)}
function sqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function decode(x){if(x<=0n)return null;let j=val(x,2),u=val(x/pow(2,j),3);return x===mon(j,u)&&j>=1?[j,u]:null}
function solve(N,W,J,g,h,L,U,paired){
 let T=N-1n-mon(W,J),calls=0,hits=[],divisions=0,quadratics=0;
 if(T<=0n)return {calls,hits,divisions,quadratics};
 let a=val(T,2),b=val(T,3);
 if(a<1||W<3*a+2*g||(paired&&J<3*b+2*h))return {calls,hits,divisions,quadratics};
 let A=[],C=[],m2=pow(2,g),m3=pow(3,h);
 for(let u=L;u<=U;u++)if(pow(3,u)%m2===T/pow(2,a)%m2)A.push(u);
 if(paired)for(let c=a+g;c<=W-2*a-g;c++)if(pow(2,c)%m3===T/pow(3,b)%m3)C.push(c);
 function accept(t){if(!t.every(Boolean))return; t.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);
 let us=t.map(x=>x[1]).sort((x,y)=>x-y);
 if(t[0][0]!==a||t[1][0]<a+g||t[0][1]<L||t[0][1]>U||us[0]!==b||us[1]<b+h||t[0][1]===b||t.reduce((s,x)=>s+x[0],0)!==W||t.reduce((s,x)=>s+x[1],0)!==J||target(t)!==N)return;
 hits.push(t);}
 for(let u of A){if(paired){if(u<b+h||u>J-2*b-h)continue;for(let c of C){calls++;accept([[a,u],[c,b],[W-a-c,J-b-u]])}}else{calls++;let f=1n+mon(a,u);divisions++;if(N%f)continue;let P=mon(W-a,J-u),S=N/f-1n-P,D=S*S-4n*P;quadratics++;if(S<=0n||D<0n)continue;let q=sqrt(D);if(q*q!==D||(S+q)%2n)continue;accept([[a,u],decode((S+q)/2n),decode((S-q)/2n)])}}
 return {calls,hits,divisions,quadratics,A:A.length,C:C.length};
}
let t=[[1,50],[40,1],[59,49]],N=target(t);
for(let [name,n,W,J,g,h,L,U] of [["hard+",N,100,100,3,40,1,98],["hard-",N+pow(2,4)*pow(3,41),100,100,3,40,1,98],["collision weak",2377375n,10,7,1,1,1,5],["collision strong",2377375n,10,7,2,2,1,5]]){let p=solve(n,W,J,g,h,L,U,true),q=solve(n,W,J,g,h,L,U,false);console.log(JSON.stringify({name,N:String(n),p,q}));if(JSON.stringify(p.hits.sort())!==JSON.stringify(q.hits.sort()))throw Error("mismatch")}
```

Next: benchmark a hybrid using Uset and C feasibility before the quadratic, separately counting multiplications, divisibility checks, square roots and candidate-generation costs. No integer-complexity optimality claim. No Drive edits.
