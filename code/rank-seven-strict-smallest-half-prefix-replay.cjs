'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=x=>(x%3n+3n)%3n;
let seed=2332027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},fixtures=0,firstUnique=0,earlyMiddle=0,wall=0,wallCancelled=0,wallSecond=0,exceptional=0,prefixChecks=0,mixedChecks=0;
function scaled(P,H,t,D){let X=exact(P,H,t,3n),loss=X.G[t]-D;assert(loss<=0||X.A[t]%3n**BigInt(loss)===0n,'depth cap');return loss>0?X.A[t]/3n**BigInt(loss):X.A[t]*3n**BigInt(-loss);}
function digitAt(P,H,t,D,digit){let z=scaled(P,H,t,D);assert(mod(z-digit)===0n&&mod(digit)!==0n,'nonzero exact digit '+JSON.stringify([P.map(([a,b,c])=>[a,b,String(c)]),t,D,String(z),String(digit)]));}
function check(d,z,e,q,l,h,w,v,u){
 let t=e+2*d,D=h+2*q-1,first=-u*w*w,P=[[d,q,w],[z,l,v],[e,h,u]];
 let H=Array.from({length:3*e},()=>rand(9)-4);H[0]=1;fixtures++;
 if(q===3){assert(l===4&&h===5,'low depth');let actual=scaled(P,H,t,D);assert(mod(actual-(first+u*u*BigInt(H[d/2])))===0n,'low-depth unit prefix');exceptional++;for(let j=1;j<d/2;j++){let actual=scaled(P,H,2*e+j,10);assert(mod(actual-u*u*BigInt(H[j]))===0n,'earlier prefix digit');prefixChecks++;}u=1n;P[2][2]=1n;for(let j=1;j<d/2;j++)H[j]=0;H[d/2]=1;digitAt(P,H,z+d/2,4,-v);mixedChecks++;return;}
 if(3*z<=t&&3*l>=D){
  assert(3*l===D,'middle depth cap');
  if(3*z<t){earlyMiddle++;digitAt(P,H,3*z,D,-(v**3n));return;}
  wall++;first-=v**3n;if(mod(first)){digitAt(P,H,t,D,first);return;}
  wallCancelled++;assert(z*6===7*d&&q%6===1&&l===(7*q-1)/6,'exact exceptional wall');
  let t2=e+d+z,D2=h+q+l-1;assert(t2>2*e&&t2<3*e,'second terminal range');digitAt(P,H,t2,D2,-2n*u*w*v);wallSecond++;
 }else{firstUnique++;digitAt(P,H,t,D,first);}
}
for(let d=4;d<=60;d+=2){let e=3*d/2;for(let z=d+1;z<e;z++)for(let q=3;q<=81;q+=2){let h=(3*q+1)/2,hi=Math.ceil(q*z/d)-1;if(hi<=q)continue;let ls=new Set([hi,q+1,q+1+rand(hi-q)]);for(let l of ls){let w=1n,v=BigInt(1+rand(2)),u=BigInt(1+rand(2));check(d,z,e,q,l,h,w,v,u);}}}
let out={fixtures,firstUnique,earlyMiddle,wall,wallCancelled,wallSecond,exceptional,prefixChecks,mixedChecks};if(typeof module!=='undefined')module.exports=out;console.log(JSON.stringify(out));