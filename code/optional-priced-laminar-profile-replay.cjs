'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},min=(a,b)=>a<b?a:b,sum=a=>a.reduce((s,x)=>s+x,0n),pop=m=>{let c=0;while(m){m&=m-1;c++}return c};
function structure(t,groups){const full=(1<<t)-1,G=[...new Set([...groups,full,...Array.from({length:t},(_,i)=>1<<i)])].sort((a,b)=>pop(a)-pop(b)||a-b),children=new Map(G.map(x=>[x,[]]));for(let a of G)for(let b of G)assert(!(a&b)||(a&b)===a||(a&b)===b,'laminar');for(let x of G)if(x!==full){let p=G.find(y=>x!==y&&(x&y)===x);children.get(p).push(x)}return {G,children,full};}
function profile(w,B,mask){return w.map(v=>sum(B.filter((_,i)=>mask>>i&1).map(b=>b/v*v)));}
function step(U,w,j){if(U[j]<w[j])return null;return U.map((x,k)=>k<=j?x-w[j]:min(x,(U[j]-w[j])/w[k]*w[k]));}
function solve(w,B,groups,jobs){
 let {G,children,full}=structure(B.length,groups),states=new Map,merges=0,updates=0,maxWidth=0;
 const put=(M,U,score,chosen)=>{let k=U.join(','),old=M.get(k);if(!old||score>old.score)M.set(k,{U,score,chosen});};
 for(let g of G){let kids=children.get(g),M=new Map;
  if(!kids.length)put(M,profile(w,B,g),0n,0n);else{put(M,w.map(()=>0n),0n,0n);for(let c of kids){let T=new Map;for(let a of M.values())for(let b of states.get(c).values()){merges++;put(T,a.U.map((x,k)=>x+b.U[k]),a.score+b.score,a.chosen|b.chosen);}M=T;maxWidth=Math.max(maxWidth,M.size);}}
  for(let i=0;i<jobs.length;i++){let j=jobs[i];if(j.g!==g)continue;let T=new Map;for(let a of M.values()){updates++;if(!j.mandatory)put(T,a.U,a.score,a.chosen);let U=step(a.U,w,j.j);if(U)put(T,U,a.score+j.reward,a.chosen|1n<<BigInt(i));}M=T;maxWidth=Math.max(maxWidth,M.size);}
  states.set(g,M);
 }
 let packed=null,filled=null;for(let a of states.get(full).values()){if(!packed||a.score>packed.score)packed=a;if(a.U[0]===0n&&(!filled||a.score>filled.score))filled=a;}
 return {packed,filled,merges,updates,maxWidth,states};
}
function reconstruct(w,B,groups,jobs,chosen){let {G}=structure(B.length,groups),R=B.slice(),score=0n,visits=0;for(let g of G)for(let i=0;i<jobs.length;i++){let j=jobs[i];if(j.g!==g)continue;let choice=Boolean(chosen>>BigInt(i)&1n);assert(choice||!j.mandatory,'mandatory absent');if(!choice)continue;let best=-1,l=w.length;for(let t=0;t<R.length;t++)if(g>>t&1&&R[t]>=w[j.j]){let h=j.j;while(h<w.length-1&&R[t]/w[h]%(w[h+1]/w[h])===0n)h++;if(h<l){best=t;l=h;}}assert(best>=0&&l<w.length-1,'reconstruct fit');R[best]-=w[j.j];score+=j.reward;visits++}return{R,score,visits};}
function brute(w,B,jobs){let R=B.slice(),packed=null,filled=null,visits=0;function rec(i,score){visits++;if(i===jobs.length){if(packed===null||score>packed)packed=score;if(!R.some(Boolean)&&(filled===null||score>filled))filled=score;return;}let x=jobs[i];if(!x.mandatory)rec(i+1,score);for(let t=0;t<R.length;t++)if(x.g>>t&1&&R[t]>=w[x.j]){R[t]-=w[x.j];rec(i+1,score+x.reward);R[t]+=w[x.j];}}rec(0,0n);return{packed,filled,visits};}
let seed=762027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,packed=0,filled=0,visits=0,merges=0,updates=0,width=0,reconstructions=0,huge=0;
for(let z=0;z<1750;z++){let t=1+rand(4),L=1+rand(4),w=[1n];for(let j=0;j<L;j++)w.push(w.at(-1)*BigInt(2+rand(3)));let groups=[],gen=(l,r)=>{groups.push(((1<<r)-1)^((1<<l)-1));if(r-l>1){let m=l+1+rand(r-l-1);gen(l,m);gen(m,r);}};gen(0,t);let B=Array.from({length:t},()=>BigInt(rand(Math.min(18,Number(w.at(-1))))));let N=1+rand(8),jobs=Array.from({length:N},()=>({g:groups[rand(groups.length)],j:rand(L),mandatory:rand(4)===0,reward:BigInt(rand(17)-5)}));if(z%7===0){B=B.map(()=>0n);for(let j of jobs){let ts=B.map((_,i)=>i).filter(i=>j.g>>i&1);B[ts[rand(ts.length)]]+=w[j.j];}while(w.at(-1)<=B.reduce((a,b)=>a>b?a:b,0n))w.push(w.at(-1)*2n);}
 let a=solve(w,B,groups,jobs),b=brute(w,B,jobs);assert((a.packed?.score??null)===b.packed&&(a.filled?.score??null)===b.filled,'optimum');fixtures++;packed+=Number(!!a.packed);filled+=Number(!!a.filled);visits+=b.visits;merges+=a.merges;updates+=a.updates;width=Math.max(width,a.maxWidth);
 for(let s of [a.packed,a.filled])if(s){let q=reconstruct(w,B,groups,jobs,s.chosen);assert(q.score===s.score&&profile(w,q.R,(1<<t)-1).every((x,k)=>x===s.U[k]),'reconstruction');reconstructions++;}
}
for(let z=0;z<100;z++){const M=10n**BigInt(20+rand(60))+BigInt(1+rand(20)),w=[1n,M,2n*M,10n*M],B=[3n*M+1n,2n*M+2n],groups=[1,2,3],jobs=Array.from({length:7},()=>({g:groups[rand(3)],j:rand(3),mandatory:rand(4)===0,reward:BigInt(rand(9)-2)})),a=solve(w,B,groups,jobs),b=brute(w,B,jobs);assert((a.packed?.score??null)===b.packed&&(a.filled?.score??null)===b.filled,'large integer optimum');huge++;}
const out={fixtures,packed,filled,visits,merges,updates,width,reconstructions,huge};
if(typeof module!=='undefined'){module.exports={solve,reconstruct,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
