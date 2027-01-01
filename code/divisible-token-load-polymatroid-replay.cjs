'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
function ranks(w,B,N){let S=[0n];for(let k=0;k<N.length;k++)S.push(S.at(-1)+N[k]*w[k]);let U=B.map(b=>w.map(v=>b/v*v));return{S,U,rank:T=>w.reduce((z,_,k)=>min(z,S[k]+sum(T.map(t=>U[t][k]))),S.at(-1))};}
function greedy(w,B,N,order){let R=B.slice(),used=0n;for(let k=N.length-1;k>=0;k--){let n=N[k];for(let t of order){let c=min(n,R[t]/w[k]);R[t]-=c*w[k];used+=c*w[k];n-=c;}}return B.map((b,t)=>b-R[t]);}
function brute(w,B,N){let D=new Map([[B.map(()=>0n).join(','),B.map(()=>0n)]]);for(let j=0;j<N.length;j++)for(let i=0;i<Number(N[j]);i++){let E=new Map(D);for(let a of D.values())for(let t=0;t<B.length;t++)if(a[t]+w[j]<=B[t]){let b=a.slice();b[t]+=w[j];E.set(b.join(','),b);}D=E;}return [...D.values()];}
function subset(n,m){return Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);}
function allPerm(a){if(!a.length)return[[]];return a.flatMap((x,i)=>allPerm(a.filter((_,j)=>j!==i)).map(p=>[x,...p]));}
function hinges(x,P){return x.every(a=>a>=0n)&&P.S.every((s,k)=>sum(x.map((a,t)=>max(0n,a-P.U[t][k])))<=s);}
function feasibleExact(w,x,N){let Y=ranks(w,x,N);return Y.rank(x.map((_,i)=>i))===sum(x);}
let seed=792027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,submodChecks=0,rankChecks=0,prefixChecks=0,objectiveChecks=0,hingeChecks=0,holes=0,mandatory=0,large=0,loads=0,maxMissing=0n;
for(let z=0;z<1600;z++){let t=1+rand(5),L=1+rand(4),w=[1n];for(let j=0;j<L;j++)w.push(w.at(-1)*BigInt(2+rand(4)));let B=Array.from({length:t},()=>BigInt(rand(Math.min(12,Number(w.at(-1)))))),N=Array.from({length:L},()=>BigInt(rand(3))),D=brute(w,B,N),P=ranks(w,B,N),sets=Array.from({length:1<<t},(_,m)=>subset(t,m)),R=sets.map(T=>P.rank(T)),all=B.map((_,i)=>i);fixtures++;loads+=D.length;
 for(let m=0;m<sets.length;m++){let T=sets[m],q=D.reduce((v,a)=>max(v,sum(T.map(i=>a[i]))),0n);assert(q===R[m],'rank');rankChecks++;for(let j=0;j<sets.length;j++){assert(R[m]+R[j]>=R[m|j]+R[m&j],'submodularity');submodChecks++;}}
 let orders=z<120?allPerm(all):[all,all.slice().sort(()=>0).reverse(),all.slice().sort((a,b)=>B[a]<B[b]?-1:B[a]>B[b]?1:0)];
 let total=sum(N.map((n,i)=>n*w[i])),full=P.rank(all)===total;if(full)mandatory++;
 for(let ord of orders){let x=greedy(w,B,N,ord),mask=0;assert(D.some(a=>a.every((v,t)=>v===x[t])),'attainment');for(let t0 of ord){mask|=1<<t0;assert(sum(subset(t,mask).map(i=>x[i]))===R[mask],'prefix optimum');prefixChecks++;}if(full)assert(sum(x)===total,'mandatory');}
 let gamma=B.map(()=>BigInt(rand(17)-8)),score=a=>sum(a.map((v,i)=>v*gamma[i])),ord=all.filter(i=>gamma[i]>0n).sort((i,j)=>gamma[i]>gamma[j]?-1:gamma[i]<gamma[j]?1:0),x=greedy(w,B,N,ord),opt=D.reduce((v,a)=>max(v,score(a)),0n);assert(score(x)===opt,'objective');objectiveChecks++;
 for(let k=0;k<12;k++){let x=B.map(v=>BigInt(rand(Number(v)+2))),inside=sets.every((T,m)=>sum(T.map(i=>x[i]))<=R[m]);assert(inside===hinges(x,P),'hinge separation');hingeChecks++;if(inside){let has=D.some(a=>a.every((v,i)=>v===x[i]));assert(has===feasibleExact(w,x,N),'hole cuts');if(!has){holes++;let miss=sum(x)-ranks(w,x,N).rank(all);maxMissing=max(maxMissing,miss);}}}
}
for(let z=0;z<100;z++){let a=10n**BigInt(20+rand(60))+BigInt(rand(9)+2),w=[1n,a,3n*a,20n*a*a],N=[a+1n,2n*a,3n*a],B=[a*a+2n,a*a+1n,2n*a*a],P=ranks(w,B,N),order=[2,0,1],x=greedy(w,B,N,order);for(let i=1;i<=3;i++)assert(sum(order.slice(0,i).map(t=>x[t]))===P.rank(order.slice(0,i)),'huge prefix');large++;}
let w=[1n,2n,4n],B=[2n,2n],N=[0n,1n],x=[1n,1n];assert(hinges(x,ranks(w,B,N))&&!feasibleExact(w,x,N),'integral hole');
// Laminar but non-global: root heavy size2, unit restricted to A, both capacities2.
let laminar=[[0n,0n],[2n,0n],[0n,2n],[1n,0n],[1n,2n]],best=laminar.reduce((v,a)=>max(v,2n*a[0]+a[1]),0n);assert(best===4n&&2n*2n+1n===5n,'laminar hull counterexample');
const out={fixtures,loads,submodChecks,rankChecks,prefixChecks,objectiveChecks,hingeChecks,holes,mandatory,maxMissing:String(maxMissing),large};
if(typeof module!=='undefined'){module.exports={ranks,greedy,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
