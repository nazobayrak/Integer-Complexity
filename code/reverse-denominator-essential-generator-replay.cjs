'use strict';
const assert=(b,m)=>{if(!b)throw Error(m)},abs=a=>a<0n?-a:a;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{let g=gcd(a,b);return [a/g,b/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),zero=[0n,1n],one=[1n,1n];
function depth(c,p){if(!c[0])return 0;let a=abs(c[0]),b=c[1],v=0;while(a%p===0n){a/=p;v++}while(b%p===0n){b/=p;v--}return Math.max(0,-v)}
function env(D,n){let G=[0];for(let t=1;t<=n;t++){let v=G[t-1];for(let i=1;i<=Math.min(t,D.length-1);i++)v=Math.max(v,D[i]+G[t-i]);G.push(v)}return G}
function basis(D){let E=[0],rows=[];for(let i=1;i<D.length;i++){let q=env(E,i)[i];if(D[i]>q){E[i]=D[i];rows.push([i,D[i],q])}else E[i]=0;}return {E,rows}}
let seed=19341,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
let pairs=0,comparisons=0,essential=0,residueChecks=0,positive=0,nonSlope=0,basisControls=0,basisRemovals=0;
for(let rep=0;rep<2000;rep++){
 let p=BigInt([2,3,5][rnd(3)]),e=1+rnd(10),f=e+rnd(10),A=[one],H=[one],B=[one];
 for(let j=1;j<=e;j++)A.push(Q(BigInt(rnd(21)-10),p**BigInt(rnd(6))));
 for(let j=1;j<=f;j++)H.push(Q(BigInt(rnd(7)-3)));
 for(let j=1;j<=f;j++){let v=H[j];for(let i=1;i<=Math.min(j,e);i++)v=sub(v,mul(A[i],B[j-i]));B.push(v);}
 let DA=A.map(c=>depth(c,p)),DB=B.map(c=>depth(c,p)),L=2*(e+f)+5,GA=env(DA,L),GB=env(DB,L);
 assert(GA.every((x,i)=>x===GB[i]),'common envelope');comparisons+=L+1;pairs++;
 let EA=basis(DA),EB=basis(DB);assert(JSON.stringify(EA.rows)===JSON.stringify(EB.rows),'essential basis');
 for(let [i,j,q] of EA.rows){essential++;let c=add(A[i],B[i]);assert(depth(c,p)<=q,'complement residue');residueChecks++;}
}
// Positive canonical almost-unit progression controls.
for(let p of [2n,3n,5n])for(let h=1;h<=3;h++)for(let u=1n;u<p**BigInt(h);u++)if(u%p)for(let e=2;e<=12;e++){
 let beta=Q(u,p**BigInt(h)),A=[one];for(let j=1;j<=e;j++)A.push(sub(one,mul(beta,A[j-1])));let B=[one,beta],DA=A.map(c=>depth(c,p)),DB=B.map(c=>depth(c,p));
 let EA=basis(DA),EB=basis(DB);assert(JSON.stringify(EA.rows)===JSON.stringify(EB.rows),'progression basis');
 assert(EA.rows.length===1&&EA.rows[0][0]===1&&EA.rows[0][1]===h,'single slope catalogue');positive++;
}
for(let rep=0;rep<1000;rep++){let n=2+rnd(15),D=[0,...Array.from({length:n},()=>rnd(15))];let {E,rows}=basis(D),G=env(D,3*n);
 assert(G.every((x,i)=>x===env(E,3*n)[i]),'minimal basis equality');basisControls++;
 let bestN=0,bestD=1;for(let i=1;i<=n;i++){if(D[i]*bestD>bestN*i){bestN=D[i];bestD=i}else if(E[i]>0)nonSlope++;}
 for(let [i] of rows){let T=E.slice();T[i]=0;assert(env(T,i)[i]<G[i],'essential generator necessary');basisRemovals++;}
}
const ex=basis([0,0,0,2,0,3]);assert(ex.rows.length===2,'non-slope essential');
let out={pairs,comparisons,essential,residueChecks,positive,basisControls,basisRemovals,nonSlope,example:ex.rows};
if(typeof module!=='undefined')console.log(JSON.stringify(out));
