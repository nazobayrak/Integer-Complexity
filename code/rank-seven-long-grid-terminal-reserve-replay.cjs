'use strict';
const {exact,edge}=typeof require==='function'?require('./rank-seven-edge-grid-high-precision-replay.cjs'):prior;
const {correction}=typeof require==='function'?require('./rank-seven-two-fraction-grid-correction-replay.cjs'):correct;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,b)=>(a%b+b)%b;
function inv(a,b){let x=1n,y=0n,c=b;a=mod(a,b);while(c){let q=a/c;[a,c]=[c,a-q*c];[x,y]=[y,x-q*y];}assert(a===1n,'unit');return mod(x,b);}
function terminal(d,eta,q,l,w,v,H){let z=3n**BigInt(q),R=edge(w,w*w,2,11),C=correction(d,eta,q,l,v,R,H,11);assert(C%z===0n,'loss');let a=mod((C/z-w**10n)*inv(4n*w**9n,z),z);return mod(w*w+z*a,z*z);}
function digits(theta,b){let [b3,b4,b6,b7,b9,b10]=b;return[-b4-b6-theta*b9-b10,1-b4+b6+theta*b9+b10+theta*b3,-1+b4-b6-theta*b7].map(x=>(x%3+3)%3);}
let seed=2012027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;};let patterns=0,zeroPatterns=0,gridCounts=[0,0,0,0],fixtures=0,checks=0,compatible=0,shallower=0,offGrid=0,forcedPatterns=0,rows=0;
let keys=[3,4,6,7,9,10],zero=[];
for(let theta of [1,-1])for(let m=0;m<64;m++){let b=keys.map((_,i)=>m>>i&1),X=digits(theta,b),k=X.filter(Boolean).length;gridCounts[k]++;patterns++;if(!k){zeroPatterns++;zero.push({theta,b});assert(b[0]&&(theta===1?b[1]&&b[4]&&b[5]:b[3]&&!b[1]&&!b[2]),'zero digit classification');}}
assert(zeroPatterns===3,'complete exceptional patterns');
function fixture(d,eta,q,l,w,v,H,forced=false){let z=3n**BigInt(q),Z=z*z,u0=terminal(d,eta,q,l,w,v,H),g=eta-d,theta=mod(v*inv(w,3n),3n)===1n?1:-1,bs=keys.map(s=>d-s*g<0?0:H[d-s*g]);assert(u0>0n&&u0%3n!==0n,'positive numerator');
 for(let u of [u0,mod(u0+z,Z)]){let R=edge(w,u,2,11),P=[[d,q,w],[eta,l,v],[2*d,2*q,u]],X=exact(P,H,11*d,3n);for(let j=1;j<=11;j++){assert(X.G[j*d]===j*q,'grid depth envelope');assert(mod(X.A[j*d]-R[j]-z*R[j-1]-correction(d,eta,q,l,v,R,H,j),Z)===0n,'higher precision grid');rows++;}
 let pass=X.A[11*d]%Z===0n;assert(pass===(u===u0),'terminal unique lift');checks++;if(!pass)continue;compatible++;let expected=l<q?[0,1,2]:digits(theta,bs),actual=[];for(let k=0;k<3;k++){let j=3*k+2,A=X.A[j*d];assert(A%z===0n,'one-grid depth gap');let a=Number(mod(A/z*inv(w**BigInt(3*k+1),3n),3n));actual.push(a);}assert(actual.join(',')===expected.join(','),'three missing edge digits');if(l<q){shallower++;assert(actual[1]===1&&actual[2]===2,'two strict grid rows');}
 if(actual.every(x=>!x)){assert(l===q,'exception equal depth');let t3=2*d-3*g,t2=2*d-(theta===1?4:6)*g;assert(t3>d&&t3<2*d&&t2>d&&t2<2*d&&t3!==t2,'distinct off-grid targets');assert(X.G[t3]===q&&X.G[t2]===q&&X.A[t3]%3n!==0n&&X.A[t2]%3n!==0n,'two extra off-grid fractions');offGrid++;if(forced)forcedPatterns++;}
 }
 fixtures++;
}
for(let rep=0;rep<900;rep++){let d=2+rand(40),eta=d+1+rand(d-1),q=1+rand(4),l=1+rand(q),z=3n**BigInt(q),w=BigInt(1+rand(Number(z)-1)),v=BigInt(1+rand(Number(3n**BigInt(l))-1));if(w%3n===0n)w++;if(v%3n===0n)v++;let H=Array.from({length:11*d+1},()=>rand(2));H[0]=H[d]=1;fixture(d,eta,q,l,w,v,H);}
for(let rep=0;rep<90;rep++){let g=1+rand(4),d=10*g+1+rand(8),eta=d+g,q=1+rand(4),z=3n**BigInt(q),w=BigInt(1+rand(Number(z)-1));if(w%3n===0n)w++;let pattern=zero[rep%3],v=mod(BigInt(pattern.theta)*w,z),H=Array.from({length:11*d+1},()=>rand(2));H[0]=H[d]=1;keys.forEach((s,i)=>H[d-s*g]=pattern.b[i]);fixture(d,eta,q,q,w,v,H,true);}
assert(forcedPatterns===90,'all exceptional patterns tested');
let out={patterns,zeroPatterns,gridCounts,fixtures,checks,compatible,shallower,offGrid,forcedPatterns,rows};if(typeof module!=='undefined'){module.exports={digits,terminal,controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
