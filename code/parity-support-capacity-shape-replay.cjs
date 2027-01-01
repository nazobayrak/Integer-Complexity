
function bits(Q){let a=[];for(let i=0n;Q;i++,Q>>=1n)if(Q&1n)a.push(Number(i));return a}
function prod(A,B){let v=0n;for(let a of bits(A))for(let b of bits(B))v^=1n<<BigInt(a|b);return v}
function shift(A,t){let v=0n;for(let a of bits(A))v^=1n<<BigInt(a|t);return v}
function sh(par){function f(i){return '('+par.map((v,j)=>v===i?f(j):'').filter(Boolean).sort().join('')+')'}return par.map((v,i)=>v<0?f(i):'').filter(Boolean).sort().join('')}
function allShapes(n){let M=new Map;function rec(p){if(p.length===n){let s=sh(p);if(!M.has(s))M.set(s,p);return}for(let j=-1;j<p.length;j++)rec([...p,j])}rec([]);return M}
function enumerate(par){let n=par.length,child=Array.from({length:n},()=>[]),roots=[];for(let i=0;i<n;i++)(par[i]<0?roots:child[par[i]]).push(i);let memo=new Map;
 function run(R){let k=R.join(",");if(memo.has(k))return memo.get(k);let H=new Map;function put(q,z){let x=H.get(q);if(x===undefined||x>z)H.set(q,z)}
 if(!R.length)H.set(1n,0);
 else if(R.length===1){let i=R[0];for(let [p,z]of run(child[i])){let q=shift(p,1<<i);put(q|1n,z);put(q,z+1);}}
 else {let mask=(1<<R.length)-1;for(let m=1;m<mask;m+=2){let A=R.filter((_,i)=>m>>i&1),B=R.filter((_,i)=>!(m>>i&1));for(let [a,z]of run(A))for(let [b,w]of run(B)){let q=prod(a,b);put(q,z+w);put(q^1n,z+w+1)}}}
 memo.set(k,H);return H}
 let H=run(roots),M=0,min=1;for(let I=0;I<1<<n;I++)if(par.every((j,i)=>j<0||!(I>>i&1)||(I>>j&1)))M++;for(let i=0;i<n;i++){let h=1;for(let j=par[i];j>=0;j=par[j])h++;min=Math.max(min,h+1)}
 let rawU=0;for(let r of roots){let U=0;for(let I=0;I<1<<n;I++)if((I>>r&1)&&par.every((j,i)=>j<0||!(I>>i&1)||(I>>j&1)))U++;rawU=Math.max(rawU,U)}let S=new Map;for(let [q,z]of H){let I=bits(q),N=I.length,ep=Number(q&1n),U=Math.max(...roots.map(i=>I.filter(j=>j>>i&1).length)),F=roots.some(i=>I.includes(1<<i));let k=[ep,N,U,F].join(',');if(!S.has(k)||S.get(k).z>z)S.set(k,{ep,N,U,z,F})}
 let C=new Map;for(let {ep,N,U,z,F}of S.values()){for(let m=Math.max(3,min);m<=M;m++)for(let o=Math.max(ep,N-2*(M-m));o<=Math.min(N,m-(1-ep));o++){if((o-N)%2)continue;let u=Math.min(m-1,o-ep,U+M-m),k=[ep,m,o,u,F].join(',');if(!C.has(k)||C.get(k).z>z)C.set(k,{ep,m,o,u,z,F});}}
 return {shape:sh(par),M,rawU,prof:H.size,types:S.size,states:[...C.values()]}
}
let S={};for(let n=2;n<=5;n++){S[n]=[...allShapes(n).values()].map(enumerate);console.log({n,shapes:S[n].length,profiles:S[n].reduce((a,x)=>a+x.prof,0),states:S[n].reduce((a,x)=>a+x.states.length,0)})}
function bound(ms,os,us,es){let M=ms.reduce((a,b)=>a*b,1),O=os.reduce((a,b)=>a*b,1),P=us.reduce((a,b)=>a*b,1),ep=es.reduce((a,b)=>a*b,1),odd=O-P-ep,even=M-O-(1-ep);if(odd<0||even<0)return -1;let t=Math.min(odd,Math.floor((odd+even)/2),Math.floor((odd+2*even)/3));let w=1+P+t;if((w-1+ep-O)%2)w--;return w}


const triples=[["()()","()()","(())()"],["()()","()()","(()())"],["(())","()()","()()()"]];

function bound(ms,os,us,es){let M=ms.reduce((a,b)=>a*b,1),O=os.reduce((a,b)=>a*b,1),P=us.reduce((a,b)=>a*b,1),ep=es.reduce((a,b)=>a*b,1),odd=O-P-ep,even=M-O-(1-ep);if(odd<0||even<0)return -1;let t=Math.min(odd,Math.floor((odd+even)/2),Math.floor((odd+2*even)/3));let w=1+P+t;if((w-1+ep-O)%2)w--;return Math.min(w,M-Math.max(...ms)+1)}
let result=[];
for(let L=2;L<=5;L++)for(let sh of triples){let A=sh.map((s,i)=>S[[2,2,3][i]].find(x=>x.shape===s)),total=0,strict=0,previous=0,excluded=0,best=0,oldbest=0,firstBlocked=0,example;
 for(let a of A[0].states)for(let b of A[1].states)for(let c of A[2].states){
  let C=[a,b,c];if(C.filter(c=>!c.ep).length!==L%2||C.reduce((z,c)=>z+Math.max(c.z,c.ep?2:3),0)>16-L)continue;total++;
  if(L%2?!C.find(c=>!c.ep).F:!C.some(c=>c.F)){firstBlocked++;continue;}
  let ms=C.map(c=>c.m),os=C.map(c=>c.o),us=C.map((c,i)=>Math.min(c.u,i<2?1:c.m-2, i===2&&sh[2]==='()()()'&&c.m>=7?3+A[2].M-c.m:99)),es=C.map(c=>c.ep),M=ms.reduce((x,y)=>x*y,1),P=C.reduce((p,c,i)=>p*Math.min(c.m-1,A[i].rawU+A[i].M-c.m),1),old=Math.min(Math.floor((M+P+1)/2),M-Math.max(...ms)+1),now=bound(ms,os,us,es);
  if(now<old)strict++;if(old>44){previous++;if(now<=44)excluded++;if(now<=44&&!example)example={ms,os,us,es,old,now}}
  if(now>44&&C.some((c,i)=>c.m!==A[i].M))throw Error('noninjective survivor');best=Math.max(best,now);oldbest=Math.max(oldbest,old);
 }
 result.push({L,sh,total,firstBlocked,strict,previous,excluded,best,oldbest,example})
}
if(result.map(x=>x.best).join(",")!=="48,41,48,49,41,49,48,41,48,49,41,49")throw Error("shape maxima mismatch");console.log(result);
