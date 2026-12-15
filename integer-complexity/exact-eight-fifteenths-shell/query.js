'use strict';
const {K0,L,classes}=require('./results.json');
const b=Number(process.argv[2]), n=BigInt(process.argv[3]);
if(!Number.isSafeInteger(b)||b<3*K0||n<1n)throw Error('requires budget >= '+3*K0+' and a positive integer');
const K=Math.floor(b/3), I=classes[b%3], scale=3n**BigInt(K-K0);
const top=(b%3===0?3n:b%3===1?4n:6n)*3n**BigInt(K-1);
if(15n*n<=8n*top){console.log('outside shell: inconclusive');process.exit();}
if(n%scale===0n&&I.finiteMonomials.includes(String(n/scale))){console.log('attainable');process.exit();}
for(const [w,f,l] of I.terms){
 let d=n-scale*BigInt(w),q=BigInt(f);
 if(d<=0n||d%q!==0n)continue;
 d/=q; let r=0;
 while(d%3n===0n){d/=3n;r++;}
 if(d===1n&&r>=l&&r<=K-L){console.log('attainable');process.exit();}
}
console.log('inside shell but unattainable at this budget');
