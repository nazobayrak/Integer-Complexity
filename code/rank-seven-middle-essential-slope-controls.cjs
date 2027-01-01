'use strict';
// Independent leading-digit controls for equal lower slope and strict endpoint,
// and the all-edge pure/double-middle prefix.
const mod=(x,p)=>(x%p+p)%p;
let strictControls=0,zeroControls=0,edgeControls=0,halfCollisionControls=0;
for(let p0 of [2,3,5]){let p=BigInt(p0);for(let d=2;d<=5;d++)for(let eta=d+1;eta<=2*d+3;eta++)if(eta%d)for(let e=eta+1;e<=eta+5;e++)for(let lam of [1,2])for(let extra of [1,2]){
 let q=lam*d,l=lam*eta,h=lam*e+extra,K=h,L=3*e+eta,wp=BigInt(1+p0%2),w=wp%p===0n?1n:wp,v=1n,u=p-1n;
 let P=[[d,w,q],[eta,v,l],[e,u,h]],Q=[1n];for(let t=1;t<=L;t++){let H= t%4===1?p**BigInt(K*t):0n;for(let [a,b,c] of P)if(a<=t)H-=b*p**BigInt(K*a-c)*Q[t-a];Q.push(H);}
 for(let k=0;k<=3;k++)for(let [a,c,z]of[[d,q,w],[eta,l,v]]){let t=k*e+a,depth=k*h+c,div=p**BigInt(K*t-depth),n=Q[t];if(n%div)throw Error('depth bound');let digit=mod(n/div,p),expected=mod((-u)**BigInt(k)*(-BigInt(k+1)*z),p);if(digit!==expected)throw Error('strict equal-local leading digit');strictControls++;if(!digit)zeroControls++;}
}
for(let d=2;d<=8;d++)for(let eta=d+1;eta<=3*d;eta++)if(eta%d)for(let e=eta+1;e<=3*eta;e++){
 let Q=[1n],w=p-1n,v=1n,u=1n;for(let t=1;t<e;t++)Q.push(mod(-w*(Q[t-d]??0n)-v*(Q[t-eta]??0n),p));
 for(let j=1;j*d<Math.min(e,2*eta);j++){if(Q[j*d]!==mod((-w)**BigInt(j),p))throw Error('pure extended stripe');edgeControls++;}
 if(2*eta<e){if((2*eta)%d){if(Q[2*eta]!==mod(v*v,p))throw Error('double-middle stripe');edgeControls++;}else halfCollisionControls++;}
}}
const out={strictControls,zeroControls,edgeControls,halfCollisionControls};
if(typeof module!=='undefined'){module.exports=out;if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
