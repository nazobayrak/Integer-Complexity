'use strict';
const assert=(a,msg)=>{if(!a)throw Error(msg);};
const p=[1n];for(let i=1;i<=4000;i++)p.push(3n*p[i-1]);
const C=[0,1],N=3500;for(let i=2;i<=N;i++){let c=i;for(let a=1;2*a<=i;a++)c=Math.min(c,C[a]+C[i-a]);for(let a=2;a*a<=i;a++)if(i%a===0)c=Math.min(c,C[a]+C[i/a]);C[i]=c;}
function digit(n){let s=0n;while(n){s+=n%3n;n/=3n;}return s;}
assert(2n**19n<3n**12n,'n2');
assert(3n**24n>2n*4n**18n,'one addend one');
assert(3n**29n>5n**18n,'one addend two');
assert(2n**11n<3n**7n,'log comparison');
assert(100000n*2n**30n<3n**30n,'small exponential term');
assert(1000n*100000n**18n<1001n*99999n**18n,'relative factor');
assert(1000n*(8n*750000n-22n)>11n*531441n*1001n,'effective threshold');
const T=35,A=[[0n,0n,0n],[0n,1n,0n]];
for(let b=2;b<=T;b++){const R=A[b-1].slice();for(let j=1;2*j<=b;j++)for(let a=0;a<3;a++)for(let c=0;c<3;c++){const x=A[j][a],y=A[b-j][c];if(!x||!y)continue;if(x+y>R[(a+c)%3])R[(a+c)%3]=x+y;if(x*y>R[a*c%3])R[a*c%3]=x*y;}A.push(R);}
const totals={growth:0,residue:0,digit:0,merged:0,upperBoundRejected:0}, extras=[];
for(let n=2;n<=N;n++){
 const v=BigInt(n), d=digit(v), x=d*v**18n;
 assert(C[n]<=T,'mod-3 horizon');
 if(x>p[6*C[n]])totals.upperBoundRejected++;
 for(let b=1;b<C[n];b++){
  const e=A[b].reduce((x,y)=>x>y?x:y);
  if(v>e)totals.growth++;
  if(v>A[b][n%3])totals.residue++;
  if(x>p[6*b])totals.digit++;
  if(v>A[b][n%3] || x>p[6*b])totals.merged++;
  if(v<=A[b][n%3]&&x>p[6*b])extras.push([n,b,C[n],String(d)]);
 }
}
assert(totals.upperBoundRejected===0,'true budget rejected');
let gap=0,incrementalGap=0,gaps=[];
for(let k=6;k<=200;k++){
 const v=p[k]-(2n**BigInt(k)),x=digit(v)*v**18n;
 if(x>p[6*(3*k)])gap++;
 if(x>p[6*(3*k+2)]){incrementalGap++;gaps.push(k);}
}
let dyadic=0;for(let k=141;k<=200;k++){const v=2n**BigInt(k);if(digit(v)*v**18n>p[6*(2*k-1)])dyadic++;}
console.log(JSON.stringify({N,dyadic,totals,extraCount:extras.length,example:extras.slice(0,24),gapAtBudget3k:gap,gapAtBudget3kPlus2:incrementalGap,gaps}));
