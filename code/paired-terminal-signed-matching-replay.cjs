'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},sum=a=>a.reduce((s,x)=>s+x,0n),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,hi=p=>p.lo+sum(p.runs.map(r=>r.n));
function val(p,x){if(x<p.lo||x>hi(p))return null;let k=x-p.lo,c=p.base;for(let r of p.runs){let a=min(k,r.n);c+=a*r.v;k-=a;if(!k)break;}return c;}
function linear(lo,up,v){return{lo,base:lo*v,runs:[{n:up-lo,v}]};}
function convert(rows,b,vars){let rhs=b.slice(),E=[],free=[],decode=[];function add(u,v,p){let index=E.length;E.push({u,v,p});return index;}function node(cap,isFree=false){let n=rhs.length;rhs.push(cap);free[n]=isFree;return n;}
 for(let x of vars){let a=x.A,p=x.price,U=hi(p)-p.lo;for(let [i,s]of a)rhs[i]-=BigInt(s)*p.lo;let forward={lo:0n,base:p.base,runs:p.runs},back={lo:0n,base:val(p,hi(p)),runs:p.runs.slice().reverse().map(r=>({n:r.n,v:-r.v}))};
 if(a.length===1){let [i,s]=a[0],j=node(U,true);if(s>0)decode.push({e:add(i,j,forward),l:p.lo,U,reverse:false});else{rhs[i]+=U;decode.push({e:add(i,j,back),l:p.lo,U,reverse:true});}}
 else if(a.length===2){let [[i,s],[j,t]]=a;assert(i!==j,'distinct rows');if(s===t){if(s>0)decode.push({e:add(i,j,forward),l:p.lo,U,reverse:false});else{rhs[i]+=U;rhs[j]+=U;decode.push({e:add(i,j,back),l:p.lo,U,reverse:true});}}
 else{if(s<0)[i,j]=[j,i];rhs[j]+=U;let k=node(U);let e=add(i,k,forward),f=add(j,k,linear(0n,U,0n));decode.push({e,f,l:p.lo,U,reverse:false});}}
 else throw Error('column scope');}
 return{E,rhs,free,decode};}
function sourceValid(b,vars,x){let r=b.map(()=>0n);for(let i=0;i<vars.length;i++){if(val(vars[i].price,x[i])===null)return false;for(let [j,s]of vars[i].A)r[j]+=BigInt(s)*x[i];}return r.every((v,i)=>v===b[i]);}
function encode(T,x){let y=Array(T.E.length).fill(0n);for(let i=0;i<T.decode.length;i++){let a=T.decode[i],v=x[i]-a.l;y[a.e]=a.reverse?a.U-v:v;if(a.f!==undefined)y[a.f]=a.U-v;}return y;}
function decode(T,y){return T.decode.map(a=>a.l+(a.reverse?a.U-y[a.e]:y[a.e]));}
function gadgetValid(T,y){let r=T.rhs.map(()=>0n);for(let i=0;i<T.E.length;i++){let e=T.E[i];if(val(e.p,y[i])===null)return false;r[e.u]+=y[i];r[e.v]+=y[i];}return r.every((v,i)=>T.free[i]?v<=T.rhs[i]:v===T.rhs[i]);}
function bruteSource(b,vars){let X=[],best=null,count=0;function rec(i,c){if(i===vars.length){if(sourceValid(b,vars,X)){count++;if(best===null||c<best)best=c;}return;}let p=vars[i].price;for(let x=p.lo;x<=hi(p);x++){X.push(x);rec(i+1,c+val(p,x));X.pop();}}rec(0,0n);return{best,count};}
function bruteGadget(T,b,vars){if(T.rhs.some(x=>x<0n))return{best:null,count:0};let deg=T.rhs.map(()=>0n),left=T.rhs.map(()=>0n),y=[],best=null,count=0;for(let e of T.E){left[e.u]+=hi(e.p);left[e.v]+=hi(e.p);}function rec(i,c){if(i===T.E.length){if(gadgetValid(T,y)){let x=decode(T,y);assert(sourceValid(b,vars,x),'gadget inverse');assert(sum(vars.map((v,j)=>val(v.price,x[j])))===c,'price preservation');count++;if(best===null||c<best)best=c;}return;}let e=T.E[i],U=hi(e.p);left[e.u]-=U;left[e.v]-=U;for(let w=0n;w<=min(U,min(T.rhs[e.u]-deg[e.u],T.rhs[e.v]-deg[e.v]));w++){deg[e.u]+=w;deg[e.v]+=w;y.push(w);if([e.u,e.v].every(v=>T.free[v]||deg[v]+left[v]>=T.rhs[v]))rec(i+1,c+val(e.p,w));y.pop();deg[e.u]-=w;deg[e.v]-=w;}left[e.u]+=U;left[e.v]+=U;}rec(0,0n);return{best,count};}
function switchable(rows,vars){let A=Array.from({length:rows},()=>[]);for(let x of vars)if(x.A.length===2){let [[i,s],[j,t]]=x.A,f=-s*t;A[i].push([j,f]);A[j].push([i,f]);}let signs=Array(rows).fill(0);for(let i=0;i<rows;i++)if(!signs[i]){signs[i]=1;let q=[i];for(let k=0;k<q.length;k++)for(let [j,f]of A[q[k]]){let s=signs[q[k]]*f;if(signs[j]&&signs[j]!==s)return null;if(!signs[j]){signs[j]=s;q.push(j);}}}return signs;}
let seed=982027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};function curve(l,n){return{lo:BigInt(l),base:BigInt(rand(11)-5),runs:Array.from({length:n},()=>({n:1n,v:BigInt(rand(13)-6)})).sort((a,b)=>a.v<b.v?-1:a.v>b.v?1:0)};}
let fixtures=0,feasible=0,assignments=0,balanced=0,unbalanced=0,signControls=0,huge=0;
for(let z=0;z<1300;z++){let rows=2+rand(4),vars=Array.from({length:2+rand(5)},()=>{let i=rand(rows),j=(i+1+rand(rows-1))%rows,A=[[i,rand(2)?1:-1]];if(rand(3))A.push([j,rand(2)?1:-1]);return{A,price:curve(rand(2),rand(3))};}),x=vars.map(v=>v.price.lo+BigInt(rand(Number(hi(v.price)-v.price.lo)+1))),b=Array(rows).fill(0n);for(let i=0;i<vars.length;i++)for(let [j,s]of vars[i].A)b[j]+=BigInt(s)*x[i];if(z%3===0)b[rand(rows)]+=1n;let T=convert(rows,b,vars),P=bruteSource(b,vars),Q=bruteGadget(T,b,vars);assert(P.best===Q.best&&P.count===Q.count,'gadget exact bijection');if(P.count){feasible++;assignments+=P.count;}if(sourceValid(b,vars,x))assert(gadgetValid(T,encode(T,x)),'forward encoding');let S=switchable(rows,vars),exists=false;for(let m=0;m<1<<rows;m++){let V=Array.from({length:rows},(_,i)=>m>>i&1?1:-1);if(vars.every(v=>v.A.length<2||v.A[0][1]*V[v.A[0][0]]===-v.A[1][1]*V[v.A[1][0]])){exists=true;break;}}assert(!!S===exists,'row switching oracle');if(S)balanced++;else unbalanced++;signControls++;fixtures++;}
for(let z=0;z<120;z++){let a=10n**BigInt(20+rand(60))+3n,vars=[{A:[[0,1],[1,-1]],price:linear(a,3n*a,2n)},{A:[[1,-1],[2,-1]],price:linear(0n,4n*a,3n)},{A:[[2,1]],price:linear(a,5n*a,-1n)}],x=[2n*a,a,4n*a],b=[2n*a,-3n*a,3n*a],T=convert(3,b,vars),y=encode(T,x);assert(gadgetValid(T,y)&&sourceValid(b,vars,decode(T,y))&&sum(T.E.map((e,i)=>val(e.p,y[i])))===sum(vars.map((v,i)=>val(v.price,x[i]))),'huge encode decode');huge++;}

// Actual two-network mixed per-block synchronizations.
let mixed=0,mixedFeasible=0,mixedGap=0;
for(let z=0;z<180;z++){let G=2,rows=2+3*G,b=Array(rows).fill(0n),vars=[],mode=[rand(2),rand(2)];if(mode[0]===mode[1])mode[1]=1-mode[0];let ap=2,bp=2+G,sp=2+2*G,U=[rand(3),rand(3)],vA=[rand(3),rand(3)],vB=[rand(3),rand(3)],ta=curve(rand(2),rand(2)),tb=curve(rand(2),rand(2)),pa=U.map(n=>curve(0,n)),pb=U.map(n=>linear(0n,BigInt(n),0n));
 vars.push({A:[[0,-1]],price:ta},{A:[[1,-1]],price:tb});
 for(let j=0;j<G;j++){let sign=mode[j]?1:-1;b[sp+j]=mode[j]?BigInt(rand(3)):0n;
 vars.push({A:[[0,1],[ap+j,-1]],price:linear(0n,BigInt(vA[j]),BigInt(rand(7)-3))},{A:[[1,1],[bp+j,-1]],price:linear(0n,BigInt(vB[j]),BigInt(rand(7)-3))},{A:[[ap+j,1],[sp+j,1]],price:pa[j]},{A:[[bp+j,1],[sp+j,sign]],price:pb[j]});}
 let P=bruteSource(b,vars),Q=bruteGadget(convert(rows,b,vars),b,vars);assert(P.best===Q.best&&P.count===Q.count,'mixed resource synchronization');mixed++;mixedFeasible+=+(P.count>0);}
{
 // a1+a2=b1+b2=1, a1=b1, a2+b2=1.
 let b=[1n,1n,0n,1n],vars=[{A:[[0,1],[2,1]],price:linear(0n,1n,0n)},{A:[[0,1],[3,1]],price:linear(0n,1n,0n)},{A:[[1,1],[2,-1]],price:linear(0n,1n,0n)},{A:[[1,1],[3,1]],price:linear(0n,1n,0n)}];
 assert(!bruteSource(b,vars).count&&!bruteGadget(convert(4,b,vars),b,vars).count,'half-integral obstruction');let twice=b.map(()=>0n);for(let v of vars)for(let [j,s]of v.A)twice[j]+=BigInt(s);assert(twice.every((v,j)=>v===2n*b[j]),'fractional half witness');assert(!switchable(4,vars),'unbalanced mixed cycle');mixedGap++;
}

let out={mixed,mixedFeasible,mixedGap,fixtures,feasible,assignments,balanced,unbalanced,signControls,huge};if(typeof module!=='undefined'){module.exports={convert,encode,decode,switchable,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
