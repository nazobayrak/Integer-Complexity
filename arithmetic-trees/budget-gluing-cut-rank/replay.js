'use strict';
const A=(v,m='check')=>{if(!v)throw Error(m);};
const choose=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v;};
function states(spec,K){
 const out=[];
 function rec(j,r,a){
  if(j===spec.length){out.push({a,g:K-r});return;}
  const [w,c]=spec[j];for(let x=0;x<=c&&x*w<=r;x++)rec(j+1,r-x*w,[...a,x]);
 }rec(0,K,[]);return out;
}
function rank(T,p){
 const mod=x=>(x%p+p)%p,H=T.map(a=>a.map(mod));let k=0;
 if(!H.length)return 0;
 for(let j=0;j<H[0].length&&k<H.length;j++){
  let i=k;while(i<H.length&&!H[i][j])i++;
  if(i===H.length)continue;[H[k],H[i]]=[H[i],H[k]];
  let a=1;while(mod(a*H[k][j])!==1)a++;
  for(let c=j;c<H[0].length;c++)H[k][c]=mod(a*H[k][c]);
  for(let d=k+1;d<H.length;d++){
   const x=H[d][j];if(!x)continue;
   for(let c=j;c<H[0].length;c++)H[d][c]=mod(H[d][c]-x*H[k][c]);
  }
  k++;
 }return k;
}
function model(X,L,R,K){
 const cross=states(X,K),left=states(L,K),right=states(R,K);
 const l=cross.flatMap((c,i)=>left.filter(u=>u.g+c.g<=K).map(u=>({i,g:c.g,l:u.g})));
 const r=cross.flatMap((c,i)=>right.filter(u=>u.g+c.g<=K).map(u=>({i,g:c.g,r:u.g})));
 const M=l.map(a=>r.map(b=>Number(a.i===b.i&&a.l+b.r+a.g<=K)));
 let expected=0;
 const ls=[...new Set(left.map(x=>x.g))],rs=[...new Set(right.map(x=>x.g))].sort((a,b)=>a-b);
 const piv=[];
 for(const [i,c] of cross.entries()){
  const cuts=new Map();
  for(const x of ls){
   const k=rs.filter(r=>r<=K-c.g-x).length;if(k>0&&!cuts.has(k))cuts.set(k,x);
  }
  expected+=cuts.size;
  for(const [k,x] of [...cuts].sort((a,b)=>a[0]-b[0])){
   const a=l.findIndex(a=>a.i===i&&a.l===x), b=r.findIndex(b=>b.i===i&&b.r===rs[k-1]);
   A(a>=0&&b>=0);piv.push([a,b]);
  }
 }
 const Q=piv.map(([a])=>piv.map(([,b])=>M[a][b]));
 A(Q.length===expected&&Q.every((r,i)=>r[i]===1&&r.slice(i+1).every(x=>x===0)),'triangular minor');
 return {M,Q,expected};
}
let simple=0,weighted=0,cells=0,errorChecks=0;
for(let K=0;K<=4;K++)for(let X=0;X<=3;X++)for(let L=0;L<=2;L++)for(let R=0;R<=2;R++){
 const m=model(...[X,L,R].map(d=>Array.from({length:d},()=>[1,K])),K);
 A(m.expected===choose(K+X+Number(L>0&&R>0),X+Number(L>0&&R>0)),'simple rank');
 for(const p of [2,3,5])A(rank(m.M,p)===m.expected,'simple field rank');
 simple++;cells+=m.M.length*m.M[0].length;
}
for(let K=1;K<=8;K++)for(let seed=0;seed<48;seed++){
 const X=Array.from({length:seed%3},(_,j)=>[1+(seed+2*j)%4,(j+seed)%4]);
 const L=Array.from({length:(seed>>1)%3},(_,j)=>[1+(seed+3*j)%5,(j+2*seed+1)%4]);
 const R=Array.from({length:(seed>>2)%3},(_,j)=>[1+(seed+2*j)%5,(j+seed+2)%4]);
 const m=model(X,L,R,K);
 for(const p of [2,5])A(rank(m.M,p)===m.expected,'weighted field rank');
 for(const p of [3,5]){
  const Q=m.Q, d=seed%2?2:1;
  const E=Q.map((r,i)=>r.map((z,j)=>((i+3*j+seed)%11)?0:1));
  const Z=Q.map((r,i)=>r.map((z,j)=>d*z-E[i][j]+p*(i-j)));
  const energy=E.flat().reduce((t,x)=>t+x*x,0);
  A(rank(Z,p)>=m.expected-energy,'cut rank under change');errorChecks++;
 }
 weighted++;cells+=m.M.length*m.M[0].length;
}
console.log(JSON.stringify({simple,weighted,cells,errorChecks},null,2));
