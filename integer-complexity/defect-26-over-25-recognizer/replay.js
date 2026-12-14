"use strict";
const assert=(x,m)=>{if(!x)throw Error(m);};
const pow=(a,b)=>BigInt(a)**BigInt(b),N=3500,C=[0,1];
for(let i=2;i<=N;i++){let c=i;for(let j=1;j*2<=i;j++)c=Math.min(c,C[j]+C[i-j]);for(let j=2;j*j<=i;j++)if(i%j===0)c=Math.min(c,C[j]+C[i/j]);C.push(c);}
const atoms=[];
for(let n=2;n<=45;n++){let f=false;for(let j=2;j*j<=n;j++)if(n%j===0&&C[j]+C[n/j]===C[n])f=true;if(!f&&n!==3)atoms.push(n);}
for(const p of atoms){for(let j=2;j*j<=p;j++)assert(p%j,'nonprime atom');assert(8n*pow(3,C[p])>=9n*pow(p,3),'least defect');}
assert(pow(3,49)*pow(45,75)>pow(92,75),'combined charge');
assert(pow(46,15)<9n*pow(45,15),'q>0.6');
assert(pow(88,75)>pow(46,75)*pow(3,26),'nonunit charge');
const T=Array.from({length:1000},(_,j)=>pow(3,j));
function s3(n){return Array.from(n.toString(3),Number).reduce((a,b)=>a+b,0);}
function ceil3(n){const x=n**3n;let i=0,j=T.length-1;assert(T[j]>=x,'range');while(i<j){const k=(i+j)>>1;if(T[k]>=x)j=k;else i=k+1;}return i;}
function within(n,b){return b>=2&&27n*T[b-1]>=n**3n&&pow(3,25*b-26)<n**75n;}
function exact(n,b){
 let x=n,a=0;while(x%3n===0n){x/=3n;a++;}
 let p=x,c=3*a;
 for(const j of atoms)while(p%BigInt(j)===0n){p/=BigInt(j);c+=C[j];}
 if(p===1n&&c<=b)return {yes:true,kind:"atom product"};
 p=x-1n;c=0;
 while(p>0&&p%3n===0n){p/=3n;c++;}
 if(p===1n&&c>=1&&3*(a+c)+1<=b)return {yes:true,kind:"unit over ternary"};
 return {yes:false,kind:null};
}
const fixed=new Map;
for(let a=1;a<=9;a++)fixed.set(pow(2,a),2*a);
for(let a=0;a<=3;a++)fixed.set(5n*pow(2,a),5+2*a);
for(let a=0;a<=2;a++)fixed.set(7n*pow(2,a),6+2*a);
fixed.set(19n,9);fixed.set(13n,8);
function az(n,b){
 let x=n,a=0;while(x%3n===0n){x/=3n;a++;}
 if(x===1n&&a>=1)return 3*a<=b;
 if(fixed.has(x)&&3*a+fixed.get(x)<=b)return true;
 let p=x-1n,c=0;while(p>0&&p%3n===0n){p/=3n;c++;}
 return p===1n&&c>=1&&3*(a+c)+1<=b;
}
const mm=new Map;
function w(n){if(mm.has(n))return mm.get(n);const a=s3(n);mm.set(n,a);return a;}
function crude(n,b){
 const a=w(n),n3=n**3n;return BigInt(a)*n3**6n<=pow(3,6*b);
}
function test(n,b,opt,out){
 assert(within(n,b),'nontrial');
 const yes=exact(n,b).yes, g=ceil3(n)<=b, dig=g&&crude(n,b);
 assert(!yes||dig,'comparison implementation');
 const lit=pow(3,b-1)<n**3n;
 if(lit)assert(az(n,b)===yes,'AZ mismatch');
 if(opt!==null)assert(yes===(opt<=b),'DP mismatch');
 out.total++;out.lit+=Number(lit);out.newBand+=Number(!lit);out.pass+=Number(yes);
 out.baselineReject+=Number(!dig);out.added+=Number(dig&&!yes);
 if(!lit&&out.newExamples.length<5)out.newExamples.push([String(n),b,yes]);
}
function add(n,opt,o){const x=ceil3(n);for(let b=x;b<=x+1;b++)if(within(n,b))test(n,b,opt,o);}
function fresh(){return {total:0,lit:0,newBand:0,pass:0,baselineReject:0,added:0,newExamples:[]};}
const small=fresh(),large=fresh(),seen=new Set;
for(let n=2;n<=N;n++)add(BigInt(n),C[n],small);
for(let m=40;m<=200;m+=4){
 for(let q=1;q<=60;q++)for(let d=-3;d<=3;d++){
  const x=BigInt(q)*T[m]+BigInt(d),k=String(x);
  if(!seen.has(k)){seen.add(k);add(x,null,large);}
 }
 for(let j=1;j<=26;j++)for(let d of [-1,0,1]){
  const x=(T[j]+1n)*T[m]+BigInt(d),k=String(x);
  if(!seen.has(k)){seen.add(k);add(x,null,large);}
 }
}

const rays=[];
function list(i,n,c) {
 if(i===atoms.length){if(n!==1n&&pow(3,c-1)>=n**3n){assert(exact(n,c).yes,'listed ray');rays.push([String(n),c]);}return;}
 const a=atoms[i];while(pow(3,25*c)<pow(3,26)*n**75n){list(i+1,n,c);n*=BigInt(a);c+=C[a];}
}
list(0,1n,0);
console.log(JSON.stringify({atoms,small,large,distinctLarge:seen.size,aboveAZProductCores:rays}));
