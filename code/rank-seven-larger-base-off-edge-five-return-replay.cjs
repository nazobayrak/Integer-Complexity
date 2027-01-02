'use strict';
const {exact}=typeof require==='function'?require('./rank-seven-strict-terminal-depth-corridor-replay.cjs'):prior;
const assert=(x,m)=>{if(!x)throw Error(m)},mod=x=>(x%3n+3n)%3n;
let seed=2392027,rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return(seed>>>8)%n;},excluded=0,aligned=0,off=0,both=0,one=0,prefix=0,checks=0;
function digit(P,H,t,D,dig){let X=exact(P,H,t,3n),k=X.G[t]-D;assert(k<=0||X.A[t]%3n**BigInt(k)===0n,'depth cap');let z=k<=0?X.A[t]*3n**BigInt(-k):X.A[t]/3n**BigInt(k);assert(mod(z-dig)===0n,'exact digit');checks++;return mod(z);}
for(let g=2;g<=35;g++)for(let z=1;z<2*g;z++)for(let a=1;a<=9;a++){
 let hi=Math.ceil(a*z/g)-1;if(hi<1)continue;let qs=new Set([1,hi,Math.min(a,hi),1+rand(hi)]);for(let q of qs){let v=BigInt(1+rand(2)),w=1n,u=1n,P=[[z,q,v],[2*g,2*a,w],[3*g,3*a,u]],H=Array.from({length:8*g},()=>rand(7)-3);H[0]=1;
 if(q>a*Math.floor(z/g)){let d=digit(P,H,6*g+z,6*a+q,-2n*v);assert(d!==0n,'terminal impossibility');excluded++;continue;}
 assert(z>=g&&q<=a,'corridor');if(z===g){aligned++;continue;}off++;let s=z-g;H[s]=rand(2);let h=BigInt(H[s]);if(q<a){let D1=h?3*a:2*a+q,D2=h?4*a:3*a+q;let x=digit(P,H,2*g+z,D1,h?-h:2n*v),y=digit(P,H,3*g+z,D2,h?h:2n*v);assert(x&&y,'two mixed targets');both++;}else{let x=digit(P,H,2*g+z,3*a,-h+2n*v),y=digit(P,H,3*g+z,4*a,h+2n*v);assert(x||y,'one mandatory');if(x&&y)both++;else one++;if(!x||!y){assert(h===1n,'prefix');prefix++;}}}
}
let out={excluded,aligned,off,both,one,prefix,checks};if(typeof module!=='undefined')module.exports=out;console.log(JSON.stringify(out));