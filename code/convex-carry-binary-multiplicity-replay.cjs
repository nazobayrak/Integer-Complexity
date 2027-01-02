'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const floor=(a,b)=>a>=0n?a/b:(a-b+1n)/b,ceil=(a,b)=>-floor(-a,b);
function takePrefix(runs,n,source=null){let s=0n;for(let a of runs){let k=min(n,a.n);s+=k*(source===null?a.v:(a.src===source?1n:0n));n-=k;if(n===0n)break;}assert(n===0n,'prefix range');return s;}
function slice(runs,skip,len){let out=[];for(let a of runs){if(skip>=a.n){skip-=a.n;continue;}let n=min(len,a.n-skip);if(n)out.push({...a,n});len-=n;skip=0n;if(len===0n)break;}assert(!skip&&!len,'slice bounds');return out;}
function grouped(runs,r){let out=[],n=0n,v=0n;for(let a of runs){let left=a.n;if(n){let h=min(left,r-n);v+=h*a.v;n+=h;left-=h;if(n===r){out.push({n:1n,v,exception:true});n=v=0n;}}if(left>=r){assert(!a.exception,'singleton');let q=left/r;out.push({n:q,v:a.v*r,exception:false});left%=r;}if(left){n=left;v=left*a.v;}}assert(!n,'group remainder');for(let i=1;i<out.length;i++)assert(out[i-1].v<=out[i].v,'convexity');return out;}
function profile(b,r,menus){
 let F={lo:0n,hi:0n,val:0n,runs:[]},trace=[],width=0,processed=0n,regular=0,exception=0,stats=[];
 for(let j=0;j<r.length;j++){let m=menus[j],A=F.runs,B=m.runs.filter(x=>x.n>0n).slice().sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0).map(x=>({...x,exception:false})),merged=[],i=0,k=0;regular+=B.length;
  while(i<A.length||k<B.length){if(k===B.length||i<A.length&&A[i].v<=B[k].v)merged.push({...A[i++],src:0});else merged.push({...B[k++],src:1});}
  let h0=F.lo+m.m,h1=h0+sum(merged.map(x=>x.n)),lo=max(0n,ceil(h0-b[j],r[j])),hi=floor(h1-b[j],r[j]);if(lo>hi)return{ok:false,width,processed};
  let off=b[j]+r[j]*lo-h0,len=r[j]*(hi-lo),val=F.val+m.base+takePrefix(merged,off),runs=grouped(slice(merged,off,len),r[j]);
  trace.push({h0,Flo:F.lo,m:m.m,merged});F={lo,hi,val,runs};let rc=runs.filter(x=>!x.exception).length,ec=runs.length-rc;exception+=regular;
  assert(rc<=regular&&ec<=exception,'run-count theorem');width=Math.max(width,runs.length);processed+=BigInt(merged.length+runs.length);stats.push({rc,ec,lo,hi});
 }
 return{ok:true,F,trace,width,processed,stats};
}
function at(P,b,r,c){if(!P.ok||c<P.F.lo||c>P.F.hi)return{ok:false};let {F,trace,width,processed,stats}=P,cost=F.val+takePrefix(F.runs,c-F.lo),u=Array(r.length);for(let j=r.length-1;j>=0;j--){let x=trace[j],off=b[j]+r[j]*c-x.h0,p=takePrefix(x.merged,off,0);u[j]=x.m+off-p;c=x.Flo+p;}assert(c===0n,'initial carry');return{ok:true,cost,u,width,processed,stats};
}
function solve(b,r,menus){const P=profile(b,r,menus);if(!P.ok||P.F.lo!==0n)return{ok:false,width:P.width,processed:P.processed};return at(P,b,r,0n);
}
function digits(w,B){return w.slice(0,-1).map((v,j)=>sum(B.map(b=>b/v%(w[j+1]/v))));}
function dense(b,r,menus){let F=new Map([[0n,0n]]);for(let j=0;j<r.length;j++){let m=menus[j],prices=[];for(let a of m.runs.slice().sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0))for(let c=0;c<Number(a.n);c++)prices.push(a.v);let P=[m.base];for(let a of prices)P.push(P.at(-1)+a);let G=new Map;for(let[c,v]of F)for(let i=0;i<P.length;i++){let n=c+m.m+BigInt(i)-b[j];if(n<0n||n%r[j])continue;let k=n/r[j],cost=v+P[i];if(!G.has(k)||cost<G.get(k))G.set(k,cost);}F=G;}return F.get(0n)??null;}
function costFor(m,u){if(u<m.m||u>m.m+sum(m.runs.map(x=>x.n)))return null;return m.base+takePrefix(m.runs.slice().sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0),u-m.m);}
function check(w,B,b,r,menus,Z){if(!Z.ok)return;let c=0n,price=0n;for(let j=0;j<r.length;j++){let u=Z.u[j],v=costFor(menus[j],u);assert(v!==null,'bounds');price+=v;let z=u+c-b[j];assert(z>=0n&&z%r[j]===0n,'carry');c=z/r[j];}assert(!c&&price===Z.cost,'price');let residual=B.slice();for(let j=r.length-1;j>=0;j--){let n=Z.u[j];for(let t=0;t<residual.length;t++){let z=min(n,residual[t]/w[j]);residual[t]-=z*w[j];n-=z;}assert(!n,'count placement');}assert(residual.every(x=>!x),'exact targets');}
let seed=782027;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};
let fixtures=0,feasible=0,width=0,processed=0n,hugeTwo=0,hugeMany=0,forced=0;
for(let z=0;z<2400;z++){let L=1+rand(6),w=[1n],t=1+rand(4);for(let i=0;i<L;i++)w.push(w.at(-1)*BigInt(2+rand(4)));let r=w.slice(1).map((v,i)=>v/w[i]),B=Array.from({length:t},()=>BigInt(rand(Math.min(Number(w.at(-1)),60)))),menus=Array.from({length:L},()=>({m:BigInt(rand(3)),base:BigInt(rand(11)-5),runs:Array.from({length:1+rand(4)},()=>({n:BigInt(rand(5)),v:BigInt(rand(19)-8)}))}));if(z%4===0){B=B.map(()=>0n);for(let j=0;j<L;j++){let m=menus[j],n=m.m+BigInt(rand(Number(sum(m.runs.map(x=>x.n)))+1));B[rand(t)]+=n*w[j];}while(w.at(-1)<=B.reduce((a,b)=>a>b?a:b,0n)){w.push(w.at(-1)*2n);r.push(2n);menus.push({m:0n,base:0n,runs:[]});}forced++;}
 let b=digits(w,B),A=solve(b,r,menus),D=dense(b,r,menus);assert((A.ok?A.cost:null)===D,'dense optimum');check(w,B,b,r,menus,A);fixtures++;feasible+=Number(A.ok);width=Math.max(width,A.width);processed+=A.processed;
}
for(let z=0;z<150;z++){let a=10n**BigInt(20+rand(60))+BigInt(2+rand(9)),w=[1n,a,20n*a*a],B=[a*a+1n,3n*a*a+2n],r=[a,20n*a],b=digits(w,B),menus=[{m:1n,base:3n,runs:[{n:2n*a*a,v:-3n},{n:3n*a*a,v:BigInt(rand(9)+1)}]},{m:0n,base:0n,runs:[{n:2n*a,v:BigInt(rand(9))-a},{n:3n*a,v:BigInt(rand(9))+a}]}],S=sum(B),N0=menus[0].m+sum(menus[0].runs.map(x=>x.n)),N1=sum(menus[1].runs.map(x=>x.n)),lo=max(0n,ceil(S-N0,a)),hi=min(min(N1,floor(S-menus[0].m,a)),sum(B.map(x=>x/a)));
 let candidates=new Set([lo,hi]);for(let [j,m] of menus.entries()){let n=m.m;for(let x of m.runs.slice().sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0)){n+=x.n;let v=j===1?n:floor(S-n,a);for(let d of [-1n,0n,1n,2n])candidates.add(v+d);}}
 let best=null;for(let h of candidates)if(lo<=h&&h<=hi){let p=costFor(menus[0],S-a*h)+costFor(menus[1],h);if(best===null||p<best)best=p;}let A=solve(b,r,menus);assert((A.ok?A.cost:null)===best,'huge two-scale breakpoints');check(w,B,b,r,menus,A);hugeTwo++;}
for(let z=0;z<75;z++){let L=20+rand(25),w=[1n],B=[0n,0n,0n],menus=[],C=10n**BigInt(20+rand(60));for(let j=0;j<L;j++){w.push(w.at(-1)*BigInt(2+rand(8)));let n=C+BigInt(rand(999)),v=3n*w[j];menus.push({m:0n,base:0n,runs:[{n,v},{n,v:v+1n}]});B[rand(3)]+=n*w[j];}
 while(w.at(-1)<=B.reduce((a,b)=>a>b?a:b,0n)){w.push(w.at(-1)*1000n);menus.push({m:0n,base:0n,runs:[]});}let r=w.slice(1).map((x,i)=>x/w[i]),b=digits(w,B),A=solve(b,r,menus);assert(A.ok&&A.cost===3n*sum(B),'huge uniform lower bound');check(w,B,b,r,menus,A);hugeMany++;width=Math.max(width,A.width);processed+=A.processed;}
const out={fixtures,feasible,forced,width,processed:String(processed),hugeTwo,hugeMany};
if(typeof module!=='undefined'){module.exports={solve,profile,at,takePrefix,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
