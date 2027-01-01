"use strict";
// General Newton-edge short-window residue decoding: exact independent brute controls.

let p=3;const mod=x=>((x%p)+p)%p;
function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function deg(a){return a.length-1}
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))))}
function scale(a,c){return trim(a.map(x=>mod(x*c)))}
function sub(a,b){return add(a,scale(b,-1))}
function shift(a,j){return a.length?Array(j).fill(0).concat(a):[]}
function mul(a,b){if(!a.length||!b.length)return[];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)}
function inv(a){for(let i=1;i<p;i++)if(mod(a*i)===1)return i;throw Error("inverse")}
function div(a,b){if(!b.length)throw Error("zero divisor");let n=deg(b),r=a.slice(),q=Array(Math.max(0,r.length-n)).fill(0),bi=inv(b[n]);for(let k=deg(r);k>=n;k--){let t=mod(r[k]*bi);q[k-n]=t;if(t)for(let j=0;j<=n;j++)r[k-n+j]=mod(r[k-n+j]-t*b[j]);}return [trim(q),trim(r.slice(0,n))]}
function rem(a,b){return div(a,b)[1]}
function gcd(a,b){while(b.length)[a,b]=[b,rem(a,b)];return a.length?scale(a,inv(a.at(-1))):[]}
function pow(a,n,G=null){let x=[1];while(n){if(n%2)x=G?rem(mul(x,a),G):mul(x,a);n=Math.floor(n/2);if(n)a=G?rem(mul(a,a),G):mul(a,a)}return x}
function vecPoly(v){return trim(v.slice())}
function polys(w,monic=false){let n=p**w,out=[];for(let i=0;i<n;i++){let j=i,a=[];for(let k=0;k<w;k++){a.push(j%p);j=Math.floor(j/p)}if(monic)a.push(1);out.push(trim(a))}return out}
function key(a){return a.join(",")}
function nullvec(A,n){A=A.map(r=>r.slice());let piv=[],k=0;for(let j=0;j<n&&k<A.length;j++){let i=k;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[k]]=[A[k],A[i]];let t=inv(A[k][j]);for(let z=j;z<n;z++)A[k][z]=mod(A[k][z]*t);for(let a=k+1;a<A.length;a++)if(A[a][j]){let b=A[a][j];for(let z=j;z<n;z++)A[a][z]=mod(A[a][z]-b*A[k][z])}piv.push(j);k++}
 if(piv.length===n)return null;let x=Array(n).fill(0),j=n-1;while(piv.includes(j))j--;x[j]=1;for(let i=piv.length-1;i>=0;i--){let v=0;for(let z=piv[i]+1;z<n;z++)v=mod(v+A[i][z]*x[z]);x[piv[i]]=mod(-v)}return trim(x)}
function cap(G,T,q){return gcd(G,sub(T,q))}
function brute(G,T,r,w){let out=[];for(let q of polys(w)){let C=cap(G,T,q);if(deg(C)>=r)out.push([q,C])}return out}
function recUnique(G,T,r,w){let n=deg(G),s=n-r;let cols=Array.from({length:s+1},(_,i)=>rem(shift(T,i),G)),A=[];for(let i=s+w;i<n;i++)A.push(cols.map(x=>x[i]||0));
 let E=nullvec(A,s+1);if(!E)return[];let P=rem(mul(E,T),G),[q,rr]=div(P,E);if(rr.length||deg(q)>=w)return[];let C=cap(G,T,q);if(deg(C)<r)throw Error("unique cap degree");return [[q,C]]}
function binoms(d){let C=[[1]];for(let i=1;i<=d;i++)C.push(Array.from({length:i+1},(_,j)=>mod((C[i-1][j-1]||0)+(C[i-1][j]||0))));return C}
function stripX(Q){let v=Infinity;for(let x of Q)if(x.length){let j=x.findIndex(z=>z);v=Math.min(v,j)}if(v===Infinity)throw Error("zero bivariate");return Q.map(x=>trim(x.slice(v)))}
function evalY(Q,q){let a=[];for(let j=Q.length-1;j>=0;j--)a=add(mul(a,q),Q[j]);return a}
function roots(Q,w){let out=[],C=binoms(Q.length-1);
 function recurse(B,coeffs){if(coeffs.length===w){let q=trim(coeffs.slice());if(!evalY(Q,q).length)out.push(q);return}B=stripX(B);let spec=trim(B.map(x=>x[0]||0));if(spec.length<=1)return;
 for(let c=0;c<p;c++){let v=0;for(let j=spec.length-1;j>=0;j--)v=mod(v*c+spec[j]);if(v)continue;let R=Array.from({length:B.length},()=>[]);let cp=[1];for(let i=1;i<B.length;i++)cp.push(mod(cp.at(-1)*c));for(let j=0;j<B.length;j++)if(B[j].length)for(let k=0;k<=j;k++){let a=mod(C[j][k]*cp[j-k]);if(a)R[k]=add(R[k],shift(scale(B[j],a),k))}recurse(R,[...coeffs,c]);}
 }
 recurse(Q,[]);return out
}
function interpolate(G,T,r,w){let n=deg(G),d=w-1,s=1;if(d<1)return brute(G,T,r,w);let mons;
 while(true){mons=[];for(let j=0;j*d<s*r;j++)for(let i=0;i+j*d<s*r;i++)mons.push([i,j]);if(mons.length>n*s*(s+1)/2)break;s++}
 let gm=[ [1] ];for(let a=1;a<=s;a++)gm.push(mul(gm.at(-1),G));let maxj=mons.at(-1)[1],C=binoms(maxj),tp=[[1]];for(let j=1;j<=maxj;j++)tp.push(rem(mul(tp.at(-1),T),gm[s]));
 let A=[];for(let a=0;a<s;a++){let g=gm[s-a],cols=mons.map(([i,j])=>j<a?[]:scale(rem(shift(tp[j-a],i),g),C[j][a]));for(let k=0;k<deg(g);k++)A.push(cols.map(v=>v[k]||0))}
 let x=nullvec(A,mons.length);if(!x)throw Error("interpolation dimension");let Q=Array.from({length:maxj+1},()=>[]);for(let k=0;k<mons.length;k++)if(x[k]){let [i,j]=mons[k];Q[j][i]=x[k]}Q=Q.map(a=>trim(Array.from(a,x=>x||0)));let out=[];for(let q of roots(Q,w)){let C0=cap(G,T,q);if(deg(C0)>=r)out.push([q,C0])}return out
}
function norm(A){return A.map(([q,c])=>key(q)+":"+key(c)).sort().join("|")}
function choose(n,k){if(k>n||k<0)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x}
function packing(caps,M,r,W){let m=caps.length;if(BigInt(m)*choose(r,W)>choose(M,W))throw Error("packing");if(r*r>M*(W-1)&&m*(r*r-M*(W-1))>M*(r-W+1))throw Error("Johnson bound");for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)if(deg(gcd(caps[i],caps[j]))>=W)throw Error("overlap")}
function batch(F,windows,r){let H=[F],W=0;for(let [T,w] of windows){W=Math.max(W,w);let E=[];for(let G of H){let t=rem(T,G),n=deg(G);let pairs=2*r>=n+w?recUnique(G,t,r,w):r*r>n*(w-1)?interpolate(G,t,r,w):brute(G,t,r,w);for(let [q,c]of pairs)E.push(c)}
 H=[...new Map(E.map(x=>[key(x),x])).values()];packing(H,deg(F),r,W)
 }return H}


function nullbasis(A,n){A=A.map(r=>r.slice());let piv=[],k=0;for(let j=0;j<n&&k<A.length;j++){let i=k;while(i<A.length&&!A[i][j])i++;if(i===A.length)continue;[A[i],A[k]]=[A[k],A[i]];let t=inv(A[k][j]);for(let z=j;z<n;z++)A[k][z]=mod(A[k][z]*t);for(let a=k+1;a<A.length;a++)if(A[a][j]){let b=A[a][j];for(let z=j;z<n;z++)A[a][z]=mod(A[a][z]-b*A[k][z])}piv.push(j);k++}
 let B=[];for(let j=0;j<n;j++)if(!piv.includes(j)){let x=Array(n).fill(0);x[j]=1;for(let i=piv.length-1;i>=0;i--){let v=0;for(let z=piv[i]+1;z<n;z++)v=mod(v+A[i][z]*x[z]);x[piv[i]]=mod(-v)}B.push(trim(x))}return B}
function locatorBatch(G,W,r){let n=deg(G),s=n-r,A=[];for(let [T,w]of W){let cols=Array.from({length:s+1},(_,i)=>rem(shift(T,i),G));for(let i=s+w;i<n;i++)A.push(cols.map(x=>x[i]||0))}
 let B=nullbasis(A,s+1),caps=[],visits=0;for(let j=0;j<B.length;j++)for(let coef of polys(B.length-j-1)){
  let E=B[j].slice();for(let k=0;k<coef.length;k++)E=add(E,scale(B[j+1+k],coef[k]));visits++;let C=G;for(let [T,w]of W){let P=rem(mul(E,T),G),[q,b]=div(P,E);if(b.length||deg(q)>=w){C=[];break}C=gcd(C,sub(T,q));if(deg(C)<r){C=[];break}}
  if(C.length)caps.push(C);
 }return{caps:[...new Map(caps.map(x=>[key(x),x])).values()],nu:B.length,visits}}

{
let seed=43;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let unique=0,list=0,nonunique=0,negative=0,repeated=0,batchcount=0,batchpositive=0,maxcaps=0;
for(p of [2,3,5])for(let n=2;n<=11;n++){
 for(let it=0;it<16;it++){let G=Array.from({length:n},()=>rand(p));G[0]=1+rand(p-1);G.push(1);
 if(it<2)G=add(shift([1],n),[1+rand(p-1)]);
 if(it===2||it===3){let a=Array.from({length:Math.floor(n/2)},()=>rand(p));a[0]=1;a.push(1);G=mul(a,a);if(deg(G)<n)G=mul(G,[1,1]);repeated++}
 let T=it%3===0?rem(shift([1],rand(n+1)),G):trim(Array.from({length:n},()=>rand(p)));
 for(let r=1;r<=n;r++)for(let w=1;w<=Math.min(4,r);w++){
  if(2*r<n+w&&r*r<=n*(w-1))continue;
  let expected=brute(G,T,r,w);
  if(2*r>=n+w){let actual=recUnique(G,T,r,w);if(norm(actual)!==norm(expected))throw Error("unique mismatch "+[p,n,r,w,norm(actual),norm(expected)]);unique++;}
  else if(w>1){let actual=interpolate(G,T,r,w);if(norm(actual)!==norm(expected))throw Error("list mismatch "+[p,n,r,w,norm(actual),norm(expected)]);list++;if(actual.length>1)nonunique++;}
  if(!expected.length)negative++;
 }
 // all cap states for 2-3 random windows, brute by staged branching (not same decoder)
 for(let it2=0;it2<5;it2++){let r=1+rand(n),W=[];for(let j=0;j<3;j++)W.push([rem(shift([1],rand(n+1)),G),1+rand(Math.min(3,r))]);
 let direct=[G];for(let [t,w]of W){let next=[];for(let C of direct)for(let [q,g]of brute(C,rem(t,C),r,w))next.push(g);direct=[...new Map(next.map(c=>[key(c),c])).values()]}
 let H=batch(G,W,r);if(H.map(key).sort().join("|")!==direct.map(key).sort().join("|"))throw Error("batch mismatch");batchcount++;if(H.length)batchpositive++;maxcaps=Math.max(maxcaps,H.length)
 }
 }
 
}
if([unique,list,nonunique,negative,repeated,batchcount,batchpositive,maxcaps].join(",")!=="5280,1440,21,6241,60,2400,699,8")throw Error("census mismatch");console.log({unique,list,nonunique,negative,repeated,batchcount,batchpositive,maxcaps})

}
{
function factor(F){let G=F.slice(),ans=[];for(let d=1;2*d<=deg(G);d++){for(let a of polys(d,true)){if(!a[0])continue;let m=0;while(deg(G)>=d){let [q,b]=div(G,a);if(b.length)break;G=q;m++;}if(m)ans.push([a,m]);if(2*d>deg(G))break}}
 if(deg(G)>0)ans.push([G,1]);return ans}
function feasible(G,r,c,fac){let S=new Set(["0,1"]);for(let [f,m]of fac){let t=0;while(deg(G)>=deg(f)){let [q,r]=div(G,f);if(r.length)break;G=q;t++}let T=new Set;for(let x of S){let [d,v]=x.split(",").map(Number),c=v;for(let j=0;j<=t&&d+j*deg(f)<=r;j++){T.add((d+j*deg(f))+","+c);c=mod(c*f[0]);}}S=T}if(deg(G)>0)throw Error("missing factor");return S.has(r+","+c)}
function joint(F,Awin,Bwin,r,c){let R=batch(F,Bwin,r),L=batch(F,Awin,deg(F)-r),fac=factor(F);for(let U of R)for(let V of L){let [lo,rr]=div(F,V);if(rr.length)throw Error("bad cap");let [hi,bad]=div(U,lo);if(bad.length||deg(lo)>r)continue;if(feasible(hi,r-deg(lo),mod(c*inv(lo[0])),fac))return true}return false}
function accepts(G,win){return win.every(([t,w])=>deg(rem(t,G))<w)}
let seed=97;function rand(n){seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed%n}
let pairs=0,yes=0,reordered=0,refute=0;
for(p of [2,3])for(let n=2;n<=10;n++)for(let it=0;it<24;it++){let F=it%2===0?add(shift([1],n),[1+rand(p-1)]):Array.from({length:n+1},(_,i)=>i===n?1:i===0?1+rand(p-1):rand(p));
 let r=1+rand(Math.floor(n/2));let A=[],B=[];for(let j=0;j<rand(4);j++)A.push([rem(shift([1],rand(n+1)),F),1+rand(Math.min(3,n-r))]);for(let j=0;j<rand(4);j++)B.push([rem(shift([1],rand(n+1)),F),1+rand(Math.min(3,r))]);
 if(it%3===0){A=[];B=[];} // include unrestricted and nonempty cases
 let bruteR=polys(r,true).filter(x=>x[0]!==0).flatMap(x=>{let [q,b]=div(F,x);return b.length?[]:[[x,q]]});
 for(let c=1;c<p;c++){let ex=bruteR.some(([R,L])=>R[0]===c&&accepts(R,B)&&accepts(L,A)),got=joint(F,A,B,r,c);if(ex!==got)throw Error("joint mismatch");pairs++;if(got)yes++;if(joint(F,A.slice().reverse(),B.slice().reverse(),r,c)!==got)throw Error("order mismatch");reordered++;if(!got&&batch(F,A,n-r).length&&batch(F,B,r).length)refute++}
}
if([pairs,yes,reordered,refute].join(",")!=="648,191,648,164")throw Error("joint census mismatch");console.log({pairs,yes,reordered,refute})

}
{let seed=44;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let cases=0,visits=0,yes=0,uni=0,zero=0,low=0,example=null;
for(p of [2,3])for(let n=3;n<=11;n++)for(let it=0;it<50;it++){let G=it%2===0?add(shift([1],n),[1+rand(p-1)]):Array.from({length:n+1},(_,i)=>i===n?1:i===0?1+rand(p-1):rand(p)),r=1+rand(n),W=[];for(let j=0;j<3;j++)W.push([rem(shift([1],rand(n+1)),G),1+rand(Math.min(3,r))]);let ex=batch(G,W,r),got=locatorBatch(G,W,r);
 if(ex.map(key).sort().join("|")!==got.caps.map(key).sort().join("|"))throw Error("shared locator mismatch");
 cases++;visits+=got.visits;if(got.caps.length)yes++;if(got.nu===1)uni++;if(got.nu===0)zero++;
 if(W.every(([t,w])=>2*r<n+w)&&got.nu<=1){low++;if(got.caps.length&&example===null)example={p,G,r,W,nu:got.nu,caps:got.caps}}
}
if([cases,visits,yes,uni,zero,low].join(",")!=="900,730818,237,112,337,33")throw Error("locator census mismatch");console.log({cases,visits,yes,uni,zero,low})

}
{
function affine(A,b,n){let M=A.map((r,i)=>[...r,b[i]]),piv=[],k=0;for(let j=0;j<n&&k<M.length;j++){let i=k;while(i<M.length&&!M[i][j])i++;if(i===M.length)continue;[M[i],M[k]]=[M[k],M[i]];let t=inv(M[k][j]);for(let z=j;z<=n;z++)M[k][z]=mod(M[k][z]*t);for(let a=k+1;a<M.length;a++)if(M[a][j]){let b=M[a][j];for(let z=j;z<=n;z++)M[a][z]=mod(M[a][z]-b*M[k][z])}piv.push(j);k++}
 if(M.some(r=>r.slice(0,n).every(x=>!x)&&r[n]))return null;let x=Array(n).fill(0);for(let i=piv.length-1;i>=0;i--){let v=M[i][n];for(let j=piv[i]+1;j<n;j++)v=mod(v-M[i][j]*x[j]);x[piv[i]]=v}return [x,nullbasis(A,n)]}
function exactAffine(G,W,r,c){let n=deg(G),s=n-r,z=mod(G[0]*inv(c)),A=[],bb=[];
 if(s===0){return z===1&&W.every(([T,w])=>deg(rem(T,G))<w)?{rs:[G],dim:0}:{rs:[],dim:0}}
 for(let [T,w]of W){let cols=Array.from({length:s+1},(_,i)=>rem(shift(T,i),G));for(let i=s+w;i<n;i++){A.push(cols.slice(1,s).map(x=>x[i]||0));bb.push(mod(-z*(cols[0][i]||0)-(cols[s][i]||0)))}}
 let f=affine(A,bb,s-1);if(!f)return{rs:[],dim:-1};let [x,B]=f,rs=[];for(let co of polys(B.length)){let t=x.slice();for(let j=0;j<co.length;j++)for(let k=0;k<t.length;k++)t[k]=mod(t[k]+co[j]*(B[j][k]||0));let E=[z,...t,1],[R,rr]=div(G,E);if(rr.length||R[0]!==c)continue;if(W.every(([T,w])=>deg(rem(T,R))<w))rs.push(R)}
 return{rs,dim:B.length}}
let seed=37;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let affcases=0,affyes=0,uniqueDim=0,inconsistent=0;
for(p of [2,3])for(let n=2;n<=10;n++)for(let it=0;it<40;it++){
 let G=it%2===0?add(shift([1],n),[1+rand(p-1)]):Array.from({length:n+1},(_,i)=>i===n?1:i===0?1+rand(p-1):rand(p)),r=n-rand(Math.floor(n/2)+1),W=[];
 for(let j=0;j<3;j++)W.push([rem(shift([1],rand(n+1)),G),1+rand(Math.min(3,r))]);
 for(let c=1;c<p;c++){let s=n-r,es=s===0?[[1]]:polys(s,true).filter(E=>mod(E[0]*c)===G[0]),ex=es.flatMap(E=>{let [R,b]=div(G,E);return b.length||R[0]!==c||!W.every(([T,w])=>deg(rem(T,R))<w)?[]:[R]}),actual=exactAffine(G,W,r,c);
 if(ex.map(key).sort().join("|")!==actual.rs.map(key).sort().join("|"))throw Error("affine locator mismatch");affcases++;if(actual.rs.length)affyes++;if(actual.dim===0)uniqueDim++;if(actual.dim<0)inconsistent++;}
}
if([affcases,affyes,uniqueDim,inconsistent].join(",")!=="1080,125,446,593")throw Error("affine census mismatch");console.log({affcases,affyes,uniqueDim,inconsistent})

}
