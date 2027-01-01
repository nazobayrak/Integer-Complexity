// Exact control of prefix-separation singleton and binary interval price.
'use strict';
const assert=x=>{if(!x)throw Error('assert')};
let S={vectors:0,rankSeven:0,endpointOnly:0,primitiveMinOne:0,intervals:0,prefixSeparationChecks:0,priceChecks:0};
function directPrice(n){let c=0;while(n>1){c+=1+(n%2);n=Math.floor(n/2);}return c;}
function test(w){S.vectors++;let r=w.length,M=w.reduce((a,b)=>a+b,0),c=new Uint32Array(M+1);c[0]=1;let t=0;for(let x of w){for(let j=t;j>=0;j--)c[j+x]+=c[j];t+=x;}
let p=w[0];for(let i=1;i<r;i++){if(w[i]>p){assert(c[p]===1);S.prefixSeparationChecks++;}p+=w[i];}
let singleton=[...c.keys()].filter(i=>c[i]===1);if(singleton.length!==2)return;S.endpointOnly++;if(w[0]!==1)return;S.primitiveMinOne++;if(r===8)S.rankSeven++;assert(c.every(v=>v>0));assert(M<=2**(r-1));S.intervals++;}
function rec(w,r,max){if(w.length===r){test(w);return;}for(let v=w.at(-1)||1;v<=max;v++)rec([...w,v],r,max);}
for(let r=2;r<=8;r++)rec([],r,10);
for(let r=2;r<=16;r++)for(let n=1;n<=2**(r-1)+1;n++){assert(directPrice(n)<=Math.max(r,2*r-4));S.priceChecks++;}
console.log(JSON.stringify(S));
