'use strict';
function orderList(base,M,m){const a=[];let x=1;for(let i=0;i<m;i++){a.push(x);x=x*base%M;}if(x!==1||new Set(a).size!==m)throw Error('wrong order');return a;}
function mod(x,p){return (x%p+p)%p;}
function pol(p,m){
 let a=Array(m).fill(0);a[0]=1;const z=[a[0]];
 for(let e=1;e<=3*(m-1);e++){
  a=a.map((x,j)=>mod(a[(j+m-1)%m]-x,p));z.push(a[0]);
 }
 return z;
}
let checks=0,traces=0,groups=0;
for(const [p,H] of [[2,5],[3,3],[5,2],[7,1]]){
 for(let h=1;h<=H;h++){
  const m=p**h,M=p**(h+(p===2?2:1)),b=p===2?5:1+p,L=orderList(b,M,m);
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let k=0;k<m;k++){
   if(((L[i]*L[j]*L[k])%M===1)!==((i+j+k)%m===0))throw Error('wrong tensor lift');
   checks++;
  }
  const z=pol(p,m);
  for(let i=0;i<m;i++)for(let j=0;j<m;j++)for(let k=0;k<m;k++){
   const x=i+j+k, y=x>=m?0:mod((-1)**x,p);
   if(z[x]!==y)throw Error('wrong trace transformation');
   traces++;
  }
  groups++;
 }
}
console.log(JSON.stringify({groups,checks,traces}));
