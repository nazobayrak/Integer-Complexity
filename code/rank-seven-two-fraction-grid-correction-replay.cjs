'use strict';
const {exact,edge}=typeof require==='function'?require('./rank-seven-edge-grid-high-precision-replay.cjs'):prior;
const mod=(a,b)=>(a%b+b)%b;
const assert=(x,m)=>{if(!x)throw Error(m)};
function inv(a,b){let x=1n,y=0n,c=b;a=mod(a,b);while(c){let q=a/c;[a,c]=[c,a-q*c];[x,y]=[y,x-q*y];}assert(a===1n,'unit');return mod(x,b);}
function powseries(R,s,n){let A=Array(n+1).fill(0n);A[0]=1n;for(let a=0;a<s;a++){let B=Array(n+1).fill(0n);for(let i=0;i<=n;i++)for(let j=0;i+j<=n;j++)B[i+j]+=A[i]*(R[j]??0n);A=B;}return A;}
function correction(d,eta,q,l,v,R,H,j){let out=0n,z=3n**BigInt(q);for(let s=1;s*eta<=j*d;s++){let T=powseries(R,s+1,j);for(let k=Math.ceil(s*eta/d);k<=j;k++){let loss=q*k-l*s;if(loss>=2*q)continue;out+=(-v)**BigInt(s)*3n**BigInt(loss)*BigInt(H[k*d-s*eta]??0)*T[j-k];}}return mod(out,z*z);}
function forced(d,eta,q,l,w,v,H){
 let z=3n**BigInt(q),R=edge(w,w*w,2,5),C=correction(d,eta,q,l,v,R,H,5);
 assert(C%z===0n,'correction loses at least q');
 let t=mod((C/z-w**4n)*inv(2n*w**3n,z),z);
 return mod(w*w+z*t,z*z);
}
let seed=1972027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,rows=0,terminal=0,strict=0,exceptional=0,zeroPrefix=0,positivePrefix=0,lowDepth=0,longGap=0,formulaChecks=0,signExceptions=0,shiftedStrict=0,boundaryEtaStrict=0,boundaryUnit=0,boundarySecondStrict=0,boundaryTwoUnits=0;
for(let d=2;d<=30;d++)for(let eta=d+1;eta<2*d;eta++)for(let trial=0;trial<16;trial++){
 let q=1+rand(5),l=1+rand(q),z=3n**BigInt(q),Z=z*z,w=BigInt(1+rand(Number(z)-1)),v=BigInt(1+rand(Number(3n**BigInt(l))-1));
 if(w%3n===0n)w++;if(v%3n===0n)v++;
 let H=Array.from({length:5*d+1},()=>rand(2));H[0]=H[d]=1;
 let u0=forced(d,eta,q,l,w,v,H);
 for(let u of [u0,mod(u0+z,Z),BigInt(1+rand(Number(Z)-1))]){
  if(!u||u%3n===0n)continue;
  let P=[[d,q,w],[eta,l,v],[2*d,2*q,u]],R=edge(w,u,2,5),X=exact(P,H,5*d,3n);
  for(let j=1;j<=5;j++){assert(X.G[j*d]===j*q,'exact grid depth');assert(mod(X.A[j*d]-R[j]-z*R[j-1]-correction(d,eta,q,l,v,R,H,j),Z)===0n,'second precision');rows++;}
  let pass=X.A[5*d]%Z===0n;assert(pass===(u===u0),'unique terminal congruence');
  if(pass){terminal++;let A=X.A[2*d];assert(A%z===0n,'depth at most q');
   let h3=4*d-3*eta,h4=5*d-4*eta,b3=h3<0?0:H[h3],b4=h4<0?0:H[h4],r=l===q?mod(w+v*BigInt(b3)+w*BigInt(b4),3n):mod(w,3n);
   assert(mod(A/z,3n)===r,'terminal first surviving digit');formulaChecks++;
   if(l<q){lowDepth++;assert(r!==0n,'shallower letter');}
   if(3*eta>4*d){longGap++;assert(r!==0n,'long gap');}
   if(r){strict++;}else{exceptional++;assert(l===q&&h3>=0&&b3===1,'unit-or-fraction disjunction');assert(b4?mod(v-w,3n)===0n:mod(v+w,3n)===0n,'sign condition');signExceptions++;if(h3===0){zeroPrefix++;if(H[eta-d]===0){assert(X.G[eta]===q&&X.A[eta]%3n!==0n,'boundary eta fraction');boundaryEtaStrict++;}else{assert(H[eta-d]===1,'boundary prefix unit');boundaryUnit++;let t=2*eta-d;if(H[2*(eta-d)]===0){assert(X.G[t]===q&&X.A[t]%3n!==0n,'boundary second shifted fraction');boundarySecondStrict++;}else{assert(H[2*(eta-d)]===1,'second boundary prefix unit');boundaryTwoUnits++;}}}else{positivePrefix++;let t=d+h3;assert(t>d&&t<2*d&&X.G[t]===q&&X.A[t]%3n!==0n,'shifted exact depth q');shiftedStrict++;}}
  }
  fixtures++;
 }
}
let out={fixtures,rows,terminal,strict,exceptional,zeroPrefix,positivePrefix,lowDepth,longGap,formulaChecks,signExceptions,shiftedStrict,boundaryEtaStrict,boundaryUnit,boundarySecondStrict,boundaryTwoUnits};if(typeof module!=='undefined'){module.exports={forced,correction,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
