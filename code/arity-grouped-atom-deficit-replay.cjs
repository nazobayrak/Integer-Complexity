"use strict";
// Exact finite controls of grouped atom coefficient and cap-simplex theorems.
function replay(){
 let seed=65892;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n}
 let assignments=0,subsets=0,feasible=0,strictGap=0,capCases=0,capPoints=0,infeasibleCaps=0,depthChecks=0,pureChecks=0,groupPairs=0;
 const prod=a=>a.reduce((s,v)=>s*v,1n);
 for(let t=0;t<5000;t++){let k=2+rnd(5),D=BigInt(2+rnd(30)),u=Array.from({length:k},()=>1n+BigInt(rnd(Number(D)-1))),loss=u.map(x=>D-x),tot=loss.reduce((a,b)=>a+b,0n);assignments++;
  if(tot>D)continue;feasible++;let p=loss.slice(),slack=D-tot;for(let i=0;i<k;i++){let v=i===k-1?slack:BigInt(rnd(Number(slack)+1));p[i]+=v;slack-=v}
  if(p.reduce((a,b)=>a+b,0n)!==D)throw Error("p sum");
  for(let mask=1;mask<(1<<k)-1;mask++){
    let S=0n,U=1n,c=0;for(let i=0;i<k;i++)if(mask>>i&1)S+=p[i];else{U*=u[i];c++}
    subsets++;if(S*D**BigInt(c)>D*U)throw Error("group cap")
  }
  if(k>=3)for(let i=0;i<k;i++){strictGap++;let P=prod(u.filter((_,j)=>j!==i));if(p[i]*D**BigInt(k-2)>=P)throw Error("atom unit");let Ppair=u[i];for(let j=i+1;j<k;j++){groupPairs++;if(Ppair+u[j]<=D)throw Error("pair constants")}}
 }
 for(let t=0;t<500;t++){
  let k=3+rnd(2),D=2+rnd(9),U=Array.from({length:k},()=>1+rnd(D-1)),required=(k-1)*D,total=U.reduce((a,b)=>a+b,0),best=Infinity,points=0;
  function rec(i,a,sum,p){if(i===k){if(sum>=required){points++;best=Math.min(best,p)}return}for(let x=1;x<=U[i];x++)rec(i+1,x,sum+x,p*x)}
  rec(0,[],0,1);capPoints+=points;capCases++;
  if(total<required){infeasibleCaps++;if(points!==0)throw Error("infeasible cap");continue}
  let v=Math.min(...U.map((_,i)=>(required-U.reduce((a,b,j)=>a+(i===j?0:b),0))*U.reduce((a,b,j)=>a*(i===j?1:b),1)));
  if(best!==v)throw Error("minimum product");
 }
 for(let t=0;t<3000;t++){let k=3+rnd(4),h=new Set;while(h.size<k)h.add(1+rnd(20));let hs=[...h],H=Math.max(...hs),D=3n**BigInt(H),a=0n;for(let g of hs){let M=3n**BigInt(g),u=1n+BigInt(rnd(Number(M<=1000000n?M-1n:999999n)));if(u%3n===0n)u--;a+=u*3n**BigInt(H-g)}
 if(a%D===0n)throw Error("distinct denominator");depthChecks++;
 }
 for(let h=1;h<=11;h++){let P=3n**BigInt(h);for(let u of [1n,2n])if(u<P){let max=(P-3n);if(max>=P-u)throw Error("pure grid");pureChecks++}}
 return{assignments,feasible,subsets,strictGap,groupPairs,capCases,capPoints,infeasibleCaps,depthChecks,pureChecks}
}
console.log(JSON.stringify(replay()));
