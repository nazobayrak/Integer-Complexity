"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
let states=0,changed=0,faces=0;
for(let m=2;m<=7;m++){
 const Q=m<=5?5:4, side=Q+1,N=side**m,D=new Int32Array(N),A=Array.from({length:m},(_,i)=>side**i);
 for(let j=1;j<N;j++){
  const x=A.map(a=>Math.floor(j/a)%side),n=x.reduce((a,v)=>a+v,0),o=x.filter(v=>v%2).length;
  const k=j-x.reduce((a,v,i)=>a+(v>0?A[i]:0),0);
  D[j]=2*m-1+D[k];
  x.forEach((v,i)=>{if(v)D[j]=Math.min(D[j],2+D[j-Math.min(v,2)*A[i]])});
  ok(D[j]===n+o-(o===m?1:0));states++;
  if(o===m)changed++;else faces++;
 }
 let mixed=0;
 for(let mask=0;mask<1<<m;mask++){
  const q=A.reduce((z,a,i)=>z+a*(2+((mask>>i)&1)),0),bits=mask.toString(2).replace(/0/g,"").length;
  mixed+=(-1)**(m-bits)*D[q];
 }
 ok(mixed===-1);
}
console.log(JSON.stringify({dimensions:[2,3,4,5,6,7],states,changed,faces}));
