'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a,att=(E,D,J)=>{for(let b=0;b*J<=E;b++)if((E-b*J)%D===0)return true;return false;};
function catalogue(p,M,D){
 const mod=x=>(x%p+p)%p,essential={rows:[],profiles:0,prefixes:0},dominated={rows:[],profiles:0,prefixes:0};
 for(let J=D+1;J<D*M;J++)if(gcd(D,J)===1)for(let a=1;a<=M;a++)for(let E=J*a+1;E<=Math.min(J*M,M*M);E++)if(gcd(a,E)===1){
 let type=a>1||!att(E,D,J)?essential:dominated;
 for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let u=1;u<p;u++){
  type.profiles++;let q=[0],pending=new Map([[D*a,w],[J*a,v],[E,u]]);
  for(let count=1;count<M;count++){if(!pending.size)throw Error('finite inverse');let F=Math.min(...pending.keys()),c=mod(-pending.get(F));pending.delete(F);q.push(F);
   for(let[b0,b]of[[D*a,w],[J*a,v],[E,u]]){let t=F+b0,d=mod((pending.get(t)??0)+b*c);if(d)pending.set(t,d);else pending.delete(t);}type.prefixes++;
   if(F>E&&pending.size===1&&pending.has(F+E))type.rows.push({D,J,a,E,F,w,v,u,edge:q.slice(1),count:q.length});}
 }}
 for(let o of [essential,dominated]){o.patterns=[...new Map(o.rows.map(x=>[[x.D,x.J,x.a,x.E,x.F,...x.edge].join(','),x])).values()];o.nonreflected=o.patterns.filter(x=>x.E!==(x.J+x.D)*x.a);}
 return{D,essential,dominated};
}
const M=24,p=3,A=[3,4,5].map(D=>catalogue(p,M,D));
if(A[0].essential.rows.length!==10||A[0].dominated.rows.length!==14||A[1].essential.rows.length!==2||A[1].dominated.rows.length!==2||A[2].essential.rows.length||A[2].dominated.rows.length)throw Error('low-denominator catalogue');
function product(p,x,Q){let mod=z=>(z%p+p)%p,H=Array(x.E+x.F+1).fill(0);for(let[a,b]of[[0,1],[x.D*x.a,x.w],[x.J*x.a,x.v],[x.E,x.u]])for(let i=0;i<=x.F;i++)H[i+a]=mod(H[i+a]+b*Q[i]);return H[0]===1&&H.at(-1)!==0&&H.slice(1,-1).every(v=>!v);}
let denseControls=0,denseMatches=0,validControls=0;
for(let D of A)for(let type of [D.essential,D.dominated])for(let x of type.rows){let mod=z=>(z%3+3)%3,Q=[1];for(let t=1;t<=x.F;t++)Q[t]=mod(-x.w*(Q[t-x.D*x.a]??0)-x.v*(Q[t-x.J*x.a]??0)-x.u*(Q[t-x.E]??0));if(!product(3,x,Q)||Q.filter(Boolean).length!==x.count)throw Error('valid dense product');validControls++;}
for(let p of [2,3,5])for(let M=3;M<=5;M++)for(let D=3;D<=5;D++){
 const mod=x=>(x%p+p)%p,key=x=>[x.D,x.J,x.a,x.E,x.F,x.w,x.v,x.u].join(','),C=catalogue(p,M,D),expected=new Set([...C.essential.rows,...C.dominated.rows].map(key)),found=new Set;
 for(let J=D+1;J<D*M;J++)if(gcd(D,J)===1)for(let a=1;a<=M;a++)for(let E=J*a+1;E<=Math.min(J*M,M*M);E++)if(gcd(a,E)===1)for(let w=1;w<p;w++)for(let v=1;v<p;v++)for(let u=1;u<p;u++){
  let Q=[1],nz=1;for(let F=1;F<=(M-1)*E;F++){Q[F]=mod(-w*(Q[F-D*a]??0)-v*(Q[F-J*a]??0)-u*(Q[F-E]??0));if(!Q[F])continue;if(++nz>M)break;if(F<=E)continue;denseControls++;let x={D,J,a,E,F,w,v,u};if(product(p,x,Q)){found.add(key(x));denseMatches++;}}
 }
 if(found.size!==expected.size||[...found].some(x=>!expected.has(x)))throw Error('low denominator dense comparison');
}
let stripChecks=0;for(let p of [2,3,5])for(let D=6;D<=10;D++)for(let J=D+1;J<=D+8;J++)if(gcd(D,J)===1){
 const mod=x=>(x%p+p)%p,Q=[1],cap=6*J-1;for(let t=1;t<=cap;t++)Q.push(mod(-(Q[t-D]??0)-(Q[t-J]??0)));let choose=(n,k)=>{let c=1;for(let i=1;i<=k;i++)c=c*(n-k+i)/i;return Math.round(c);};for(let j=1;j*D<=cap;j++){if(Q[j*D]!==mod((-1)**j))throw Error('pure extension');stripChecks++;}for(let b=1;b<6;b++)for(let j=0;j*D<J&&b*J+j*D<=cap;j++){if(Q[b*J+j*D]!==mod((-1)**(b+j)*choose(b+j,b)))throw Error('unique mixed prefix');stripChecks++;}
}
const out={p,M,all:A,essential:A.flatMap(x=>x.essential.nonreflected),dominated:A.flatMap(x=>x.dominated.nonreflected),denseControls,denseMatches,validControls,stripChecks};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
