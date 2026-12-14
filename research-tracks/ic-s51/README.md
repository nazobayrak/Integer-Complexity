# S51 joint cofactor inversion
Pinned input: https://github.com/nazobayrak/Integer-Complexity/blob/79e7a43ed5b1fd47906067173b3bfe54490a6edd/research-tracks/ic-s49/README.md

For fixed positive C0,...,Ck, base b>=2, cutoff T and nonnegative exponent budget L, Q=1+C0*b^w0*prod(1+Ci*b^wi) iff C0 divides Q-1 and one can choose a factor di=1+Ci*b^wi>T for each slot, successively dividing M=(Q-1)/C0 exactly, with terminal remainder b^r and r+sum wi<=L. Necessity is division of the identity; sufficiency is multiplication back with w0=r. Repeated coefficients are separate slots; a repeated divisor must divide the current remainder again. Enumerate exponents 0..remaining budget; terminal pure power test uses repeated exact division by b, including composite b. A divisor or modular pass is not a witness. Even exact inversion is only a witness to this relaxed shape until original costs are checked.

Inherited F=6565 consumes eight 3-atoms, so L=floor(608/3)-8=194 is conservative. No repeat of two-add scan. Q is exact. Every surviving ID has P=[5,2], E=1, same shapes as S49: first block root with four singleton children at slots 1..4; second block root with one singleton. All odd atom positions are 0. Among four singleton slots at least three have coefficient 1, and all have coefficient 1 or 2. Neither coefficient has any divisor of Q-1 above 45 in exponent range 0..194. Even the relaxed individual screen therefore excludes every ID. This uses Q-1, not N-1.

Exact IDs (label, tw, pos; common P,E,shapes inherited unchanged):
```
1  1000000  [0]
5  1000000  [0]
7  1000000  [0,0]
8  1000000  [0,0]
9  1000100  [0]
9  1001000  [0]
9  1010000  [0]
9  1100000  [0]
9  2000000  [0]
10 2000000  [0]
12 1000100  [0]
12 1001000  [0]
12 1010000  [0]
12 1100000  [0]
12 2000000  [0]
```
Counts 15 -> 0. Replay below accepts the JSON array from the pinned README (not the truncated examples in upstream replay). No upstream census rerun, no global 609 or dyadic conclusion.

```js
function replay(rows) {
 const assert=(x)=>{if(!x)throw Error('mismatch')};
 const N=3n**200n-2n**200n,F=6565n;
 assert(N%F===0n && F===1n+3n*(1n+3n**7n));
 const Q=N/F,V=Q-1n,L=194;
 const survivors=rows.filter(r=>!r.eliminated);
 assert(survivors.length===15);
 const expected=['1:1000000:0','5:1000000:0','7:1000000:0,0','8:1000000:0,0','9:1000100:0','9:1001000:0','9:1010000:0','9:1100000:0','9:2000000:0','10:2000000:0','12:1000100:0','12:1001000:0','12:1010000:0','12:1100000:0','12:2000000:0'];
 assert(JSON.stringify(survivors.map(r=>r.label+':'+r.tw.join('')+':'+r.pos.join(',')))===JSON.stringify(expected));
 const lists=[1n,2n].map(c=>Array.from({length:L+1},(_,w)=>({w,d:1n+c*3n**BigInt(w)})).filter(x=>V%x.d===0n));
 assert(lists[0].map(x=>x.w).join(',')==='0,1' && lists[1].length===0);
 for(const r of survivors){
  assert(r.P.join(',')==='5,2' && r.E==='1' && r.pos.every(p=>p===0));
  assert(r.shapes[0].child.map(x=>x.at+':'+x.A).join(',')==='1:1,2:1,3:1,4:1');
  assert(r.hits.length===1 && r.hits[0].length===1 && r.hits[0][0].F==='6565' && r.hits[0][0].u===1 && r.hits[0][0].v===7);
  assert(r.tw.slice(1,5).every(t=>t===0||t===1));
  assert(r.tw.slice(1,5).every(t=>lists[t].every(x=>x.d<=45n)));
 }
 return {before:15,after:0,Q:String(Q)};
}
```
