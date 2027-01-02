'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)},mod=(a,m)=>(a%m+m)%m;
const {exact}=typeof require==='function'?require('./rank-seven-edge-grid-high-precision-replay.cjs'):prior;
const {forced}=typeof require==='function'?require('./rank-seven-two-fraction-grid-correction-replay.cjs'):correction;
let seed=1992027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>7)%n;},generic=0,rows=0,xor=0,or=0,runChecks=0,shifted=0,second=0,third=0,threeUnits=0,plusSign=0,full=0;
for(let rep=0;rep<1800;rep++){let p=BigInt([3,5,7][rand(3)]),d=2+rand(30),eta=d+1+rand(d-1),q=1+rand(4),z=p**BigInt(q),w=BigInt(1+rand(Number(z)-1)),v=BigInt(1+rand(Number(z)-1));if(w%p===0n)w++;if(v%p===0n)v++;let H=Array.from({length:2*d},()=>rand(2));H[0]=1;let X=exact([[d,q,w],[eta,q,v]],H,2*d-1,p),opp=mod(w+v,p)===0n,g=eta-d;
 for(let t=d;t<2*d;t++){let a=H[t-d],b=t<eta?0:H[t-eta],digit=mod(-w*BigInt(a)-v*BigInt(b),p),expect=opp?a!==b:!!(a||b);assert(X.G[t]===q&&mod(X.A[t],p)===digit&&!!digit===expect,'two-letter transition');rows++;if(opp)xor++;else or++;}
 for(let j=0;j<d;j++)if(H[j]){let k=j+g;if(k<d&&!mod(X.A[d+k],p)){assert(opp&&H[k]===1,'unit propagation');runChecks++;}}
 generic++;
}
for(let d=4;d<=48;d++)for(let eta=d+1;3*eta<4*d;eta++)for(let trial=0;trial<20;trial++){
 let q=1+rand(5),z=3n**BigInt(q),w=BigInt(1+rand(Number(z)-1)),v=BigInt(1+rand(Number(z)-1));if(!(w%3n))w++;if(!(v%3n))v++;let H=Array.from({length:5*d+1},()=>rand(2));H[0]=H[d]=1;let g=eta-d;H[d-3*g]=1;let b4=d-4*g<0?0:H[d-4*g];if(b4?mod(v-w,3n)!==0n:mod(v+w,3n)!==0n){v=mod(v+1n, z);if(v===0n||v%3n===0n)v=mod(v+1n,z);assert(v&&v%3n,'unit correction');}assert(b4?mod(v-w,3n)===0n:mod(v+w,3n)===0n,'desired exceptional signs');
 let u=forced(d,eta,q,q,w,v,H),X=exact([[d,q,w],[eta,q,v],[2*d,2*q,u]],H,5*d,3n);assert(X.A[5*d]%(z*z)===0n&&X.A[2*d]%(3n*z)===0n,'terminal exceptional congruence');full++;
 let t0=2*d-3*g,t1=2*d-2*g,t2=2*d-g;assert(X.G[t0]===q&&X.A[t0]%3n!==0n,'first shifted fraction');shifted++;
 if(X.A[t1]%3n!==0n){second++;if(b4)plusSign++;}else{assert(!b4&&H[d-2*g]===1,'second prefix unit');if(X.A[t2]%3n!==0n)third++;else{assert(H[d-g]===1,'third prefix unit');threeUnits++;}}
}
let out={generic,rows,xor,or,runChecks,full,shifted,second,third,threeUnits,plusSign};if(typeof module!=='undefined'){module.exports={controls:out};if(typeof require!=='function'||require.main===module)console.log(JSON.stringify(out));}
