'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const mod=(a,b)=>(a%b+b)%b,assert=(x,m)=>{if(!x)throw Error(m)},vp=(x,p)=>{if(!x)return Infinity;let n=0;while(x%p===0n){x/=p;n++;}return n;};
let seed=2022027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},generic=0,unitGap=0,unitRows=0,low=0,half=0,halfCompatible=0,halfShift=0,boundary=0,boundaryHigh=0,boundaryThree=0,boundaryCompatible=0,boundaryShift=0;
function make(p,e,d,eps,q,h,J){let N=J*e+d+eps,H=Array.from({length:N+1},()=>rand(2));H[0]=H[eps]=H[d]=1;let w=BigInt(1+rand(Number(p**BigInt(Math.min(q,5)))-1)),u=BigInt(1+rand(Number(p**BigInt(Math.min(h,5)))-1));if(w%p===0n)w++;if(u%p===0n)u++;let P=[[eps,0,1n],[d,q,w],[e,h,u]];return{H,w,u,X:exact(P,H,N,p)};}
for(let r=0;r<2200;r++){let p=BigInt([3,5,7][rand(3)]),d=2+rand(12),e=d+1+rand(3*d),eps=1+rand(d-1),q=1+rand(7),h=Math.floor(q*e/d)+1+rand(5),J=2+rand(6),{H,w,u,X}=make(p,e,d,eps,q,h,J),t=J*e+eps,G=J*h,gap=Infinity;for(let k=1;k<=J;k++)gap=Math.min(gap,k*h-q*Math.floor((k*e+eps)/d));
 if(gap>0){assert(X.G[t]===G&&mod(X.A[t]-(-u)**BigInt(J)*BigInt(-J),p)===0n,'unit terminal leading contribution');unitRows++;if(BigInt(J)%p){assert(vp(X.A[t],p)===0,'unit terminal nonzero');unitGap++;}}
 if(J===2&&p===3n&&gap<=0){let L=Math.ceil(e/d)-1;assert(e<(L+1)*d&&((2*e<(2*L+1)*d&&2*e+eps>=(2*L+1)*d)||(2*e>=(2*L+1)*d&&e+eps>=(L+1)*d)),'two linear crossing cells');if(q===1)assert(h===L+1,'q1 price');}
 generic++;
}
for(let d=3;d<=27;d++)for(let q=2;q<=7;q++)for(let e=d+1;e<2*d;e++)if(q*(e-d)<d){let h=q+1,eps=1+rand(d-1),{X}=make(3n,e,d,eps,q,h,2),t=2*e+d;assert(X.G[t]===2*h+q&&vp(X.A[t],3n)===1,'low corridor cannot cancel binomial');low++;}
for(let d=4;d<=32;d++)for(let q of [3,5,7])for(let e=Math.ceil(3*d/2);e<2*d;e++){if(q*(2*e-3*d)>=d)continue;let h=(3*q+1)/2,eps=2*d-e+rand(e-d),{H,w,u,X}=make(3n,e,d,eps,q,h,2),s=2*e-3*d,t=2*e+d;assert(s>=0&&s<eps,'slack shorter than unit');assert(X.G[t]===2*h+q&&mod(X.A[t]-3n*(-u*u*w+w**4n*BigInt(H[s])),9n)===0n,'half terminal normalized digit');half++;
 if(X.A[t]%9n===0n){assert(H[s]===1&&w%3n===1n,'half necessary unit');halfCompatible++;if(s){let T=d+s;assert(X.G[T]===q&&vp(X.A[T],3n)===0,'half shifted strict');halfShift++;}}
 if(s===0){boundary++;let v=2*e+eps,S=eps-d/2,D=h+2*q;assert(S>=0&&S<eps&&X.G[v]===D,'boundary envelope');if(q>=5){assert(vp(X.A[v],3n)===(H[S]===1?1:D-2*h),'boundary high q valuation');boundaryHigh++;}else{assert(q===3&&D===2*h+1,'boundary q3 tie');assert(mod(X.A[v]-3n*(-2n*u*u-u*w*w*BigInt(H[S])),9n)===0n,'boundary q3 top tie');boundaryThree++;if(X.A[v]%9n===0n){assert(H[S]===1&&u%3n===1n,'boundary q3 necessary unit');boundaryCompatible++;if(S){let T=d+S;assert(T<e&&X.G[T]===q&&vp(X.A[T],3n)===0,'boundary shifted strict');boundaryShift++;}}}}
}
let out={generic,unitRows,unitGap,low,half,halfCompatible,halfShift,boundary,boundaryHigh,boundaryThree,boundaryCompatible,boundaryShift};if(typeof module!=='undefined'){module.exports={controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
