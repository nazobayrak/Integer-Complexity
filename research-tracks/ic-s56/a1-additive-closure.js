const N=158026822551946025662809795015932266906n,B=245;
const assert=require('node:assert/strict');
let E=[0n,1n];for(let k=2;k<=B;k++){let v=0n;for(let i=1;i<=k-i;i++)for(let x of [E[i]+E[k-i],E[i]*E[k-i]])if(x>v)v=x;E.push(v)}
let cap=0n;for(let i=1;i<=B-i;i++)if(E[i]+E[B-i]>=N&&E[i]>cap)cap=E[i];
assert.equal(cap,4n);
for(let [m,a,expected] of [[8,4,142334428324925703934006054272813545838n],[27,3,138414486804106287586345868542603107328n]]){
let M=BigInt(m),D=Array.from({length:B},()=>Array(m).fill(0n));D[1][1]=1n;
for(let k=2;k<B;k++){let row=D[k-1].slice();for(let i=1;i<=k-i;i++)for(let x of D[i])if(x)for(let y of D[k-i])if(y)for(let z of [x+y,x*y]){let r=Number(z%M);if(z>row[r])row[r]=z}D[k]=row}
let n=N-BigInt(a),k=B-a,r=Number(n%M);assert.equal(D[k][r],expected);assert(n>D[k][r]);console.log('A:'+a,n.toString(),k,m,r,expected.toString());
}
