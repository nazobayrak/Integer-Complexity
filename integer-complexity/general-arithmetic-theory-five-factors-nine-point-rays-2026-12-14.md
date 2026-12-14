# Exact stable complexity on two nine-point five-factor rays

General Arithmetic Theory, 2026-12-14 UTC.

**Theorem.** For coarse weights w=(1,1,1,2,3) or (1,1,2,2,2), let k_i=a w_i+h_i≥1, where a is a positive integer and the h_i are integers. Put B=Σ|h_i|, choose L≥1 so 3^(L+1) exceeds 32 and every coefficient sum in an efficient finite strict-defect-4 cover, and assume a>10(B+48L). Then for all integers r≥0,
`C(3^r ∏(1+3^k_i))=3(r+Σk_i)+5`.
The 9-point supports lie below the [previous ≥10-point theorem](https://github.com/nazobayrak/Integer-Complexity/blob/179771f3ba7a2f1803fca94b6767ce06a763d92e/integer-complexity/general-arithmetic-theory-five-comparable-repeated-interiors-2026-12-14.md). The result extends [IC-S22's antichain-only calculation](https://github.com/nazobayrak/Integer-Complexity/blob/d8c20de4d6af891a11c9856eae9540fc167193b5/research-tracks/ic-s22/nine-point-antichain.md) to every forest on these rays and transfers it to an exact complexity result. No broader nine-point theorem or numerical cover cutoff is claimed.

## Reduction

The band lift in the pinned ≥10-point theorem still gives its exact one-variable identity with the same constants: that part only needs the bound on starts and the defect-4 cover, not the support threshold. A cheaper formula would specialize to a positive forest polynomial with at most four active variables. The target's nine points require all four active and give no inactive extension. Its polynomial is P(z)=∏(1+β_i z^w_i), all β_i>0. Its support is 0,…,8 and all interiors have repeated representing subsets. Thus c_i c_(8−i)>c_0 c_8 for every interior i by the same subset-complement argument. A common positive factor does not affect the comparison.

Every candidate variable has a positive integer weight, and the sum is 8. Enumerate all compositions into four positive parts, removing only the component symmetries listed below. A four-vertex forest with at least nine formal monomials must be one of the following: four isolated vertices (16), a pair plus two isolated vertices (12), a fork plus an isolated vertex (10), two pairs (9), or a three-leaf star (9). This follows from the support count 1+product of child counts at each root; a connected four-vertex nonstar is ≤7, and a chain plus a singleton gives 8. In particular we need no assumption about polynomial factorization beyond the defining forest operations.

## Disposing of all five shapes

**Four isolated vertices.** Any interior singleton coefficient forces its complementary coefficient to be singleton, with product exactly c_0 c_8. To avoid this, all seven interiors must have formal multiplicity exactly two. The only sorted four weights giving this are (1,1,2,4), as either by enumeration or by noting that precisely two weights equal 1 and the other two sum to 6. The required factor 1+d z^4 has a root with argument π/4. All target weights are at most 3, so every target factor has strictly positive imaginary part at that root and is nonzero.

**Two pairs.** All nine monomials are distinct. The full term of either component alone is complementary to the full term of the other component alone, forcing equality of the complementary coefficient product to c_0 c_8. This contradicts the strict target comparison.

**One pair and two singletons.** The canonical enumeration uses coordinates (pair root, first singleton, second singleton, pair child), ordering the two singletons. If both contributing monomials at two complementary exponents are unique and form a complementary pair of vertex sets, the two pair terms must use opposite extremes of the pair (empty and full), not its middle term. The product of the corresponding formal coefficients equals c_0 c_8. After screening this way, the five compositions are 1124, 1142, 1241, 2141, 4121. Each has an isolated vertex of weight four, already impossible by the argument-of-root test, or an isolated vertex of weight two. For a weight-two binomial, evaluate at its positive imaginary root. Among target factors of weights 1,2,3, only a weight-two factor can vanish there, and its coefficient must equal that of the isolated binomial. Remove that factor from each side. Each remaining target still has seven distinct exponents 0,…,6 (weights (1,1,1,3) or (1,1,2,2)). The remaining candidate pair times singleton has at most 3·2=6. Contradiction.

**Fork and singleton.** Use coordinates (fork root, singleton, first child, second child), ordering the children. The unique-complement equality applies to the empty/full choices of the two components. After rejecting the composition with this equality, the candidates are 1124, 1214, 1412. Weight four of the singleton is impossible by the root angle; weight two can be canceled exactly as above, leaving a five-term fork against seven target exponents. For 1124 the singleton has weight one. The fork has a positive constant and monomials only at odd exponents (its root has weight one and its children weights two and four). At a positive imaginary root of any target weight-two factor, the fork has positive real part and the singleton binomial cannot vanish. This excludes the last possibility.

**Three-leaf star.** All nine terms are distinct. The root has weight one and the leaf weights are 1,2,4; their subset sums must yield 0,…,7 before multiplication by the root variable. On that eight-term part the complement about total exponent 9, rather than 8, gives c_2 c_7=c_1 c_8. For either target, let x_i run over its weight-one coefficients. Then c_1/c_0=Σx_i, c_7/c_8=Σ1/x_i, and c_2/c_0 is the sum of all x_ix_j over i<j plus the strictly positive sum of weight-two coefficients. Multiplying the pair sum by Σ1/x_i includes each x_i at least once (there are at least two linear factors). Thus c_2 c_7>c_1 c_8. Contradiction.

This exhausts the cheaper-cover possibilities. The comparison uses arbitrary positive real β_i, not only powers of three. An unsupported formal identity would not by itself yield a formula saving.

## Exact replay

The finite forest census covers all weights of sum eight and all necessary shapes, listing the surviving compositions under the uniqueness tests. It also checks 16,384 coefficient comparisons across 2,048 positive numeric assignments as a regression; the proofs above are symbolic.

~~~js
const ok=(x,name)=>{if(!x)throw Error(name)};
const shape={
 A:[-1,-1,-1,-1], P:[-1,-1,-1,0], F:[-1,-1,0,0],
 PP:[-1,-1,0,1], T:[-1,0,0,0]
};
const lists={};
const comp=(bins,i)=>bins[i].length===1&&bins[8-i].length===1&&(bins[i][0]^bins[8-i][0])===15;
for(const [name,p] of Object.entries(shape)){
 let records=[], tested=0,full=0;
 for(let u=1;u<=5;u++)for(let v=1;v<=6-u;v++)for(let s=1;s<=7-u-v;s++){
  const w=[u,v,s,8-u-v-s];
  if(name==='P'&&w[1]>w[2]||name==='F'&&w[2]>w[3]||
    name==='A'&&w.some((x,i)=>i>0&&x<w[i-1])||name==='T'&&(w[1]>w[2]||w[2]>w[3]))continue;
  tested++;const b=Array.from({length:9},()=>[]);
  for(let m=0;m<16;m++)if(p.every((j,i)=>j<0||!(m>>i&1)||(m>>j&1))){
   const k=w.reduce((z,x,i)=>z+((m>>i&1)?x:0),0);b[k].push(m);
  }
  if(b.some(z=>!z.length))continue;full++;
  if(name!=='T'&&b.some((_,k)=>k>0&&k<8&&comp(b,k)))continue;
  records.push(w.join(''));
 }
 lists[name]={tested,full,records};
}
ok(lists.A.records.join()==='1124'&&lists.P.records.join()==='1124,1142,1241,2141,4121'&&lists.F.records.join()==='1124,1214,1412'&&lists.PP.records.length===0&&lists.T.records.join()==='1124','shape census');
const W=[[1,1,1,2,3],[1,1,2,2,2]];let tested=0,checks=0;const prod=(a,b)=>{let p=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)p[i+j]+=a[i]*b[j];return p;};
const Q=(w,a)=>w.reduce((p,k,i)=>prod(p,[1n,...Array(k-1).fill(0n),a[i]]),[1n]);
for(const w of W){
 const v=Q(w,[1n,1n,1n,1n,1n]);ok(v.length===9&&v.slice(1,8).every(x=>x>=2n),'multiplicities');
 for(let m=0;m<1024;m++){let k=m,a=Array.from({length:5},()=>{const x=1n+BigInt(k%4);k>>=2;return x});const c=Q(w,a);
 for(let i=1;i<8;i++){ok(c[i]*c[8-i]>c[0]*c[8],'strict complement');checks++;}
 ok(c[2]*c[7]>c[1]*c[8],'star contrast');checks++;tested++;
 }
}
console.log({lists,tested,checks});
~~~

Drive reconciliation: checked the canonical proof register and private migration ledger; no exact duplicate of this new scoped theorem or replay was identified. No Drive edits. The next distinct case is (1,1,1,1,4), where the target's quartic factor defeats the same angle obstruction and leaves a genuinely different factor comparison.
