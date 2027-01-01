'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1n)=>{let g=gcd(a,b);return[a/g,b/g]},mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]*b[1]===a[1]*b[0],one=[1n,1n];
const pop=m=>{let c=0;while(m){m&=m-1;c++}return c};
function depUnit(c,p){let [a,b]=c,v=0;while(a%p===0n){a/=p;v++}while(b%p===0n){b/=p;v--}let den=b%p,inv=1n;while(den*inv%p!==1n)inv++;return[-v,Number((a%p)*inv%p)]}
function env(D,n){let G=[0];for(let t=1;t<=n;t++){let v=G[t-1];for(let i=1;i<=Math.min(t,D.length-1);i++)if(D[i]>0)v=Math.max(v,D[i]+G[t-i]);G.push(v)}return G}
function basis(D){let E=[0],rec=[];for(let i=1;i<D.length;i++){let q=env(E,i)[i];if(D[i]>q){E[i]=D[i];rec.push([i,D[i],q]);}else E[i]=0;}return rec}
function prod(A,B){let C=new Map;for(let [x,a] of A)for(let [y,b] of B){let k=x|y,c=mul(a,b);C.set(k,C.has(k)?add(C.get(k),c):c)}return C}
function merge(M,k,d,r,n,p,total=null){let old=M.get(k),s=total?(old?.sum?add(old.sum,total):total):null;if(!old||d>old.d)M.set(k,{d,r,n});else if(d===old.d){old.r=(old.r+r)%p;old.n+=n;}if(s)M.get(k).sum=s;}
function groups(parent,U){let G=new Map;for(let i=0;i<parent.length;i++)if((U>>i&1)&&(parent[i]<0||!(U>>parent[i]&1))){let m=0;for(let j=0;j<parent.length;j++){let k=j;while(k>=0&&k!==i)k=parent[k];if(k===i)m|=1<<j;}G.set(parent[i],(G.get(parent[i])||0)|m)}return [...G.values()];}
let seed=21972,rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n};
let stats={forests:0,rawSupports:0,groupSubsets:0,groupTables:0,dpTransitions:0,fullGroupChecks:0,essentialChecks:0,cancelledEssential:0,firstMismatch:0,survivalComplete:0,multiEssentialOrigins:0,earlierWitnesses:0,capForests:0,capMismatch:0,groupSumChecks:0,relativeDigitChecks:0,exactAbovePrior:0,partialDepthRecovery:0,intervalChecks:0},example=null;
for(let rep=0;rep<1600;rep++){
 let p=BigInt([2,3,5][rnd(3)]),pn=Number(p),n=2+rnd(8),par=Array.from({length:n},(_,i)=>rnd(i+1)-1),ch=par.map((_,i)=>par.map((v,j)=>v===i?j:-1).filter(j=>j>=0)),positive=ch.map(c=>!c.length||rnd(3)>0),ids=positive.map((x,i)=>x?i:-1).filter(i=>i>=0);
 // Mixed arbitrary rational primitives and pure prime-grid cap fixtures.
 let b=par.map(()=>rep%2===0?Q(1n,p**BigInt(rnd(4))):Q(BigInt(1+rnd(11)),BigInt(1+rnd(11))));
 let r=ids.length,top=(1<<r)-1,sk=ids.map(i=>{let j=par[i];while(j>=0&&!positive[j])j=par[j];return ids.indexOf(j)}),w=ids.map(()=>1+rnd(9)),len=m=>w.reduce((s,x,i)=>s+((m>>i&1)?x:0),0),L=len(top);
 let sub=par.map((_,i)=>1<<i);for(let i=n-1;i>=0;i--)if(par[i]>=0)sub[par[i]]|=sub[i];
 let D=sub.map(m=>ids.reduce((s,i,k)=>s|((m>>i&1)<<k),0)),C=par.map(()=>one),K=par.map(()=>one),lam=new Map;
 for(let i=n-1;i>=0;i--){
   let v=ch[i].reduce((s,j)=>mul(s,C[j]),one);C[i]=positive[i]?b[i]:add(b[i],v);K[i]=div(C[i],v);
   if(!positive[i]){let F=ids.reduce((m,_,k)=>{if(!(D[i]>>k&1))return m;return sk[k]<0||!(D[i]>>sk[k]&1)?m|(1<<k):m},0);if(pop(F)>1)lam.set(F,lam.has(F)?mul(lam.get(F),K[i]):K[i]);}
 }
 function tree(i){let H=new Map([[0,one]]);for(let j of ch[i])H=prod(H,tree(j));if(positive[i])H=new Map([...H].map(([k,c])=>[k|1<<ids.indexOf(i),c]));H.set(0,H.has(0)?add(H.get(0),b[i]):b[i]);return H}
 let H=new Map([[0,one]]);for(let i=0;i<n;i++)if(par[i]<0)H=prod(H,tree(i));
 let capped=[...H.values()].every(c=>c[0]<=c[1]);if(capped)stats.capForests++;
 stats.forests++;stats.rawSupports+=H.size;
 let fullTop=H.get(top);assert(eq(fullTop,one),'top');
 let raw=new Map,collected=new Map,groupRaw=new Map,rawByLen=new Map;
 for(let [I,c] of H){let U=top^I,t=len(U);if(!U)continue;let [j,d]=depUnit(c,p);merge(raw,t,j,d,1n,pn);collected.set(t,collected.has(t)?add(collected.get(t),c):c);if(!rawByLen.has(t))rawByLen.set(t,[]);rawByLen.get(t).push({U,j,d});if(groups(sk,U).length===1){merge(groupRaw,t,j,d,1n,pn,c);stats.groupSubsets++;}}
 let rootsub=ids.map((i,k)=>D[i]),ds=rootsub.map(U=>{let I=top^U,c=one;for(let v=0;v<n;v++)if(!(I&D[v]))c=mul(c,K[v]);assert(eq(c,H.get(I)),'raw subtree coefficient');return c});
 let groupDP=new Map;
 for(let parent=-1;parent<r;parent++){
   let V=sk.reduce((s,v,i)=>s|(v===parent?1<<i:0),0);if(!V)continue;stats.groupTables++;
   let clusters=[...lam.keys()].filter(m=>(m&V)===m);let nodes=[...new Set([...clusters,V,...Array.from({length:r},(_,i)=>1<<i).filter(m=>m&V)])];
   let child=new Map(nodes.map(m=>[m,[]]));for(let m of nodes)if(m!==V){let u=nodes.filter(q=>q!==m&&(q&m)===m).sort((a,b)=>pop(a)-pop(b))[0];child.get(u).push(m)}
   function dp(m){
      if(pop(m)===1){let i=Math.log2(m),[d,u]=depUnit(ds[i],p);return new Map([[0,{d:0,r:1,n:1n,sum:one}],[2*len(rootsub[i])+1,{d,r:u,n:1n,sum:ds[i]}]])}
      let H=new Map([[1,{d:0,r:1,n:1n,sum:one}]]);
      for(let c of child.get(m)){let B=dp(c),Z=new Map;for(let [x,a] of H)for(let [y,b] of B){let key=2*(Math.floor(x/2)+Math.floor(y/2))+((x&1)&&(y&1)?1:0);merge(Z,key,a.d+b.d,a.r*b.r%pn,a.n*b.n,pn,mul(a.sum,b.sum));stats.dpTransitions++}H=Z;}
      if(lam.has(m)){let [d,u]=depUnit(lam.get(m),p);for(let [k,v] of H)if(k&1){v.d+=d;v.r=v.r*u%pn;v.sum=mul(v.sum,lam.get(m));}}
      return H;
   }
   for(let [k,v] of dp(V)){let t=Math.floor(k/2);if(t)merge(groupDP,t,v.d,v.r,v.n,pn,v.sum);}
 }
 assert(groupRaw.size===groupDP.size,'group support');
 for(let [t,g] of groupRaw){let h=groupDP.get(t);assert(h&&g.d===h.d&&g.r===h.r&&g.n===h.n,'group DP exact');stats.fullGroupChecks++;assert(eq(g.sum,h.sum),'group coefficient sum exact');stats.groupSumChecks++}
 const array=M=>Array.from({length:L+1},(_,i)=>Math.max(0,M.get(i)?.d??0)),DR=array(raw),DG=array(groupDP),DC=Array.from({length:L+1},(_,i)=>collected.has(i)?Math.max(0,depUnit(collected.get(i),p)[0]):0);
 let R=env(DR,L),RG=env(DG,L),G=env(DC,L);assert(R.every((x,i)=>x===RG[i]&&G[i]<=x),'envelope equality');
 let lower=[0],upper=[0];for(let t=1;t<=L;t++){
   let q=R[t-1];for(let i=1;i<t;i++)q=Math.max(q,DR[i]+R[t-i]);
   let dg=groupDP.has(t)?Math.max(0,depUnit(groupDP.get(t).sum,p)[0]):0;
   stats.relativeDigitChecks++;
   if(dg>q){assert(DC[t]===dg,'exact relative depth above prior');stats.exactAbovePrior++;if(dg<DR[t])stats.partialDepthRecovery++;lower[t]=upper[t]=dg;}else{assert(DC[t]<=q,'relative digit bound');lower[t]=0;upper[t]=q;}
 }
 let lo=env(lower,L),hi=env(upper,L);assert(G.every((x,i)=>lo[i]<=x&&x<=hi[i]),'collected interval envelope');stats.intervalChecks+=L+1;
 let rb=basis(DR),survive=true,first=-1;
 for(let [t,j,q] of rb){stats.essentialChecks++;let a=raw.get(t),g=groupDP.get(t);assert(a.d===j&&g.d===j&&a.r===g.r&&a.n===g.n,'essential raw group only');assert(rawByLen.get(t).filter(u=>u.j===j).every(u=>groups(sk,u.U).length===1),'sole boundary group');if(g.r===0){survive=false;stats.cancelledEssential++;if(first<0)first=t;}else assert(DC[t]===j,'leading digit survives');}
 let mismatch=R.findIndex((x,i)=>x>G[i]);assert((mismatch<0)===survive,'criterion equivalence');assert(mismatch===first,'first discrepancy index');
 if(mismatch>=0){stats.firstMismatch++;if(capped)stats.capMismatch++;if(!example&&capped)example={p:pn,par,positive,w,primitive:b.map(c=>c.join('/')),first:mismatch,raw:rb,col:basis(DC)};}else stats.survivalComplete++;
 for(let [t,j,q] of basis(DC)){for(let u of rawByLen.get(t)){let gs=groups(sk,u.U);if(u.j>=j&&gs.length>1){stats.multiEssentialOrigins++;let bad=gs.some(W=>depUnit(H.get(top^W),p)[0]>G[len(W)]);assert(bad,'multi-group essential must have earlier raw discrepancy');stats.earlierWitnesses++;}}}
}
let cross={pairs:0,essentialUpperTests:0,sharedStatusTests:0,firstRawMismatchTests:0};
for(let rep=0;rep<1000;rep++){
 let p=BigInt([2,3,5][rnd(3)]),h=1+rnd(3),beta=Q(BigInt(1+rnd(Number(p**BigInt(h))-1)),p**BigInt(h)),e=2+rnd(9),A=[one],B=[one,beta];
 for(let i=1;i<=e;i++)A.push(add(one,[-mul(beta,A[i-1])[0],mul(beta,A[i-1])[1]]));
 function split(a){let raw=[0],actual=[0],surv=[true];for(let i=1;i<a.length;i++){let [d,u]=depUnit(a[i],p),s=rnd(3);actual.push(Math.max(0,d));raw.push(Math.max(0,d+s));surv.push(s===0);}
 return {raw,actual,surv,E:basis(raw)};}
 let a=split(A),b=split(B),L=2*e+2,GA=env(a.actual,L),GB=env(b.actual,L),RA=env(a.raw,L),RB=env(b.raw,L);assert(GA.every((x,i)=>x===GB[i]),'valid collected product common envelope');cross.pairs++;
 for(let [i,j] of a.E)if(j>RB[i]){assert(!a.surv[i],'high raw record must cancel');cross.essentialUpperTests++}
 for(let [i,j] of b.E)if(j>RA[i]){assert(!b.surv[i],'high raw record must cancel');cross.essentialUpperTests++}
 for(let [i,j] of a.E)if(b.E.some(([x,y])=>x===i&&y===j)){assert(a.surv[i]===b.surv[i],'shared essential survival');cross.sharedStatusTests++}
 let t=RA.findIndex((x,i)=>x!==RB[i]);if(t>=0){let q=RA[t]>RB[t]?a:b;assert(q.E.some(([i])=>i===t)&&!q.surv[t],'first cross mismatch certificate');cross.firstRawMismatchTests++}
}
const out={stats,example,cross};if(typeof module!=='undefined')console.log(JSON.stringify(out));
