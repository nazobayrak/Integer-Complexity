// Exact weighted monoid count and output floor controls.
'use strict';
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a},assert=x=>{if(!x)throw Error('assert')};
let stats={fixtures:0,labels:0,priceChecks:0,thresholdChecks:0,J2Rejected:0,J5Rejected:0};
for(let E=3;E<=30;E++)for(let S=1;S<E;S++){if(gcd(E,S)!==1)continue;for(let h=1;h<=14;h++)for(let ell=1;ell<=h;ell++){if(ell*E<=h*S)continue;let K=3*h,seen=new Map;for(let l=0;l*ell<=K;l++)for(let j=0;l*ell+j*h<=K;j++){let n=l*S+j*E,v=l*ell+j*h;if(!seen.has(n)||seen.get(n)>v)seen.set(n,v);}let count=0;for(let l=0;l<E&&l*ell<=K;l++){let m=Math.floor((K-l*ell)/h);count+=m+1;for(let j=0;j<=m;j++){let n=l*S+j*E;assert(seen.get(n)===l*ell+j*h);stats.priceChecks++;}}assert(seen.size===count);stats.fixtures++;stats.labels+=count;}}
for(let h=1;h<=500;h++)for(let ell=1;ell<=h;ell++){let a=K=>K+1+Array.from({length:K},(_,i)=>Math.floor((i+1)*h/ell)).reduce((x,y)=>x+y,0);if(7*ell>h){assert(a(3)<=43);stats.J2Rejected++;}if(2*ell>h){assert(a(6)<=43);stats.J5Rejected++;}stats.thresholdChecks++;}
console.log(JSON.stringify(stats));
