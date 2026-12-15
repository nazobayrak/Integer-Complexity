console.log(JSON.stringify((()=>{
const P=(a,n)=>BigInt(a)**BigInt(n),rng=n=>[...Array(n).keys()];
const abs=x=>x<0n?-x:x;
function det(M){
 const a=M.map(r=>r.slice()),n=a.length;let sign=1n,d=1n;
 if(n===0)return 1n;
 for(let k=0;k<n-1;k++){
  let j=k;while(j<n&&a[j][k]===0n)j++;if(j===n)return 0n;
  if(j!==k){[a[j],a[k]]=[a[k],a[j]];sign=-sign;}
  let t=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
   let z=t*a[i][j]-a[i][k]*a[k][j];if(z%d)throw Error("Bareiss division");a[i][j]=z/d;
  }
  for(let i=k+1;i<n;i++)a[i][k]=0n;
  d=t;
 }
 return sign*a[n-1][n-1];
}
function witness(A){
 const S=Array.from({length:A.length+1},()=>[]);
 for(let i=0;i<2**A.length;i++){
  const a=rng(A.length).filter(j=>i>>j&1);S[a.length].push(a);
 }
 for(let d=A.length;d>=0;d--)for(const I of S[d])for(const J of S[d]){
   const D=det(I.map(i=>J.map(j=>A[i][j])));if(D!==0n)return {d,D,I,J};
 }
 throw Error("empty minor");
}
function test(p,b,h,sz,t){
 const b0=P(p,b),G=P(p,h+b),del=t%(sz+1);
 const Y=rng(sz).map(i=>rng(sz).map(j=>i===j?b0:0n));
 const U=rng(sz).map(i=>rng(sz).map(j=>(i<del||j<del)?0n:(i===j?b0:0n)+BigInt((13*i+7*j+t)%5===0?1:0)));
 const Z=U.map((r,i)=>r.map((x,j)=>x-(i>=del&&j>=del&&(i*3+j+t)%17===0?G:0n)));
 const E=Y.map((r,i)=>r.map((x,j)=>x-U[i][j]));
 const F=E.flat().reduce((s,x)=>s+x*x,0n);const z=witness(Z),u=witness(U);
 if(z.d<sz-del-1)throw Error("unexpected extra rank loss in fixture");
 if(abs(u.D)%P(p,(h+b)*Math.max(0,u.d-z.d))!==0n)throw Error("p-adic divisibility");
 if(BigInt(sz-u.d)*b0*b0>F)throw Error("Frobenius rank loss");
 return [u.d,z.d,F];
}
let count=0,rational=0;
for(const p of [2,3,5])for(const b of [0,1,2,3])for(const h of [1,2,4])for(let sz=2;sz<=6;sz++)for(let t=0;t<=sz;t++){
 test(p,b,h,sz,t);count++;if(b)rational++;
}
// A fractional error entry need not have integer strength modulo 2, yet a determinant can preserve full rank.
const U=[[8n,1n],[0n,8n]],Z=[[8n,1n],[0n,8n-128n]];
if(det(U)!==64n||det(Z)===0n)throw Error("fractional control");
return {count,rational,example:{p:2,b:3,h:4,scaledMinorDet:String(det(U)),rank:witness(Z).d}};

})()));
