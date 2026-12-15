'use strict';
const mod=(a,m)=>((a%m)+m)%m;
function vp(x,p,q){let h=0;while(h<q&&x%p===0){x/=p;h++;}return h;}
function inv(a,m){let x=1,y=0,b=m;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}if(a!==1)throw Error('nonunit');return mod(x,m);}
function constraint(p,q,t){
 const M=p**q,h=vp(t,p,q);
 return {p,q,M,h,L:p**(q-h),u:h<q?t/(p**h):0};
}
function option(y,w,C){
 const key=[],ds=[];
 for(const {p,q,h,L} of C){
  const j=vp(y,p,q);
  if(h===q)ds.push(q-j+1);
  else{if(j>h)return null;key.push(j,mod(y/(p**j),L));}
 }
 return {y,w,key:key.join('/'),ds};
}
function request(x,N,C){
 const key=[],ds=[];
 for(const {p,q,h,L,u} of C){
  const j=vp(x,p,q);
  if(h===q)ds.push(j+1);
  else{if(j>h)return null;key.push(h-j,mod(u*inv(mod(x/(p**j),L),L),L));}
 }
 // Division estimate is corrected by exact integer multiplication.
 let cut=Math.ceil(N/x);
 while((cut-1)*x>=N)cut--;
 while(cut*x<N)cut++;
 return {key:key.join('/'),ds,cut};
}
function fast(Y,X,C,stats){
 const ds=C.filter(v=>v.h===v.q).map(v=>v.q+1),A=ds[0]??1,B=ds[1]??1;
 const map=new Map(),ans=X.map(()=>Infinity);
 const points=Y.map(v=>option(v.y,v.w,C)).filter(v=>v!==null).sort((a,b)=>b.y-a.y);
 const req=X.map((v,i)=>{const r=request(v.x,v.N,C);return r&&{...r,i};}).filter(v=>v!==null).sort((a,b)=>b.cut-a.cut);
 stats.points+=points.length;stats.requests+=req.length;
 const pos=(i,j)=>i*(B+1)+j;
 function put(z){
  let at=map.get(z.key);
  if(!at){at=new Array((A+1)*(B+1)).fill(Infinity);map.set(z.key,at);}
  for(let i=z.ds[0]??1;i<=A;i+=i&-i)for(let j=z.ds[1]??1;j<=B;j+=j&-j){
   const k=pos(i,j);at[k]=Math.min(at[k],z.w);stats.writes++;
  }
 }
 function get(z){
  const at=map.get(z.key);if(!at)return Infinity;
  let best=Infinity;
  for(let i=z.ds[0]??1;i>0;i-=i&-i)for(let j=z.ds[1]??1;j>0;j-=j&-j){best=Math.min(best,at[pos(i,j)]);stats.reads++;}
  return best;
 }
 let j=0;for(const z of req){
  while(j<points.length&&points[j].y>=z.cut)put(points[j++]);
  ans[z.i]=get(z);
 }
 stats.inserted+=j;stats.peakCells=Math.max(stats.peakCells,map.size*(A+1)*(B+1));return ans;
}
function baseline(Y,X,M,t,st){
 return X.map(v=>{let ans=Infinity;for(const b of Y){st.pairs++;const z=v.x*b.y;if(z>=v.N&&z%M===t)ans=Math.min(ans,b.w);}return ans;});
}
const begin=globalThis.performance?.now.bind(globalThis.performance)??Date.now;
let ta=0,tb=0,seed=110231;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>4)%n;}
const stats={pairs:0,rows:0,feasible:0,points:0,requests:0,inserted:0,writes:0,reads:0,peakCells:0,modeRows:[0,0,0]};
for(const [p,q,r,s] of [[2,7,3,5],[3,4,5,3],[2,9,7,3]])for(let i=0;i<54;i++){
 const Mp=p**q,Mr=r**s,M=Mp*Mr;
 // fixed batch target; include zero, mixed and nonzero cases.
 const kp=i%3===0?0:i%3===1?rand(q):rand(q);
 const tp=i%3===0||i%6===1?0:p**kp;
 const tr=i%3===0||i%6===4?0:r**rand(s);
 let t=tp;while(t%Mr!==tr)t+=Mp;
 const C=[constraint(p,q,tp),constraint(r,s,tr)];
 const Y=Array.from({length:400},()=>({y:1+rand(17000),w:1+rand(140)}));
 const X=Array.from({length:123},()=>({x:1+rand(19000),N:rand(135000001)}));
 let u=begin();const a=baseline(Y,X,M,t,stats);ta+=begin()-u;
 u=begin();const b=fast(Y,X,C,stats);tb+=begin()-u;
 if(a.some((x,j)=>x!==b[j]))throw Error('mismatched weighted row');
 stats.rows+=X.length;stats.feasible+=a.filter(isFinite).length;
 stats.modeRows[C.filter(z=>z.q===z.h).length]+=X.length;
}
console.log(JSON.stringify(stats));
if(typeof process!=='undefined'&&process.argv.includes('--timing'))console.error(JSON.stringify({baselineMs:Math.round(ta),groupedMs:Math.round(tb)}));
