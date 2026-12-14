'use strict';
const assert=(a,msg)=>{if(!a)throw Error(msg);};
const gen=T=>{
 const Q=[[0n,0n,0n],[0n,1n,0n]],As=[[0n,0n,0n],[0n,0n,0n]];
 for(let b=2;b<=T;b++){
  const R=Q[b-1].slice(),A=[0n,0n,0n];
  for(let j=1;j*2<=b;j++)for(let r=0;r<3;r++)for(let s=0;s<3;s++){
   const x=Q[j][r],y=Q[b-j][s];if(!x||!y)continue;
   if(x+y>A[(r+s)%3])A[(r+s)%3]=x+y;
   if(x*y>R[r*s%3])R[r*s%3]=x*y;
  }
  for(let r=0;r<3;r++)if(A[r]>R[r])R[r]=A[r];Q.push(R);As.push(A);
 }
 return [Q,As];
};
const E=b=>b<5?BigInt(b):[1n,4n,2n][b%3]*3n**BigInt(Math.floor(b/3)-(b%3===1?1:0));
const prediction=(q,r,X=3n**BigInt(q-2))=>[[6n*X+1n,6n*X+2n],[9n*X+1n,8n*X+8n],[12n*X+4n,12n*X+2n]][r];
const [Q,A]=gen(399);
const small=[[0,1n],[1,1n]]; // [0,1] marks no block, excluded in the next list.
for(let i=2;i<=9;i++)for(let r=1;r<=2;r++)if(A[i][r])small.push([i,A[i][r]]);
const options=new Map([['0/1',[0,1n]]]);let combos=[[0,1n]];
for(let j=1;j<=3;j++){combos=combos.flatMap(([t,u])=>small.slice(1).map(([s,v])=>[t+s,u*v]));for(const [s,v] of combos)options.set(s+'/'+v,[s,v]);}
assert(2n**111n*125n<3n**74n*27n,'all-small bound');
assert(28n**6n*125n<27n**6n*9n*27n,'two-big bound');
assert(448n**3n*9n**3n*3n<729n**3n*8n**3n,'one-big/four-small bound');
const analytic=[];
for(let r=0;r<=2;r++){
 const q=109,X0=3n**99n;
 const target=prediction(q,r,3n**8n),offset=[[1n,2n],[1n,8n],[4n,2n]][r];
 const win=[[],[]];
 for(const [s,v] of options.values()){
  const h=3*q+r-s;
  const B=v*E(h-1)/X0,R=Number(v%3n)-1;
  const st=target[R]-offset[R];
  assert(st>=B&&(st-B)*X0>=v-offset[R],JSON.stringify([r,s,String(v),String(B)]));
  if(st===B&&v===offset[R])win[R].push([s,String(v)]);
 }
 assert(win.every(x=>x.length),'no witness');
 analytic.push({r,witnesses:win,leadX0:target.map((x,i)=>String(x-offset[i])),const:offset.map(String)});
}
for(let b=23;b<=399;b++)assert(Q[b].slice(1).every((a,j)=>a===prediction(Math.floor(b/3),b%3)[j]),'bad predicted b='+b);
const example=[],miss=[];
for(let k=4;k<=132;k+=2){
 const value=3n**BigInt(k)-2n**BigInt(k);const bound=Q[3*k+1][2];
 (value>bound?example:miss).push([k,String(value),String(bound)]);
}
console.log(JSON.stringify({states:options.size,small:small.map(([s,v])=>[s,String(v)]),analytic,checked:[23,399],evenPassed:example.length,evenMiss:miss}));
