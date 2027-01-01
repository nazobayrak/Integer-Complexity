// Exact integral controls for the mirror and child-unit capacity.
'use strict';
const assert=require('node:assert/strict');
let grid=0,firstRows=0,mirror=0,left=0,right=0,both=0;
for(let q=2;q<=14;q++)for(let a=1;a<q;a++){let b=q-a;for(let x=1;x<=q;x++)for(let y=1;y<=q;y++)for(let A=1;A<q;A++)for(let B=1;B<q;B++){grid++;if(A*y+B*x!==q*q)continue;firstRows++;if(A*q+x*b>q*q||B*q+y*a>q*q)continue;mirror++;assert(x===q||y===q);assert.equal(A*q+x*b,q*q);assert.equal(B*q+y*a,q*q);if(x===q&&y===q)both++;else if(x===q)left++;else right++;}}
let caps=[];for(let [M,N,U,W] of [[6,12,2,8],[6,12,4,4],[3,24,1,16],[3,24,2,8]]){let max=0,att=[];for(let m=3;m<=M;m++)for(let n=3;n<=N;n++){let p=Math.min(m-1,U+M-m),r=Math.min(n-1,W+N-n),val=Math.floor((m*n+p*r+1)/2);if(val>max){max=val;att=[[m,n,p,r]]}else if(val===max)att.push([m,n,p,r]);}assert.equal(max,44);caps.push({M,N,U,W,max,att});}
console.log(JSON.stringify({grid,firstRows,mirror,left,right,both,caps}));
