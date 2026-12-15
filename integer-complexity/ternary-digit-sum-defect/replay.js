'use strict';
const assert=(x,m='assert')=>{if(!x)throw Error(m);};
const digits=n=>[...n.toString(3)].reduce((x,y)=>x+Number(y),0);
const N=8192,C=[0,1],P=[1n],grid=32n, logs=new Map();
function dlog(s){
 if(!logs.has(s)){
  const v=BigInt(s)**grid;
  let h=0n;while((1n<<h)<v)h++;
  logs.set(s,h);
 }
 return logs.get(s);
}
let upperGridChecked=0, lowerGridChecked=0;
for(let n=1;n<=N;n++){
 if(n>=2){
  let v=n;
  for(let j=1;2*j<=n;j++)v=Math.min(v,C[j]+C[n-j]);
  for(let d=2;d*d<=n;d++)if(n%d===0)v=Math.min(v,C[d]+C[n/d]);
  C[n]=v;
 }
 const log=dlog(digits(BigInt(n))), s=BigInt(n)**(3n*grid);
 const left=3n**(BigInt(C[n])*grid)*8n**log, right=s*9n**log;
 if(left>=right)upperGridChecked++;
 const h=((1n<<log)===BigInt(digits(BigInt(n)))**grid)?log:log-1n;
 assert(3n**(BigInt(C[n])*grid)*8n**h>=s*9n**h,String(n));
 lowerGridChecked++;
}
const examples=[];
let U=1n,V=1n, borrow=0;
for(let k=1;k<=4096;k++){
 U*=3n;V*=2n;
 const R=U-V,a=V-1n,L=a.toString(3).length,s=digits(R);
 assert(R.toString(3).startsWith('2'.repeat(Math.max(0,k-L))),String(k));
 assert(s===2*k-digits(a),String(k));
 borrow++;
 if([20,120,141,200,500,1024,4096].includes(k)){
  const h=BigInt(Math.floor(Math.log2(s)));assert(1n<<h<=BigInt(s)&&BigInt(s)<1n<<(h+1n));
  let b=3*k-4;
  while(3n**BigInt(b)*8n**h<R**3n*9n**h)b++;
  examples.push({k,L,s,integerLowerBound:b});
 }
}
console.log(JSON.stringify({N,upperGridChecked,lowerGridChecked,borrow,examples},null,2));
