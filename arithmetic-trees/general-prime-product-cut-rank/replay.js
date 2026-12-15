'use strict';
const pow=(p,q)=>p**q;
function val(x,p,q){let i=0;for(;i<q&&x%p===0;i++)x/=p;return i;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a);}
function local(p,q,t){
 const M=pow(p,q),h=val(t,p,q),keys=[];
 if(h===q) for(let i=0;i<=q;i++)keys.push({x:pow(p,i)%M,y:pow(p,q-i)%M,i});
 else{
  const L=pow(p,q-h),T=t/pow(p,h);
  for(let i=0;i<=h;i++)for(let u=1;u<L;u++)if(gcd(u,p)===1){
   let v=1;while((u*v-T)%L!==0)v++;
   keys.push({x:pow(p,i)*u,y:pow(p,h-i)*v,i,u,v});
  }
 }
 return {M,keys,row:(x,k)=>h===q?val(x,p,q)>=k.i:val(x,p,q)===k.i&&x/pow(p,k.i)%pow(p,q-h)===k.u,
 col:(y,k)=>h===q?val(y,p,q)>=q-k.i:val(y,p,q)===h-k.i&&y/pow(p,h-k.i)%pow(p,q-h)===k.v};
}
let cells=0, cores=0, locals=0,jointCells=0,maxJoint=0;
for(const [p,q] of [[2,6],[3,4],[5,2],[7,2]])for(let t=0;t<pow(p,q);t++){
 const a=local(p,q,t);locals++;
 for(let x=0;x<a.M;x++)for(let y=0;y<a.M;y++){
  const expected=(x*y-t)%a.M===0;
  if(a.keys.some(k=>a.row(x,k)&&a.col(y,k))!==expected)throw Error('local cover');
  cells++;
 }
 for(let i=0;i<a.keys.length;i++)for(let j=0;j<a.keys.length;j++){
  const actual=(a.keys[i].x*a.keys[j].y-t)%a.M===0;
  if(actual!==(t===0?i>=j:i===j))throw Error('nontriangular core');
  cores++;
 }
}
for(const [p,q,r,s] of [[2,4,3,2],[2,3,5,2],[3,2,7,1]])for(const t of [0,1,p,r,p*r,2*p*r,17]){
 const a=local(p,q,t%pow(p,q)),b=local(r,s,t%pow(r,s)),N=a.M*b.M;
 const crt=(x,z)=>{for(let v=x;v<N;v+=a.M)if(v%b.M===z)return v;throw Error('CRT');};
 const xy=a.keys.flatMap(k=>b.keys.map(l=>[crt(k.x,l.x),crt(k.y,l.y)]));
 maxJoint=Math.max(maxJoint,xy.length);
 for(let i=0;i<xy.length;i++)for(let j=0;j<xy.length;j++){
  const z=(xy[i][0]*xy[j][1]-t)%N===0;
  if((i===j&&!z)||(i<j&&z))throw Error('nontriangular joint core');
  jointCells++;
 }
}
console.log(JSON.stringify({locals,cells,cores,jointCells,maxJoint}));
