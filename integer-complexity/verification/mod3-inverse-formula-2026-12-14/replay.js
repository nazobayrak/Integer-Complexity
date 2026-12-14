'use strict';
const assert = require('node:assert/strict');
function table(m,B) {
  const D=Array.from({length:B+1},()=>Array(m).fill(0n)), M=BigInt(m);
  D[1][1%m]=1n;
  for(let k=2;k<=B;k++) for(let i=1;i<=k/2;i++)
    for(const x of D[i]) if(x) for(const y of D[k-i]) if(y)
      for(const n of [x+y,x*y]) {const r=Number(n%M); if(n>D[k][r])D[k][r]=n;}
  return D;
}
const D=table(3,241);
assert.deepEqual([13,16,19,19,22,25].map(l=>D[l][1]),[82n,256n,730n,730n,2188n,6562n]);
for(let l=17;l<=32;l++) for(let r=1;r<=2;r++) assert(8n*D[l][r]**3n<=3n**BigInt(l+1));
let pairs=0;
for(let k=4;k<=80;k++) {
  assert.equal(D[3*k+1][1],k===5?256n:3n**BigInt(k)+1n);
  for(let a=2;a<=k/2;a++) {
    const t=(1n+3n**BigInt(a))*(1n+3n**BigInt(k-a));
    assert(t>D[3*k+1][1]); pairs++;
  }
}
assert.equal(pairs,1521);
for(const [m,count] of [[3,0],[27,15],[54,26],[81,24]]) {
  const E=table(m,56); let got=0;
  for(let a=2;a<=6;a++) for(let b=a;b<=6;b++) for(let c=b;c<=6;c++) {
    const n=(1n+3n**BigInt(a))*(1n+3n**BigInt(b))*(1n+3n**BigInt(c));
    if(n>E[3*(a+b+c)+2][Number(n%BigInt(m))]) got++;
  }
  assert.equal(got,count);
  console.log('Triple modulus',m,'certificates:',got,'of 35');
}
console.log('Verified pairs:',pairs);
