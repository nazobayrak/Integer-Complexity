'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,p)=>(a%p+p)%p,gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,key=x=>x.join(','),plus=(a,b)=>a.map((x,i)=>x+b[i]),minus=(a,b)=>a.map((x,i)=>x-b[i]);
function normal(r){let g=r.map(BigInt).reduce(gcd,0n);if(!g)return null;let z=r.map(x=>BigInt(x)/g);if(z.find(Boolean)<0n)z=z.map(x=>-x);return z;}
function grouped(P,Q){let map=new Map;for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++){let v=plus(P[i],Q[j]),k=key(v),g=map.get(k);if(!g){g={v,pair:[i,j],terms:[]};map.set(k,g);}g.terms.push([i,j]);}return[...map.values()];}
function matrix(rows,P,Q,coeff,p,constraints){let n=Q.length,zero=key(P[0]),top=key(plus(P.at(-1),Q.at(-1))),A=rows.map(row=>{let r=new Int8Array(n+1);for(let[i,j]of row.terms)r[j]=mod(r[j]+coeff[i],p);let k=key(row.v);if(k===zero)r[n]=1;if(k===top)r[n-1]=mod(r[n-1]-coeff.at(-1),p);return r;});
 const fixed=new Map([[0,1]]);for(let c of constraints){let v=c.digit===undefined?mod(c.factor,p):c.digit;if(c.digit===undefined){if(c.powers){for(let j=0;j<c.powers.length;j++)for(let k=0;k<c.powers[j];k++)v=mod(v*coeff[j+1],p);}else v=mod(v*coeff[c.p],p);}if(fixed.has(c.q)&&fixed.get(c.q)!==v)return null;fixed.set(c.q,v);}for(let [j,v]of fixed){let r=new Int8Array(n+1);r[j]=1;r[n]=v;A.push(r);}return A;}
function candidates(rows,y){
 let map=new Map;for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)if(y[i]!==y[j]){const r=normal(minus(rows[i].v,rows[j].v));if(r&&r.some(x=>x<0n)&&r.some(x=>x>0n))map.set(key(r),{left:rows[i].pair,right:rows[j].pair});}return map;
}
function eliminate(M,p,n,rows){let A=M.map(x=>x.slice()),m=A.length,Y=Array.from({length:m},(_,i)=>{let v=new Int8Array(m);v[i]=1;return v;}),k=0;
 for(let col=0;col<n;col++){let r=k;while(r<m&&!A[r][col])r++;if(r===m)continue;[A[k],A[r]]=[A[r],A[k]];[Y[k],Y[r]]=[Y[r],Y[k]];let inv=1;while(mod(inv*A[k][col],p)!==1)inv++;if(inv!==1){for(let j=col;j<=n;j++)A[k][j]=mod(A[k][j]*inv,p);for(let j=0;j<m;j++)Y[k][j]=mod(Y[k][j]*inv,p);}
  for(let i=k+1;i<m;i++)if(A[i][col]){let c=A[i][col];for(let j=col;j<=n;j++)A[i][j]=mod(A[i][j]-c*A[k][j],p);for(let j=0;j<m;j++)Y[i][j]=mod(Y[i][j]-c*Y[k][j],p);}k++;
 }
 let best=null,dual=null,incons=0;for(let i=k;i<m;i++)if(A[i][n]){incons++;let cand=candidates(rows,Y[i]);if(best===null||cand.size<best.size){best=cand;dual=Y[i];if(!cand.size)break;}}
 if(best===null)return{consistent:true};
 for(let j=0;j<=n;j++){let z=0;for(let i=0;i<m;i++)z=mod(z+dual[i]*M[i][j],p);assert(j<n?z===0:z!==0,'dual witness');}
 return{consistent:false,candidates:best,incons};
}
function obligation(P,Q,p=3,constraints=[]){let rows=grouped(P,Q),all=new Map,tests=0,dead=0;let coeff=[1];function rec(i){if(i===P.length){tests++;let M=matrix(rows,P,Q,coeff,p,constraints);if(!M){dead++;return false;}let r=eliminate(M,p,Q.length,rows);if(r.consistent)return true;for(let[k,v]of r.candidates)all.set(k,v);if(!r.candidates.size)dead++;return false;}
 for(let w=1;w<p;w++){coeff.push(w);let ok=rec(i+1);coeff.pop();if(ok)return true;}return false;}
 let ok=rec(1);return{consistent:ok,candidates:ok?[]:[...all.values()],tests,dead};
}
function fixed(P,Q,coeff,p,z){let rows=grouped(P,Q),M=matrix(rows,P,Q,coeff,p,[]);let r=new Int8Array(Q.length+1);r[Q.length-1]=1;r[Q.length]=z;M.push(r);return eliminate(M,p,Q.length,rows).consistent;}
let seed=172027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let controls=0,consistent=0,dual=0,edges=0,zero=0,known=0;
for(let z=0;z<1000;z++){let e=2+rand(5),f=e+1+rand(5),P=[[0,0]],Q=[[0,0]];for(let i=0;i<2;i++){let v=[rand(e),rand(e)];if(v.some(Boolean)&&!P.some(x=>key(x)===key(v)))P.push(v);}P.push([e,e]);for(let i=0;i<5;i++){let v=[rand(f),rand(f)];if(v.some(Boolean))Q.push(v);}Q.push([f,f]);let R=obligation(P,Q),exists=false,c=[1];function rec(i){if(i===P.length){for(let z of [1,2])if(fixed(P,Q,c,3,z))exists=true;return;}for(let v of [1,2]){c.push(v);rec(i+1);c.pop();}}rec(1);assert(exists===R.consistent,'top coefficient elimination');controls++;consistent+=Number(exists);if(!exists){dual++;edges+=R.candidates.length;if(!R.candidates.length)zero++;}}
for(let z=0;z<100;z++){let d=1+rand(4),n=2+rand(5),P=[[0],[d]],Q=Array.from({length:n+1},(_,i)=>[i*d]);let R=obligation(P,Q,3,[{q:1,p:1,factor:-1}]);assert(R.consistent,'known essential residue');known++;}

let knownFour=0;
for(let [d,j,e,f] of [[3,4,5,19],[6,8,9,17],[9,12,13,27],[4,5,7,19],[3,5,6,34]])for(let w of [1,2])for(let v of [1,2])for(let u of [1,2]){
 let Q=[1];for(let t=1;t<=f;t++)Q[t]=mod(-w*(Q[t-d]??0)-v*(Q[t-j]??0)-u*(Q[t-e]??0),3);let H=Array(e+f+1).fill(0);for(let[a,b]of[[0,1],[d,w],[j,v],[e,u]])for(let t=0;t<=f;t++)H[t+a]=mod(H[t+a]+b*Q[t],3);if(!H.at(-1)||H.slice(1,-1).some(Boolean))continue;
 let supp=Q.map((v,i)=>v?[i]:null).filter(Boolean),constraints=[{q:supp.findIndex(x=>x[0]===d),powers:[1,0,0],factor:-1},{q:supp.findIndex(x=>x[0]===j),powers:[0,1,0],factor:-1}];
 if(e!==6||d!==3)constraints.push({q:supp.findIndex(x=>x[0]===e),powers:[0,0,1],factor:-1});
 assert(constraints.every(x=>x.q>=1)&&obligation([[0],[d],[j],[e]],supp,3,constraints).consistent,'known four-letter residual');knownFour++;
}
const out={controls,consistent,dual,edges,zero,known,knownFour};
if(typeof module!=='undefined'){module.exports={obligation,groups:grouped,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
