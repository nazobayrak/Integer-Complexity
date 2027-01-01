"use strict";
// Exact injection minima and all-order coefficientwise collision reserve controls.
function replay(){
 let seed=98147;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
 const fact=r=>{let v=1n;for(let i=2;i<=r;i++)v*=BigInt(i);return v};
 const prod=a=>a.reduce((s,x)=>s*x,1n);
 function elem(d,r){let T=Array(r+1).fill(0n);T[0]=1n;for(let x of d)for(let j=r;j>0;j--)T[j]+=T[j-1]*x;return T[r]}
 function inj(rows,mask){let T=new Map([[0,1n]]);for(let v of rows){let U=new Map;for(let [m,c] of T)for(let i=0;i<v.length;i++)if((mask>>i&1)&&!(m>>i&1)){let n=m|(1<<i);U.set(n,(U.get(n)||0n)+c*v[i])}T=U}return [...T.values()].reduce((a,b)=>a+b,0n)}
 function polyProduct(x,u,D,atoms,mask){let den=prod(u),k=u.length,P=new Map([[0,1n]]);
  for(let i=0;i<k;i++)if(mask>>i&1){let Q=new Map;for(let [e,c]of P){Q.set(e,(Q.get(e)||0n)+c*u[i]*den);for(let j=0;j<atoms.length;j++){let idx=e+atoms[j],v=c*x[j][i]*D**BigInt(k-1)*u[i];Q.set(idx,(Q.get(idx)||0n)+v)}}P=Q}
  return P
 }
 let cases=0,injections=0,equalities=0,proper=0,properEquality=0,coeffs=0,sumCollisions=0,vertexChecks=0;
 for(let f=0;f<1000;f++){let k=3+rnd(5),D=BigInt(k+10+rnd(50)),d=Array(k).fill(1n),left=Number(D)-k;
  for(let i=0;i<k;i++){let v=rnd(Math.floor(left/2)+1);d[i]+=BigInt(v);left-=v}
  let lam=D-d.reduce((a,b)=>a+b,0n),j=d.indexOf(d.reduce((a,b)=>a>b?a:b)),u=d.map(x=>D-x),max=d.map((x,i)=>x+(i===j?lam:0n)),n=2+rnd(4);
  let X=Array.from({length:n},()=>{let v=d.slice(),s=Number(lam);for(let i=0;i<k;i++){let a=i===k-1?s:rnd(s+1);v[i]+=BigInt(a);s-=a}return v}),Y=Array.from({length:n},()=>max),full=(1<<k)-1;
  for(let r=1;r<=k;r++){let rows=Array.from({length:r},()=>X[rnd(n)]),lower=fact(r)*(elem(d,r)+lam*elem(d.filter((_,i)=>i!==j),r-1)),got=inj(rows,full);if(got<lower)throw Error("injection lower");injections++;
    if(inj(Array.from({length:r},()=>max),full)!==lower)throw Error("joint equality");equalities++;
    if(r<=k-1){let remove=rnd(k),mask=full^(1<<remove),lower2=fact(r)*elem(d.filter((_,i)=>i!==remove),r);if(inj(rows,mask)<lower2)throw Error("proper lower");proper++;let w=d.map((x,i)=>x+(i===remove?lam:0n));if(inj(Array.from({length:r},()=>w),mask)!==lower2)throw Error("proper equality");properEquality++}
  }
  if(k<=4&&f<200){for(let r=2;r<=Math.min(k,3);r++){let expected=fact(r)*(elem(d,r)+lam*elem(d.filter((_,i)=>i!==j),r-1)),best=null;
   function rec(rows){if(rows.length===r){let z=inj(rows,full);if(best===null||z<best)best=z;vertexChecks++;return}for(let i=0;i<k;i++)rec([...rows,d.map((v,t)=>v+(t===i?lam:0n))])}rec([]);if(best!==expected)throw Error("vertex min")
  }}
  let A=new Set;while(A.size<n)A.add(10+rnd(10));let atoms=[...A],p=polyProduct(X,u,D,atoms,full),q=polyProduct(Y,u,D,atoms,full);
  for(let[e,v]of q){coeffs++;if((p.get(e)||0n)<v)throw Error("coefficientwise minimum")}
  let sums=new Map,at=new Map([[0,1n]]);for(let r=1;r<=k;r++){let B=new Map;for(let[e,v]of at)for(let a of atoms)B.set(e+a,(B.get(e+a)||0n)+v);at=B;for(let[e,v]of B){let T=sums.get(e)||[];T.push([r,v]);sums.set(e,T)}}
  let U=prod(u);
  for(let[e,T]of sums){let expected=0n;for(let[r,count]of T){let er=elem(d,r)+lam*elem(d.filter((_,i)=>i!==j),r-1);
    expected+=count*er*U**BigInt(k-r+1)*D**BigInt((k-1)*r)
   }if(expected!==q.get(e))throw Error("coefficient formula");if(T.length>1)sumCollisions++;
  }
  cases++
 }
 return{cases,injections,equalities,proper,properEquality,coeffs,sumCollisions,vertexChecks}
}
console.log(JSON.stringify(replay()));
