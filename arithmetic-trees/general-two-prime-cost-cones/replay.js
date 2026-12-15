"use strict";
const ok=x=>{if(!x)throw Error("mismatch")};
const mod=(x,m)=>(x%m+m)%m;
let n=0,domain=0,strict=0,changes=0;
for(const third of [null,[2,2,4],[4,1,6],[1,4,5],[4,4,10]]){
 const M=[[2,1,3],[1,2,3],...(third?[third]:[])];
 const E=[...M,[-1,0,0],[0,-1,0]];
 const R=[{d:0,z:[0,0]},null,null];
 for(let k=0;k<2;k++)for(let r=0;r<3;r++)if(R[r])for(const [x,y,w] of E){
  const j=mod(r+x+y,3),d=R[r].d+w-x-y;
  if(!R[j]||d<R[j].d)R[j]={d,z:[R[r].z[0]+x,R[r].z[1]+y]};
 }
 const N=63,D=Array.from({length:N+1},()=>Array(N+1).fill(0));
 for(let x=0;x<=N;x++)for(let y=0;y<=N;y++)if(x||y)D[x][y]=Math.min(...M.map(([a,b,w])=>w+D[Math.max(0,x-a)][Math.max(0,y-b)]));
 for(let x=0;x<=N;x++)for(let y=0;y<=N;y++)if(x||y){
  const {d,z:[a,b]}=R[mod(x+y,3)],u=x-a,v=y-b;
  const j=(2*u-v)/3,k=(2*v-u)/3;
  ok(Number.isInteger(j)&&Number.isInteger(k));ok(D[x][y]>=x+y+d);
  if(j>=0&&k>=0){ok(D[x][y]===x+y+d);domain++}else if(D[x][y]>x+y+d)strict++;
  if(third?.[2]===4&&j>=0&&k>=0&&(x+y)%3&&d===0)changes++;
  n++;
 }
}
console.log(JSON.stringify({menus:5,n,domain,strict,changes}));
