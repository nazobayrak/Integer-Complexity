'use strict';
const assert=(z,m)=>{if(!z)throw Error(m);};
const N=3500,ph=(p,e)=>BigInt(p)**BigInt(e),C=[0,1];
for(let i=2;i<=N;i++){let c=i;for(let j=1;2*j<=i;j++)c=Math.min(c,C[j]+C[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)c=Math.min(c,C[j]+C[i/j]);C[i]=c;}
assert(C[2]===2&&C[5]===5&&C[6]===5&&C[7]===6&&C[4]===4,'small atom cost');
const pow3=Array.from({length:12500},(_,j)=>3n**BigInt(j));
const pow8=Array.from({length:50},(_,i)=>8n**BigInt(3*i));
const pow7=Array.from({length:50},(_,i)=>7n**BigInt(3*i));
const pow5=Array.from({length:50},(_,i)=>5n**BigInt(3*i));
const pow4=Array.from({length:50},(_,i)=>4n**BigInt(3*i));
function digit(x){let s=0;while(x){s+=Number(x%3n);x/=3n;}return s;}
function affordable(n3,b,c,w,v=1n){
 return b>=c ? pow3[b-c]*w>=n3*v : w>=n3*v*pow3[c-b];
}
const M=new Map;
function monom(u,v,w){
 const k=[u,v,w].join('/');if(M.has(k))return M.get(k);
 let m=digit(ph(2,u)*ph(5,v)*ph(7,w));
 if(u)m=Math.max(m,monom(u-1,v,w));if(v)m=Math.max(m,monom(u,v-1,w));if(w)m=Math.max(m,monom(u,v,w-1));M.set(k,m);return m;
}
function needed(s,m){let a=0;while(m<s){a++;m*=2;}return a;}
function check(n3,s,b,mode){
 let count=0;
 for(let u=0;u*2<=b;u++){
 const p8=8n**BigInt(u);if(!affordable(n3,b,2*u,p8))break;
 if(mode<2){const a=needed(s,mode===0?1+2*u:monom(u,0,0));count++;if(a<=b-1&&affordable(n3,b,2*u+a,p8*pow5[a],pow4[a]))return [true,count];continue;}
 for(let v=0;2*u+5*v<=b;v++){
 const p85=p8*125n**BigInt(v), c=2*u+5*v;if(!affordable(n3,b,c,p85))break;
 for(let w=0;c+6*w<=b;w++){
 const p857=p85*343n**BigInt(w), d=c+6*w;if(!affordable(n3,b,d,p857))break;
 const a=needed(s,monom(u,v,w));count++;
 if(a<=b-1&&affordable(n3,b,d+a,p857*pow8[a],pow7[a]))return [true,count];
 }
 }
 }
 return [false,count];
}
const A=[[0n,0n,0n],[0n,1n,0n]];for(let b=2;b<=35;b++){const R=A[b-1].slice();for(let j=1;2*j<=b;j++)for(let a=0;a<3;a++)for(let c=0;c<3;c++){const x=A[j][a],y=A[b-j][c];if(!x||!y)continue;if(x+y>R[(a+c)%3])R[(a+c)%3]=x+y;if(x*y>R[a*c%3])R[a*c%3]=x*y;}A.push(R);}
const extra=[0,0,0],counts=[0,0,0],can=[[],[],[]];let common=0,onInput=0;
for(let n=2;n<=N;n++){
 const x=BigInt(n),n3=x**3n,s=digit(x);
 for(let m=0;m<3;m++)assert(check(n3,s,C[n],m)[0], 'false optimum exclusion '+n+' '+m);
 for(let b=1;b<C[n];b++){
 if(x>A[b][n%3]||BigInt(s)*x**18n>pow3[6*b])continue;
 common++;
 const passes=[];
 for(let m=0;m<3;m++){const [yes,ops]=check(n3,s,b,m);counts[m]+=ops;if(!yes){extra[m]++;can[m].push([n,b]);}passes.push(yes);}
 if(passes[1]&&!passes[2])onInput++;
 }
}
let first=[null,null,null],gapList=[[],[],[]], all=[true,true,true];
for(let k=2000;k>=6;k--){const n=pow3[k]-2n**BigInt(k),n3=n**3n,s=digit(n),b=3*k+2;
 // The trial defect is <3 for k>=6. b may be large but powers in affordable are near b.
 for(let m=0;m<3;m++){
 const excluded=!check(n3,s,b,m)[0];all[m]=all[m]&&excluded;if(all[m])first[m]=k;
 if(excluded&&k<=200)gapList[m].push(k);
 }
}

const feasible=[];
for(let u=0;u<=20;u++)for(let v=0;v+u<=20;v++)for(let w=0;w+v+u<=20;w++)for(let A=0;A<=4;A++){
 const c=2*u+5*v+6*w+A;
 if(3n**201n*(ph(2,u)*ph(5,v)*ph(7,w)*ph(8,A))**300n>=pow3[100*c]*ph(7,300*A)){
  feasible.push([u,v,w,A,monom(u,v,w)*2**A]);}
}
const capD201=Math.max(...feasible.map(row=>row[4])),witnessD201=feasible.filter(row=>row[4]===capD201);
assert(pow3[16]-ph(2,16)>0n&&pow3[100*16-1]<(pow3[16]-ph(2,16))**100n,"D<2.03 sanity");
assert(pow3[300*16-1]<(pow3[16]-ph(2,16))**300n,"D<2.01 for k>=16");
const from=Number((11n*BigInt(capD201+2))/8n)+1;
for(let k=16;k<Math.max(16,from);k++){const n=pow3[k]-ph(2,k);assert(!check(n**3n,digit(n),3*k+2,2)[0],'gap finite bridge '+k);}

const allThresholds=[];
const Qcache=new Map;
function q3(c){if(!Qcache.has(c))Qcache.set(c,ph(3,c));return Qcache.get(c);}
for(let e=2;e<=5;e++){
 const capAtom=10*e,capAdd=2*e;
 function allowed(c,p,q=1n){return q3(100*e+1)*p**300n>=q3(100*c)*q**300n;}
 let cap=0,states=0;
 for(let u=0;u<=capAtom;u++){
 const p2=ph(2,u);if(!allowed(2*u,p2))break;
 for(let v=0;v+u<=capAtom;v++){
 const c2=2*u+5*v,p25=p2*ph(5,v);if(!allowed(c2,p25))break;
 for(let w=0;w+v+u<=capAtom;w++){
 const c= c2+6*w,p=p25*ph(7,w);if(!allowed(c,p))break;
 for(let A=0;A<=capAdd;A++){
 if(!allowed(c+A,p*ph(8,A),ph(7,A)))break;
 states++;cap=Math.max(cap,monom(u,v,w)*2**A);
 }
 }
 }
 }
 const cutoff=Math.max(16,Math.floor(11*(cap+2)/8)+1);
 let first=cutoff;
 for(let k=cutoff-1;k>=6;k--){
  const n=pow3[k]-ph(2,k);
  if(check(n**3n,digit(n),3*k+e,2)[0])break;
  first=k;
 }
 const n=pow3[200]-ph(2,200);
 const for200=!check(n**3n,digit(n),600+e,2)[0];
 allThresholds.push({e,cap,states,cutoff,first,excludesBudgetAt200:for200});
}

console.log(JSON.stringify({allThresholds,capD201,witnessD201,from,common,extra,counts,incrementFromM4: onInput,examples:can.map(p=>p.slice(0,6)),first,gapList}));
