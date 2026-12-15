'use strict';
const N=3n**200n-2n**200n, D=55n, Q=N/D, B=608, M=45n;
const p=e=>3n**BigInt(e);
function s(x){let z=0;while(x){z+=Number(x%3n);x/=3n;}return z;}
const u=8,a=5,h=1,c=21,atomProduct=2n**8n*5n;
const subsets=Array.from({length:u+1},(_,i)=>[2n**BigInt(i),5n*2n**BigInt(i)]).flat();
const f=Math.max(...subsets.map(s)),t=64;
const charge=p(B-c-a)*atomProduct**3n*(M+1n)**BigInt(3*(a+h))>=N**3n*M**BigInt(3*a)*(2n*(M-1n))**BigInt(3*h);
const Dcost=2+3*3+1,b=B-Dcost,childFixed=7*2+5+4,E=Math.floor((b-childFixed)/3);
let terms=[1n];for(let i=0;i<4;i++)terms=terms.concat(terms.map(x=>2n*x));
const mass=terms.reduce((z,x)=>z+s(x)+s(40n*x),0);
const full=terms.concat(terms.map(x=>2n*x)).reduce((z,x)=>z+s(x)+s(40n*x),0);
let growth=0;while(p(growth)<Q**3n)growth++;
const weakPass=k=>BigInt(s(Q))*Q**18n<=p(6*k);
const sharpPassUpper=k=>p(k)*8n**8n>=Q**3n*9n**8n;
if(N%D||!charge||f!==8||t!==64||s(N)!==291||s(Q)!==197||mass!==165||full!==347||growth!==590||!weakPass(growth)||!sharpPassUpper(growth)||E!==191)throw Error('audit');
console.log(JSON.stringify({id:'S65-D15-u8-p5-PROD5-SUM40-D55-e0=3',a,h,c,f,t,charge,full,D:String(D),Dcost,Q:String(Q),b,childFixed,E,childDigits:s(Q),childMass:mass,growth,weakPassAtGrowth:weakPass(growth),sharpPassAtGrowth:sharpPassUpper(growth),weakPassAtTrial:weakPass(b),sharpPassAtTrial:sharpPassUpper(b)}));
