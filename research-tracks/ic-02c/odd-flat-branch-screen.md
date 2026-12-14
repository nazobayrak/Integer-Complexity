# Bounded odd flat-branch cancellation screen

Read Chapter 82 on main (blob 7e07e88c17410f0c9489eb1b8dda13864277536b) and IC-02C review (blob ac9ac13c898b6c916c74ef007b0380ab7694946f). Scope choice: normalized flat sums of an odd number of literal ones, P_m=1+x_1+...+x_(m-1), Q_n=1+y_1+...+y_(n-1), independent sign variables, m,n in {1,3,5,7}, m<=n. These are realizable additive branches with normalization fixing the first summand sign. This is not a search of branches with even signed magnitudes obtained by other normalization conventions.

Executed exhaustive sign enumeration in JavaScript: for each pair, x masks 0..2^(m-1)-1, y masks 0..2^(n-1)-1, P=m-2 popcount(x), Q=n-2 popcount(y). Retain |P|=|Q| (all nonzero). Test every affine F2 character on the combined mask against the cancellation bit 1 if P=Q else 0. Results (m,n,|C|,number of extending signed characters):
1,1,1,1
1,3,3,1
1,5,10,1
1,7,35,1
3,3,10,1
3,5,35,1
3,7,126,1
5,5,126,1
5,7,462,1
7,7,1716,1

Replay (JavaScript):
for (const m of [1,3,5,7]) for (const n of [1,3,5,7]) {
 if (m>n) continue;
 const pop=z=>z.toString(2).replace(/0/g,"").length;
 const C=[];
 for(let x=0;x<2**(m-1);x++) for(let y=0;y<2**(n-1);y++){
  const p=m-2*pop(x),q=n-2*pop(y);
  if(Math.abs(p)===Math.abs(q)) C.push([x+(y<<(m-1)),p===q?1:0]);
 }
 let ext=0;
 for(let a=0;a<2**(m+n-2);a++) for(let b=0;b<2;b++)
  if(C.every(([z,e])=>(b+pop(a&z))%2===e)) ext++;
 console.log(m,n,C.length,ext);
}

Exact module screen for every i>=1 under Chapter 82: all Q(c) odd, so T=diag(Q(c)) has determinant a 2-adic unit. As T A+⊂A⊂A+ and T B+⊂B⊂B+, determinant length zero forces A+=A and B+=B. The finite expansion quotients are both the zero module, not merely equal dimensions in a numerical approximation. Thus alpha=beta=0, Delta=a≤U_i/2. No pair can meet the requested conjunction, independently of U_i. The actual colon lattices M_i and numerical U_i were not computed; this is an early exact exclusion screen, not a complete colon enumeration. The sign check also rules out every pair independently: mod 4, epsilon=-P/Q≡-PQ since Q odd; P≡m*(-1)^popcount(x), Q≡n*(-1)^popcount(y). Hence epsilon is the restriction of a signed character. The proof is scoped to this odd-flat family; no claim about even-magnitude normalized branches or universal expansion inequality.

Next: obtain the precise normalization convention and actual child-colon definitions for a realizable branch family with even matching magnitudes, then calculate M_i before screening alpha-beta. No Drive edits.
