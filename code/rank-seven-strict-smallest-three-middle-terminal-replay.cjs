'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=x=>(x%3n+3n)%3n;
let seed=2312027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,designated=0,earlyGrid=0,earlyMixed=0,earlyEndpoint=0,atTerminal=0,allRows=0;
function check(d,z,e,q,l,h,w,v,u){
 let T=2*e+z,D=4*l-q,H=Array.from({length:T+1},()=>rand(9)-4);H[0]=1;
 let rows=[{t:T,depth:D,digit:-u*u*v,type:'designated'}];
 if(e+3*d<=T&&h+3*q>=D)rows.push({t:e+3*d,depth:h+3*q,digit:4n*u*w**3n,type:'endpoint'});
 for(let b of [4,5])if(b*d<=T&&b*q>=D)rows.push({t:b*d,depth:b*q,digit:((-w)**BigInt(b)),type:'grid'});
 if(3*d+z<=T&&3*q+l===D)rows.push({t:3*d+z,depth:D,digit:4n*w**3n*v,type:'mixed'});
 rows.sort((a,b)=>a.t-b.t||b.depth-a.depth);let A=rows[0];assert(A.t>2*e,'past cap');assert(!rows[1]||rows[1].t>A.t||rows[1].depth<A.depth,'unique leading word');if(A.type==='designated')designated++;else if(A.t===T)atTerminal++;else if(A.type==='grid')earlyGrid++;else if(A.type==='mixed')earlyMixed++;else earlyEndpoint++;
 // Independent enumeration of every word and effective p-depth.
 let max=-1,digit=0n;function fac(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x;}
 for(let a=0;a*e<=A.t;a++)for(let b=0;a*e+b*d<=A.t;b++)for(let c=0;a*e+b*d+c*z<=A.t;c++){let slack=A.t-a*e-b*d-c*z,k=a+b+c;if(!H[slack])continue;let m=fac(k)/(fac(a)*fac(b)*fac(c))*((-u)**BigInt(a))*((-w)**BigInt(b))*((-v)**BigInt(c))*BigInt(H[slack]),dep=a*h+b*q+c*l;while(m%3n===0n){m/=3n;dep--;}if(dep>max){max=dep;digit=m;}else if(dep===max)digit+=m;allRows++;}
 assert(max===A.depth&&mod(digit-A.digit)===0n,'full word comparison');
 let X=exact([[d,q,w],[z,l,v],[e,h,u]],H,T,3n),loss=X.G[A.t]-A.depth,scaled=loss>0?X.A[A.t]/3n**BigInt(loss):X.A[A.t]*3n**BigInt(-loss);assert(loss<=0||X.A[A.t]%3n**BigInt(loss)===0n,'scaled digit integrality');assert(mod(scaled-A.digit)===0n&&mod(A.digit)!==0n,'exact inverse contradiction');fixtures++;
}
for(let d=4;d<=75;d++)for(let z=d+1;3*z<5*d;z++){if((3*z-d)%2)continue;let e=(3*z-d)/2;if(e<=z||e>=2*d)continue;for(let q=2;q<=110;q++){let l=Math.ceil(q*z/d)-1,h=(3*l-q+1)/2;if(l<=q||!Number.isInteger(h)||3*(q*z-l*d)>=d||q*z<=l*d||h*d<=q*e)continue;let w=BigInt(1+rand(2)),v=3n-w,u=BigInt(1+rand(2));check(d,z,e,q,l,h,w,v,u);}}
let out={fixtures,designated,earlyGrid,earlyMixed,earlyEndpoint,atTerminal,allRows};if(typeof module!=='undefined')module.exports=out;console.log(JSON.stringify(out));