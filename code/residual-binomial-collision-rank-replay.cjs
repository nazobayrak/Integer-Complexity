'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>b?gcd(b,a%b):a,abs=x=>x<0n?-x:x;
const bgcd=(a,b)=>b?bgcd(b,a%b):abs(a);
let seed=1582027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),inc=(a,j)=>a.map((x,i)=>x+(i===j?1:0)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function det(A){let n=A.length;if(!n)return 1n;A=A.map(r=>r.map(BigInt));let d=1n,sign=1n;for(let k=0;k<n-1;k++){let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign;}let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let v=A[i][j]*p-A[i][k]*A[k][j];assert(v%d===0n,'Bareiss');A[i][j]=v/d;}for(let i=k+1;i<n;i++)A[i][k]=0n;d=p;}return sign*A[n-1][n-1];}
function independent(rows,r){let basis=[],original=[];for(let raw of rows){let v=raw.map(BigInt);for(let q of basis){let z=q.p;if(v[z]){let a=q.v[z],b=v[z];v=v.map((x,i)=>a*x-b*q.v[i]);let g=v.reduce((s,x)=>bgcd(s,x),0n);if(g>1n)v=v.map(x=>x/g);}}let p=v.findIndex(x=>x!==0n);if(p<0)continue;let g=v.reduce((s,x)=>bgcd(s,x),0n);v=v.map(x=>x/g);basis.push({p,v});original.push(raw);if(basis.length===r)break;}return original;}
let polys=0,products=0,certificates=0,rowsChecked=0,rankChecks=0,cofactorChecks=0,detChecks=0,largeRank=0,shorter=0,reversePredecessorChecks=0,byRank={};
function check(p,P,Q,reverseChoice){
 let shifts=P.map((c,i)=>c&&i?i:0).filter(Boolean),r=shifts.length,positions=Q.map((c,i)=>c?i:-1).filter(i=>i>=0),M=positions.length,forms=new Map([[0,Array(r).fill(0)]]);
 for(let t of positions.slice(1)){let js=shifts.map((s,i)=>forms.has(t-s)?i:-1).filter(i=>i>=0);assert(js.length,'predecessor');let j=reverseChoice===2?js.reduce((a,b)=>forms.get(t-shifts[a]).reduce((s,x)=>s+x,0)<=forms.get(t-shifts[b]).reduce((s,x)=>s+x,0)?a:b):reverseChoice?js.at(-1):js[0],w=inc(forms.get(t-shifts[j]),j);assert(w.reduce((a,b)=>a+b,0)<=M-1&&dot(w,shifts)===t,'form');forms.set(t,w);}
 let K=1+Math.max(...[...forms.values()].map(w=>w.reduce((a,b)=>a+b,0)));if(reverseChoice===2&&K<M)shorter++;
 if(Q.length>1)for(let t of shifts){assert(positions.slice(1).some(s=>t>=s&&P[t-s]),'reverse predecessor');reversePredecessorChecks++;}let seen=new Map,rows=[];
 for(let t of positions)for(let j=-1;j<r;j++){let x=t+(j<0?0:shifts[j]),w=j<0?forms.get(t):inc(forms.get(t),j);assert(dot(w,shifts)===x&&w.reduce((a,b)=>a+b,0)<=K,'product form');if(seen.has(x)){let row=sub(w,seen.get(x));assert(dot(row,shifts)===0&&row.reduce((s,x)=>s+Math.max(0,x),0)<=K&&row.reduce((s,x)=>s+Math.max(0,-x),0)<=K,'row bound');rows.push(row);rowsChecked++;}else seen.set(x,w);}
 let A=independent(rows,r);assert(A.length===r-1,'full collision rank');rankChecks++;
 let cof=Array.from({length:r},(_,i)=>(i%2?-1n:1n)*det(A.map(row=>row.filter((_,j)=>j!==i))));
 let g=cof.reduce((s,x)=>bgcd(s,x),0n);assert(g>0n,'cofactor rank');let ag=shifts.reduce((s,x)=>gcd(s,x),0);let s=cof[0]<0n?-1n:1n;for(let i=0;i<r;i++){assert(abs(cof[i])<=BigInt(K)**BigInt(r-1),'simplex minor');assert(s*cof[i]/g===BigInt(shifts[i]/ag),'primitive null vector');cofactorChecks++;}
 assert(Q.length-1<=(K-1)*shifts.at(-1),'degree bound');certificates++;if(r>=4)largeRank++;
 byRank[r]=(byRank[r]||0)+1;
}
for(let [p,emax] of [[2,8],[3,6],[5,4]])for(let E=1;E<=emax;E++){
 for(let n=0;n<p**E;n++){let P=[1],v=n;for(let i=1;i<=E;i++){P.push(v%p);v=Math.floor(v/p)}if(!P[E])continue;polys++;
  let Q=[1],Fmax=70-E;for(let t=1;t<=Fmax;t++){let x=0;for(let i=1;i<=Math.min(E,t);i++)x-=P[i]*Q[t-i];Q.push((x%p+p)%p);}
  for(let F=0;F<=Fmax;F++){if(!Q[F])continue;let okay=true;for(let t=F+1;t<F+E;t++){let x=0;for(let i=1;i<=E;i++)if(t-i<=F&&t-i>=0)x+=P[i]*Q[t-i];if(x%p){okay=false;break;}}
  if(okay){products++;let q=Q.slice(0,F+1);check(p,P,q,false);check(p,P,q,true);check(p,P,q,2);}}
 }
}
for(let d=1;d<=7;d++)for(let z=0;z<1000;z++){let M=1+rand(15),simplex=()=>{let a=Array(d).fill(0);for(let j=0;j<M;j++){let i=rand(d+1);if(i<d)a[i]++;}return a};let A=Array.from({length:d},()=>sub(simplex(),simplex()));assert(abs(det(A))<=BigInt(M)**BigInt(d),'det hull');detChecks++;}
console.log(JSON.stringify({polys,products,certificates,rowsChecked,rankChecks,cofactorChecks,detChecks,largeRank,shorter,reversePredecessorChecks,byRank}));